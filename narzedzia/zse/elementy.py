"""Elementy budowlane: okna, drzwi, ościeżnice, grzejniki, lampy, zasłony, balustrady.
Każda funkcja zwraca Siatkę w układzie elementu (x w prawo, y w górę, z do przodu)."""
import math
import numpy as np
from .siatka import Siatka
from .szyldy import SZYLDY

REJESTR = {}
def element(nazwa):
    def d(f): REJESTR[nazwa] = f; return f
    return d

# ------------------------------------------------------------------ OKNA
OKNA = {  # kolumny i rzędy (od dołu) jako udziały, kolor ram
 'szkolne': dict(k=[.40, .40, .20], r=[.20, .56, .24]), 'szkolne_w': dict(k=[.20, .40, .40], r=[.22, .54, .24]), 'szkolne2': dict(k=[.20, .40, .40], r=[.70, .30]), '3x2': dict(k=[1, 1, 1], r=[.52, .48], g=.135), '2x2': dict(k=[1, 1], r=[.62, .38]), '1x2': dict(k=[1], r=[.68, .32]),
 'tele': dict(k=[1, 1], r=[.71, .29]), 'szczyt': dict(k=[1, 1], r=[.22, .78]), 'piwniczne': dict(k=[1, 1], r=[1]), 'sala_gim': dict(k=[1, 1], r=[.25, .25, .25, .25], kol='#aeaba2'),
 'fasada3': dict(k=[1, 1, 1], r=[.40, .38, .22], kol='#4b3529', g=.06), 'fasada6': dict(k=[1]*6, r=[.40, .38, .22], kol='#4b3529', g=.06),
 'szklana_klatka': dict(k=[1]*4, zh=[39.1, 40.72, 42.15, 44.17, 45.65, 47.72, 49.12], kol='#3b434c|0.4', slup=(.10, .27), rygiel=(.055, .15)),      # rzędy z LiDAR, słupy z panoramy 07 i kadrów 67–68 s
 'szklana_glowna': dict(k=[1]*4, zh=[38.95, 40.45, 42.55, 44.07, 46.15, 47.65], kol='#3a4654|0.4', slup=(.11, .17), rygiel=(.055, .10)),
 'drzwi_oczko': dict(k=[.17, .33, .33, .17], zh=[38.80, 40.10], g=.09, puste=((1, 0), (1, 1), (2, 0), (2, 1))),      # puste: pola (kolumna, rząd), w których stoją skrzydła drzwi
 'drzwi_hol': dict(k=[.30, .80, .80, .30], zh=[38.80, 39.97], g=.09, puste=((1, 0), (1, 1), (2, 0), (2, 1))),
 'szklana_zach': dict(k=[1]*4, zh=[39.15, 39.5, 41.63, 42.65, 43.05, 45.18, 46.13, 46.55, 48.68], kol='#66737f', g=.06),
 'internat': dict(k=[1, 1], r=[.70, .30]), 'internat3': dict(k=[1, 1, 1], r=[.70, .30]), 'internat_szer': dict(k=[1]*6, r=[.70, .30]), 'stolowka': dict(k=[1]*2, r=[.62, .38]),
 'hala_pas': dict(k=[1]*4, r=[1], kol='#26282b', g=.06), 'hala_wys': dict(k=[1, 1], r=[.25, .25, .25, .25], kol='#26282b', g=.06), 'hala_okno': dict(k=[1, 1], r=[.7, .3], kol='#26282b', g=.06), 'hala_witryna': dict(k=[1, 1, 1], r=[.30, .45, .25], kol='#26282b', g=.06),
 '2x2h': dict(k=[1, 1], r=[1, 1], kol='#26282b', g=.07), '1x1h': dict(k=[1], r=[1], kol='#26282b', g=.07), 'wewn_cz': dict(k=[1, 1], r=[1], kol='#26282b', g=.05), 'hala_waski': dict(k=[1], r=[.85, .15], kol='#26282b', g=.05),
 'hala_klatka': dict(k=[1], zh=[38.2, 39.55, 40.35, 41.5, 42.6], kol='#26282b', g=.06), 'hala_szer': dict(k=[1]*6, r=[.80, .20], kol='#26282b', g=.06), 'hala_n': dict(k=[1, 1], zh=[38.0, 39.2, 40.35, 41.5, 42.7, 43.9], kol='#26282b', g=.05), 'hala_4': dict(k=[1, 1], r=[1, 1], kol='#26282b', g=.06), 'lacznik_g': dict(k=[1], r=[.5, .5], kol='#26282b', g=.06),
 'pcv_sciana': dict(panel=.95), 'lacznik': dict(k=[1, 1], r=[.72, .28], kol='#4b3529', g=.07), 'studio_okno': dict(k=[1], r=[1], kol='d:sosna', g=.08), 'pasek3': dict(k=[1, 1, 1], r=[1], kol='#8d9092', g=.05), 'wejscie': dict(k=[1, 1], r=[1]), 'zapl_okno': dict(k=[1, 1, 1], r=[1], kol='#5a3429'),
 'wewn_pas': dict(r=[1], g=.05), 'wewn': dict(k=[1], r=[1]), 'wewn3': dict(k=[1, 1, 1], r=[1])}

def _szyba(s, x0, x1, y0, y1, z, mat='szklo'):
    s.czworokat([(x0, y0, z), (x1, y0, z), (x1, y1, z), (x0, y1, z)], 'szary', mat, uv=[(0, 0), (1, 0), (1, 1), (0, 1)])

