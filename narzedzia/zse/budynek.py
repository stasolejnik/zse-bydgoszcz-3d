"""Pomieszczenia, ściany, otwory drzwiowe i okienne oraz elewacje jednej części budynku."""
import math
import numpy as np
from shapely.geometry import Polygon, box, LineString
from shapely.geometry.polygon import orient
from shapely.ops import unary_union
from shapely.affinity import affine_transform
from .rdzen import Uklad, wczytaj, triangulacja
from .elementy import OKNA

STRONY = {'E': (1, 0), 'W': (-1, 0), 'N': (0, 1), 'S': (0, -1)}

class Krawedz:
    """krawędź pomieszczenia (wnętrze po lewej) albo elewacji (wnętrze po lewej, widok z prawej)"""
    def __init__(self, a, b, wl, z0, z1):
        self.a = np.array(a, float); self.b = np.array(b, float); d = self.b - self.a
        self.L = float(np.hypot(*d)); self.d = d / max(self.L, 1e-9); self.n = np.array([-self.d[1], self.d[0]])
        self.wl = wl; self.z0 = z0; self.z1 = z1; self.otwory = []; self.gora = None      # gora: łamana górna krawędź [(s, z)]
    def s(self, p): return float((np.asarray(p) - self.a) @ self.d)
    def v(self, p): return float((np.asarray(p) - self.a) @ self.n)
    def p(self, s): return self.a + self.d * s

class Pokoj:
    def __init__(self, d, kond, zb):
        self.id = d['id']; self.dane = d; self.kond = kond
        po = Polygon(d['obrys']) if len(d['obrys'][0]) == 2 and len(d['obrys']) > 2 else box(*d['obrys'][0], *d['obrys'][1])
        for w in d.get('wneki', []): po = po.union(box(min(w[0], w[2]), min(w[1], w[3]), max(w[0], w[2]), max(w[1], w[3])))
        if d.get('wneki'): po = po.simplify(1e-6)          # wnęka w linii ściany nie dzieli jej na dwie, więc okno na styku zostaje oknem
        for w in d.get('slupy', []): po = po.difference(box(*w))
        self.pilastry = []
        for q in d.get('pilastry', []):          # {strona, os:[...], szer, gl}: występy ścian przy oknach
            x0, y0, x1, y1 = po.bounds; b = q.get('szer', .4)/2; g = q.get('gl', .2)
            for c in q['os']:
                r = {'W': (x0, c-b, x0+g, c+b), 'E': (x1-g, c-b, x1, c+b), 'S': (c-b, y0, c+b, y0+g), 'N': (c-b, y1-g, c+b, y1)}[q['strona']] if 'x' not in q else (q['x'], c-b, q['x']+g, c+b)
                po = po.difference(box(*r)); self.pilastry.append((r, q))
        self.pil_n = {'W': (1, 0), 'E': (-1, 0), 'S': (0, 1), 'N': (0, -1)}
        if po.geom_type != 'Polygon': raise ValueError(f'{self.id}: obrys rozpada się na części (sprawdź wnęki)')
        self.poly = orient(po, 1.0)
        self.z0 = d.get('z0', kond['podloga'] + d.get('podloga_dz', 0)); self.z1 = d.get('z1', self.z0 + d.get('sufit', kond['sufit']))
        self.styl = d.get('styl', 'sala'); self.warstwa = d.get('warstwa', 'umowne')
        self.kraw = []
        for pier in [self.poly.exterior, *self.poly.interiors]:
            c = list(pier.coords)
            for i in range(len(c)-1):
                if math.dist(c[i], c[i+1]) > 1e-4: self.kraw.append(Krawedz(c[i], c[i+1], self, self.z0, self.z1))
        self.profil = d.get('sufit_profil')          # skośny sufit: {os: 'x'|'y', pkt: [[poz, z], ...]}
        if self.profil:
            i = 'xy'.index(self.profil['os']); X, Z = np.array(self.profil['pkt'], float).T; self.z1 = float(Z.max()); f = lambda v: float(np.interp(v, X, Z))
            for k in self.kraw:
                k.z1 = max(f(k.a[i]), f(k.b[i]))
                if abs(k.d[i]) > 1e-6: k.gora = sorted([(0.0, f(k.a[i])), (k.L, f(k.b[i]))] + [((v-k.a[i])/k.d[i], z) for v, z in zip(X, Z) if .01 < (v-k.a[i])/k.d[i] < k.L-.01]); k.z1 = max(z for _, z in k.gora)
        for q in d.get('otwory', []):                # wycięcia ścian bez glifów: {strona, od, do, z: [z0, z1], gdzie: [c0, c1]}
            n = np.array(STRONY[q['strona']], float); i = 1 if n[0] else 0
            for k in self.kraw:
                if -(k.n @ n) < .97 or ('gdzie' in q and not q['gdzie'][0] <= k.a[1-i] <= q['gdzie'][1]): continue
                t = sorted((c - k.a[i])/k.d[i] for c in (q.get('od', min(k.a[i], k.b[i])), q.get('do', max(k.a[i], k.b[i])))); k.otwory.append((t[0], t[1], *q.get('z', [-99, 999])))

