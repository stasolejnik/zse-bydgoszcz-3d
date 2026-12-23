"""Pomieszczenia, ściany, otwory drzwiowe i okienne oraz elewacje jednej części budynku."""
import math
import numpy as np
from shapely.geometry import Polygon, box, LineString
from shapely.geometry.polygon import orient
from shapely.ops import unary_union
from .rdzen import Uklad, wczytaj, triangulacja

STRONY = {'E': (1, 0), 'W': (-1, 0), 'N': (0, 1), 'S': (0, -1)}

class Krawedz:
    """krawędź pomieszczenia (wnętrze po lewej) albo elewacji (wnętrze po lewej, widok z prawej)"""
    def __init__(self, a, b, wl, z0, z1):
        self.a = np.array(a, float); self.b = np.array(b, float); d = self.b - self.a
        self.L = float(np.hypot(*d)); self.d = d / max(self.L, 1e-9); self.n = np.array([-self.d[1], self.d[0]])
        self.wl = wl; self.z0 = z0; self.z1 = z1; self.otwory = []
    def s(self, p): return float((np.asarray(p) - self.a) @ self.d)
    def v(self, p): return float((np.asarray(p) - self.a) @ self.n)
    def p(self, s): return self.a + self.d * s

class Pokoj:
    def __init__(self, d, kond, zb):
        self.id = d['id']; self.dane = d; self.kond = kond
        po = Polygon(d['obrys']) if len(d['obrys'][0]) == 2 and len(d['obrys']) > 2 else box(*d['obrys'][0], *d['obrys'][1])
        for w in d.get('wneki', []): po = po.union(box(min(w[0], w[2]), min(w[1], w[3]), max(w[0], w[2]), max(w[1], w[3])))
        for w in d.get('slupy', []): po = po.difference(box(*w))
        if po.geom_type != 'Polygon': raise ValueError(f'{self.id}: obrys rozpada się na części (sprawdź wnęki)')
        self.poly = orient(po, 1.0)
        self.z0 = d.get('z0', kond['podloga'] + d.get('podloga_dz', 0)); self.z1 = d.get('z1', self.z0 + d.get('sufit', kond['sufit']))
        self.styl = d.get('styl', 'sala'); self.warstwa = d.get('warstwa', 'umowne')
        self.kraw = []
        for pier in [self.poly.exterior, *self.poly.interiors]:
            c = list(pier.coords)
            for i in range(len(c)-1):
                if math.dist(c[i], c[i+1]) > 1e-4: self.kraw.append(Krawedz(c[i], c[i+1], self, self.z0, self.z1))