def sciana_szklana(w, h, o, z0):
    """wysokie przeszklenie: na zewnątrz szkło z cienkimi stykami, od środka głębokie stalowe słupy i płytsze rygle"""
    s = Siatka(); kol = o['kol']; b, gl = o['slup']; c, gr = o['rygiel']; X0, X1 = -w/2, w/2; n = len(o['k']); xs = [X0+b/2+(w-b)*k/n for k in range(n+1)]; ys = [c/2, *[z-z0 for z in o['zh'] if z0+.2 < z < z0+h-.2], h-c/2]
    for x in xs: s.pudelko(x-b/2, x+b/2, 0, h, -gl, -.024, kol, 'gd'); s.pudelko(max(X0, x-.024), min(X1, x+.024), 0, h, -.012, .008, kol, 'gdt')
    for y in ys:
        s.pudelko(X0, X1, y-.02, y+.02, -.012, .005, kol, 'tlp')
        for a, q in zip(xs, xs[1:]): s.pudelko(a+b/2, q-b/2, y-c/2, y+c/2, -gr, -.024, kol, 'lp')
    _szyba(s, X0, X1, 0, h, -.014); return s

@element('okno')
def okno(w, h, uklad='3x2', slepe=False, z0=None, klamki=True):
    s = Siatka(); o = OKNA.get(uklad, OKNA['3x2']); kol = o.get('kol', 'bialy'); g = o.get('g', .075); d = .07; X0, X1 = -w/2, w/2
    if 'slup' in o: return sciana_szklana(w, h, o, z0)
    pu = o.get('puste', ()); s.pudelko(X0, X0+g, 0, h, -d, 0, kol, 'ld'); s.pudelko(X1-g, X1, 0, h, -d, 0, kol, 'pd'); s.pudelko(X0+g, X1-g, h-g, h, -d, 0, kol, 'lpg'); pu or s.pudelko(X0+g, X1-g, 0, g, -d, 0, kol, 'lpd')
    kk = o.get('k') or [1]*max(1, round(w/.95)); k = np.cumsum([0]+kk)/sum(kk)*(w-g)+X0+g/2
    r = [0]+[z-z0 for z in o['zh'] if z0+.2 < z < z0+h-.2]+[h] if 'zh' in o and z0 is not None else list(np.cumsum([0]+o.get('r', [1]))/sum(o.get('r', [1]))*(h-g)+g/2)
    if 'panel' in o: r = [0, o['panel']]+([2.1] if h > 2.4 else [])+[h]; s.pudelko(X0+g, X1-g, g, o['panel'], -.045, -.025, kol, 'lpgd')
    for i, x in enumerate(k[1:-1], 1): s.pudelko(x-g*.6, x+g*.6, max([r[j+1] for j in range(len(r)-1) if (i-1, j) in pu and (i, j) in pu], default=0 if pu else g), h-g, -d, .004, kol, 'gd')
    for j, y in enumerate(r[1:-1], 1):
        for i, (a, b) in enumerate(zip(k[:-1], k[1:])): ((i, j-1) in pu and (i, j) in pu) or s.pudelko(a+g*.5, b-g*.5, y-g*.55, y+g*.55, -d, .002, kol, 'lp')
    if pu:                                                         # osobna szyba w każdym polu bez drzwi, próg pod nią
        for i, (a, b) in enumerate(zip(k[:-1], k[1:])):
            (i, 0) in pu or s.pudelko(a+g*.5, b-g*.5, 0, g, -d, 0, kol, 'lpd'); [(i, j) in pu or _szyba(s, a, b, max(r[j], g*.5), min(r[j+1], h-g*.5), -d*.5) for j in range(len(r)-1)]
        return s
    if klamki and h < 3:                                           # klamki od środka
        for x in k[1:-1:2]: s.pudelko(x-.012, x+.012, h*.35, h*.35+.12, -d-.035, -d-.012, kol, '')
    _szyba(s, X0+g*.5, X1-g*.5, o.get('panel', g*.5), h-g*.5, -d*.5, 'szklo_slepe' if slepe else 'szklo')
    return s

# ------------------------------------------------------------------ DRZWI
DRZWI = {'sosnowe': ('d:sosna', '#d9c9a0'), 'zolte': ('#e6bb72', '#dfc07e'), 'kremowe': ('#e9dcc0', '#cfc3a8'), 'zielone': ('#5f9168', '#5f9168'), 'brazowe': ('#a8683c|0.5', '#7a4a30|0.5'), 'mahon': ('d:mahon', '#5a2c1f'), 'wc': ('#e2c878|0.5', '#6b3b26|0.5'), 'biale': ('bialy', 'bialy'),
         'szare': ('#8f9498', '#7f8487'), 'ceglaste': ('#7f3b2f', '#6f3429'), 'dab': ('d:dab', '#a98357'),
         'limonkowe': ('#c5c96f|0.5', '#4f7f55|0.5'), 'bukowe': ('#a9714d|0.5', '#8d5a3d|0.5'), 'rozowobrazowe': ('#8a5f52|0.5', '#6f4a40|0.5'), 'jasnozielone': ('#dfe8cf|0.5', '#c6d3b4|0.5')}

@element('oscieznica')
def oscieznica(w, h, gl, typ='sosnowe', z=0.0, tyl=None):
    """opaska z obu stron muru i futryna; światło w×h, mur od z=-gl do z=0; tyl = typ (kolor) od strony sali"""
    s = Siatka(); kol = DRZWI.get(typ, ('bialy', 'bialy'))[1]; o = .07; t = .018; kt = DRZWI[tyl][1] if tyl else None
    if typ == 'przeszklone_czarne': kol = '#26282b'
    for zz, b in ((0, 't'), (-gl-t, 'f')):
        q = kt if kt and zz < 0 else kol; s.pudelko(-w/2-o, -w/2, 0, h+o, zz, zz+t, q, b+'d'); s.pudelko(w/2, w/2+o, 0, h+o, zz, zz+t, q, b+'d'); s.pudelko(-w/2, w/2, h, h+o, zz, zz+t, q, b+'lp')
    for x, b in ((-w/2, 'l'), (w/2-.03, 'p')): s.pudelko(x, x+.03, 0, h, z-.06, z+.03, kol, b+'dg')
    s.pudelko(-w/2+.03, w/2-.03, h-.03, h, z-.06, z+.03, kol, 'g'); return s