KORYTARZE = ('korytarz', 'hol', 'klatka', 'hala_kor', 'internat_hol', 'internat_kor', 'wiatrolap')
def jest_kor(k): return isinstance(k.wl, Pokoj) and k.wl.styl.startswith(KORYTARZE)
def lico(d):
    """z której strony ściany stoi skrzydło: krawędź przy skrzydle, krawędź przeciwna i cofnięcie skrzydła względem lica"""
    k1, k2 = d['_rama'][2:4]
    if not isinstance(k2.wl, Pokoj): return k2, k1, -d.get('cof', .12)            # drzwi na zewnątrz
    kf, kt = (k1, k2) if jest_kor(k1) or not jest_kor(k2) else (k2, k1)
    v = -d.get('wneka', .03); return (kt, kf, v) if d.get('front') == 'odwrotnie' else (kf, kt, v)      # wneka: skrzydło cofnięte w głąb muru

def _odbij(po, L):
    """wielokąt (s, z) widziany z drugiej strony ściany długości L"""
    return affine_transform(po, [-1, 0, 0, 1, L, 0])

class Czesc:
    """Część budynku (A..G)."""
    def __init__(self, kod, zb, style):
        self.kod = kod; self.zb = zb; self.style = style
        U = wczytaj('dane', 'uklad.json')['czesci'][kod]; self.u = Uklad(U['p0'], U['os_x']); self.opis = U
        egib = {b['kod']: b['obrys_EN_m'][:-1] for b in wczytaj('dane', 'zrodla', 'budynki_egib.json')['budynki']}
        self.obrys = orient(Polygon(self.u.lok(np.array(egib[U['obrys_egib']]))), 1.0)
        c = [np.array(q) for q in list(self.obrys.exterior.coords)[:-1]]      # wierzchołki współliniowe (do 7 cm) scalamy
        i = 0
        while i < len(c) and len(c) > 4:
            a, b, d = c[i-1], c[i], c[(i+1) % len(c)]; w = d-a; odl = abs(w[0]*(b-a)[1]-w[1]*(b-a)[0])/max(np.hypot(*w), 1e-9)
            if odl < U.get('scal', .07) and (b-a) @ (d-b) > 0: c.pop(i); i = max(0, i-1)
            else: i += 1
        self.obrys = orient(Polygon(c), 1.0); c = list(self.obrys.exterior.coords); self.el = []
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
        d['_rama'] = (a, b, k1, k2, z0, z1); W = d.get('warstwa', 'umowne'); gl = float(np.hypot(*(a2 - a))); t = 0
        if drzwi and d.get('typ') != 'przelot':          # próg i glify dzielimy w płaszczyźnie skrzydła: każda strona ma własne światło i własną posadzkę
            k, _, zl = lico(d); t = (-zl if k is k1 else gl + zl)/max(gl, 1e-6)
        if .02 < t < .98 and gl > .05:
            am, bm = a + (a2 - a)*t, b + (b2 - b)*t; self._oscieza(a, b, am, bm, z0, z1, k1, k2, kond, W); self._oscieza(am, bm, a2, b2, z0, z1, k2 if isinstance(k2.wl, Pokoj) and z0 <= k2.wl.z0 + .02 else k1, k2, kond, W)
        else: self._oscieza(a, b, a2, b2, z0, z1, k1, k2, kond, W)
        if drzwi: self.drzwi.append(d)
        elif d.get('okno'):                  # przeszklenie wewnętrzne
            n = k1.n; m = (a+b+a2+b2)/4; self.zb.element('okno', self.u, m+n*.035, z0, math.degrees(math.atan2(n[0], -n[1])), d.get('warstwa', 'umowne'), kond['grupa'], k1.wl.id, w=round(w, 3), h=round(z1-z0, 3), uklad=d['okno'], klamki=False)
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
            if d.get('wiele'):                   # jedno przeszklenie przez kilka kondygnacji i pomieszczeń
                self.okna.append(dict(d=d, a=a, b=b, z0=z0, z1=z1, w=w, e=e, k=None, gl=0.45, c=c, t=(t - w/2, t + w/2), czesci=self._czesci(e, t - w/2, t + w/2, z0, z1, d.get('gl_max', .8)))); continue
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
                if 'drzwi' in d:                 # skrzydła osadzone w ramie przeszklenia
                    f = OKNA[d['typ']]; g = f['g']; kol = sorted({i for i, _ in f['puste']}); K = np.cumsum([0]+f['k'])/sum(f['k'])*(w-g)+g/2; x0, x1 = K[kol[0]]+g*.6, K[kol[-1]+1]-g*.6; h = f['zh'][max(j for _, j in f['puste'])]-g*.55-z0
                    q = dict(d['drzwi'], p=list(e.p(t)), wys=h+.03, szer=x1-x0+.03, cof=d.get('cof', .12)+.035, na_zewnatrz=True, _w_oknie=True, warstwa=d.get('warstwa', 'pomiar')); c0, c1 = t-w/2+(w-x1)-.015, t-w/2+(w-x0)+.015
                    q['_k'] = (k, e); q['_rama'] = (k.p(k.s(e.p(c0))), k.p(k.s(e.p(c1))), k, e, z0, z0+q['wys']); self.drzwi.append(q)
            self.okna.append(o)
    def _czesci(self, e, t0, t1, z0, z1, gl):
        """wycina ściany wszystkich pomieszczeń, które stoją za przeszkleniem; t to odległość wzdłuż elewacji"""
        w = []
        for r in self.pokoje:
            for k in r.kraw:
                v = e.v(k.p(k.L/2))
                if k.d @ e.d < .985 or not 0 < v < gl: continue
                a, b = max(t0, e.s(k.a)), min(t1, e.s(k.b)); c, d = max(z0, k.z0), min(z1, k.z1)
                if b-a < .02 or d-c < .02: continue
                k.otwory.append((k.s(e.p(a)), k.s(e.p(b)), c, d)); w.append(dict(r=r, v=v, t=(a, b), z=(c, d)))
        return w
    # ---- geometria
    def buduj_wnetrza(self):
        zb, u = self.zb, self.u
        for r in self.pokoje:
            st = self.styl(r.styl); g = r.kond['grupa']; W = r.warstwa; s0 = 0.0
            zb.pomieszczenia.append(dict(id=r.id, nazwa=r.dane.get('nazwa', r.id), grupa=g, warstwa=W, z0=r.z0, z1=r.z1, zrodla=r.dane.get('zrodla', []), uwagi=r.dane.get('uwagi', ''),
                                         obrys=[[round(float(v), 3) for v in u.en(np.array(p))] for p in list(r.poly.exterior.coords)[:-1]], styl=r.styl,
                                         start=[round(float(v), 2) for v in u.gl(np.array(r.dane['start'], float), r.dane.get('start_z', r.z0))] if 'start' in r.dane else None))
            for k in r.kraw:
                str_ = 'WESN'[int(np.argmax([k.n[0], -k.n[0], k.n[1], -k.n[1]]))]; ms = r.dane.get('sciany', {}).get(str_, st['sciana'])      # ściana nazwana stroną świata, po której stoi
                la = r.dane.get('lamperia')
                if la and str_ in la['linie']: self._lamperia(r, k, la, str_, g, W, s0)
                elif k.gora: zb.sciana_profil(u, k.a, k.b, k.z0, k.gora, ms, g, W, k.otwory, skala=st['skala_sciany'], s0=s0, pok=r.id)
                else: zb.sciana(u, k.a, k.b, k.z0, k.z1, ms, g, W, k.otwory, skala=st['skala_sciany'], s0=s0, pok=r.id)
                s0 += k.L
                li = st.get('listwa')
                if li and k.L > 0.5 and str_ not in r.dane.get('bez_listwy', ''): self._listwa(r, k, li, g, W)
            for q in r.dane.get('deski', []): self._deska(r, q, g, q.get('warstwa', W))
            for (x0, y0, x1, y1), q in r.pilastry:       # drewniane panele na pilastrach pod parapetem
                if not q.get('panel'): continue
                t = .014; h0, h1 = r.z0+.02, r.z0+.97; P0 = box(x0, y0, x1, y1); n = r.pil_n[q['strona']]
                rr = [x0-t*(n[0] <= 0), y0-t*(n[1] <= 0), x1+t*(n[0] >= 0), y1+t*(n[1] >= 0)]; c = list(orient(box(*rr), 1.0).exterior.coords)
                for i in range(4):
                    a, b = np.array(c[i]), np.array(c[i+1]); zew = np.array([(b-a)[1], -(b-a)[0]])
                    if zew @ np.array(n) < -1e-6: continue
                    zb.sciana(u, b, a, h0, h1, 'drewno_bordo', g, W, pok=r.id, kolizja=False)
                zb.wielokat(u, orient(box(*rr).difference(P0), 1.0), h1, 'drewno_bordo', g, W, pok=r.id, kolizja=False)
            if not r.dane.get('bez_podlogi'):
                po = r.poly; pas = st.get('pasek')
                for q in r.dane.get('podloga_poza', []): po = po.union(box(*q)).simplify(1e-6)      # ta sama posadzka za przejściem, np. na spoczniku
                for q in r.dane.get('podloga_dziury', []): po = po.difference(box(*q))
                for q in r.dane.get('wstawki', []):          # fragmenty posadzki z innego materiału
                    f = orient(Polygon(q['obrys']), 1.0); po = po.difference(f); zb.wielokat(u, f, r.z0, q['mat'], g, W, skala=self.style['materialy'][q['mat']].get('skala', [2, 2]), pok=r.id)
                if pas and po.buffer(-pas['od'] - pas['szer'], join_style=2).area > 0.3:
                    we = (r.poly if r.dane.get('pasek_od_scian') else po).union(unary_union([box(*q) for q in r.dane.get('pasek_poza', [])])).buffer(-pas['od'], join_style=2); wn = we.buffer(-pas['szer'], join_style=2)      # pasek_poza: posadzka ciągnie się dalej w sąsiednim pomieszczeniu
                    for q, m, sk in ((po.difference(we), st['posadzka'], st['skala_posadzki']), (po.intersection(we.difference(wn)), pas['material'], (1, 1)), (po.intersection(wn), st['posadzka'], st['skala_posadzki'])):
                        for q in getattr(q, 'geoms', [q]): q.geom_type == 'Polygon' and zb.wielokat(u, q, r.z0, m, g, W, skala=sk, pok=r.id)
                else: zb.wielokat(u, po, r.z0, st['posadzka'], g, W, skala=st['skala_posadzki'], pok=r.id, obrot=st.get('obrot_posadzki', 0))
            for f in r.dane.get('posadzki', []):     # posadzki na własnych poziomach, także pochylnie
                x0, y0, x1, y1 = f['obrys']; za, zz = f['z']; H = (lambda x, y: za + (zz-za)*((x-x0)/(x1-x0) if f.get('os', 'x') == 'x' else (y-y0)/(y1-y0)))
                zb.czworokat([u.gl(np.array(p, float), H(*p)) for p in ((x0, y0), (x1, y0), (x1, y1), (x0, y1))], st['posadzka'], g, W, skala=st['skala_posadzki'], pok=r.id)
            for f in r.dane.get('podesty', []):
                q = orient(Polygon(f['obrys']), 1.0); zb.wielokat(u, q, r.z0+f['h'], f.get('mat', st['posadzka']), g, W, skala=(2, 2), pok=r.id); c = list(q.exterior.coords)
                for i in range(len(c)-1): zb.sciana(u, c[i+1], c[i], r.z0, r.z0+f['h'], f.get('krawedz', st['posadzka']), g, W, pok=r.id)
            for f in r.dane.get('bryly', []):        # stałe bryły we wnętrzu: {obrys: [x0,y0,x1,y1], z: [H0,H1], mat, bez}
                self.bryla(*f['obrys'], *f['z'], f['mat'], g, f.get('warstwa', W), f.get('bez', ''), f.get('gora'), self.style['materialy'][f['mat']].get('skala', [2, 2]) if f['mat'] in self.style['materialy'] else (2, 2), f.get('kolizja', True), r.id)
            for f in r.dane.get('scianki', []):      # ścianki o skośnej górze: {a, b, z0, gora: [[s, z], ...], mat}
                L = math.dist(f['a'], f['b']); gr = [tuple(q) for q in f['gora']]; z = f.get('z0', r.z0); m = f.get('mat', st['sciana'])
                zb.sciana_profil(u, f['a'], f['b'], z, gr, m, g, W, skala=st['skala_sciany'], pok=r.id); zb.sciana_profil(u, f['b'], f['a'], z, [(L-s, q) for s, q in gr[::-1]], m, g, W, skala=st['skala_sciany'], pok=r.id)
            if r.profil and not r.dane.get('bez_sufitu'):
                i = 'xy'.index(r.profil['os']); bb = r.poly.bounds; pk = [tuple(q) for q in r.profil['pkt']]
                for (c0, h0), (c1, h1) in zip(pk[:-1], pk[1:]):
                    q = r.poly.intersection(box(c0, bb[1], c1, bb[3]) if i == 0 else box(bb[0], c0, bb[2], c1))
                    if q.is_empty or q.area < 1e-3: continue
                    x0, y0, x1, y1 = q.bounds; H = lambda x, y: h0+(h1-h0)*((x, y)[i]-c0)/(c1-c0)
                    zb.czworokat([u.gl(np.array(p, float), H(*p)) for p in ((x0, y1), (x1, y1), (x1, y0), (x0, y0))], st['sufit'], g, W, skala=st['skala_sufitu'], pok=r.id)
            elif not r.dane.get('bez_sufitu'):
                po = r.poly
                for q in r.dane.get('sufit_dziury', []) + [w['obrys'] for w in r.dane.get('sufit_wneki', [])]: po = po.difference(box(*q))
                zb.wielokat(u, po, r.z1, st['sufit'], g, W, gora=False, skala=st['skala_sufitu'], pok=r.id)
                for w in r.dane.get('sufit_wneki', []):  # część sufitu wyżej o h: {obrys, h, otwarte: strony bez lica}
                    x0, y0, x1, y1 = w['obrys']; c = [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]; h = r.z1+w['h']; zb.wielokat(u, box(x0, y0, x1, y1), h, st['sufit'], g, W, gora=False, skala=st['skala_sufitu'], pok=r.id)
                    for i, nz in enumerate('SENW'):
                        if nz not in w.get('otwarte', ''): zb.sciana(u, c[i], c[(i+1) % 4], r.z1, h, w.get('mat', 'tynk_bialy'), g, W, skala=(2, 2), pok=r.id)
    def bryla(self, x0, y0, x1, y1, z0, z1, mat, G, W, bez='', gora=None, skala=(1, 1), kol=True, pok=None):
        """prostopadłościan w układzie części; bez = pominięte ściany (S, E, N, W, g – góra, d – dół)"""
        zb, u = self.zb, self.u; c = [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]; pl = box(x0, y0, x1, y1)
        for i, nz in enumerate('SENW'):
            if nz not in bez: zb.sciana(u, c[(i+1) % 4], c[i], z0, z1, mat, G, W, skala=skala, zbaz=0, kolizja=kol, pok=pok)
        if 'g' not in bez: zb.wielokat(u, pl, z1, gora or mat, G, W, skala=skala, kolizja=kol, pok=pok)
        if 'd' not in bez: zb.wielokat(u, pl, z0, mat, G, W, gora=False, skala=skala, kolizja=kol, pok=pok)
    def _listwa(self, r, k, li, g, W):
        """listwa odbojowa na ścianie, przerwana przy otworach"""
        zb, u = self.zb, self.u; z0, z1 = r.z0+li['z'][0], r.z0+li['z'][1]; t = li['gr']; wol = [(0.0, k.L)]
        for q in k.otwory:
            if q[3] > z0 and q[2] < z1: wol = [(a, b) for x, y in wol for a, b in ((x, min(y, q[0]-.07)), (max(x, q[1]+.07), y)) if b-a > .25]
        for a, b in wol:
            A, B = k.p(a), k.p(b); A2, B2 = A+k.n*t, B+k.n*t; m = li['mat']
            zb.sciana(u, A2, B2, z0, z1, m, g, W, skala=(1, 1), pok=r.id, kolizja=False); q = orient(Polygon([A, B, B2, A2]), 1.0)
            zb.wielokat(u, q, z1, m, g, W, pok=r.id, kolizja=False); zb.wielokat(u, q, z0, m, g, W, gora=False, pok=r.id, kolizja=False)
            zb.sciana(u, A, A2, z0, z1, m, g, W, pok=r.id, kolizja=False); zb.sciana(u, B2, B, z0, z1, m, g, W, pok=r.id, kolizja=False)
    def _lamperia(self, r, k, la, strona, g, W, s0):
        """ściana malowana na wysokość liczoną od podłogi, biegu i spocznika: la = {mat (albo lista), wys, linie: {strona: [[[współrzędna, H], ...], ...]}}, linie od najniższej"""
        i = int(abs(k.d[1]) > .5); otw = unary_union([box(q[0], q[2], q[1], q[3]) for q in k.otwory]); F = []
        for l in la['linie'][strona]: S, Z = np.array(sorted(((c-k.a[i])/k.d[i], z) for c, z in l), float).T; F.append((S, Z))
        for j, (S, Z) in enumerate(F):
            f = lambda s, S=S, Z=Z: np.interp(s, S, Z); gora = (lambda s, q=F[j+1]: min(r.z1, float(np.interp(s, *q)))) if j+1 < len(F) else lambda s: r.z1; dol = (lambda s: r.z0) if j == 0 else lambda s, f=f: float(f(s))
            pk = [0., *sorted({round(float(s), 4) for q in F[j:j+2] for s in q[0] if .01 < s < k.L-.01}), k.L]; m = la['mat'] if isinstance(la['mat'], str) else la['mat'][j]
            for s, t in zip(pk, pk[1:]):
                po = Polygon([(s, dol(s)), (t, dol(t)), (t, gora(t)), (s, gora(s))]).buffer(0).difference(otw)
                self.zb.sciana_pole(self.u, k.a, k.b, po, m, g, W, lambda x, z, f=f: ((s0+x)/2.4, (z-f(x))/la['wys']), pok=r.id)
    def _deska(self, r, q, g, W):
        """deska ochronna wzdłuż łamanej na ścianie: {strona, linia: [[współrzędna, H osi], ...], h, gr, mat, wyciecia: [[od, do, H]], gdzie: [c0, c1]}; wycięcie sięga od H w górę, gdzie wybiera ścianę po drugiej współrzędnej; z kilku takich ścian tę, przed którą leży środek linii"""
        zb, u = self.zb, self.u; n = np.array(STRONY[q['strona']], float); i = 1 if n[0] else 0; h = q['h']/2; t = q.get('gr', .025); m = q.get('mat', 'drewno_listwa')
        k = max((k for k in r.kraw if -(k.n @ n) > .97 and ('gdzie' not in q or q['gdzie'][0] <= k.a[1-i] <= q['gdzie'][1])), key=lambda k: (0 <= (np.mean([c for c, _ in q['linia']])-k.a[i])/k.d[i] <= k.L, k.L)); s_ = lambda c: (c-k.a[i])/k.d[i]; sk = self.style['materialy'].get(m, {}).get('skala', (1, 1))
        P = np.array(sorted((s_(c), z) for c, z in q['linia']), float); D = np.diff(P, axis=0); D /= np.hypot(*D.T)[:, None]; N = np.stack([-D[:, 1], D[:, 0]], 1)
        M = [N[0]*h] + [(a+b)/(1+a @ b)*h for a, b in zip(N, N[1:])] + [N[-1]*h]      # zacięcia na załamaniach
        wyc = unary_union([box(min(s_(w[0]), s_(w[1])), w[2], max(s_(w[0]), s_(w[1])), w[2]+9) for w in q.get('wyciecia', [])]); a, b = k.a+k.n*t, k.b+k.n*t; cale = []
        for j, d in enumerate(D):                                      # lico: kawałek na każdy odcinek, słoje wzdłuż deski
            po = Polygon([P[j]-M[j], P[j+1]-M[j+1], P[j+1]+M[j+1], P[j]+M[j]]); cale.append(po.buffer(1e-4)); p0 = P[j]
            zb.sciana_pole(u, a, b, po.difference(wyc), m, g, W, lambda s, z, d=d, p0=p0: (((s-p0[0])*d[0]+(z-p0[1])*d[1])/sk[0], ((z-p0[1])*d[0]-(s-p0[0])*d[1])/sk[1]), pok=r.id, kolizja=False)
        po = unary_union(cale).difference(wyc).simplify(5e-4)
        for po in getattr(po, 'geoms', [po]):                          # krawędzie
            c = list(orient(po, 1.0).exterior.coords)
            for (s0, z0), (s1, z1) in zip(c, c[1:]):
                w = np.array([u.gl(k.p(s0)+k.n*t, z0), u.gl(k.p(s0), z0), u.gl(k.p(s1), z1), u.gl(k.p(s1)+k.n*t, z1)]); zew = u.kier(k.d)*(z1-z0) - np.array([0, s1-s0, 0])
                zb.czworokat(w if np.cross(w[1]-w[0], w[2]-w[0]) @ zew > 0 else w[::-1], m, g, W, pok=r.id, kolizja=False)
    def buduj_okna(self):
        """glify, ramy, parapety; zewnętrzne 12 cm w materiale elewacji"""
        zb, u = self.zb, self.u; el = self.opis.get('mat_elewacji', 'elewacja'); G = self.kod + '_bryla'
        for o in self.okna:
            a, b, z0, z1, e = o['a'], o['b'], o['z0'], o['z1'], o['e']; cof = o['d'].get('cof', 0.12); W = o['d'].get('warstwa', 'pomiar'); el = o['d'].get('mat', self.opis.get('mat_elewacji', 'elewacja'))
            ai, bi = a + e.n * cof, b + e.n * cof
            # zewnętrzny pas glifu
            zb.sciana(u, ai, a, z0, z1, el, G, W); zb.sciana(u, b, bi, z0, z1, el, G, W)
            q = orient(Polygon([a, b, bi, ai]), 1.0)
            zb.wielokat(u, q, z1, el, G, W, gora=False); zb.wielokat(u, q, z0, o['d'].get('mat_progu', 'blacha_parapet'), G, W, skala=self.style['materialy'].get(o['d'].get('mat_progu'), {}).get('skala', (1, 1)))
            if o.get('czesci'): self._glify(o, cof)
            if o['k'] is not None and np.hypot(*(o['a2']-ai)) > .004:          # ściana w linii ramy nie ma glifu
                r = o['k'].wl; g = r.kond['grupa']; a2, b2 = o['a2'], o['b2']; m = 'tynk_bialy'
                zb.sciana(u, a2, ai, z0, z1, m, g, W, pok=r.id); zb.sciana(u, bi, b2, z0, z1, m, g, W, pok=r.id)
                q = orient(Polygon([ai, bi, b2, a2]), 1.0)
                zb.wielokat(u, q, z1, m, g, W, gora=False, pok=r.id)
                zb.wielokat(u, q, z0, 'parapet_wewn' if z0 > r.z0 + 0.1 else self.styl(r.styl)['posadzka'], g, W, pok=r.id)
            o['srodek'] = (ai + bi) / 2
            if o['d'].get('ukryte'): continue
            kat = math.degrees(math.atan2(e.d[1], e.d[0]))   # rama patrzy na zewnątrz (prawa strona a->b)
            dod = {'z0': z0} if 'zh' in OKNA.get(o['d'].get('typ'), {}) else {}
            zb.element('okno', u, (ai + bi) / 2, z0, kat, W, G, w=round(float(o['w']), 3), h=round(z1 - z0, 3), uklad=o['d'].get('typ', '3x2'), slepe=o['k'] is None and not o.get('czesci'), **dod)
    def _glify(self, o, cof):
        """przeszklenie przez kilka pomieszczeń: glify tam, gdzie kończy się otwór, posadzka i sufit do samej szyby, czoła stropów za szkłem"""
        zb, u = self.zb, self.u; e = o['e']; W = o['d'].get('warstwa', 'pomiar'); P = [box(c['t'][0], c['z'][0], c['t'][1], c['z'][1]) for c in o['czesci']]
        for i, c in enumerate(o['czesci']):
            r = c['r']; g = r.kond['grupa']; (t0, t1), (z0, z1) = c['t'], c['z']; m = o['d'].get('mat_glifu', 'tynk_bialy'); obok = unary_union([q.buffer(.03, join_style=2) for j, q in enumerate(P) if j != i])
            f = lambda t: e.p(t)+e.n*cof; w = lambda t: e.p(t)+e.n*c['v']
            wolne = lambda a, b: [q.coords for q in (lambda x: getattr(x, 'geoms', [x]))(LineString([a, b]).difference(obok)) if q.length > .02]
            for q in wolne((t0-.004, z0), (t0-.004, z1)): h = sorted((q[0][1], q[-1][1])); zb.sciana(u, w(t0), f(t0), *h, m, g, W, pok=r.id)
            for q in wolne((t1+.004, z0), (t1+.004, z1)): h = sorted((q[0][1], q[-1][1])); zb.sciana(u, f(t1), w(t1), *h, m, g, W, pok=r.id)
            for z, gora in ((z1, False), (z0, True)):
                for q in wolne((t0, z+(-.004 if gora else .004)), (t1, z+(-.004 if gora else .004))):
                    a, b = sorted((q[0][0], q[-1][0])); st = self.styl(r.styl); na = z <= r.z0+.02
                    zb.wielokat(u, orient(Polygon([f(a), f(b), w(b), w(a)]), 1.0), z, (m if not gora else st['posadzka'] if na else o['d'].get('mat_parapetu', 'parapet_wewn')), g, W, gora=gora, skala=st['skala_posadzki'] if gora and na else (1, 1), pok=r.id)
        reszta = box(o['t'][0], o['z0'], o['t'][1], o['z1']).difference(unary_union([q.buffer(.002, join_style=2) for q in P])); gl = cof+.05
        zb.sciana_pole(u, e.b+e.n*gl, e.a+e.n*gl, _odbij(reszta, e.L), o['d'].get('mat_stropu', 'tynk_bialy'), self.kod+'_bryla', W, lambda s, z: (s, z))
    def buduj_strefy(self, opis):
        """elewacja i dachy z kilku stref: mury {strona, od, do, z, mat, gdzie, gora}, sciany {a, b, z|gora, mat}, dachy {obrys, z|[z0, z1] wzdłuż os, mat}"""
        zb, u = self.zb, self.u; G = self.kod + '_bryla'
        for q in opis.get('mury', []):
            n = np.array(STRONY[q['strona']], float); i = 1 if n[0] else 0
            for e in self.el:
                if -(e.n @ n) < .9 or ('gdzie' in q and not q['gdzie'][0] <= e.a[1-i] <= q['gdzie'][1]): continue
                lo, hi = sorted((e.a[i], e.b[i])); lo, hi = max(lo, q.get('od', lo)), min(hi, q.get('do', hi))
                if hi-lo < .01: continue
                t0, t1 = sorted((c - e.a[i])/e.d[i] for c in (lo, hi)); otw = [(t1-o[1], t1-o[0], o[2], o[3]) for o in e.otwory]
                if 'gora' in q:                          # górna krawędź łamana wzdłuż ściany: [[współrzędna, z], ...]
                    X, Zz = np.array(q['gora'], float).T; pk = sorted({round(c, 4) for c in (lo, hi, *[c for c in X if lo+.02 < c < hi-.02])}); gr = sorted((t1-(c-e.a[i])/e.d[i], float(np.interp(c, X, Zz))) for c in pk)
                    zb.sciana_profil(u, e.p(t1), e.p(t0), q['z'][0], gr, q['mat'], G, q.get('warstwa', 'pomiar'), otw, s0=e.L-t1, zbaz=0.0); continue
                zb.sciana(u, e.p(t1), e.p(t0), *q['z'], q['mat'], G, q.get('warstwa', 'pomiar'), otw, s0=e.L-t1, zbaz=0.0)
        for q in opis.get('sciany', []):
            if 'gora' in q: zb.sciana_profil(u, q['a'], q['b'], q['z0'], q['gora'], q['mat'], G, q.get('warstwa', 'pomiar'), zbaz=0.0)
            else: zb.sciana(u, q['a'], q['b'], *q['z'], q['mat'], G, q.get('warstwa', 'pomiar'), zbaz=0.0)
        for q in opis.get('dachy', []):
            x0, y0, x1, y1 = q['obrys']; m = q.get('mat', 'papa'); sk = self.style['materialy'][m].get('skala', [2, 2]); W = q.get('warstwa', 'pomiar')
            if isinstance(q['z'], list):
                za, zc = q['z']; H = lambda x, y: za+(zc-za)*((x-x0)/(x1-x0) if q.get('os') == 'x' else (y-y0)/(y1-y0)); p = [u.gl(np.array(c, float), H(*c)) for c in ((x0, y0), (x1, y0), (x1, y1), (x0, y1))]
                zb.czworokat(p, m, G, W, skala=sk)
                if q.get('spod'): zb.czworokat(p[::-1], q['spod'], G, W, skala=sk)
            else: zb.wielokat(u, box(x0, y0, x1, y1), q['z'], m, G, W, skala=sk)
    def buduj_elewacje(self, dach=True, pomin=(), dziury=()):
        zb, u = self.zb, self.u; G = self.kod + '_bryla'; O = self.opis; el = O.get('mat_elewacji', 'elewacja'); s0 = 0.0
        for i, e in enumerate(self.el):
            L = e.L
            zakr = pomin.get(i, []) if isinstance(pomin, dict) else []
            otw = [(L - q[1], L - q[0], q[2], q[3]) for q in e.otwory] + [(L - q[1], L - q[0], q[2], q[3]) for q in zakr]
            zb.sciana(u, e.b, e.a, O['grunt'], O['attyka'], el, G, 'pomiar', otw, skala=(1, 1), s0=s0, zbaz=0.0); s0 += L
        if dach:
            wn = self.obrys.buffer(-O.get('attyka_szer', 0.3), join_style=2)
            zb.wielokat(u, self.obrys.difference(wn), O['attyka'], 'blacha_attyka', G, 'pomiar')
            d = wn.difference(unary_union([box(*q) for q in dziury]))              # dziury: pod wyższymi bryłami dachu
            for d in getattr(d, 'geoms', [d]): zb.wielokat(u, d, O['dach'], O.get('mat_dachu', 'papa'), G, 'pomiar')
            c = list(orient(wn, 1.0).exterior.coords)
            for i in range(len(c)-1): zb.sciana(u, c[i], c[i+1], O['dach'], O['attyka'], 'papa', G, 'pomiar')