class Czesc:
    """Część budynku (A..G)."""
    def __init__(self, kod, zb, style):
        self.kod = kod; self.zb = zb; self.style = style
        U = wczytaj('dane', 'uklad.json')['czesci'][kod]; self.u = Uklad(U['p0'], U['os_x']); self.opis = U
        egib = {b['kod']: b['obrys_EN_m'][:-1] for b in wczytaj('dane', 'zrodla', 'budynki_egib.json')['budynki']}
        self.obrys = orient(Polygon(self.u.lok(np.array(egib[U['obrys_egib']]))), 1.0)
        c = list(self.obrys.exterior.coords); self.el = []
        for i in range(len(c)-1): self.el.append(Krawedz(c[i], c[i+1], 'elewacja', U['grunt'], U['attyka']))
        self.kond = []; self.pokoje = []; self.drzwi = []; self.okna = []
    # ---- wczytanie
    def dodaj_kondygnacje(self, k):
        self.kond.append(k); k['grupa'] = f"{self.kod}{k['kondygnacja']}"
        for d in k.get('pomieszczenia', []): self.pokoje.append(Pokoj(d, k, self.zb))
    def styl(self, nazwa):
        s = dict(self.style['domyslny']); st = self.style['style'].get(nazwa)
        if st is None: self.zb.uwagi.append(f'brak stylu {nazwa}'); st = {}
        if 'bazowy' in st: s.update(self.style['style'][st['bazowy']])
        s.update(st); return s
    # ---- otwory
    def _para(self, p, szer, z0, z1):
        """najbliższe krawędzie pomieszczeń po obu stronach punktu p leżącego w grubości ściany"""
        kand = []
        for r in self.pokoje:
            if z0 < r.z0 - 0.35 or z0 > r.z1 - 0.3: continue
            for k in r.kraw:
                s = k.s(p); v = k.v(p)
                if s < szer/2 - 0.03 or s > k.L - szer/2 + 0.03: continue
                if v > 0.03 or v < -1.6: continue
                kand.append((abs(v), id(k), k))
        kand.sort(key=lambda t: t[0])
        if not kand: return None, None
        k1 = kand[0][2]
        k2 = next((k for _, _, k in kand[1:] if k.d @ k1.d < -0.985 and k.wl is not k1.wl), None)
        return k1, k2
    def przejscie(self, d, kond, drzwi=False):
        p = np.array(d['p'], float); w = d.get('szer', 0.9); z0 = kond['podloga'] + d.get('prog', 0); z1 = z0 + d.get('wys', 2.05)
        k1, k2 = self._para(p, w, z0, z1)
        if k1 is None: self.zb.uwagi.append(f"{self.kod}{kond['kondygnacja']}: otwór {d} nie trafia w ścianę"); return
        d['_k'] = (k1, k2)
        s = k1.s(p); a, b = k1.p(s - w/2), k1.p(s + w/2)
        if k2 is None and d.get('na_zewnatrz'):
            k2 = self._elewacja(p, k1)
        if k2 is None:                       # nie wiemy, co jest dalej: samo skrzydło na ścianie
            d['_slepe'] = True; d['_rama'] = (a, b, k1, None, z0, z1)
            if drzwi: self.drzwi.append(d)
            return
        k1.otwory.append((s - w/2, s + w/2, z0, z1))
        ka, kb = k2.s(a), k2.s(b); k2.otwory.append((min(ka, kb), max(ka, kb), z0, z1))
        a2, b2 = k2.p(k2.s(a)), k2.p(k2.s(b))
        self._oscieza(a, b, a2, b2, z0, z1, k1, k2, kond, d.get('warstwa', 'umowne'))
        d['_rama'] = (a, b, k1, k2, z0, z1)
        if drzwi: self.drzwi.append(d)
    def _elewacja(self, p, k1):
        kand = [(abs(e.v(p)), i, e) for i, e in enumerate(self.el) if e.d @ k1.d > 0.985 and -0.05 < e.s(p) < e.L + 0.05 and e.v(p) > -0.05]
        return min(kand)[2] if kand else None
    def _oscieza(self, a, b, a2, b2, z0, z1, k1, k2, kond, warstwa):
        """glify między dwiema płaszczyznami ściany; a,b na k1 (wnętrze po lewej a->b)"""
        if np.hypot(*(a - a2)) < 0.004: return
        zb, u = self.zb, self.u; g = kond['grupa']; r = k1.wl if isinstance(k1.wl, Pokoj) else k2.wl
        m = 'tynk_bialy'; pok = r.id
        # boki: widoczne od środka otworu
        zb.sciana(u, a, a2, z0, z1, m, g, warstwa, pok=pok); zb.sciana(u, b2, b, z0, z1, m, g, warstwa, pok=pok)
        q = Polygon([a, b, b2, a2]); q = orient(q, 1.0)
        zb.wielokat(u, q, z1, m, g, warstwa, gora=False, pok=pok)
        if z0 <= r.z0 + 0.02:
            st = self.styl(r.styl); zb.wielokat(u, q, z0, st['posadzka'], g, warstwa, skala=st['skala_posadzki'], pok=pok)
        else: zb.wielokat(u, q, z0, m, g, warstwa, pok=pok)
    def okno(self, d):
        """okno albo przeszklenie w elewacji; d: strona, poz (środki), szer, z:[z0,z1], typ"""
        n = np.array(STRONY[d['strona']], float); os_ = 1 if d['strona'] in 'EW' else 0
        poz = d['poz'] if isinstance(d['poz'], list) else [d['poz']]
        for i, c in enumerate(poz):
            w = d['szer'][i] if isinstance(d['szer'], list) else d['szer']; z0, z1 = d['z']
            kand = []
            for e in self.el:
                if -e.n @ n < 0.97: continue
                t = (c - e.a[os_]) / e.d[os_]
                if t < w/2 - 0.05 or t > e.L - w/2 + 0.05: continue
                kand.append((-(e.p(t) @ n), t, id(e), e))
            if not kand: self.zb.uwagi.append(f"{self.kod}: okno {d['strona']} {c} poza elewacją"); continue
            kand.sort(); _, t, _, e = kand[d.get('ktora', 0) if len(kand) > d.get('ktora', 0) else 0]
            a, b = e.p(t - w/2), e.p(t + w/2); zm = (z0 + z1) / 2
            e.otwory.append((t - w/2, t + w/2, z0, z1))
            best = None
            for r in self.pokoje:
                if not (r.z0 - 0.02 <= z0 and z1 <= r.z1 + 0.02): continue
                for k in r.kraw:
                    if k.d @ e.d < 0.985: continue
                    v = e.v(k.p(k.L/2) if False else k.p(np.clip(k.s((a+b)/2), 0, k.L)))
                    sa, sb = k.s(a), k.s(b)
                    if v < 0.05 or v > d.get('gl_max', 1.3) or sa < -0.02 or sb > k.L + 0.02: continue
                    if best is None or v < best[0]: best = (v, k, sa, sb)
            o = dict(d=d, a=a, b=b, z0=z0, z1=z1, w=w, e=e, k=None, gl=0.45, c=c)
            if best:
                v, k, sa, sb = best; k.otwory.append((sa, sb, z0, z1)); o.update(k=k, gl=v, a2=k.p(sa), b2=k.p(sb))
            self.okna.append(o)
    # ---- geometria
    def buduj_wnetrza(self):
        zb, u = self.zb, self.u
        for r in self.pokoje:
            st = self.styl(r.styl); g = r.kond['grupa']; W = r.warstwa; s0 = 0.0
            zb.pomieszczenia.append(dict(id=r.id, nazwa=r.dane.get('nazwa', r.id), grupa=g, warstwa=W, z0=r.z0, z1=r.z1, zrodla=r.dane.get('zrodla', []), uwagi=r.dane.get('uwagi', ''),
                                         obrys=[[round(float(v), 3) for v in u.en(np.array(p))] for p in list(r.poly.exterior.coords)[:-1]], styl=r.styl))
            for k in r.kraw:
                zb.sciana(u, k.a, k.b, k.z0, k.z1, st['sciana'], g, W, k.otwory, skala=st['skala_sciany'], s0=s0, pok=r.id); s0 += k.L
            if not r.dane.get('bez_podlogi'):
                po = r.poly; pas = st.get('pasek')
                if pas and po.buffer(-pas['od'] - pas['szer'], join_style=2).area > 0.3:
                    we = po.buffer(-pas['od'], join_style=2); wn = we.buffer(-pas['szer'], join_style=2)
                    zb.wielokat(u, po.difference(we), r.z0, st['posadzka'], g, W, skala=st['skala_posadzki'], pok=r.id)
                    zb.wielokat(u, we.difference(wn), r.z0, pas['material'], g, W, skala=(1, 1), pok=r.id)
                    zb.wielokat(u, wn, r.z0, st['posadzka'], g, W, skala=st['skala_posadzki'], pok=r.id)
                else: zb.wielokat(u, po, r.z0, st['posadzka'], g, W, skala=st['skala_posadzki'], pok=r.id, obrot=st.get('obrot_posadzki', 0))
            if not r.dane.get('bez_sufitu'):
                zb.wielokat(u, r.poly, r.z1, st['sufit'], g, W, gora=False, skala=st['skala_sufitu'], pok=r.id)
    def buduj_okna(self):
        """glify, ramy, parapety; zewnętrzne 12 cm w materiale elewacji"""
        zb, u = self.zb, self.u; el = self.opis.get('mat_elewacji', 'elewacja'); G = self.kod + '_bryla'
        for o in self.okna:
            a, b, z0, z1, e = o['a'], o['b'], o['z0'], o['z1'], o['e']; cof = o['d'].get('cof', 0.12); W = 'pomiar'
            ai, bi = a + e.n * cof, b + e.n * cof
            # zewnętrzny pas glifu
            zb.sciana(u, ai, a, z0, z1, el, G, W); zb.sciana(u, b, bi, z0, z1, el, G, W)
            q = orient(Polygon([a, b, bi, ai]), 1.0)
            zb.wielokat(u, q, z1, el, G, W, gora=False); zb.wielokat(u, q, z0, 'blacha_parapet', G, W)
            if o['k'] is not None:
                r = o['k'].wl; g = r.kond['grupa']; a2, b2 = o['a2'], o['b2']; m = 'tynk_bialy'
                zb.sciana(u, a2, ai, z0, z1, m, g, W, pok=r.id); zb.sciana(u, bi, b2, z0, z1, m, g, W, pok=r.id)
                q = orient(Polygon([ai, bi, b2, a2]), 1.0)
                zb.wielokat(u, q, z1, m, g, W, gora=False, pok=r.id)
                zb.wielokat(u, q, z0, 'parapet_wewn' if z0 > r.z0 + 0.1 else self.styl(r.styl)['posadzka'], g, W, pok=r.id)
            o['srodek'] = (ai + bi) / 2
            kat = math.degrees(math.atan2(e.d[1], e.d[0]))   # rama patrzy na zewnątrz (prawa strona a->b)
            zb.element('okno', u, (ai + bi) / 2, z0, kat, W, G if o['k'] is None or o['d'].get('grupa_bryla') else G, w=round(float(o['w']), 3), h=round(z1 - z0, 3), uklad=o['d'].get('typ', '3x2'), slepe=o['k'] is None)
    def buduj_elewacje(self, dach=True, pomin=()):
        zb, u = self.zb, self.u; G = self.kod + '_bryla'; O = self.opis; el = O.get('mat_elewacji', 'elewacja'); s0 = 0.0
        for i, e in enumerate(self.el):
            L = e.L
            zakr = pomin.get(i, []) if isinstance(pomin, dict) else []
            otw = [(L - q[1], L - q[0], q[2], q[3]) for q in e.otwory] + [(L - q[1], L - q[0], q[2], q[3]) for q in zakr]
            zb.sciana(u, e.b, e.a, O['grunt'], O['attyka'], el, G, 'pomiar', otw, skala=(1, 1), s0=s0, zbaz=0.0); s0 += L
        if dach:
            wn = self.obrys.buffer(-O.get('attyka_szer', 0.3), join_style=2)
            zb.wielokat(u, self.obrys.difference(wn), O['attyka'], 'blacha_attyka', G, 'pomiar')
            zb.wielokat(u, wn, O['dach'], O.get('mat_dachu', 'papa'), G, 'pomiar')
            c = list(orient(wn, 1.0).exterior.coords)
            for i in range(len(c)-1): zb.sciana(u, c[i], c[i+1], O['dach'], O['attyka'], 'papa', G, 'pomiar')