@element('skrzydlo')
def skrzydlo(w, h, typ='sosnowe', szyld=None, lewe=True, tyl=None):
    """skrzydło z osią w x=0; rozciąga się w stronę +x (lewe) lub -x; tyl = wygląd od strony sali"""
    s = Siatka(); q = 1 if lewe else -1; gr = .042; X = lambda a, b: (min(q*a, q*b), max(q*a, q*b)); P = lambda a, b, y0, y1, z0, z1, k, bez='': s.pudelko(*X(a, b), y0, y1, z0, z1, k, bez)
    if typ != 'automatyczne':                                     # przylga: listwa na obwodzie zakrywa szczelinę między skrzydłem a ościeżnicą
        kol = 'bialy' if typ.startswith('pcv') else '#26282b' if typ == 'przeszklone_czarne' else DRZWI[typ][0]
        for a, b, y0, y1 in ((-.014, .02, .002, h+.014), (w-.02, w+.014, .002, h+.014), (.02, w-.02, h-.02, h+.014), (.02, w-.02, .002, .03)): P(a, b, y0, y1, -.013, .018, kol)
    if typ in ('pcv_przeszklone', 'pcv_szklone', 'pcv_dzielone', 'przeszklone_czarne', 'automatyczne'):
        kol = 'bialy' if typ != 'przeszklone_czarne' else '#26282b'; f = .10; g2 = gr/2
        P(0, f, 0, h, -g2, g2, kol); P(w-f, w, 0, h, -g2, g2, kol); P(f, w-f, h-f, h, -g2, g2, kol, 'lp'); P(f, w-f, 0, .12, -g2, g2, kol, 'lp'); a, b = X(f, w-f)
        if typ == 'pcv_dzielone': P(f, w-f, .87, .97, -g2, g2, kol, 'lp')
        if typ == 'pcv_przeszklone': P(f, w-f, .12, .95, -.012, .012, kol, 'lpgd'); P(f, w-f, .95, 1.03, -g2, g2, kol, 'lp'); _szyba(s, a, b, 1.03, h-f, 0)
        else: _szyba(s, a, b, .12, h-f, 0)
    else:
        kol = DRZWI[typ][0]; plyc = ('sosnowe', 'mahon')
        pas = [t == 'zolte' for t in (typ, tyl or typ)]               # żółte płyty z brązowym pasem od strony klamki i ukośnym u dołu
        if any(pas):
            P(0.004, w-.004, .008, h, 0, gr/2, kol, 'tf'); P(0.004, w-.004, .008, h, -gr/2, 0, DRZWI[tyl or typ][0], 'tf')
            for z, p, k in ((gr/2, pas[0], kol), (-gr/2, pas[1], DRZWI[tyl or typ][0])):
                D, G, B = (w-.004), h, .008; r = [(.004, .13), (w-.175, .252), (w-.084, G), (.004, G)]
                for W_, k_ in ((r, k), ([(.004, B), (D, B), (w-.175, .252), (.004, .13)], '#c4804d'), ([(D, B), (D, G), (w-.084, G), (w-.175, .252)], '#c4804d')) if p else (([(.004, B), (D, B), (D, G), (.004, G)], k),):
                    c = [(q*a, b, z) for a, b in W_]; s.czworokat(c if q*z > 0 else c[::-1], k_)
        elif tyl: P(0.004, w-.004, .008, h, 0, gr/2, kol, 't'); P(0.004, w-.004, .008, h, -gr/2, 0, DRZWI[tyl][0], 'f')
        else: P(0.004, w-.004, .008, h, -gr/2, gr/2, kol)
        if typ in plyc or tyl in plyc:                                # płyciny; górna z łukiem
            r = .11
            for z in [z for z in (1, -1) if (typ if z > 0 or not tyl else tyl) in plyc]:
                kol = DRZWI[typ if z > 0 or not tyl else tyl][0]
                zz = lambda t: (gr/2, gr/2+t) if z > 0 else (-gr/2-t, -gr/2)
                for a, b, y0, y1 in ((0.006, r, .008, h), (w-r, w-.006, .008, h), (r, w-r, .008, .2), (r, w-r, .92, 1.02), (r, w-r, h-.13, h)): P(a, b, y0, y1, *zz(.012), kol, ('t' if z > 0 else 'f')+'d')
                n = 6; xs = np.linspace(r, w-r, n+1)
                for i in range(n):
                    u0, u1 = xs[i], xs[i+1]; f = lambda x: h-.13-.12*(abs((x-w/2)/(w/2-r))**2)
                    A = [(q*u0, f(u0), z*(gr/2+.012)), (q*u1, f(u1), z*(gr/2+.012)), (q*u1, h-.129, z*(gr/2+.012)), (q*u0, h-.129, z*(gr/2+.012))]; s.czworokat(A if q*z > 0 else A[::-1], kol)
                P(r+.07, w-r-.07, .28, .84, *zz(.008), kol, 't' if z > 0 else 'f'); P(r+.07, w-r-.07, 1.10, h-.36, *zz(.008), kol, 't' if z > 0 else 'f')
    if typ != 'automatyczne':
        for z in (1, -1):                                             # klamka z szyldem
            km = '#4a3728|0.4|0.4' if typ in ('sosnowe', 'mahon', 'zolte', 'dab') else 'alu'; x = w-.065; zz = gr/2+.012
            P(x-.02, x+.02, .94, 1.16, z*gr/2, z*(zz+.006), km); s.walec((q*x, 1.06, z*zz), (q*x, 1.06, z*(zz+.045)), .009, km, 6); s.walec((q*x, 1.06, z*(zz+.045)), (q*(x-.11), 1.06, z*(zz+.045)), .009, km, 6)
    if szyld: 
        uv = SZYLDY.tabliczka(szyld); b = .13 if len(szyld) < 5 else .2; s.obraz(q*w/2-b/1.0, q*w/2+b/1.0, 1.58, 1.58+b, gr/2+.016, uv)
    return s

