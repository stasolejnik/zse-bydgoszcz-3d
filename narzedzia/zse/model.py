"""Składa model z plików w dane/: architektura, drzwi, okna, schody, instalacje i wyposażenie."""
import glob, math, os
import numpy as np
from shapely.geometry import box, Polygon, Point
from shapely.geometry.polygon import orient
from .rdzen import Zbior, wczytaj, sciezka
from .budynek import Czesc, Pokoj, lico, jest_kor
from .schody import buduj_schody

def kat_frontu(n): return math.degrees(math.atan2(n[0], -n[1]))

def drzwi(cz):
    zb, u = cz.zb, cz.u
    for i, d in enumerate(cz.drzwi):
        a, b, k1, k2, z0, z1 = d['_rama']; w = float(np.hypot(*(b-a))); h = z1-z0; typ = d.get('typ', 'sosnowe'); W = d.get('warstwa', 'umowne'); s = (a+b)/2
        if k2 is None: f, n, gl, zl = s, k1.n, 0.0, .025
        else: k, p, zl = lico(d); f = k.p(k.s(s)); n = k.n if isinstance(k.wl, Pokoj) else -k.n; gl = abs(p.v(f))
        kond = (k1.wl if isinstance(k1.wl, Pokoj) else k2.wl).kond; G = kond['grupa']; pok = k1.wl.id if isinstance(k1.wl, Pokoj) else k2.wl.id; kat = kat_frontu(n); d['_z'] = z0
        if typ == 'przelot': continue
        ident = d.get('id') or f"{G}_{round(float(f[0]*10))}_{round(float(f[1]*10))}"
        d.get('_w_oknie') or zb.element('oscieznica', u, f, z0, kat, W, G, pok, w=round(w, 3), h=round(h, 3), gl=round(max(gl, .03), 3), typ=typ, z=zl, **({'tyl': d['tyl']} if d.get('tyl') else {}))
        th = np.radians(kat); ex = np.array([math.cos(th), math.sin(th)]); ns = d.get('skrzydla', 1); sw = round((w-.06)/ns, 3); hh = round(h-.035, 3); et = d.get('etykieta')
        for j in range(ns):
            lewe = (j == 0) if ns > 1 else d.get('zawias', 'l') == 'l'; x = -w/2+.03 if lewe else w/2-.03; p = f + ex*x + n*zl
            ruch = {'przesun': round(-sw*.92 if lewe else sw*.92, 3)} if typ == 'automatyczne' else {'obrot': -95 if lewe else 95}
            e = zb.element('skrzydlo', u, p, z0, kat, W, G, pok, w=sw, h=hh, typ=typ, szyld=et if j == ns-1 else None, lewe=lewe, **({'tyl': d['tyl']} if d.get('tyl') else {})); e['nazwa'] = f'drzwi|{ident}|{j}'
            if not d.get('slepe') and k2 is not None: e['extras'] = ruch
        zb.drzwi.append(dict(id=ident, grupa=G, poz=u.gl(f, z0), n=u.kier(n), w=w, etykieta=et or '', slepe=bool(d.get('slepe') or k2 is None)))

def przy_oknach(cz):
    """parapety, grzejniki i zasłony wg stylu pomieszczenia"""
    zb, u = cz.zb, cz.u
    for o in cz.okna:
        if o['k'] is None: continue
        r = o['k'].wl; st = cz.styl(r.styl); d = o['d']; k = o['k']; s = (o['a2']+o['b2'])/2; kat = kat_frontu(k.n); G = r.kond['grupa']; W = r.warstwa; hp = o['z0']-r.z0
        if d.get('typ', '').startswith(('szklana', 'fasada')) or 'klatka' in r.styl or r.styl.startswith('hala_plyta'): continue
        if hp > .3: zb.element('parapet', u, s, o['z0'], kat, W, G, r.id, w=round(o['w']+.12, 2))
        if .65 < hp < 1.6 and not r.dane.get('bez_grzejnikow') and st.get('grzejnik', 'zeliwny'):
            zb.element('grzejnik', u, s+k.d*st.get('grzejnik_dx', 0), r.z0+st.get('grzejnik_na', 0), kat, W, G, r.id, w=st.get('grzejnik_w', 1.5) if o['w'] > 2 else .9, h=st.get('grzejnik_h', .55) if hp > .8 else .4, typ=st.get('grzejnik', 'zeliwny'), kol=st.get('kolor_grzejnika', 'zeliwo'))
        st['zaslony'] = r.dane.get('zaslony', st.get('zaslony'))
        if st.get('zaslony') and hp > .3 and o['z1']-r.z0 > 1.8: zb.element('zaslona', u, s, r.z0, kat, W, G, r.id, w=round(o['w'], 2), h=round(min(o['z1']-r.z0+.08, r.z1-r.z0-.05), 2), typ=st['zaslony'], dol=round(max(.05, hp+.02 if st['zaslony'].startswith(('zaluzje', 'wertikale', 'rolety')) else .12), 2))