# ------------------------------------------------------------------ OGRZEWANIE, ŚWIATŁO, ZASŁONY
@element('grzejnik')
def grzejnik(w=1.2, h=.6, typ='zeliwny', kol='zeliwo'):
    s = Siatka()
    if typ == 'zeliwny':
        n = max(4, int(w/.06)); x0 = -n*.03
        for i in range(n):
            x = x0+i*.06; 
            for z in (.045, .115): s.pudelko(x+.008, x+.052, .10, .10+h, z-.022, z+.022, kol, '')
        s.pudelko(x0, x0+n*.06, .14, .20, .05, .11, kol, ''); s.pudelko(x0, x0+n*.06, h+.0, h+.06, .05, .11, kol, '')
        for y in (.17, h+.03): s.walec((x0+n*.06, y, .08), (x0+n*.06+.22, y, .08), .013, kol, 6); s.walec((x0-.22, y, .08), (x0, y, .08), .013, kol, 6)
    else:
        s.pudelko(-w/2, w/2, .12, .12+h, .035, .135, 'grzejnik', '')
        for k in range(int(w/.05)): s.pudelko(-w/2+.02+k*.05, -w/2+.045+k*.05, .16, .08+h, .135, .141, '#dedcd6', 'tgd')
        s.walec((w/2-.05, .02, .08), (w/2-.05, .12, .08), .01, 'grzejnik', 6)
    return s

@element('lampa')
def lampa(typ='raster', w=1.2, gl=.3, zwis=0.0):
    """oprawa sufitowa; y=0 to płaszczyzna sufitu, oprawa schodzi w dół; zwis = długość linek"""
    s = Siatka()
    if typ == 'naswietlacz':                                           # reflektor w drucianym koszu na kratownicy
        y = -zwis; s.pudelko(-.17, .17, y+.05, y+.2, -.12, .12, '#6d7168|0.5|0.3'); s.walec((0, y-.04, 0), (0, y+.06, 0), .15, '#8b8e84|0.5', 14, r2=.1); s.walec((0, y-.055, 0), (0, y-.045, 0), .14, 'lampa', 14); s.walec((0, y+.2, 0), (0, y+.42, 0), .02, '#6d7168|0.5', 5)
        for k in range(4): a = k*math.pi/4; c, z = .17*math.cos(a), .17*math.sin(a); s.rura([(-c, y+.02, -z), (-c*.8, y-.13, -z*.8), (0, y-.19, 0), (c*.8, y-.13, z*.8), (c, y+.02, z)], .005, '#4c4f49|0.5', 3)
        return s
    if zwis:
        s.wstaw(lampa(typ, w, gl), 0, -zwis, 0); s.czworokat([(-w/2, -zwis, gl/2), (w/2, -zwis, gl/2), (w/2, -zwis, -gl/2), (-w/2, -zwis, -gl/2)], 'bialy'); [s.walec((x, -zwis, 0), (x, 0, 0), .004, 'alu', 4, denka=(False, False)) for x in (-w*.38, w*.38)]; return s
    if typ in ('raster', 'raster_poprzeczne'):
        s.pudelko(-w/2, w/2, -.085, 0, -gl/2, gl/2, 'bialy', 'gd'); s.czworokat([(-w/2+.02, -.07, -gl/2+.02), (w/2-.02, -.07, -gl/2+.02), (w/2-.02, -.07, gl/2-.02), (-w/2+.02, -.07, gl/2-.02)], 'lampa')
        for k in range(9): x = -w/2+w*(k+.5)/9; s.pudelko(x-.004, x+.004, -.085, -.071, -gl/2+.01, gl/2-.01, 'alu', 'gtf')
        s.pudelko(-w/2, w/2, -.087, -.071, -.012, .012, 'bialy', 'g')
        for z in (-gl/2, gl/2-.014): s.pudelko(-w/2, w/2, -.087, -.084, z, z+.014, 'bialy', 'g')
    elif typ == 'led60': s.pudelko(-.3, .3, -.025, 0, -.3, .3, 'bialy', 'gd'); s.pudelko(-.3, .3, -.027, -.0249, -.3, .3, 'bialy', 'gd'); s.czworokat([(-.28, -.027, -.28), (.28, -.027, -.28), (.28, -.027, .28), (-.28, -.027, .28)], 'lampa'); s.czworokat([(-.3, -.0262, -.3), (.3, -.0262, -.3), (.3, -.0262, .3), (-.3, -.0262, .3)], 'bialy')
    elif typ == 'kaseton_raster':
        s.pudelko(-.3, .3, -.012, 0, -.3, .3, 'bialy', 'gd'); s.czworokat([(-.28, -.006, -.28), (.28, -.006, -.28), (.28, -.006, .28), (-.28, -.006, .28)], 'lampa')
        for k in range(5): a = -.3+.12*(k+.5); s.pudelko(a-.005, a+.005, -.013, -.007, -.28, .28, 'alu', 'gtf'); s.pudelko(-.28, .28, -.013, -.007, a-.005, a+.005, 'alu', 'glp')
        for a, b, c, d in ((-.3, .3, -.3, -.28), (-.3, .3, .28, .3), (-.3, -.28, -.28, .28), (.28, .3, -.28, .28)): s.czworokat([(a, -.013, c), (b, -.013, c), (b, -.013, d), (a, -.013, d)], 'bialy')
    elif typ == 'swietlowka': s.pudelko(-w/2, w/2, -.05, 0, -.06, .06, 'bialy', 'g'); s.walec((-w/2+.02, -.075, 0), (w/2-.02, -.075, 0), .026, 'lampa', 8)
    elif typ == 'liniowe': s.pudelko(-w/2, w/2, -.055, 0, -.05, .05, 'bialy', 'gd'); s.czworokat([(-w/2, -.055, -.05), (w/2, -.055, -.05), (w/2, -.055, .05), (-w/2, -.055, .05)], 'lampa')
    elif typ == 'oczka': s.walec((0, -.012, 0), (0, 0, 0), .11, 'bialy', 14, denka=(False, False)); s.walec((0, -.010, 0), (0, -.009, 0), .10, 'lampa', 14, denka=(True, False))
    elif typ == 'kule':
        s.walec((0, -.55, 0), (0, 0, 0), .012, 'mosiadz', 6); s.kula((0, -.55, 0), .05, 'mosiadz', 8, 5)
        for k in range(5): a = k*2*math.pi/5; x, z = .27*math.cos(a), .27*math.sin(a); s.walec((0, -.55, 0), (x, -.6, z), .009, 'mosiadz', 5); s.kula((x, -.68, z), .075, 'lampa', 10, 6)
    elif typ == 'kule_biale':
        s.walec((0, -.09, 0), (0, 0, 0), .025, 'bialy', 12, r2=.05); s.walec((0, -.42, 0), (0, -.09, 0), .009, 'bialy', 6); s.kula((0, -.43, 0), .05, 'bialy', 8, 5)
        for k in range(4): a = k*math.pi/2+.4; s.kula((.135*math.cos(a), -.5, .135*math.sin(a)), .095, 'lampa', 12, 8)
    elif typ == 'plafon': s.toczone([(.04, -.12), (.13, -.09), (.17, -.03), (.17, 0)], 'lampa', 14); s.walec((0, -.02, 0), (0, 0, 0), .185, 'bialy', 14, denka=(True, False))
    elif typ == 'arena': s.pudelko(-.45, .45, -.16, -.04, -.2, .2, '#d7d8d8', 'd'); s.czworokat([(-.43, -.16, -.18), (.43, -.16, -.18), (.43, -.16, .18), (-.43, -.16, .18)], 'lampa'); [s.walec((x, -.04, 0), (x, .25, 0), .008, 'stal', 5) for x in (-.4, .4)]
    return s

# 0,1 na trzecim miejscu to znak dla przeglądarki, że tkanina przepuszcza światło
ZASLONY = {'bordo': ('#6a2433|0.9|0.1', None), 'granat': ('#28385e|0.9|0.1', None), 'zielone': ('#27463a|0.9|0.1', None), 'ciemne': ('#3a3440|0.9|0.1', None), 'brazowe': ('#6b4a39|0.9|0.1', None), 'firana': (None, '#f3f1ea|0.95|0.1'), 'firana_pelna': ('#efece2|0.95|0.1', '#f3f1ea|0.95|0.1'), 'lambrekin': (None, '#f2f0e8|0.95|0.1'), 'zolte': ('#d9b45c|0.9|0.1', None), 'pomaranczowe': ('#d5863a|0.9|0.1', None)}
def _fald(s, x0, x1, y0, y1, z, kol, a=.035, fale=None):
    """tkanina w miękkich fałdach, u góry ściągnięta taśmą"""
    n = fale or max(3, int((x1-x0)/.055)); m = 6 if n < 16 else 4; t = np.arange(n*m+1)/m; x = np.linspace(x0, x1, n*m+1); w = a*(.75+.25*np.sin(np.round(t*2)*1.7)); q = w*np.cos(2*np.pi*t); d = -w*np.sin(2*np.pi*t)*2*np.pi*n/(x1-x0)
    N = np.stack([-d*.42, np.zeros_like(d), np.ones_like(d)], 1); N /= np.linalg.norm(N, axis=1)[:, None]; D = np.stack([x, np.full_like(x, y0), z+q], 1); G = np.stack([x, np.full_like(x, y1), z+q*.4], 1); k = len(x); P = np.vstack([D, G]); M = np.vstack([N, N]); uv = s._uv(P, kol); i = np.arange(k-1); T = np.vstack([np.stack([i, i+1, i+1+k], 1), np.stack([i, i+1+k, i+k], 1)])
    s._d('paleta', P, M, uv, T); s._d('paleta', P, -M, uv, T[:, ::-1])
def _tiul(s, x0, x1, y0, y1, z, wzor='kwiaty', a=.026, fala=.085, ziarno=3):
    """przejrzysta firana w nierównych fałdach, u góry ściągnięta taśmą; wzór „kwiaty” (całość), „koronka” (tylko dołem) albo „gladka”"""
    L = x1-x0; n = max(4, int(L/fala)); g = np.random.default_rng(ziarno); x = np.linspace(x0, x1, n*7+1); t = (x-x0)/fala; w = lambda k, p: np.sin(t*k+p); f = g.uniform(0, 6.28, 6)
    fi = 2*np.pi*(t+.30*w(.9, f[0])+.13*w(2.3, f[1])); r = np.gradient(fi, t)/(2*np.pi); q = a*(.66+.30*w(.47, f[2]))*np.maximum(r, .45)**-.7*np.cos(fi)+a*.34*np.cos(2*np.pi*.43*t+.8*w(.31, f[5])+f[3]); q *= np.minimum(1, .034/np.abs(q).max()); d = np.gradient(q, x); u = np.concatenate([[0], np.cumsum(np.hypot(np.diff(x), np.diff(q)))])/.48; b = a*.35*w(.23, f[4]); H = y1-y0
    R = [(0, .291), (.02, .293)] if wzor == 'gladka' else [(0, 0), (.30, .30)]; y = R[-1][0]; ile = dict(gladka=0, koronka=1).get(wzor, 9)       # (wysokość, miejsce na teksturze)
    while ile and H-.06-y > .10: k = min(.48, H-.06-y); R += [(y, .30), (y+k, .30+k)]; y += k; ile -= 1
    R += [(y, .82), (H-.06, .90), (H, .93)]; k = len(x); P, N, U, T = [], [], [], []
    for h, v in R: m = np.interp(h, [0, H*.5, H-.06, H], [1.12, 1, .82, .42]); o = np.ones_like(x); M = np.stack([-d*m, 0*o, o], 1); P.append(np.stack([x, y0+h*o, z+q*m+b*(1-h/H)**2], 1)); N.append(M/np.linalg.norm(M, axis=1)[:, None]); U.append(np.stack([u, (1-v/.96)*o], 1))
    i = np.arange(k-1)
    for j in range(len(R)-1):
        if R[j+1][0]-R[j][0] > 1e-6: A, B = j*k, (j+1)*k; T.append(np.vstack([np.stack([i+A, i+1+A, i+1+B], 1), np.stack([i+A, i+1+B, i+B], 1)]))
    s._d('firana', np.vstack(P), np.vstack(N), np.vstack(U), np.vstack(T))