def prostokaty(poly, bok=1.2):
    """obrys o prostych kątach pocięty na prostokąty, od największego"""
    w = []; xs, ys = (sorted({round(float(v), 3) for v in q}) for q in zip(*poly.exterior.coords))
    while True:
        L = [q for i, a in enumerate(xs) for b in xs[i+1:] if b-a >= bok for j, c in enumerate(ys) for d in ys[j+1:] if d-c >= bok if (q := box(a, c, b, d)).difference(poly).area < .01]
        if not L: return w
        q = max(L, key=lambda q: q.area); w.append(q); poly = poly.difference(q.buffer(.001))
def lampy(cz):
    zb, u = cz.zb, cz.u
    MOC = {'raster': 1.0, 'raster_poprzeczne': 1.0, 'led60': 1.0, 'kaseton_raster': .9, 'swietlowka': .8, 'liniowe': .9, 'kule': .9, 'kule_biale': 1.1, 'oczka': .22, 'plafon': .5, 'arena': 6.0, 'naswietlacz': 1.7}
    for r in cz.pokoje:
        st = cz.styl(r.styl); typ = r.dane.get('lampy_typ', st.get('lampy')); lista = r.dane.get('lampy')
        if not typ and not lista: continue
        x0, y0, x1, y1 = r.poly.bounds; G = r.kond['grupa']; dl = (x1-x0) >= (y1-y0)
        if lista is None:                                              # siatka co ok. 2,4–3 m w każdym prostokącie obrysu
            lista = []; pr = [r.poly] if r.poly.area > .82*(x1-x0)*(y1-y0) else prostokaty(r.poly) if len(r.dane['obrys']) > 2 else [box(*r.dane['obrys'][0], *r.dane['obrys'][1])] + [box(min(w[0], w[2]), min(w[1], w[3]), max(w[0], w[2]), max(w[1], w[3])) for w in r.dane.get('wneki', []) if abs(w[2]-w[0]) > 1.2 and abs(w[3]-w[1]) > 1.2]
            zaj = []
            for q in pr:
                a0, b0, a1, b1 = q.bounds; kx, ky = {'raster': (2.6, 2.6), 'raster_poprzeczne': (2.6, 3.0), 'led60': (2.4, 3.0), 'kaseton_raster': (2.4, 2.4), 'liniowe': (2.4, 2.4), 'oczka': (1.6, 1.6), 'swietlowka': (2.6, 2.8), 'kule': (2.6, 2.6), 'kule_biale': (2.7, 3.2), 'plafon': (3, 3)}.get(typ, (2.6, 2.6))
                if (a1-a0) > (b1-b0) and typ == 'raster_poprzeczne': kx, ky = ky, kx
                nx, ny = max(1, round((a1-a0)/kx)), max(1, round((b1-b0)/ky))
                for i in range(nx):
                    for j in range(ny):
                        p = (a0+(i+.5)*(a1-a0)/nx, b0+(j+.5)*(b1-b0)/ny)
                        if r.poly.contains(Point(p).buffer(.25)) and all(math.dist(p, z) > 1.2 for z in zaj) and not any(q2[0]-.2 < p[0] < q2[2]+.2 and q2[1]-.2 < p[1] < q2[3]+.2 for q2 in r.dane.get('sufit_dziury', [])): lista.append(p); zaj.append(p)
        typ_sali = typ
        for p in lista:                                                # wpis może mieć własny obrót i rodzaj oprawy: [x, y, obrót, rodzaj]
            wl = list(p[2:]); p = p[:2]; typ = wl[1] if len(wl) > 1 else typ_sali; q = pr[0].bounds if r.dane.get('lampy') is None and len(pr) > 1 and pr[0].contains(Point(p)) else next((z.bounds for z in (pr if r.dane.get('lampy') is None else [r.poly]) if z.contains(Point(p))), r.poly.bounds); dlx = (q[2]-q[0]) >= (q[3]-q[1])
            obr = (90 if dlx else 0) if typ == 'raster_poprzeczne' else (0 if dlx else 90); obr = wl[0] if wl and wl[0] is not None else r.dane.get('lampy_obrot', obr)
            h = r.z1+next((q['h'] for q in r.dane.get('sufit_wneki', []) if q['obrys'][0] < p[0] < q['obrys'][2] and q['obrys'][1] < p[1] < q['obrys'][3]), 0); w = {'raster': 1.24, 'raster_poprzeczne': 1.24, 'swietlowka': 1.25, 'liniowe': 1.25}.get(typ, .6); gl = {'raster': .3, 'raster_poprzeczne': .3, 'swietlowka': .12, 'liniowe': .1}.get(typ, .6)
            zb.element('lampa', u, p, h, obr, r.warstwa, G, r.id, typ=typ, **({'w': 1.24} if typ in ('raster', 'raster_poprzeczne', 'swietlowka', 'liniowe') else {}), **({'zwis': r.dane['lampy_zwis']} if r.dane.get('lampy_zwis') else {}))
            zb.lampy.append(dict(poz=u.gl(np.array(p, float), h-r.dane.get('lampy_zwis', 0)-(.7 if typ == 'kule' else .5 if typ == 'kule_biale' else .2 if typ == 'arena' else .1)), kat=math.radians(obr+u.kat), w=w, gl=gl, moc=MOC.get(typ, 1)*r.dane.get('lampy_moc', 1), grupa=G))