PASY_OKIEN = {'wertikale': (.112, 28, 1, '#e4dabf|0.9|0.1'), 'wertikale_bez': (.112, 42, 1, '#f0dfb8|0.9|0.1'), 'wertikale_pom': (.088, 34, .55, '#d0592b|0.9|0.1'), 'wertikale_zamkniete': (.115, 9, 1, '#f0efe8|0.9|0.1')}      # odstęp pasów, skręcenie, zakryta część okna, kolor
def _pasy(s, x0, x1, y0, y1, krok, kat, kol, ziarno):
    """żaluzja pionowa: lekko wygięte pasy tkaniny szerokości 12,7 cm, każdy skręcony trochę inaczej"""
    g = np.random.default_rng(ziarno); n = max(3, round((x1-x0)/krok)); b = (x1-x0)/n; t = np.array([-1, -.5, 0, .5, 1.])
    for i in range(n):
        a = math.radians(-kat+g.normal(0, 2+kat*.12)); c, q = math.cos(a), math.sin(a); u = .0635*t; v = .007*(1-t*t); m = np.stack([.22*t, np.zeros(5), np.ones(5)], 1); m /= np.linalg.norm(m, axis=1)[:, None]; X = x0+(i+.5)*b+u*c+v*q; Z = .075-u*q+v*c; N = np.stack([m[:, 0]*c+m[:, 2]*q, m[:, 1], -m[:, 0]*q+m[:, 2]*c], 1)
        P = np.vstack([np.stack([X, np.full(5, y), Z], 1) for y in (y0, y1)]); k = np.arange(4); T = np.vstack([np.stack([k, k+1, k+6], 1), np.stack([k, k+6, k+5], 1)]); uv = s._uv(P, kol); s._d('paleta', P, np.vstack([N, N]), uv, T); s._d('paleta', P, -np.vstack([N, N]), uv, T[:, ::-1])
@element('zaslona')
def zaslona(w, h, typ='bordo', dol=.05):
    """zasłony na jedno okno: w szerokość okna, h wysokość nad podłogą górnej krawędzi (y=0 to podłoga)"""
    s = Siatka(); W = w/2+.12
    if typ == 'zaluzje' :
        s.pudelko(-w/2, w/2, h-.04, h, .02, .06, '#d9cdb4')
        for k in range(int((h-dol)/.05)): y = h-.05-k*.05; s.czworokat([(-w/2, y-.028, .055), (w/2, y-.028, .055), (w/2, y, .028), (-w/2, y, .028)], '#dccfb2|0.6', dwustronny=True)
        return s
    if typ in PASY_OKIEN: krok, kat, zakres, kol = PASY_OKIEN[typ]; o = .1 if typ == 'wertikale_zamkniete' else 0; s.pudelko(-w/2-o, w/2+o, h-.04, h, .035, .115, 'bialy'); _pasy(s, -w/2-o, -w/2-o+(w+2*o)*zakres, dol, h-.04, krok, kat, kol, int(w*100)); return s
    if typ == 'rolety':
        s.pudelko(-w/2, w/2, h-.07, h, .01, .08, 'bialy'); s.czworokat([(-w/2+.02, h-.75, .05), (w/2-.02, h-.75, .05), (w/2-.02, h-.06, .05), (-w/2+.02, h-.06, .05)], '#7fae62|0.85', dwustronny=True); return s
    z, f = ZASLONY[typ]; s.walec((-W, h+.03, .09), (W, h+.03, .09), .012, 'bialy', 6)
    if typ == 'lambrekin': _tiul(s, -W, W, h-.42, h+.02, .07, 'koronka', .02); return s
    if f: _tiul(s, -W, W, max(dol, h-1.75), h+.02, .055, 'gladka' if typ == 'firana_pelna' else 'koronka', .02)
    if z: b = w*.15; _fald(s, -W, -W+b, dol, h+.02, .11, z); _fald(s, W-b, W, dol, h+.02, .11, z)
    return s

# ------------------------------------------------------------------ BALUSTRADY I DROBIAZGI
def _porecz(s, P, po='#2f8258|0.42', pr='#6a302b|0.5'):
    """zielona nakładka na ciemnym płaskowniku, widocznym od spodu"""
    s.rura(P, .023, po, 8); [s.kula(p, .023, po, 8, 4) for p in P[1:-1]]; s.rura([(x, y-.012, z) for x, y, z in P], .0185, pr, 6)

def balustrada_klatki(L, dh, n, bok, konce, h=None, za=0.0, powrot=.085):
    """bieg o n podstopniach między x=0 (pierwszy) a x=L (ostatni), y=0 na poziomie posadzki przed biegiem; dh=0 daje odcinek poziomy; bok = strona z, w którą wychodzą wsporniki;
    za = przedłużenie nad spocznik; konce: True = hak, 'sciana' = trzy pręty zawracają na odległość powrot do ściany"""
    s = Siatka(); pr = '#6a302b|0.5'; q = dh/n if dh else 0; m = dh/L*(n-1)/n if dh else 0; N = lambda x: q+m*x; h = h or (.90 if dh else 1.02); W = lambda x, y, z=0.: (x, N(x)+y, z)
    a, b = (.03, L+za-(.03 if not za else 0)); szyna = .055 if dh else .11
    def listwa(x0, x1, y0, y1, g, k): s.czworokat([W(x0, y0, g), W(x1, y0, g), W(x1, y1, g), W(x0, y1, g)], k); s.czworokat([W(x1, y0, -g), W(x0, y0, -g), W(x0, y1, -g), W(x1, y1, -g)], k); s.czworokat([W(x0, y1, g), W(x1, y1, g), W(x1, y1, -g), W(x0, y1, -g)], k); s.czworokat([W(x0, y0, -g), W(x1, y0, -g), W(x1, y0, g), W(x0, y0, g)], k); s.czworokat([W(x0, y0, -g), W(x0, y0, g), W(x0, y1, g), W(x0, y1, -g)], k); s.czworokat([W(x1, y0, g), W(x1, y0, -g), W(x1, y1, -g), W(x1, y1, g)], k)
    listwa(a, b, szyna, szyna+.04, .006, pr); listwa(a, b, h-.056, h-.038, .016, pr); ile = max(2, round((b-a)/.135)); nogi = {0, ile-1 if konce[1] == 'sciana' else ile}
    for i in range(ile+1):                                              # pręty; co ósmy i skrajne stoją na stopniach
        x = a+(b-a)*i/ile; stopa = i in nogi or (i % 8 == 4 and i < ile-1); g = .0075 if stopa else .006
        dol = (0 if not dh else min(n, int(x/(L/(n-1))+1e-6)+1)*q-N(x)) if stopa else szyna+.03; s.pudelko(x-g, x+g, N(x)+dol, N(x)+h-.045, -g, g, pr, 'g' if stopa else 'dg')
    P = [W(a, h-.02), W(b, h-.02)]; R = [W(a, h+.165), W(b, h+.165)]
    if konce[0] is True: P = [W(a-.085, h-.20), W(a-.095, h-.10), W(a-.06, h-.035)]+P; R = [W(a-.01, h-.30), W(a-.085, h-.24), W(a-.15, h-.08), W(a-.13, h+.06), W(a-.06, h+.14)]+R
    if konce[1] is True: P += [W(b+.06, h-.035), W(b+.095, h-.10), W(b+.085, h-.20)]; R += [W(b+.06, h+.14), W(b+.13, h+.06), W(b+.15, h-.08), W(b+.085, h-.24), W(b+.01, h-.30)]
    for k, x, d in ((0, a, -1), (1, b, 1)):                               # powrót do ściany: cienka rurka po łuku, płaskownik i szyna pod kątem prostym
        if konce[k] != 'sciana': continue
        y = N(x); z = bok*powrot; r = [(x+d*.035, y+h+.165, bok*.012), (x+d*.05, y+h+.163, bok*.05), (x+d*.05, y+h+.163, z)]; R = R+r if k else r[::-1]+R; s.kula((x, y+h-.02, 0), .023, '#2f8258|0.42', 8, 4)
        s.rura([(x, y+h-.05, 0), (x+d*.02, y+h-.05, bok*.03), (x+d*.02, y+h-.05, z)], .008, pr, 6); s.pudelko(x-.006, x+.006, y+szyna, y+szyna+.04, min(0, z), max(0, z), pr)
    _porecz(s, P); s.rura(R, .0085, pr, 5)
    for i in range(max(1, round((b-a)/.62))):                            # wsporniki górnej rurki: obejmują poręcz z zewnątrz
        x = a+(b-a)*(i+.5)/max(1, round((b-a)/.62)); s.rura([W(x, h-.10, 0), W(x, h-.085, bok*.055), W(x, h-.06, bok*.085), W(x, h+.115, bok*.085), W(x, h+.15, bok*.06), W(x, h+.165, 0)], .007, pr, 5)
    return s

@element('zawrot_poreczy')
def zawrot_poreczy(dx, y0=0.0, y1=0.0, h=.90, wyp=.11, szyna=.055):
    """balustrada nad duszą między końcem biegu (x=0, wyżej o y0 nad posadzką) a początkiem następnego (x=dx, wyżej o y1), wygięta w stronę +z"""
    s = Siatka(); pr = '#6a302b|0.5'; L = abs(dx); T = [(t*dx, wyp*w, y0+(y1-y0)*t) for t, w in ((0, 0), (.03, .45), (.13, .82), (.32, 1), (.68, 1), (.87, .82), (.97, .45), (1, 0))]
    _porecz(s, [(x, y+h-.02, z) for x, z, y in T]); s.rura([(x, y+h+.165, z) for x, z, y in T], .0085, pr, 5); s.tasma([(x, y+szyna, z) for x, z, y in T], .04, .012, pr); s.tasma([(x, y+h-.056, z) for x, z, y in T], .018, .032, pr)
    n = max(2, round((L+wyp)/.1)); X, Z, Y = np.array(T).T
    for t in (np.arange(n)+.5)/n: x = t*dx; o = np.argsort(X); z, y = float(np.interp(x, X[o], Z[o])), float(np.interp(x, X[o], Y[o])); s.pudelko(x-.006, x+.006, y+szyna+.03, y+h-.045, z-.006, z+.006, pr, 'dg')
    x = dx*.68; y = y0+(y1-y0)*.68; s.rura([(x, y+h-.05, wyp), (x, y+h-.03, wyp+.05), (x, y+h+.13, wyp+.05), (x, y+h+.165, wyp)], .007, pr, 5); return s

@element('lacznik_poreczy')
def lacznik_poreczy(dx, dh=.167, h=.90, wyp=.13, dl=0.0):
    """łuk poręczy na spoczniku od końca jednego biegu (x=0) do początku następnego (x=dx, wyżej o dh, dalej o dl); +z to kierunek pierwszego biegu"""
    s = Siatka(); pr, po = '#6a302b|0.5', '#2f8258|0.42'; wyp += dl; w = wyp-.06
    for y, r, k, n in ((h-.02, .023, po, 8), (h+.165, .0085, pr, 5)):
        T = [(0, y, -.035), (0, y, w), (dx*.3, y+dh*.3, wyp), (dx*.7, y+dh*.7, wyp), (dx, y+dh, w), (dx, y+dh, dl-.035)]; s.rura(T, r, k, n); [s.kula(p, r, k, n, 4) for p in T[1:-1]]
    s.pudelko(dx/2-.009, dx/2+.009, 0, h+dh/2-.03, wyp-.009, wyp+.009, pr, 'dg'); s.pudelko(min(0, dx), max(0, dx), .06, .09, wyp-.006, wyp+.006, pr)
    if dl:                                                             # odcinek prosty wzdłuż krawędzi podestu
        s.pudelko(-.006, .006, .06, .09, 0, wyp, pr); [s.pudelko(-.006, .006, .08 if k else 0, h-.03, z-.006, z+.006, pr, 'dg') for k, z in enumerate((wyp-.02, dl*.33, dl*.7))]
    return s