def detale(cz, el):
    """pilastry, pasy, bryły i daszki z pliku elewacji"""
    zb, u = cz.zb, cz.u; G = cz.kod+'_bryla'
    def bryla(x0, y0, x1, y1, z0, z1, mat, W='pomiar', bez='', dach=None, skala=(1, 1), kol=True): cz.bryla(x0, y0, x1, y1, z0, z1, mat, G, W, bez, dach, skala, kol)
    for b in el.get('bryly', []): bryla(*b['obrys'], *(b['z'] if 'z' in b else (b['z0'], b['z1'])), b.get('mat', 'elewacja'), b.get('warstwa', 'pomiar'), b.get('bez', ''), b.get('dach'))
    for p in el.get('pilastry', []):
        n = {'E': (1, 0), 'W': (-1, 0), 'N': (0, 1), 'S': (0, -1)}[p['strona']]; b = p.get('szer', .36)/2; g = p.get('gl', .07); z0, z1 = p['z']
        for c in p['os']:
            kand = [e for e in cz.el if -(e.n @ np.array(n, float)) > .97 and -.05 < (c-e.a[1 if n[0] else 0])/e.d[1 if n[0] else 0] < e.L+.05]
            if not kand: continue
            e = max(kand, key=lambda e: e.p((c-e.a[1 if n[0] else 0])/e.d[1 if n[0] else 0]) @ np.array(n, float)); q = e.p((c-e.a[1 if n[0] else 0])/e.d[1 if n[0] else 0])
            r = (q[0], c-b, q[0]+n[0]*g, c+b) if n[0] else (c-b, q[1], c+b, q[1]+n[1]*g)
            bryla(min(r[0], r[2]), min(r[1], r[3]), max(r[0], r[2]), max(r[1], r[3]), z0, z1, p.get('mat', 'el_pilaster'), 'zdjecia', {'E': 'W', 'W': 'E', 'N': 'S', 'S': 'N'}[p['strona']]+'d', kol=False)
    for p in el.get('pasy', []):                                       # poziome pasy (cokół, gzyms): {strona, od, do, z, gl, mat}
        n = {'E': (1, 0), 'W': (-1, 0), 'N': (0, 1), 'S': (0, -1)}[p['strona']]; i = 1 if n[0] else 0
        for e in cz.el:
            if -(e.n @ np.array(n, float)) < .97: continue
            a, b = sorted((e.a[i], e.b[i])); a, b = max(a, p.get('od', -99)), min(b, p.get('do', 999))
            if b-a < .05: continue
            q = e.a[1-i]; g = p.get('gl', .05); r = (q, a, q+n[0]*g, b) if n[0] else (a, q, b, q+n[1]*g)
            bryla(min(r[0], r[2]), min(r[1], r[3]), max(r[0], r[2]), max(r[1], r[3]), *p['z'], p['mat'], 'zdjecia', {'E': 'W', 'W': 'E', 'N': 'S', 'S': 'N'}[p['strona']], kol=False)

    for w in el.get('wyposazenie', []):                                # elementy na zewnątrz: {typ, p, h_ (rzędna H), obrot, ...}
        w = dict(w); typ = w.pop('typ'); p = np.array(w.pop('p'), float); ob = w.pop('obrot', 0); h = w.pop('h_'); W = w.pop('warstwa', 'zdjecia'); w.pop('uwaga', None)
        if 'rodzaj' in w: w['typ'] = w.pop('rodzaj')
        zb.element(typ, u, p, h, ob, W, G, None, **w)