@element('rury_przy_szkle')
def rury_przy_szkle(L, h=(.73, 1.05), r=.021, kol='#b9bcbd|0.4|0.3', slupki=0):
    """poziome rury wzdłuż x od 0 do L na wysokościach h; slupki: liczba podpór między końcami"""
    s = Siatka(); [s.walec((0, y, 0), (L, y, 0), r, kol, 8) for y in h]; [s.walec((L*(i+1)/(slupki+1), 0, 0), (L*(i+1)/(slupki+1), max(h), 0), r, kol, 8) for i in range(slupki)]; return s

@element('balustrada')
def balustrada(L, dh=0.0, typ='szkolna', h=1.05, prety=.13, n=None, bok=1, konce=(False, False), za=0.0, powrot=.085, wys=None):
    """wzdłuż x od 0 do L, wznosi się o dh; słupki pionowe"""
    if typ == 'klatka': return balustrada_klatki(L, dh, n, bok, konce, wys, za, powrot)
    s = Siatka(); y = lambda x: dh*x/L; pr, po = {'szkolna': ('#5e2b28|0.5', '#2f8258|0.45'), 'drewno': ('#4a2622|0.5', 'd:sosna'), 'nierdzewna': ('stal', 'chrom'), 'nierdzewna_pion': ('stal', 'chrom'), 'daszek': ('#6b4638|0.6', '#6b4638|0.6'), 'zachodnia': ('#74402f|0.5', '#2c7458|0.45')}[typ]
    def pas(y0, y1, z0, z1, k):
        A = [(0, y0, z1), (L, y0+dh, z1), (L, y1+dh, z1), (0, y1, z1)]; B = [(L, y0+dh, z0), (0, y0, z0), (0, y1, z0), (L, y1+dh, z0)]; s.czworokat(A, k); s.czworokat(B, k); s.czworokat([(0, y1, z1), (L, y1+dh, z1), (L, y1+dh, z0), (0, y1, z0)], k); s.czworokat([(0, y0, z0), (L, y0+dh, z0), (L, y0+dh, z1), (0, y0, z1)], k)
        s.czworokat([(0, y0, z0), (0, y0, z1), (0, y1, z1), (0, y1, z0)], k); s.czworokat([(L, y0+dh, z1), (L, y0+dh, z0), (L, y1+dh, z0), (L, y1+dh, z1)], k)
    if typ == 'zachodnia':                                             # płaskie pręty, cienka poręcz i druga, wyższa, na wybranych prętach (z kadrów filmu)
        pas(h-.018, h, -.024, .024, po); pas(h-.03, h-.018, -.012, .012, pr); pas(.11, .15, -.01, .01, pr); pas(h+.175, h+.195, -.01, .01, pr); n = max(2, round(L/.165))
        for k in range(n+1):
            x = .02+(L-.04)*k/n; g = k in (0, n); b = .027 if g else .007; wys = h+.18 if k % 3 == n % 3 or k == 0 else h-.03; s.pudelko(max(0, x-b), min(L, x+b), y(x)+(0 if g else .13), y(x)+wys, -.01 if g else -.007, .01 if g else .007, pr, 'dg')
        return s
    pas(h-.045, h, -.028, .028, po if not po.startswith('d:') else '#b9854f|0.45'); pas(h-.075, h-.045, -.02, .02, pr); pas(.09, .115, -.015, .015, pr)
    if typ == 'nierdzewna':
        for k in range(1, 5): pas(.115+k*.17, .127+k*.17, -.006, .006, pr)
        for x in np.linspace(.03, L-.03, max(2, int(L/1.1)+1)): s.walec((x, y(x), 0), (x, y(x)+h-.05, 0), .02, pr, 8, denka=(False, False))
    elif typ == 'daszek':
        for x in np.linspace(.02, L-.02, max(2, int(L/4)+1)): s.pudelko(x-.02, x+.02, y(x), y(x)+h, -.02, .02, pr)
        s.czworokat([(0, .1, 0), (L, .1, 0), (L, h-.06, 0), (0, h-.06, 0)], None, 'siatka', [(0, 0), (L, 0), (L, (h-.16)/2), (0, (h-.16)/2)])
    else:
        for x in np.linspace(.02, L-.02, max(2, int(L/1.2)+1)): s.pudelko(x-.018, x+.018, y(x), y(x)+h-.06, -.018, .018, pr, 'dg')
        n = max(1, int(L/prety))
        for k in range(n): x = (k+.5)*L/n; s.pudelko(x-.006, x+.006, y(x)+.11, y(x)+h-.07, -.006, .006, pr, 'dg')
    return s

@element('szyld')
def szyld(w, h, wzor, arg=None, gr=.02, ramka=None):
    """płaska tablica na ścianie: tył w z=0, y=0 na dolnej krawędzi"""
    s = Siatka(); uv = getattr(SZYLDY, wzor)(*(arg if isinstance(arg, (list, tuple)) else [arg] if arg is not None else [])); s.obraz(-w/2, w/2, 0, h, gr, uv)
    if ramka: 
        b = .025; [s.pudelko(*q, 0, gr+.008, ramka, 't') for q in ((-w/2-b, w/2+b, -b, 0), (-w/2-b, w/2+b, h, h+b), (-w/2-b, -w/2, 0, h), (w/2, w/2+b, 0, h))]
    elif gr > .004: s.pudelko(-w/2, w/2, 0, h, 0, gr-.001, 'jasnoszary', 'ft')
    return s

@element('parapet')
def parapet(w, gl=.045):
    s = Siatka(); s.pudelko(-w/2, w/2, -.035, .004, -.005, gl, '#eae7df|0.4', 't'); return s