def wyposaz(cz):
    """lista „wyposazenie” w pomieszczeniach: {typ, p, obrot, h, …parametry} oraz siatki {siatka:[nx,ny,dx,dy]}"""
    zb, u = cz.zb, cz.u
    for r in cz.pokoje:
        for w in r.dane.get('wyposazenie', []):
            w = dict(w); typ = w.pop('typ'); p = np.array(w.pop('p'), float); ob = w.pop('obrot', 0); h = w.pop('h_', None); h = r.z0 + w.pop('na', 0) if h is None else h; W = w.pop('warstwa', r.warstwa); sia = w.pop('siatka', None); w.pop('uwaga', None)
            if 'rodzaj' in w: w['typ'] = w.pop('rodzaj')          # „typ” to nazwa mebla, „rodzaj” – jego odmiana
            ex = w.pop('extras', None); nz = w.pop('nazwa', None)
            if sia is None:
                e = zb.element(typ, u, p, h, ob, W, r.kond['grupa'], r.id, **w)
                if ex: e['extras'] = ex
                if nz: e['nazwa'] = nz
            else:
                nx, ny, dx, dy = sia
                for i in range(nx):
                    for j in range(ny): zb.element(typ, u, p + np.array([i*dx, j*dy]), h, ob, W, r.kond['grupa'], r.id, **w)

GOTOWE = 'ABCDEFG'
def zbuduj(czesci=GOTOWE, gadaj=True):
    style = wczytaj('dane', 'style.json'); zb = Zbior(); zb.czesci = {}
    for kod in czesci:
        cz = Czesc(kod, zb, style); zb.czesci[kod] = cz; el = {}
        for f in sorted(glob.glob(sciezka('dane', kod, '*.json'))):
            k = wczytaj(f)
            if 'kondygnacja' in k: cz.dodaj_kondygnacje(k)
            elif 'okna' in k: el = k
        for k in cz.kond:
            for d in k.get('przejscia', []): cz.przejscie(d, k)
            for d in k.get('drzwi', []): cz.przejscie(d, k, drzwi=True)
        for o in el.get('okna', []): cz.okno(o)
        for d in el.get('otwory', []): pass
        cz.buduj_wnetrza(); cz.buduj_okna(); (cz.buduj_strefy(el) if 'mury' in el else cz.buduj_elewacje(dach=el.get('dach', True), dziury=el.get('dach_dziury', ()))); detale(cz, el); cz.wytnij = el.get('teren_wytnij', [])
        for k in cz.kond: buduj_schody(cz, k)
        drzwi(cz); przy_oknach(cz); lampy(cz); wyposaz(cz)
    if gadaj:
        for x in zb.uwagi: print('  uwaga:', x)
        print(f'płaty {len(zb.platy)}, elementy {len(zb.elementy)}, pomieszczenia {len(zb.pomieszczenia)}, drzwi {len(zb.drzwi)}, lampy {len(zb.lampy)}, pole {sum(p.pole() for p in zb.platy):.0f} m2')
    return zb
