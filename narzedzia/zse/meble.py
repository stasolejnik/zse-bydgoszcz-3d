"""Wyposażenie pomieszczeń: parametryczne meble i sprzęty (przód na +z, środek podstawy w zerze)."""
import math
import numpy as np
from .elementy import element, _szyba, _fald
from .siatka import Siatka
from .szyldy import SZYLDY

def nogi(s, w, d, h, kol='plastik_czarny', r=.014, wc=.04, n=6):
    for x in (-w/2+wc, w/2-wc):
        for z in (-d/2+wc, d/2-wc): s.walec((x, 0, z), (x, h, z), r, kol, n, denka=(False, False))
def ramka(s, x0, x1, y0, y1, z, b, gr, kol):
    for q in ((x0, x1, y0, y0+b), (x0, x1, y1-b, y1), (x0, x0+b, y0+b, y1-b), (x1-b, x1, y0+b, y1-b)): s.pudelko(*q, z, z+gr, kol, 't')

# ------------------------------------------------------------------ SIEDZISKA
@element('krzeslo')
def krzeslo(typ='szkolne', kol=None):
    s = Siatka()
    if typ == 'szkolne':                                                # rurki + sklejka
        k = kol or 'd:buk'; n = '#2c3f36|0.4' if k == 'd:buk' else 'plastik_czarny'
        for x in (-.17, .17): s.rura([(x, 0, .18), (x, .44, .16), (x, .44, -.16), (x, 0, -.2)], .011, n, 6); s.rura([(x, .44, -.16), (x, .82, -.23)], .011, n, 6)
        s.pudelko(-.19, .19, .44, .456, -.18, .19, k); s.czworokat([(-.19, .62, -.19), (.19, .62, -.19), (.19, .82, -.22), (-.19, .82, -.22)], k, dwustronny=True)
    elif typ == 'czarne':                                               # tapicerowane na czarnym stelażu
        k = kol or 'tapicerka_czarna'
        for x in (-.22, .22): s.rura([(x, 0, .22), (x, .42, .2), (x, .42, -.18), (x, 0, -.24)], .011, 'plastik_czarny', 6); s.rura([(x, .42, -.18), (x, .8, -.26)], .011, 'plastik_czarny', 6)
        s.pudelko(-.23, .23, .42, .475, -.2, .22, k); s.czworokat([(-.21, .53, -.205), (.21, .53, -.205), (.21, .82, -.25), (-.21, .82, -.25)], k); s.czworokat([(.21, .53, -.24), (-.21, .53, -.24), (-.21, .82, -.285), (.21, .82, -.285)], k); s.czworokat([(-.21, .82, -.25), (.21, .82, -.25), (.21, .82, -.285), (-.21, .82, -.285)], k)
    elif typ == 'obrotowe':
        k = kol or 'tapicerka_czarna'
        for i in range(5): a = i*2*math.pi/5; x, z = .27*math.sin(a), .27*math.cos(a); s.rura([(0, .1, 0), (x, .07, z)], .016, 'plastik_czarny', 5); s.kula((x, .032, z), .03, 'plastik_czarny', 6, 4)
        s.walec((0, .08, 0), (0, .43, 0), .024, 'plastik_czarny', 8); s.pudelko(-.23, .23, .43, .5, -.22, .23, k); s.pudelko(-.02, .02, .4, .7, -.27, -.25, 'plastik_czarny'); s.pudelko(-.2, .2, .6, .98, -.26, -.2, k)
    elif typ == 'patyczak':
        k = kol or 'd:sosna'
        for x in (-.18, .18): s.walec((x*1.05, 0, .19), (x, .44, .16), .014, k, 6); s.walec((x*1.05, 0, -.2), (x, .92, -.22), .014, k, 6)
        s.pudelko(-.2, .2, .43, .455, -.19, .2, k); s.pudelko(-.19, .19, .86, .93, -.235, -.205, k)
        for x in (-.1, -.03, .04, .11): s.walec((x, .455, -.19), (x, .86, -.22), .008, k, 5)
    elif typ == 'metalowe':
        k = kol or '#3c4a5e|0.8'
        for x in (-.2, .2): s.rura([(x, 0, .2), (x, .45, .2), (x, .45, -.2), (x, 0, -.24)], .012, 'chrom', 6); s.rura([(x, .45, -.2), (x, .86, -.25)], .012, 'chrom', 6)
        s.pudelko(-.2, .2, .45, .49, -.2, .21, k); s.czworokat([(-.18, .62, -.205), (.18, .62, -.205), (.18, .84, -.235), (-.18, .84, -.235)], k, dwustronny=True)
    elif typ == 'tapicer':                                              # drewniane z wysokim oparciem obitym wzorzystą tkaniną
        k = kol or '#a9642c|0.4'
        def r(q, W, H, im):
            q.rectangle((0, 0, W, H), fill='#cfc0a4')
            for i in range(4):
                for j in range(6): x, y = W*(.14+.25*i+(.12 if j % 2 else 0)), H*(.08+.17*j); q.ellipse((x-W*.075, y-H*.045, x+W*.075, y+H*.045), fill='#7d6750'); q.ellipse((x-W*.03, y-H*.02, x+W*.03, y+H*.02), fill='#d9ccb3'); q.line((x, y+H*.04, x+W*.1, y+H*.11), fill='#8d785f', width=4); q.ellipse((x+W*.07, y+H*.06, x+W*.13, y+H*.09), fill='#94805f')
        u0, v0, u1, v1 = SZYLDY.daj('obicie', 44, 76, r); uv = [(u0, v1), (u1, v1), (u1, v0), (u0, v0)]
        for x in (-.2, .2): s.pudelko(x-.02, x+.02, 0, .4, .165, .205, k, 'dg'); s.rura([(x, 0, -.25), (x, .42, -.205), (x*.95, .99, -.285)], .024, k, 4)
        s.pudelko(-.22, .22, .37, .42, -.2, .215, k); s.pudelko(-.205, .205, .42, .475, -.19, .21, '#bcab8e|0.95', 'd'); s.rura([(-.19, .98, -.283), (-.09, 1.035, -.288), (.09, 1.035, -.288), (.19, .98, -.283)], .026, k, 5); s.rura([(-.2, .53, -.22), (.2, .53, -.22)], .018, k, 4)
        p = [(-.135, .55, -.205), (.135, .55, -.205), (.135, 1.0, -.262), (-.135, 1.0, -.262)]; s.czworokat(p, k, 'szyldy', uv); s.czworokat([(.135, .55, -.235), (-.135, .55, -.235), (-.135, 1.0, -.292), (.135, 1.0, -.292)], k, 'szyldy', uv)
        for x in (-.145, .145): s.rura([(x, .53, -.22), (x, 1.01, -.28)], .014, k, 4)
    elif typ == 'szczebelkowe':                                         # czerwonobrązowe, pionowe szczeble w oparciu (stołówka)
        k = kol or '#7d3420|0.42'
        for x in (-.19, .19): s.pudelko(x-.019, x+.019, 0, .42, .16, .198, k, 'dg'); s.rura([(x, 0, -.235), (x, .43, -.195), (x, .95, -.27)], .024, k, 4); s.pudelko(x-.011, x+.011, .17, .205, -.21, .165, k, 'ft')
        s.pudelko(-.205, .205, .385, .425, -.2, .205, k); s.pudelko(-.195, .195, .425, .465, -.18, .2, '#6c665a|0.95', 'd')
        for y0, y1, z in ((.86, .95, -.263), (.53, .575, -.213)): s.pudelko(-.19, .19, y0, y1, z-.012, z+.012, k, 'lp')
        for x in (-.12, -.06, 0, .06, .12): s.czworokat([(x-.016, .57, -.205), (x+.016, .57, -.205), (x+.016, .87, -.25), (x-.016, .87, -.25)], k, dwustronny=True)
    elif typ == 'skladane':                                             # czarne składane (próby orkiestry)
        k = kol or 'tapicerka_czarna'; m = 'plastik_czarny'
        for x in (-.21, .21): s.rura([(x, 0, .24), (x, .45, -.1), (x, .84, -.24)], .011, m, 5); s.rura([(x*.92, 0, -.25), (x*.92, .44, .16)], .011, m, 5)
        for z in (.24, -.25): s.walec((-.2, .02, z), (.2, .02, z), .009, m, 5)
        s.pudelko(-.2, .2, .44, .475, -.17, .19, k); s.czworokat([(-.19, .62, -.15), (.19, .62, -.15), (.19, .83, -.225), (-.19, .83, -.225)], k); s.czworokat([(.19, .62, -.175), (-.19, .62, -.175), (-.19, .83, -.25), (.19, .83, -.25)], k)
    elif typ == 'taboret': 
        k = kol or 'd:brzoza'; nogi(s, .34, .34, .45, 'plastik_czarny', .012); s.pudelko(-.18, .18, .45, .475, -.18, .18, k)
    return s

@element('fotel_audytoryjny')
def fotel_audytoryjny(n=5):
    """rząd n połączonych siedzisk ze sklejki na czarnych stalowych ramach, z pulpitem za oparciem"""
    s = Siatka(); w = .54; X0 = -n*w/2; k = 'd:sosna'; m = 'plastik_czarny'
    for i in range(n+1):
        x = X0+i*w
        for q in ((0, .025, -.36, .2), (.025, .7, -.27, -.245), (.38, .4, -.25, .14), (.68, .7, -.56, -.245)): s.pudelko(x-.012, x+.012, *q, m)
    for i in range(n): x = X0+i*w; s.pudelko(x+.03, x+w-.03, .40, .415, -.2, .2, k); s.czworokat([(x+.03, .50, -.205), (x+w-.03, .50, -.205), (x+w-.03, .83, -.27), (x+.03, .83, -.27)], k, dwustronny=True)
    s.pudelko(X0, -X0, .70, .718, -.58, -.30, k); return s
@element('kanapa')
def kanapa(w=1.6, kol='tapicerka_ziel', oparcie=True):
    s = Siatka(); s.pudelko(-w/2, w/2, .08, .42, -.35, .35, kol, 'd'); 
    if oparcie: s.pudelko(-w/2, w/2, .42, .78, -.35, -.17, kol, 'd')
    for x in (-w/2+.08, w/2-.08):
        for z in (-.28, .28): s.walec((x, 0, z), (x, .08, z), .02, 'plastik_czarny', 6)
    return s
@element('pufa')
def pufa(kol='tapicerka_zolta', r=.26): s = Siatka(); s.toczone([(r*.94, 0), (r, .05), (r, .38), (r*.9, .43), (.001, .43)], kol, 16); return s
@element('lawka_korytarz')
def lawka_korytarz(w=1.5, kol='d:brzoza'):
    s = Siatka(); s.pudelko(-w/2, w/2, .42, .45, -.16, .16, kol)
    for x in (-w/2+.12, w/2-.12): ramka(s, x-.14, x+.14, 0, .42, -.012, .022, .024, 'plastik_czarny') if False else [s.pudelko(x-.012, x+.012, 0, .42, z-.012, z+.012, 'plastik_czarny') for z in (-.13, .13)] + [s.pudelko(x-.012, x+.012, .02, .044, -.13, .13, 'plastik_czarny'), s.pudelko(x-.012, x+.012, .396, .42, -.13, .13, 'plastik_czarny')]
    return s

# ------------------------------------------------------------------ STOŁY I BIURKA
@element('stol')
def stol(w=1.3, d=.5, h=.75, kol='d:buk', nogi_kol='plastik_czarny', styl='rurki', gr=.022):
    s = Siatka(); s.pudelko(-w/2, w/2, h-gr, h, -d/2, d/2, kol)
    if styl == 'rurki': 
        nogi(s, w, d, h-gr, nogi_kol, .015); [s.walec((x, .12, -d/2+.04), (x, .12, d/2-.04), .011, nogi_kol, 6) for x in (-w/2+.04, w/2-.04)]; s.walec((-w/2+.04, h-.12, -d/2+.04), (w/2-.04, h-.12, -d/2+.04), .011, nogi_kol, 6)
    elif styl == 'plyty': s.pudelko(-w/2+.02, -w/2+.04, 0, h-gr, -d/2+.03, d/2-.03, kol, 'g'); s.pudelko(w/2-.04, w/2-.02, 0, h-gr, -d/2+.03, d/2-.03, kol, 'g'); s.pudelko(-w/2+.04, w/2-.04, h-.35, h-gr, -d/2+.06, -d/2+.078, kol, 'g')
    elif styl == 'T':
        for x in (-w/2+.15, w/2-.15): s.pudelko(x-.03, x+.03, .04, h-gr, -.03, .03, nogi_kol, 'dg'); s.pudelko(x-.03, x+.03, 0, .04, -d/2+.03, d/2-.03, nogi_kol)
        s.pudelko(-w/2+.15, w/2-.15, h-.1, h-.05, -.015, .015, nogi_kol)
    elif styl == 'drewniany':
        for x in (-w/2+.02, w/2-.09):
            for z in (-d/2+.02, d/2-.09): s.pudelko(x, x+.07, 0, h-gr, z, z+.07, kol, 'gd')
        for z in (-d/2+.04, d/2-.065): s.pudelko(-w/2+.09, w/2-.09, h-gr-.1, h-gr, z, z+.025, kol, 'glp')
        for x in (-w/2+.04, w/2-.065): s.pudelko(x, x+.025, h-gr-.1, h-gr, -d/2+.09, d/2-.09, kol, 'gtf')
    return s
@element('stol_owalny')
def stol_owalny(w=3.2, d=1.2, h=.75, kol='d:sosna', n=28):
    s = Siatka(); e = 2.6; p = []
    for i in range(n): a = 2*math.pi*i/n; c, z = math.cos(a), math.sin(a); p.append((w/2*np.sign(c)*abs(c)**(2/e), d/2*np.sign(z)*abs(z)**(2/e)))
    s.wielokat(p, h-.035, h, kol)
    for x in (-w*.3, w*.3): s.pudelko(x-.03, x+.03, 0, h-.035, -d*.3, d*.3, kol, 'g')
    s.pudelko(-w*.3, w*.3, .25, .45, -.02, .02, kol); return s
@element('biurko')
def biurko(w=1.4, d=.7, h=.76, kol='d:buk', szafka=True):
    s = Siatka(); s.pudelko(-w/2, w/2, h-.028, h, -d/2, d/2, kol); s.pudelko(-w/2, -w/2+.02, 0, h-.028, -d/2+.02, d/2-.02, kol, 'g'); s.pudelko(w/2-.02, w/2, 0, h-.028, -d/2+.02, d/2-.02, kol, 'g'); s.pudelko(-w/2+.02, w/2-.02, .25, h-.028, d/2-.06, d/2-.042, kol, 'g')
    if szafka:
        s.pudelko(w/2-.46, w/2-.02, .06, h-.028, -d/2+.04, d/2-.08, kol, 'gp')
        for i in range(4): y = .09+i*.155; s.pudelko(w/2-.45, w/2-.03, y, y+.145, -d/2+.025, -d/2+.04, kol, 'f'); s.pudelko(w/2-.3, w/2-.18, y+.07, y+.08, -d/2+.01, -d/2+.025, 'alu', 'f')
    return s

def _monitor(s, x, y, z, kat=0, nr=0, w=.52, wl=True):
    m = Siatka(); h = w*.58; m.pudelko(-w/2, w/2, .10, .10+h, -.02, .02, 'plastik_czarny'); 
    if wl: m.obraz(-w/2+.012, w/2-.012, .115, .088+h, .0215, SZYLDY.pulpit(nr))
    else: m.czworokat([(-w/2+.012, .115, .0215), (w/2-.012, .115, .0215), (w/2-.012, .088+h, .0215), (-w/2+.012, .088+h, .0215)], 'ekran')
    m.pudelko(-.03, .03, .01, .16, -.05, -.02, 'plastik_czarny'); m.pudelko(-.11, .11, 0, .012, -.1, .08, 'plastik_czarny'); s.wstaw(m, x, y, z, kat)
def _klaw(s, x, y, z, kat=0): m = Siatka(); m.pudelko(-.22, .22, 0, .02, -.07, .07, 'plastik_czarny', 'd'); m.pudelko(-.205, .205, .02, .024, -.055, .055, '#3a3b3e|0.6', 'd'); m.pudelko(.27, .33, 0, .028, -.05, .05, 'plastik_czarny', 'd'); s.wstaw(m, x, y, z, kat)
def _pc(s, x, z, h=.4, y=.02): s.pudelko(x-.09, x+.09, y, y+h, z-.2, z+.2, 'plastik_czarny'); s.pudelko(x-.08, x+.08, y+h*.75, y+h*.87, z+.2, z+.204, 'szary', 't')

@element('stanowisko')
def stanowisko(w=1.2, d=.7, h=.75, kol='d:buk', nr=0, krzeslo_typ='obrotowe', nogi_kol='szary', boki=None, wl=True, pc=True, krzeslo_kol=None, styl='plyty', krzesla=1):
    """biurko z komputerem; użytkownik siedzi od strony +z i patrzy w -z"""
    s = Siatka(); s.wstaw(stol(w, d, h, kol, nogi_kol, styl)); _monitor(s, 0, h, -d*.18, 0, nr, wl=wl); _klaw(s, -.03, h, d*.22)
    if pc: _pc(s, w/2-.13, -d/2+.22, .38, h) if pc == 'blat' else _pc(s, w/2-.16, -.03)
    if boki:                                                            # przegrody boksu z zaokrąglonym narożem
        for x in (-w/2, w/2):
            p = [(-d/2-.02, 0), (d/2-.12, 0)] + [(d/2-.12+.14*math.sin(a), h+.12+.0-0+(.42)*(1-0)*0 + .30*math.sin(a*0)) for a in ()]; H = h+.42; q = [(-d/2, 0), (d/2-.18, 0), (d/2-.18, h-.05), (d/2-.02, h+.02), (d/2-.04, h+.16), (d/2-.12, h+.30), (d/2-.25, H), (-d/2, H)]
            for zn in (1, -1):
                from shapely.geometry import Polygon
                from .rdzen import triangulacja
                from .siatka import PALETA
                P, T = triangulacja(Polygon(q)); X = np.full(len(P), x+zn*.012); V = np.stack([X, P[:, 1], P[:, 0]], 1); s._d('paleta', V, np.tile((zn, 0, 0), (len(P), 1)), np.tile(PALETA.uv(boki), (len(P), 1)), T if zn < 0 else T[:, ::-1])
            for a, b in zip(q, q[1:]+q[:1]): s.czworokat([(x-.012, a[1], a[0]), (x+.012, a[1], a[0]), (x+.012, b[1], b[0]), (x-.012, b[1], b[0])], '#5d9a74|0.6')
    for i in range(krzesla): s.wstaw(krzeslo(krzeslo_typ, krzeslo_kol), (i-(krzesla-1)/2)*.55, 0, d/2+.28, 180) if krzeslo_typ else None
    return s
@element('lawka_szkolna')
def lawka_szkolna(w=1.3, d=.5, kol='d:buk', nogi_kol='#2c3f36|0.4', krzesla=2, krzeslo_typ='szkolne', krzeslo_kol=None):
    """ławka dwuosobowa z krzesłami po stronie -z; uczeń patrzy w +z"""
    s = Siatka(); s.wstaw(stol(w, d, .75, kol, nogi_kol), 0, 0, 0, 180)
    for i in range(krzesla): s.wstaw(krzeslo(krzeslo_typ, krzeslo_kol), (i-(krzesla-1)/2)*.62, 0, -d/2-.18)
    return s
@element('monitor')
def monitor(nr=0, w=.52, wl=True): s = Siatka(); _monitor(s, 0, 0, 0, 0, nr, w, wl); return s
@element('klawiatura')
def klawiatura(): s = Siatka(); _klaw(s, 0, 0, 0); return s
@element('lada')
def lada(w=3.0, d=.45, h=1.05, kol='d:orzech', blat='d:brzoza'): s = Siatka(); s.pudelko(-w/2, w/2, 0, h-.03, -d/2, d/2-.04, kol, 'dg'); s.pudelko(-w/2-.02, w/2+.02, h-.03, h, -d/2-.02, d/2, blat); return s

# ------------------------------------------------------------------ SZAFY, REGAŁY, GABLOTY
@element('szafa')
def szafa(w=.9, h=1.9, d=.42, kol='d:buk', typ='pelna', n=2, tresc='ksiazki', tlo=None):
    """typ: pelna, szklana (góra przeszklona), szuflady, rack"""
    s = Siatka(); s.pudelko(-w/2, w/2, 0, h, -d/2, d/2-.02, kol, 'd' if typ != 'szklana' else 'df')
    if typ == 'szklana':
        s.pudelko(-w/2, w/2, 0, h*.42, -d/2+.01, d/2-.02, kol, 'dt'); s.czworokat([(-w/2+.02, h*.42, -d/2+.02), (w/2-.02, h*.42, -d/2+.02), (w/2-.02, h-.02, -d/2+.02), (-w/2+.02, h-.02, -d/2+.02)], tlo or kol)
        for j in range(4):
            y = h*.42+.02+j*(h*.58-.04)/4; s.pudelko(-w/2+.02, w/2-.02, y-.01, y+.01, -d/2+.02, d/2-.05, kol, 'lpt'); g = np.random.default_rng(int(w*100)+j); x = -w/2+.05
            if tresc == 'zdjecia':
                m = max(1, int((w-.08)/.36)); b = (w-.08)/m
                for i in range(m): q = -w/2+.04+(i+.5)*b; s.obraz(q-.14, q+.14, y+.03, y+.03+min(.19, h*.145-.05), -d/2+.03, SZYLDY.krajobraz(i*3+j+int(w*10))); (i+j) % 3 == 0 and s.pudelko(q-.06, q+.08, y+.01, y+.05+.05*g.random(), .0, .1, ['#d9d6cc|0.6', '#b98f45|0.5', '#7d8f9c|0.6'][g.integers(3)], 'd')
                continue
            while x < w/2-.26 and tresc == 'sprzet': b = g.uniform(.14, .3); s.pudelko(x, x+b, y+.01, y+.01+g.uniform(.1, h*.145-.06), -d/2+.05, d/2-.1, ['#cfd2d0|0.5', '#3a3d42|0.5', '#c4b89a|0.6', '#6d7f8c|0.5', '#d9d3c2|0.6'][g.integers(5)], 'dt'); x += b+g.uniform(.02, .08)
            while x < w/2-.1 and tresc != 'sprzet': b = g.uniform(.03, .09); hh = g.uniform(.12, .24); s.pudelko(x, x+b, y+.01, y+.01+hh, -d/2+.05, d/2-.12, ['#c9b48a|0.7', '#8a5a48|0.7', '#5f7f98|0.7', '#e4e0d4|0.7', '#6f8a68|0.7', '#3f4a5e|0.7'][g.integers(6)], 'dt'); x += b+(g.uniform(.0, .06) if g.random() < .5 else .004)
        _szyba(s, -w/2+.02, w/2-.02, h*.42, h-.02, d/2-.025); [s.pudelko(x-.02, x+.02, h*.42, h, d/2-.03, d/2-.012, kol, 't') for x in (-w/2+.02, 0, w/2-.02)]; s.pudelko(-w/2, w/2, h-.05, h, d/2-.03, d/2-.012, kol, 't')
        for i in range(n): x0 = -w/2+i*w/n; s.pudelko(x0+.004, x0+w/n-.004, .06, h*.42-.004, d/2-.02, d/2, kol, 't')
    elif typ == 'szuflady':
        for i in range(n):
            x0 = -w/2+i*w/n; m = max(3, int(h/.16))
            for j in range(m): y = .06+j*(h-.08)/m; s.pudelko(x0+.006, x0+w/n-.006, y+.004, y+(h-.08)/m-.004, d/2-.02, d/2, kol, 't'); s.kula((x0+w/n/2, y+(h-.08)/m/2, d/2+.012), .013, 'alu', 6, 4)
    elif typ == 'rack':
        s.pudelko(-w/2+.05, w/2-.05, .1, h-.08, d/2-.02, d/2-.012, '#0f1012|0.3', 't')
        for j in range(int((h-.3)/.09)): y = .15+j*.09; k = ['plastik_czarny', '#3b3f45|0.4', '#1f2a38|0.4', '#a7abb0|0.4'][j % 4]; s.pudelko(-w/2+.07, w/2-.07, y, y+.044, d/2-.012, d/2+.01, k, 't'); [s.pudelko(-w/2+.1+i*.03, -w/2+.11+i*.03, y+.018, y+.026, d/2+.01, d/2+.012, ['#58d06a|0.4|0|0.7', '#e0b43a|0.4|0|0.6'][i % 2], 't') for i in range(int((w-.25)/.03/2)) if j % 4 != 3]
    else:
        for i in range(n): x0 = -w/2+i*w/n; s.pudelko(x0+.004, x0+w/n-.004, .06, h-.01, d/2-.02, d/2, kol, 't'); x = x0+(w/n-.05 if i % 2 == 0 else .05); s.pudelko(x-.008, x+.008, h*.48, h*.56, d/2, d/2+.022, 'alu')
    return s
@element('regal')
def regal(w=.9, h=2.0, d=.3, kol='d:buk', polki=5, tresc='ksiazki', ziarno=0):
    s = Siatka(); t = .02; s.pudelko(-w/2, -w/2+t, 0, h, -d/2, d/2, kol, 'd'); s.pudelko(w/2-t, w/2, 0, h, -d/2, d/2, kol, 'd'); s.pudelko(-w/2+t, w/2-t, 0, h, -d/2, -d/2+.008, kol, 'dt'); s.pudelko(-w/2+t, w/2-t, h-t, h, -d/2, d/2, kol, 'lp'); g = np.random.default_rng(ziarno+7)
    for j in range(polki):
        y = .06+j*(h-.08)/polki; H = (h-.08)/polki; s.pudelko(-w/2+t, w/2-t, y-t, y, -d/2, d/2, kol, 'lpt'); x = -w/2+t+.01
        if tresc == 'ksiazki':
            while x < w/2-.07:
                b = g.uniform(.02, .055); hh = min(H*.86, g.uniform(.19, .29)); s.pudelko(x, x+b-.002, y, y+hh, -d/2+.02, d/2-g.uniform(.03, .08), ['#8f3a33|0.7', '#2f5078|0.7', '#d8c69a|0.7', '#3f6b4c|0.7', '#5b4a6a|0.7', '#c98b43|0.7', '#e6e1d4|0.7', '#31363d|0.7', '#7d8f9c|0.7'][g.integers(9)], 'dt'); x += b
                if g.random() < .06: x += g.uniform(.05, .18)
        elif tresc == 'segregatory':
            while x < w/2-.09: s.pudelko(x, x+.07, y, y+.3, -d/2+.02, d/2-.02, ['#23262b|0.6', '#2f5f9a|0.6', '#b3302a|0.6', '#d9d6cc|0.6'][g.integers(4)], 'dt'); s.pudelko(x+.015, x+.055, y+.14, y+.24, d/2-.02, d/2-.018, 'bialy', 't'); x += .078
        elif tresc == 'rozne':                                           # książki, doniczki i pojemniki
            while x < w/2-.14:
                q = g.random()
                if q < .4:
                    for _ in range(g.integers(3, 8)):
                        if x < w/2-.06: b = g.uniform(.018, .045); s.pudelko(x, x+b-.002, y, y+min(H*.8, g.uniform(.17, .27)), -d/2+.02, d/2-.07, ['#2f7a52|0.7', '#d9c9a0|0.7', '#8f3a33|0.7', '#2f5078|0.7', '#e8e4da|0.7'][g.integers(5)], 'dt'); x += b
                elif q < .62: s.toczone([(.035, 0), (.045, .075), (.001, .07)], ['#efeeea|0.5', 'doniczka'][g.integers(2)], 8, c=(x+.06, y, 0)); [s.kula((x+.06+.03*math.cos(a), y+.11+.02*(i % 2), .03*math.sin(a)), .045, ['lisc', 'lisc2'][i % 2], 5, 3) for i, a in enumerate(np.linspace(0, 4.4, 3))]; x += .15
                elif q < .82: s.walec((x+.05, y, 0), (x+.05, y+g.uniform(.09, .17), 0), .038, ['#dfe6e4|0.2', '#efeeea|0.4', '#c98b43|0.5'][g.integers(3)], 8); x += .11
                x += g.uniform(.03, .2)
        elif tresc == 'sprzet':
            while x < w/2-.2: b = g.uniform(.16, .34); s.pudelko(x, min(x+b, w/2-.03), y, y+g.uniform(.1, H*.7), -d/2+.03, d/2-.05, ['#cfd2d0|0.5', '#3a3d42|0.5', '#c4b89a|0.6', '#6d7f8c|0.5', '#b89b72|0.8'][g.integers(5)], 'dt'); x += b+g.uniform(.02, .1)
    return s
@element('gablota')
def gablota(w=1.0, h=1.9, d=.35, kol='d:buk', tresc='puchary', ziarno=0):
    s = Siatka(); s.pudelko(-w/2, w/2, 0, .4, -d/2, d/2, kol, 'd'); s.pudelko(-w/2, w/2, h-.06, h, -d/2, d/2, kol); s.pudelko(-w/2, w/2, .4, h-.06, -d/2, -d/2+.012, kol, 't'); [s.pudelko(x-.012, x+.012, .4, h-.06, z-.012, z+.012, kol, 'dg') for x in (-w/2+.012, w/2-.012) for z in (d/2-.012,)]; g = np.random.default_rng(ziarno+31)
    for j in range(3):
        y = .4+j*(h-.46)/3; 
        if j: _szyba(s, -w/2+.02, w/2-.02, y-.004, y+.004, d/2-.03); s.pudelko(-w/2+.02, w/2-.02, y-.004, y, -d/2+.012, d/2-.03, '#cfdedb|0.2')
        for x in np.linspace(-w/2+.14, w/2-.14, max(2, int(w/.24))):
            if tresc == 'puchary': q = g.uniform(.7, 1.15); k = ['mosiadz', 'mosiadz', 'chrom'][g.integers(3)]; s.toczone([(.05*q, 0), (.05*q, .04*q), (.015*q, .06*q), (.015*q, .12*q), (.06*q, .17*q), (.07*q, .28*q)], k, 10, c=(x, y, 0))
            else: s.pudelko(x-.08, x+.08, y+.02, y+.26, -.02, -.01, ['bialy', 'krem', '#9fb7c9|0.6'][g.integers(3)])
    _szyba(s, -w/2+.02, w/2-.02, .4, h-.06, d/2-.008); return s

# ------------------------------------------------------------------ TABLICE, EKRANY, DROBIAZGI NA ŚCIANIE
@element('tablica')
def tablica(w=3.0, h=1.2, typ='zielona', tekst='', skrzydla=0, ramka_kol=None):
    """dolna krawędź w y=0; skrzydla>0 = rozkładane boki tablicy potrójnej"""
    s = Siatka(); tlo = {'zielona': '#2a4538', 'biala': '#f6f7f7', 'czarna': '#22262a'}[typ]; uv = SZYLDY.tablica(tekst, 240, max(64, int(240*h/w)), tlo) if typ != 'biala' or tekst else None; r = ramka_kol or ('alu' if typ != 'zielona' else 'd:sosna')
    if uv: s.obraz(-w/2, w/2, 0, h, .02, uv)
    else: s.czworokat([(-w/2, 0, .02), (w/2, 0, .02), (w/2, h, .02), (-w/2, h, .02)], 'tablica_biala')
    ramka(s, -w/2-.03, w/2+.03, -.03, h+.03, 0, .03, .03, r); s.pudelko(-w/2, w/2, -.05, -.03, .0, .08, r)
    for zn in (-1, 1):
        if skrzydla: 
            b = skrzydla; m = Siatka(); m.czworokat([(0, 0, .02), (b, 0, .02), (b, h, .02), (0, h, .02)], '#2a4538|0.75'); m.czworokat([(b, 0, 0), (0, 0, 0), (0, h, 0), (b, h, 0)], '#2a4538|0.75'); ramka(m, 0, b, -.02, h+.02, 0, .025, .03, r)
            if zn > 0: s.wstaw(m, w/2+.03, 0, .03, -28)
            else: s.wstaw(m, -w/2-.03-b*math.cos(math.radians(28)), 0, .03+b*math.sin(math.radians(28)), 28)
    return s
@element('korkowa')
def korkowa(w=1.6, h=1.0, nr=0, ramka_kol='d:buk'): s = Siatka(); s.obraz(-w/2, w/2, 0, h, .018, SZYLDY.korek_hol(nr) if isinstance(nr, str) else SZYLDY.korek(nr % 6, max(160, round(2.5*min(w/h, 2))*80), 200 if w/h < 2 else max(80, round(10*h/w)*40))); ramka(s, -w/2-.03, w/2+.03, -.03, h+.03, 0, .035, .03, ramka_kol); return s
@element('ekran_proj')
def ekran_proj(w=2.0, h=1.5, tekst=None): 
    s = Siatka(); s.walec((-w/2-.06, h+.05, .06), (w/2+.06, h+.05, .06), .045, 'bialy', 10); 
    if tekst: s.obraz(-w/2, w/2, 0, h, .06, SZYLDY.ekran_tekst(tekst))
    else: s.czworokat([(-w/2, 0, .06), (w/2, 0, .06), (w/2, h, .06), (-w/2, h, .06)], '#f3f4f3|0.7')
    s.czworokat([(w/2, 0, .055), (-w/2, 0, .055), (-w/2, h, .055), (w/2, h, .055)], '#d5d6d5|0.7'); s.pudelko(-w/2, w/2, -.03, 0, .05, .07, 'plastik_czarny'); return s
@element('tv')
def tv(w=1.1, nr=2, stojak=False, tekst=None, wyl=False):
    s = Siatka(); h = w*.57; y0 = 1.0 if stojak else 0; s.pudelko(-w/2, w/2, y0, y0+h, .03, .08, 'plastik_czarny'); s.czworokat([(-w/2+.015, y0+.02, .081), (w/2-.015, y0+.02, .081), (w/2-.015, y0+h-.015, .081), (-w/2+.015, y0+h-.015, .081)], 'ekran') if wyl else s.obraz(-w/2+.015, w/2-.015, y0+.02, y0+h-.015, .081, SZYLDY.ekran_tekst(tekst) if tekst else SZYLDY.pulpit(nr))
    if stojak: s.pudelko(-.03, .03, .05, y0+.3, -.02, .03, 'plastik_czarny'); s.pudelko(-.45, .45, 0, .05, -.05, .0, 'plastik_czarny'); [s.pudelko(x-.025, x+.025, 0, .05, -.3, .3, 'plastik_czarny') for x in (-.42, .42)]
    return s
@element('projektor')
def projektor(): s = Siatka(); s.walec((0, -.12, 0), (0, 0, 0), .02, 'bialy', 8); s.pudelko(-.17, .17, -.24, -.12, -.13, .13, 'bialy'); s.walec((.07, -.18, .13), (.07, -.18, .15), .035, 'ekran', 10); return s
@element('tablica_interaktywna')
def tablica_interaktywna(w=1.7, nr=1): s = Siatka(); h = w*.72; s.pudelko(-w/2-.04, w/2+.04, -.04, h+.04, 0, .03, 'jasnoszary', 't'); s.obraz(-w/2, w/2, 0, h, .031, SZYLDY.pulpit(nr)); s.pudelko(-.04, .04, h+.04, h+.10, 0, .7, 'bialy'); s.pudelko(-.14, .14, h+.05, h+.2, .6, .85, 'bialy'); return s
@element('gasnica')
def gasnica(): s = Siatka(); s.toczone([(.07, .02), (.078, .05), (.078, .42), (.05, .49), (.022, .52), (.022, .56)], 'czerwony', 12, c=(0, 0, .09)); s.pudelko(-.02, .05, .55, .6, .06, .12, 'czarny'); s.rura([(.03, .54, .1), (.1, .45, .1), (.1, .15, .1)], .011, 'czarny', 6); return s
@element('hydrant')
def hydrant(): s = Siatka(); s.pudelko(-.35, .35, 0, .75, 0, .2, 'czerwony', 't'); s.pudelko(-.33, .33, .02, .73, .2, .206, '#c4352d|0.4', 't'); s.obraz(-.13, .13, .24, .55, .208, SZYLDY.hydrant()); return s
@element('wyjscie')
def wyjscie(): s = Siatka(); s.pudelko(-.17, .17, 0, .17, 0, .05, 'bialy', 't'); s.obraz(-.16, .16, .01, .16, .051, SZYLDY.wyjscie()); return s
@element('zegar')
def zegar(): s = Siatka(); s.walec((0, .15, 0), (0, .15, .035), .155, 'plastik_czarny', 20, denka=(False, True)); u0, v0, u1, v1 = SZYLDY.zegar(); from_ = [(math.cos(a), math.sin(a)) for a in np.linspace(0, 2*math.pi, 21)[:-1]]; P = np.array([(.14*c, .15+.14*q, .036) for c, q in from_]); U = np.array([(u0+(u1-u0)*(.5+.47*c), v0+(v1-v0)*(.5-.47*q)) for c, q in from_]); s._d('szyldy', P, np.tile((0, 0, 1), (20, 1)), U, [(0, i, i+1) for i in range(1, 19)]); return s
@element('sygnalizator')
def sygnalizator(): s = Siatka(); s.toczone([(.05, -.05), (.052, -.015), (.05, 0)], 'bialy', 10); s._pierscien((0, 0, 0), .05, .001, -.05, 'bialy', 10, 'paleta') if False else s.walec((0, -.052, 0), (0, -.05, 0), .05, 'bialy', 10, denka=(True, False)); return s
@element('skrzynka')
def skrzynka(w=.5, h=.7, d=.14, kol='jasnoszary'): s = Siatka(); s.pudelko(-w/2, w/2, 0, h, 0, d, kol, 't'); s.pudelko(-w/2+.015, w/2-.015, .015, h-.015, d, d+.006, kol, 't'); return s
@element('kamera')
def kamera():
    """kamera na wysięgniku ze ściany"""
    s = Siatka(); s.walec((0, .03, 0), (0, .03, .02), .04, 'bialy', 10); s.rura([(0, .03, .01), (0, .03, .12), (0, .06, .16)], .012, 'bialy', 6); s.walec((-.09, .085, .16), (.09, .06, .18), .032, 'bialy', 12); s.walec((-.095, .086, .1595), (-.088, .085, .16), .028, 'plastik_czarny', 12); return s
@element('klimatyzator')
def klimatyzator(w=.9): s = Siatka(); s.pudelko(-w/2, w/2, 0, .29, 0, .2, 'bialy', 't'); s.pudelko(-w/2+.05, w/2-.05, .02, .06, .2, .204, 'ciemnoszary', 't'); return s
@element('rura_scienna')
def rura_scienna(L=3.0, r=.02, kol='zeliwo', pion=False): s = Siatka(); s.walec((0, 0, .05), (0, L, .05) if pion else (L, 0, .05), r, kol, 8); return s
@element('kanal')
def kanal(L=3.0, w=.12, h=.03, kol='plastik_czarny'): s = Siatka(); s.pudelko(0, L, 0, h, -w/2, w/2, kol, 'd'); return s
@element('kratka')
def kratka(w=.2, h=.2, kol='#e6dcc4|0.5'):
    """kratka wentylacyjna: rama i skośne listwy"""
    s = Siatka(); s.pudelko(-w/2, w/2, 0, h, 0, .004, '#3a3834|0.8', 't'); ramka(s, -w/2, w/2, 0, h, 0, .014, .018, kol); [s.czworokat([(-w/2+.016, y, .013), (w/2-.016, y, .013), (w/2-.016, y+.012, .005), (-w/2+.016, y+.012, .005)], kol) for y in np.linspace(.02, h-.034, max(3, round(h/.025)))]; return s
@element('lustro')
def lustro(w=3.0, h=1.8): s = Siatka(); s.czworokat([(-w/2, 0, .012), (w/2, 0, .012), (w/2, h, .012), (-w/2, h, .012)], '#c3ced3|0.05|1.0'); ramka(s, -w/2-.01, w/2+.01, -.01, h+.01, 0, .012, .016, 'alu'); return s
@element('listwa')
def listwa(L=2.0, h=.1, gr=.02, kol='d:bordo'): s = Siatka(); s.pudelko(-L/2, L/2, 0, h, 0, gr, kol, 't'); return s

# ------------------------------------------------------------------ RÓŻNE
@element('kosz')
def kosz(kol='szary', r=.15, h=.35, worek=False):
    s = Siatka(); s.toczone([(r*.8, 0), (r, h)], kol, 12); s.walec((0, .01, 0), (0, .02, 0), r*.8, kol, 12); s.walec((0, h-.02, 0), (0, h-.015, 0), r*.97, 'czarny', 12)
    if worek:                                                          # czarny worek wywinięty na zewnątrz
        n = 14; W = [[(q*math.cos(2*math.pi*i/n), y+.012*math.sin(i*2.4+j), q*math.sin(2*math.pi*i/n)) for i in range(n) for q in [r*f+.006*math.sin(i*1.9+j*2)]] for j, (f, y) in enumerate(((1.06, h*.5), (1.16, h*.72), (1.17, h+.03), (.8, h+.05), (.72, h-.015)))]
        for A, B in zip(W, W[1:]): [s.czworokat([A[(i+1) % n], A[i], B[i], B[(i+1) % n]], '#17181a|0.45') for i in range(n)]
    return s
@element('kosze_segregacja')
def kosze_segregacja(n=3):
    s = Siatka(); 
    for i in range(n): x = (i-(n-1)/2)*.42; k = ['zolty', 'niebieski', 'zielony', 'braz', 'czarny'][i]; s.pudelko(x-.18, x+.18, 0, .72, -.16, .16, k, 'd'); s.pudelko(x-.19, x+.19, .72, .8, -.17, .17, k, 'd'); s.pudelko(x-.11, x+.11, .755, .785, .17, .172, 'czarny', 't')
    return s
@element('automat')
def automat(kol='#9e1f24|0.4', h=1.83, w=.85, typ='przekaski'):
    s = Siatka(); s.pudelko(-w/2, w/2, .06, h, -.4, .4, kol, 'd'); 
    if typ == 'przekaski':
        s.pudelko(-w/2+.05, w/2-.23, .55, h-.12, .4, .402, '#0f1114|0.2', 't')
        for j in range(5):
            for i in range(5): x = -w/2+.1+i*(w-.38)/5; y = .6+j*.215; s.pudelko(x, x+.075, y, y+.13, .403, .41, ['#d9a531|0.5', '#b3302a|0.5', '#2f5f9a|0.5', '#6f9a4a|0.5', '#c46a2c|0.5', '#e6e1d4|0.5'][(i*3+j*5) % 6], 't')
        s.pudelko(w/2-.19, w/2-.05, .95, 1.4, .4, .41, 'ciemnoszary', 't'); s.pudelko(w/2-.17, w/2-.07, 1.28, 1.36, .41, .412, 'ekran_wl', 't'); s.pudelko(-w/2+.1, w/2-.28, .25, .42, .4, .404, 'czarny', 't')
    else: s.pudelko(-w/2+.06, w/2-.06, .9, h-.1, .4, .404, '#5b3b28|0.4', 't'); s.pudelko(-.1, .1, .55, .8, .4, .404, 'czarny', 't'); s.pudelko(w/2-.2, w/2-.08, 1.0, 1.5, .404, .41, 'jasnoszary', 't')
    return s
@element('roslina')
def roslina(h=1.4, r=.45, typ='wysoka', ziarno=0):
    s = Siatka(); g = np.random.default_rng(ziarno+3); d = min(.17, h*.14); s.toczone([(d*.75, 0), (d, d*1.7)], ['doniczka', 'bialy', 'braz'][ziarno % 3], 12); s.walec((0, d*1.55, 0), (0, d*1.6, 0), d*.95, 'ziemia', 12); y0 = d*1.6
    from .przyroda import lisc
    if typ == 'wysoka':                                                # pęd z rozetami długich, przewieszonych liści
        s.walec((0, y0, 0), (.03, y0+(h-y0)*.62, .02), .013, 'braz', 6)
        for i in range(44): t = (i+.5)/44; lisc(s, (.03*t, y0+(h-y0)*(.06+.56*t), .02*t), i*2.399+g.uniform(-.25, .25), r*g.uniform(.95, 1.45)*(1.15-.35*t), r*g.uniform(.055, .085), 38+38*t+g.uniform(-9, 9), g.uniform(75, 125), ['lisc', 'lisc2', '#2c5426|0.45'][i % 3], 5)
    else:                                                              # niska kępa szerszych liści
        for i in range(30): t = (i+.5)/30; k = i*2.399+g.uniform(-.3, .3); lisc(s, (.35*d*math.cos(k), y0, .35*d*math.sin(k)), k, (h-y0)*g.uniform(.75, 1.15)+r*.35, r*g.uniform(.09, .16), 82-46*t+g.uniform(-8, 8), g.uniform(70, 115), ['lisc', 'lisc2', '#3d6b2f|0.5'][i % 3], 4)
    return s
@element('sztaluga')
def sztaluga(nr=0):
    s = Siatka(); k = 'd:brzoza'
    for x in (-.24, .24): s.rura([(x*1.35, 0, .12), (x*.35, 1.75, -.06)], .014, k, 5)
    s.rura([(0, 0, -.45), (0, 1.65, -.07)], .014, k, 5); s.pudelko(-.4, .4, .58, .61, .04, .1, k); m = Siatka()
    def r(d, W, H, im):
        from .szyldy import napis
        d.rectangle((0, 0, W, H), fill='#24272b'); napis(d, ['HISTORIA\nSZKOŁY', 'ABSOLWENCI', 'KRONIKA'][nr % 3], (W*.1, H*.04, W*.9, H*.16), 'sans', '#d7d9da'); d.ellipse((W*.42, H*.17, W*.58, H*.29), outline='#d7d9da', width=4)
        for i in range(3):
            for j in range(3): d.rectangle((W*(.08+i*.3), H*(.34+j*.21), W*(.32+i*.3), H*(.50+j*.21)), fill=['#6f7478', '#8a8d90', '#5b6064'][(i+j) % 3]); d.line((W*(.08+i*.3), H*(.52+j*.21), W*(.28+i*.3), H*(.52+j*.21)), fill='#b9bcbe', width=2)
    m.obraz(-.36, .36, 0, 1.0, .012, SZYLDY.daj(('sztaluga', nr % 3), 144, 200, r)); m.pudelko(-.37, .37, -.01, 1.01, -.01, .01, 'jasnoszary'); 
    c, q = math.cos(math.radians(-7)), math.sin(math.radians(-7))
    for mat in m.cz: P, N, U, T = m.tablice(mat); R = np.array([[1, 0, 0], [0, c, -q], [0, q, c]]); s._d(mat, P @ R.T+np.array([0, .62, .07]), N @ R.T, U, T)
    return s
@element('mata')
def mata(w=2.0, d=1.2, kol='#2f3236|0.95'): s = Siatka(); s.pudelko(-w/2, w/2, 0, .012, -d/2, d/2, kol, 'd'); return s
@element('wieszak')
def wieszak(L=2.4, h=1.75, dwu=True):
    s = Siatka(); [s.pudelko(x-.02, x+.02, 0, h, -.02, .02, '#5b6a78|0.5') for x in (-L/2+.03, L/2-.03)]; [s.pudelko(x-.02, x+.02, 0, .03, -.25, .25, '#5b6a78|0.5') for x in (-L/2+.03, L/2-.03)]
    for y in (h-.06, h-.5): s.pudelko(-L/2, L/2, y, y+.06, -.03, .03, 'd:brzoza')
    for i in range(int(L/.14)):
        x = -L/2+.1+i*.14
        for z in ((-1, 1) if dwu else (1,)): s.rura([(x, h-.03, z*.03), (x, h-.05, z*.09), (x, h, z*.11)], .006, 'stal', 4)
    return s
@element('kurtki')
def kurtki(L=2.4, h=1.7, n=10, ziarno=0):
    s = Siatka(); g = np.random.default_rng(ziarno+11)
    for i in range(n): x = -L/2+.15+(L-.3)*i/(n-1)+g.uniform(-.03, .03); z = g.choice([-.14, .14]); b = g.uniform(.18, .24); k = ['#23272f|0.9', '#2f4a6b|0.9', '#6d2f33|0.9', '#4c5a45|0.9', '#8a8d90|0.9', '#1d1e20|0.9', '#b08a4a|0.9'][g.integers(7)]; y1 = h-.12; y0 = y1-g.uniform(.65, .95); s.walec((x, y0, z), (x, y1-.12, z), b*.62, k, 7, b*.55); s.walec((x, y1-.12, z), (x, y1+.02, z), b*.55, k, 7, .04); [s.walec((x+q*b*.62, y0+.12, z), (x+q*b*.42, y1-.12, z), .045, k, 5) for q in (-1, 1)]
    return s
@element('sztandar')
def sztandar(kol='#b3202a|0.85', h=2.35):
    """sztandar zwisający z drzewca, ze złotym obszyciem i rysunkiem atomu"""
    s = Siatka(); s.walec((0, 0, 0), (0, h, 0), .017, 'd:dab', 8); s.kula((0, h+.04, 0), .05, 'mosiadz', 8, 6); s.walec((0, 0, 0), (0, .03, 0), .14, 'd:dab', 12); s.walec((0, h-.12, 0), (.62, h-.12, 0), .011, 'd:dab', 6)
    n = 9; xs = np.linspace(.02, .60, n); zs = .028*np.where(np.arange(n) % 2, 1, -1)
    for i in range(n-1):
        for y0, y1, k in ((h-1.12, h-1.06, 'mosiadz'), (h-1.06, h-.13, kol)): s.czworokat([(xs[i], y0, zs[i]), (xs[i+1], y0, zs[i+1]), (xs[i+1], y1, zs[i+1]*.6), (xs[i], y1, zs[i]*.6)], k, dwustronny=True)
    c = np.array([.31, h-.6, .034]); 
    for a in (0, 60, 120):
        q = [c+np.array([.2*math.cos(t)*math.cos(math.radians(a))-.075*math.sin(t)*math.sin(math.radians(a)), .2*math.cos(t)*math.sin(math.radians(a))+.075*math.sin(t)*math.cos(math.radians(a)), 0]) for t in np.linspace(0, 2*math.pi, 17)]; s.rura(q, .006, '#d9ae3c|0.4|0.6', 4)
    s.kula(c, .03, '#d9ae3c|0.4|0.6', 8, 5); return s
@element('godlo')
def godlo(w=.42): s = Siatka(); s.obraz(-w/2, w/2, 0, w*1.25, .02, SZYLDY.godlo()); ramka(s, -w/2-.02, w/2+.02, -.02, w*1.25+.02, 0, .025, .03, 'd:sosna'); return s
@element('kwietnik')
def kwietnik(h=.4, ziarno=1): return roslina(h, .22, 'niska', ziarno)

# ------------------------------------------------------------------ PRACOWNIE
@element('stol_warsztatowy')
def stol_warsztatowy(w=1.5, d=.75, h=.8, kol='d:brzoza', przyrzady=True, ziarno=0):
    """ciężki stół z drewnianymi nogami; opcjonalnie półka z przyrządami"""
    s = Siatka(); s.wstaw(stol(w, d, h, kol, 'ciemnoszary', 'drewniany', .04)); g = np.random.default_rng(ziarno)
    if przyrzady:
        s.pudelko(-w/2+.05, w/2-.05, h+.18, h+.2, -d/2+.02, -d/2+.3, kol); [s.pudelko(x-.012, x+.012, h, h+.2, -d/2+.03, -d/2+.29, kol) for x in (-w/2+.07, w/2-.07)]
        for x in np.linspace(-w/2+.28, w/2-.28, max(2, int(w/.5))): s.wstaw(przyrzad(['oscyloskop', 'zasilacz', 'generator'][g.integers(3)]), x, h+.2, -d/2+.16)
    return s
@element('przyrzad')
def przyrzad(typ='oscyloskop'):
    s = Siatka()
    if typ == 'oscyloskop': s.pudelko(-.17, .17, 0, .17, -.11, .1, '#d6d3c6|0.5'); s.pudelko(-.155, .01, .025, .15, .1, .104, '#17324a|0.3|0|0.3', 't'); [s.walec((x, y, .1), (x, y, .118), .011, 'ciemnoszary', 6) for x in (.05, .095, .14) for y in (.04, .085, .13)]
    elif typ == 'zasilacz': s.pudelko(-.12, .12, 0, .15, -.13, .11, '#c5c8c6|0.5'); [s.pudelko(x-.045, x+.045, .09, .13, .11, .113, '#2a0f10|0.3|0|0.2', 't') for x in (-.055, .055)]; [s.walec((x, .04, .11), (x, .04, .13), .012, k, 6) for x, k in ((-.08, 'czerwony'), (-.04, 'czarny'), (.04, 'czerwony'), (.08, 'czarny'))]
    elif typ == 'opornica': s.walec((-.2, .085, 0), (.2, .085, 0), .07, '#85898b|0.5', 12); [s.pudelko(x-.012, x+.012, 0, .17, -.08, .08, '#54595c|0.5', 'd') for x in (-.21, .21)]; s.walec((-.21, .175, 0), (.21, .175, 0), .007, 'alu', 6); s.pudelko(-.03, .03, .15, .2, -.025, .025, 'czarny')
    elif typ == 'dekada': s.pudelko(-.25, .25, 0, .11, -.07, .07, '#76828c|0.5', 'd'); [s.walec((x, .11, 0), (x, .135, 0), .022, 'czarny', 8) for x in np.linspace(-.19, .19, 5)]
    elif typ == 'miernik': s.pudelko(-.1, .1, 0, .07, -.11, .11, '#b9bab6|0.5', 'd'); s.pudelko(-.085, .085, .07, .074, -.1, .02, '#f4f4ee|0.4', 'd'); [s.walec((x, .07, .07), (x, .088, .07), .014, 'czarny', 6) for x in (-.05, .05)]
    elif typ == 'skrzynka': s.pudelko(-.24, .24, 0, .1, -.12, .12, '#24272b|0.5', 'd'); [s.walec((x, .1, .05), (x, .115, .05), .013, '#c9cac6|0.5', 6) for x in np.linspace(-.18, .18, 6)]
    elif typ == 'cewka': s.walec((-.12, .13, 0), (.12, .13, 0), .1, '#2f5b46|0.6', 14); [s.walec((x-.008, .13, 0), (x+.008, .13, 0), .13, '#e9e7df|0.5', 16) for x in (-.12, .12)]
    elif typ == 'wylacznik': s.pudelko(-.09, .09, 0, .06, -.07, .07, '#e0a21c|0.5', 'd'); s.walec((0, .06, .02), (0, .1, .02), .025, 'czerwony', 10)
    elif typ == 'wiertarka': s.pudelko(-.12, .12, 0, .05, -.2, .16, '#2b4a78|0.5', 'd'); s.walec((0, .05, -.12), (0, .62, -.12), .035, 'alu', 10); s.pudelko(-.1, .1, .22, .245, -.1, .13, '#2b4a78|0.5'); s.pudelko(-.09, .09, .4, .56, -.2, .14, '#2b4a78|0.5'); s.pudelko(-.11, .11, .56, .68, -.24, .17, '#e3b81f|0.5'); s.walec((0, .3, .06), (0, .4, .06), .018, 'alu', 8)
    else: s.pudelko(-.14, .14, 0, .1, -.12, .1, '#e2dfd3|0.5'); s.pudelko(-.12, 0, .035, .08, .1, .103, '#103a24|0.3|0|0.25', 't'); [s.walec((x, .05, .1), (x, .05, .118), .013, 'ciemnoszary', 6) for x in (.04, .09)]
    return s
@element('stolik_polki')
def stolik_polki(w=.55, d=.45, h=.95, kol='#cdb9a4|0.6'):
    """wysoki stolik na kółkach z dwiema półkami"""
    s = Siatka(); n = [(x, z) for x in (-w/2+.013, w/2-.013) for z in (-d/2+.013, d/2-.013)]; [s.pudelko(x-.0125, x+.0125, .06, h-.02, z-.0125, z+.0125, 'czarny', 'dg') for x, z in n]; [s.walec((x-.012, .035, z), (x+.012, .035, z), .035, 'ciemnoszary', 8) for x, z in n]; [s.pudelko(-w/2, w/2, y-.02, y, -d/2, d/2, kol) for y in (h, .58)]; return s
@element('panel_lab')
def panel_lab(w=1.5, d=.75, h=.76, kol='#e4e1d6|0.5', monitor_=False, nr=0):
    """stanowisko elektroniczne: biurko, panel przyrządów na białych słupkach, monitory nad nim i ciemna półka u góry"""
    s = Siatka(); s.wstaw(stol(w, d, h, kol, 'ciemnoszary', 'rurki', .03)); z0 = -d/2+.02
    for x in (-w/2+.03, w/2-.03): s.pudelko(x-.02, x+.02, h, 2.14, z0, z0+.04, 'bialy', 'd'); s.pudelko(x-.012, x+.012, 2.05, 2.1, z0, z0+.3, 'bialy')
    s.pudelko(-w/2+.05, w/2-.05, 1.10, 1.45, z0+.01, z0+.16, '#b9c0c4|0.5'); s.pudelko(-w/2, w/2, 2.10, 2.13, z0, z0+.34, '#4a3a33|0.5')
    for i in range(int((w-.1)/.25)):
        x = -w/2+.18+i*.25; zz = z0+.16
        s.pudelko(x-.1, x+.1, 1.13, 1.42, zz, zz+.006, ['#dfe3e4|0.5', '#3e464e|0.5'][i % 2], 't'); s.pudelko(x-.07, x+.07, 1.31, 1.39, zz+.006, zz+.01, ['#14301f|0.3|0|0.3', '#17324a|0.3|0|0.3'][i % 2], 't'); [s.walec((x+q, 1.19, zz+.006), (x+q, 1.19, zz+.025), .012, ['czerwony', 'czarny', 'zolty'][j], 6) for j, q in enumerate((-.05, 0, .05))]
    if monitor_:
        for i, x in enumerate((-w*.25, w*.25)): _monitor(s, x, 1.42, z0+.1, 0, nr+i, .5)
    s.wstaw(laptop(nr), -w*.24, h, .04); s.wstaw(przyrzad(['oscyloskop', 'zasilacz'][nr % 2]), w*.26, h, -.05); return s
@element('laptop')
def laptop(nr=0):
    s = Siatka(); s.pudelko(-.17, .17, 0, .02, -.02, .22, '#3a3d42|0.5', 'd'); s.pudelko(-.155, .155, .02, .022, .02, .14, 'plastik_czarny', 'd'); u0, v0, u1, v1 = SZYLDY.pulpit(nr); b = -.09
    s.czworokat([(-.17, .02, -.02), (.17, .02, -.02), (.17, .24, b), (-.17, .24, b)], 'plastik_czarny', dwustronny=True); s.czworokat([(-.16, .032, -.0195), (.16, .032, -.0195), (.16, .232, b+.0045), (-.16, .232, b+.0045)], None, 'szyldy', uv=np.array([(u0, v1), (u1, v1), (u1, v0), (u0, v0)])); return s
@element('wozek_narzedziowy')
def wozek_narzedziowy(w=.9, h=1.55):
    """stolik na kółkach z perforowaną płytą na narzędzia"""
    s = Siatka(); k = '#8d979d|0.45'; [s.pudelko(x-.015, x+.015, .08, .82, z-.015, z+.015, k) for x in (-w/2+.02, w/2-.02) for z in (-.22, .22)]; [s.walec((x-.01, .04, z), (x+.01, .04, z), .04, 'czarny', 8) for x in (-w/2+.02, w/2-.02) for z in (-.22, .22)]
    s.pudelko(-w/2, w/2, .8, .83, -.25, .25, 'd:buk'); s.pudelko(-w/2+.02, w/2-.02, .3, .32, -.22, .22, k); s.pudelko(-w/2, w/2, .85, h, -.24, -.225, '#b9c1c4|0.5')
    for i in range(int(w/.09)):
        for j in range(5): x = -w/2+.06+i*.09; y = .93+j*.12; s.pudelko(x-.012, x+.012, y-.012, y+.012, -.225, -.224, '#5c6469|0.6', 't')
    for i, q in enumerate((-.3, -.18, -.05, .1, .24)): s.pudelko(q*w-.012, q*w+.012, 1.12, 1.12+.12+.03*(i % 3), -.224, -.2, ['czerwony', 'niebieski', 'zolty', 'czarny', 'czerwony'][i], 't')
    return s
@element('okablowanie')
def okablowanie(L=.8, kol='zolty', ziarno=0):
    s = Siatka(); g = np.random.default_rng(ziarno)
    for i in range(7): x = g.uniform(-.2, .2); s.rura([(x, 0, .02), (x+g.uniform(-.1, .1), -L*.3, g.uniform(.04, .12)), (x+g.uniform(-.1, .1), -L*.7, g.uniform(.03, .1)), (x*.5, -L, .02)], .005, kol, 4)
    return s

# ------------------------------------------------------------------ ORKIESTRA
@element('perkusja')
def perkusja(kol='#7a1f24|0.3'):
    s = Siatka(); s.walec((0, .28, -.2), (0, .28, .22), .28, kol, 18); s.walec((0, .28, .221), (0, .28, .222), .27, 'bialy', 18, denka=(False, True))
    for x, z, r, y, h in ((-.2, -.05, .13, .62, .2), (.2, -.05, .14, .62, .2), (.55, -.35, .2, .32, .32), (-.48, -.38, .18, .5, .15)): s.walec((x, y, z), (x, y+h, z), r, kol, 14, denka=(True, False)); s.walec((x, y+h, z), (x, y+h+.004, z), r*.98, 'bialy', 14); [s.walec((x+r*.8*math.cos(a), 0, z+r*.8*math.sin(a)), (x+r*.6*math.cos(a), y+.03, z+r*.6*math.sin(a)), .008, 'chrom', 5) for a in (0, 2.1, 4.2)]
    for x, z, y, r in ((-.75, -.1, 1.02, .2), (.7, .0, 1.15, .24)): s.walec((x, 0, z), (x, y, z), .01, 'chrom', 6); s.walec((x, y, z), (x, y+.025, z), r, 'mosiadz', 16, .02)
    s.walec((0, 0, -.75), (0, .48, -.75), .02, 'chrom', 6); s.walec((0, .48, -.75), (0, .55, -.75), .17, 'czarny', 14); return s
@element('kongi')
def kongi(): 
    s = Siatka(); 
    for x, q in ((-.18, 1.0), (.18, .94)): s.toczone([(.11, .05), (.15, .35), (.165, .5), (.14, .75*q)], 'd:sosna' if False else '#c4823f|0.4', 14, c=(x, 0, 0)); s.walec((x, .75*q, 0), (x, .755*q, 0), .138, 'krem', 14)
    return s
@element('pulpit_nuty')
def pulpit_nuty(): 
    s = Siatka(); s.walec((0, 0, 0), (0, 1.0, 0), .01, 'chrom', 6); [s.rura([(0, .22, 0), (.24*math.cos(a), 0, .24*math.sin(a))], .007, 'chrom', 5) for a in (.5, 2.6, 4.7)]; s.czworokat([(-.24, 1.0, .06), (.24, 1.0, .06), (.24, 1.3, -.06), (-.24, 1.3, -.06)], 'plastik_czarny', dwustronny=True); s.czworokat([(-.15, 1.02, .056), (.13, 1.02, .056), (.13, 1.26, -.04), (-.15, 1.26, -.04)], 'bialy'); return s
@element('gitara')
def gitara(kol='#b5642c|0.3'):
    s = Siatka(); s.toczone([(0.001, 0), (.001, 0)], kol, 6) if False else None
    s.kula((0, .36, 0), .19, kol, 14, 8, 1.05); s.kula((0, .60, 0), .145, kol, 14, 8, 1.0); s.pudelko(-.024, .024, .7, 1.15, .02, .045, 'd:orzech'); s.pudelko(-.035, .035, 1.15, 1.3, .015, .035, 'd:orzech'); s.walec((0, .48, .13), (0, .48, .188), .05, 'czarny', 12); s.rura([(-.15, 0, .15), (0, .3, -.12), (.15, 0, .15)], .01, 'czarny', 5); s.rura([(0, .3, -.12), (0, 0, -.25)], .01, 'czarny', 5); return s
@element('wzmacniacz')
def wzmacniacz(w=.6, h=.55): s = Siatka(); s.pudelko(-w/2, w/2, .02, h, -.14, .14, 'czarny'); s.pudelko(-w/2+.03, w/2-.03, .05, h*.76, .14, .144, '#3c3d40|0.9', 't'); s.pudelko(-w/2+.03, w/2-.03, h*.8, h*.94, .14, .146, 'alu', 't'); return s
@element('pianino')
def pianino(): s = Siatka(); s.pudelko(-.73, .73, 0, 1.15, -.3, .05, 'd:mahon', 'd'); s.pudelko(-.73, .73, .6, .75, .05, .33, 'd:mahon'); s.pudelko(-.62, .62, .75, .765, .16, .32, 'bialy'); [s.pudelko(-.6+i*.05, -.578+i*.05, .765, .775, .16, .26, 'czarny') for i in range(24) if i % 7 not in (2, 6)]; [s.pudelko(x-.03, x+.03, 0, .6, .24, .3, 'd:mahon') for x in (-.7, .7)]; return s

# ------------------------------------------------------------------ ELEMENTY Z KONKRETNYCH MIEJSC SZKOŁY
@element('tablica_stojaca')
def tablica_stojaca(w=1.6, h=1.05, nr=0, kol='plastik_czarny', tlo='#3a322c', y0=.75, rama=None, pusta=False):
    s = Siatka(); s.pudelko(-w/2, w/2, y0, y0+h, -.012, .012, kol if not pusta else tlo+'|0.6', 'f' if not pusta else ''); pusta or s.obraz(-w/2, w/2, y0, y0+h, .016, SZYLDY.korek(nr % 6+10, 220, 144, tlo)); ramka(s, -w/2-.03, w/2+.03, y0-.03, y0+h+.03, -.015, .035, .035, rama or kol)
    for x in (-w/2-.01, w/2+.01): s.pudelko(x-.018, x+.018, .05, y0+h, -.018, .018, kol); s.pudelko(x-.02, x+.02, .03, .07, -.3, .3, kol); [s.kula((x, .03, z), .03, 'czarny', 6, 4) for z in (-.28, .28)]
    return s
@element('fotel')
def fotel(w=.85, kol='tapicerka_zolta', n=1):
    """boksowy fotel lub sofa z podłokietnikami"""
    s = Siatka(); W = w*n if n > 1 else w; s.pudelko(-W/2, W/2, .1, .4, -.36, .36, kol, 'd'); s.pudelko(-W/2, W/2, .4, .7, -.36, -.2, kol, 'd'); [s.pudelko(x, x+.14, .4, .62, -.2, .36, kol, 'd') for x in (-W/2, W/2-.14)]; [s.walec((x, 0, z), (x, .1, z), .022, 'plastik_czarny', 6) for x in (-W/2+.07, W/2-.07) for z in (-.29, .29)]; return s
@element('kostka')
def kostka(b=.5, kol='#7fbf3a|0.9', h=.42): s = Siatka(); s.pudelko(-b/2, b/2, .02, h, -b/2, b/2, kol, 'd'); return s
@element('wieszak_szatnia')
def wieszak_szatnia(L=2.9, H=3.05, h=1.72):
    """poziome belki z hakami między słupkami sięgającymi sufitu"""
    s = Siatka(); k = '#4a2c25|0.5'; [s.pudelko(x-.03, x+.03, 0, H, -.03, .03, k, 'dg') for x in (-L/2+.06, L/2-.06)]
    for z in (-.16, 0, .16): s.walec((-L/2, h, z), (L/2, h, z), .012, k, 6)
    for i in range(int(L/.16)):
        x = -L/2+.1+i*.16
        for z in (-.16, 0, .16): s.rura([(x, h, z), (x+.03, h+.09, z+.03)], .007, 'stal', 4); s.rura([(x, h, z), (x-.03, h-.06, z+.04), (x-.03, h-.02, z+.07)], .006, 'stal', 4)
    return s
@element('gablota_scienna')
def gablota_scienna(w=2.2, h=.85, nr=0, kol='d:bordo', gora=.12, pola=1):
    """oszklona gablota: u góry deska wysokości gora, pola = liczba części rozdzielonych listwą"""
    s = Siatka(); ramka(s, -w/2-.09, w/2+.09, -.09, h+gora+.08, 0, .09, .05, kol); s.pudelko(-w/2, w/2, h, h+gora, 0, .045, kol, 't'); _szyba(s, -w/2, w/2, 0, h, .04); X = np.linspace(-w/2, w/2, pola+1)
    for i, (a, b) in enumerate(zip(X, X[1:])): s.obraz(a, b, 0, h, .015, SZYLDY.korek(20+(nr+i) % 4, 256, 100, '#2f3338'))
    [s.pudelko(x-.035, x+.035, 0, h, .016, .047, kol, 't') for x in X[1:-1]]; pola > 1 or s.pudelko(-.012, .012, 0, h, .035, .046, 'alu', 't'); return s
@element('dzwonek')
def dzwonek(r=.1):
    """czerwony dzwonek ścienny"""
    s = Siatka(); s.pudelko(-.05, .05, .03, 2*r-.03, 0, .03, 'ciemnoszary', 't'); s.walec((0, r, .025), (0, r, .055), r, '#b3252b|0.35', 24); s.walec((0, r, .055), (0, r, .085), r*.97, '#b3252b|0.35', 24, r2=r*.45); s.walec((0, r, .085), (0, r, .095), .014, 'stal', 10); return s
@element('slup_okragly')
def slup_okragly(r=.2, h=3.05, kol='#ecd9c4|0.6', obwodka='#b7322b|0.5', gora=0, cokol=None, pas=(.16, .22)):
    """gora: wysokość, od której słup jest biały; cokol: kolor listwy przy posadzce; pas: odległości brzegów pierścienia w posadzce od słupa"""
    s = Siatka(); s.walec((0, 0, 0), (0, gora or h, 0), r, kol, 28, denka=(False, False)); gora and s.walec((0, gora, 0), (0, h, 0), r, '#f3f2ee|0.7', 28, denka=(False, False)); cokol and s.walec((0, 0, 0), (0, .09, 0), r+.006, cokol, 28, denka=(False, True))
    if obwodka: n = 36; [s.czworokat([((r+b)*math.cos(t0), .003, (r+b)*math.sin(t0)), ((r+b)*math.cos(t1), .003, (r+b)*math.sin(t1)), ((r+a)*math.cos(t1), .003, (r+a)*math.sin(t1)), ((r+a)*math.cos(t0), .003, (r+a)*math.sin(t0))], obwodka) for a, b in ((pas[1], pas[0]),) for t0, t1 in [(2*math.pi*i/n, 2*math.pi*(i+1)/n) for i in range(n)]]
    return s
@element('portal')
def portal(w=4.5, h=3.0, b=.22, gr=.03, kol='#5a3429|0.5', gora=0.0):
    """opaska dużego przejścia: dwa pionowe pasy i opcjonalna belka"""
    s = Siatka(); [s.pudelko(x, x+b, 0, h, 0, gr, kol, 'td') for x in (-w/2-b, w/2)]
    if gora: s.pudelko(-w/2-b, w/2+b, h, h+gora, 0, gr, kol, 't')
    return s
@element('belka_napis')
def belka_napis(w=4.6, h=.42, tekst='50-LECIE ELEKTRONIKA'):
    s = Siatka(); s.pudelko(-w/2, w/2, 0, h, 0, .06, '#241c1b|0.5', 't')
    def r(d, W, H, im):
        from .szyldy import napis
        d.rectangle((0, 0, W, H), fill='#241c1b'); napis(d, tekst, (W*.03, H*.1, W*.97, H*.9), 'sansb', '#c8463c')
    s.obraz(-w/2+.1, w/2-.1, .04, h-.04, .062, SZYLDY.daj(('belka', tekst), 384, 32, r)); return s
@element('sciana_1968')
def sciana_1968():
    """to, co wisi na boazerii holu głównego (układ z kadrów filmu 5,6–6,7 s i panoramy 02): x wzdłuż ściany od osi roku 1968, z=0 na licu desek"""
    s = Siatka(); k = '#17120f|0.45'; r = .013
    def luk(cx, cy, a, b, q0, q1, n=12): return [(cx+a*math.cos(math.radians(q0+(q1-q0)*i/n)), cy+b*math.sin(math.radians(q0+(q1-q0)*i/n)), .03) for i in range(n+1)]
    for x, linie in ((-.29, [[(-.045, 2.66, .03), (0, 2.71, .03), (0, 2.5, .03)]]), (-.1, [luk(0, 2.655, .05, .055, 0, 360), luk(-.02, 2.655, .07, .155, 0, -62)]), (.1, [luk(0, 2.555, .05, .055, 0, 360), luk(.02, 2.555, .07, .155, 180, 118)]), (.29, [luk(0, 2.655, .043, .05, 0, 360), luk(0, 2.553, .052, .053, 0, 360)])):
        for l in linie: s.rura([(x+a, b, c) for a, b, c in l], r, k, 6)
    for i, (x, y, w, h, kol) in enumerate(((.45, 2.05, .27, .37, '#2f4f86|0.5'), (.45, 1.52, .27, .34, '#7e2a26|0.5'), (.11, 2.06, .2, .3, 'bialy'), (.11, 1.72, .2, .28, 'bialy'), (.11, 1.42, .2, .28, 'bialy'), (-.24, 2.08, .2, .28, 'czarny'), (-.5, 2.08, .2, .28, 'd:mahon'), (-.78, 2.08, .2, .28, 'mosiadz'), (-1.06, 2.08, .2, .28, 'd:sosna'), (-1.36, 2.08, .2, .28, 'd:mahon'))):
        s.obraz(x-w/2, x+w/2, y, y+h, .012, SZYLDY.plakat(i % 5)); ramka(s, x-w/2-.03, x+w/2+.03, y-.03, y+h+.03, 0, .025, .03, kol)
    def relief(d, W, H, im):                                           # ciemna płyta z zatartym rysunkiem
        g = np.random.default_rng(50); d.rectangle((0, 0, W, H), fill='#2a221d')
        for i in range(46): x, y = g.uniform(0, W), g.uniform(H*.08, H*.95); a, b = g.uniform(.02, .07)*W, g.uniform(.05, .22)*H; q = int(g.uniform(22, 62)); d.ellipse((x-a, y-b, x+a, y+b), fill=(q+10, q+4, q))
        for i in range(26): x, y = g.uniform(0, W), g.uniform(0, H); d.line((x, y, x+g.uniform(-.12, .12)*W, y+g.uniform(-.3, .3)*H), fill='#5d4a3a', width=3)
    s.obraz(-1.41, .62, .03, .95, .018, SZYLDY.daj('relief_hol', 256, 116, relief)); ramka(s, -1.43, .64, .0, .97, 0, .03, .03, '#1c1714|0.4'); s.pudelko(-.055, -.03, .03, .95, .018, .03, '#1c1714|0.4', 't')
    return s
@element('zegar_wiezowy')
def zegar_wiezowy(w=.35, h=1.75, d=.2):
    """oszklona ciemna szafka z mechanizmem, prętem i obciążnikiem, zawieszona przy przejściu na klatkę"""
    s = Siatka(); k = '#241a15|0.45'; m = 'stal'; s.pudelko(-w/2, w/2, 0, h, 0, .015, k, 't'); [s.pudelko(*q, 0, d, k, 't') for q in ((-w/2, w/2, 0, .03), (-w/2, w/2, h-.03, h), (-w/2, -w/2+.02, .03, h-.03), (w/2-.02, w/2, .03, h-.03))]
    s.pudelko(-w/2+.05, w/2-.05, h-.34, h-.08, .05, .15, '#3b3936|0.4|0.5'); s.pudelko(-w/2+.05, w/2-.05, .07, .34, .04, .16, '#2f2e2c|0.4|0.5')                      # mechanizm u góry i skrzynka u dołu
    for x, y, r in ((-.05, h-.2, .07), (.06, h-.25, .045), (.05, h-.14, .03)): s.walec((x, y, .15), (x, y, .163), r, 'mosiadz', 16)
    for x in (-.09, .09): s.pudelko(x-.045, x+.045, .1, .3, .16, .168, '#8b8f92|0.35|0.5', 't')
    s.walec((0, .34, .1), (0, h-.34, .1), .006, m, 6); s.walec((0, .72, .1), (0, .98, .1), .028, 'chrom', 12); s.walec((.09, .34, .1), (.09, h-.34, .1), .004, m, 5); [s.kula((.09, y, .1), .016, 'bialy', 8, 5) for y in (.62, 1.1)]
    from .elementy import _szyba
    _szyba(s, -w/2+.02, w/2-.02, .03, h-.03, d-.008); return s
@element('kosz_klapa')
def kosz_klapa(w=.31, d=.29, h=.68, kol='#e2e3e0|0.5', klapa='#4a4c4e|0.5'):
    """plastikowy kosz z uchylną klapą w skośnej pokrywie; przód na +z"""
    s = Siatka(); a, b = w/2, d/2; y0, y1 = h*.68, h*.86; q = .93
    P = lambda x, y, z: (x, y, z)
    for A, B, k in (((q*a, 0, q*b), (a, y0, b), kol), ((a, y0, b), (a*1.02, y1, b*.96), klapa), ((a*1.02, y1, b*.96), (a*.8, h, b*.42), kol)):     # korpus, ciemny pas z klapą, pokrywa
        c0 = [(-A[0], A[1], A[2]), (A[0], A[1], A[2]), (A[0], A[1], -A[2]), (-A[0], A[1], -A[2])]; c1 = [(-B[0], B[1], B[2]), (B[0], B[1], B[2]), (B[0], B[1], -B[2]), (-B[0], B[1], -B[2])]
        for i in range(4): j = (i+1) % 4; s.czworokat([c0[i], c0[j], c1[j], c1[i]], k if k == kol or i == 0 else kol)
    s.czworokat([(-a*.8, h, b*.42), (a*.8, h, b*.42), (a*.8, h, -b*.42), (-a*.8, h, -b*.42)], kol); s.pudelko(-a*.8, a*.8, y0+.02, y1-.015, b*.99, b*1.03, '#2c2d2f|0.5', 't'); return s
@element('postument')
def postument(w=.34, h=.86, b=.58, kol='d:mahon'): s = Siatka(); s.pudelko(-w/2, w/2, 0, h-.03, -w/2, w/2, kol, 'd'); s.pudelko(-b/2, b/2, h-.03, h, -b*.36, b*.36, kol); return s
@element('rollup')
def rollup(w=.85, h=2.0, tytul='PRAKTYKI\nZAWODOWE', kol='#b5322c'):
    """zwijany baner na stopce: czerwony pas i trzy szare zdjęcia"""
    s = Siatka(); s.pudelko(-w/2-.02, w/2+.02, 0, .08, -.06, .06, 'alu', 'd'); s.walec((0, .08, -.03), (0, h, -.03), .01, 'alu', 6); s.pudelko(-w/2, w/2, h-.02, h+.01, -.015, .01, 'alu')
    def r(d, W, H, im):
        from .szyldy import napis
        d.rectangle((0, 0, W, H), fill='#f4f3ef'); napis(d, tytul, (W*.1, H*.02, W*.9, H*.12), 'sansb', '#3a3a3c'); d.rectangle((0, H*.14, W, H*.225), fill=kol)
        for i in range(3):
            y = H*(.28+i*.2); d.rectangle((W*.16, y, W*.84, y+H*.165), fill='#5d6266'); d.rectangle((W*.16, y+H*.1, W*.84, y+H*.165), fill='#43474a'); [d.rectangle((W*(.2+.13*j), y+H*(.03+.02*((i+j) % 3)), W*(.29+.13*j), y+H*.13), fill=['#8b9196', '#7a7f83', '#a3a8ab'][(i+j) % 3]) for j in range(5)]
        [d.rectangle((W*(.1+.22*j), H*.93, W*(.24+.22*j), H*.955), fill=['#3b5c8f', '#c9a23a', '#8d9194', '#3b5c8f'][j]) for j in range(4)]
    s.obraz(-w/2, w/2, .08, h-.02, .008, SZYLDY.daj(('rollup', tytul), 112, 256, r)); s.pudelko(-w/2, w/2, .08, h-.02, 0, .006, 'bialy', 'fgd'); return s
@element('tablica_zdjec')
def tablica_zdjec(w=1.9, h=1.3, y0=.78, kolumny=4, rzedy=3):
    """tablica na nogach z małymi zdjęciami w białych ramkach; na zdjęciach tylko umowne widoki budynku"""
    s = Siatka(); s.pudelko(-w/2, w/2, y0, y0+h, -.012, .012, 'd:bordo', 'f')
    def r(d, W, H, im):
        g = np.random.default_rng(12); d.rectangle((0, 0, W, H), fill='#4d3023')
        for i in range(kolumny):
            for j in range(rzedy):
                a, b = W/kolumny, H/rzedy; x, y = a*(i+.5)+g.uniform(-.03, .03)*a, b*(j+.5); u, v = a*.33, b*.29; d.rectangle((x-u, y-v, x+u, y+v), fill='#eeeae0'); u, v = u*.8, v*.72; hor = y+v*g.uniform(-.1, .4)
                d.rectangle((x-u, y-v, x+u, y+v), fill=['#9db4c8', '#b9c3c9', '#a8b7a6'][(i+j) % 3]); d.rectangle((x-u, hor, x+u, y+v), fill=['#6f7a5c', '#8a8576', '#73706b'][(i*2+j) % 3]); d.rectangle((x-u*.7, y-v*.45, x+u*g.uniform(.2, .8), hor), fill=['#c9b9a0', '#a7805e', '#d6d1c6'][(i+j*2) % 3]); [d.rectangle((x-u*.6+q*u*.28, y-v*.25, x-u*.45+q*u*.28, y-v*.02), fill='#5b6670') for q in range(3)]
    s.obraz(-w/2, w/2, y0, y0+h, .016, SZYLDY.daj(('tablica_zdjec', kolumny, rzedy), 304, 208, r)); ramka(s, -w/2-.04, w/2+.04, y0-.04, y0+h+.04, -.015, .03, .045, 'd:bordo')
    for x in (-w/2+.35, w/2-.35): s.pudelko(x-.015, x+.015, .02, y0, -.015, .015, 'plastik_czarny'); s.pudelko(x-.015, x+.015, 0, .025, -.22, .22, 'plastik_czarny', 'd')
    return s
@element('stol_pierscien')
def stol_pierscien(w=7.0, d=2.0, szer=.62, h=.75, kol='#c08a55|0.45', n=40):
    """długi owalny stół z pustym środkiem (biblioteka, PC3)"""
    from shapely.geometry import Polygon, LineString
    from .rdzen import triangulacja
    from .siatka import PALETA
    s = Siatka(); o = LineString([(-w/2+d/2, 0), (w/2-d/2, 0)]).buffer(d/2, 10); i = LineString([(-w/2+d/2, 0), (w/2-d/2, 0)]).buffer(d/2-szer, 8); q = o.difference(i); P, T = triangulacja(q); uv = np.tile(PALETA.uv(kol), (len(P), 1)); g = np.stack([P[:, 0], np.full(len(P), h), P[:, 1]], 1); s._d('paleta', g, np.tile((0, 1, 0), (len(P), 1)), uv, T[:, ::-1]); g = g.copy(); g[:, 1] = h-.03; s._d('paleta', g, np.tile((0, -1, 0), (len(P), 1)), uv, T)
    for r, zn in ((q.exterior, 1), (q.interiors[0], 1)):
        c = list(r.coords); pole = sum(a[0]*b[1]-b[0]*a[1] for a, b in zip(c[:-1], c[1:])); c = c if (pole > 0) == (r is q.exterior) else c[::-1]
        for a, b in zip(c[:-1], c[1:]): s.czworokat([(a[0], h-.03, a[1]), (b[0], h-.03, b[1]), (b[0], h, b[1]), (a[0], h, a[1])], kol)
    m = max(2, int((w-d)/1.4)+1)
    for x in np.linspace(-w/2+d/2, w/2-d/2, m): [s.walec((x, 0, zz), (x, h-.03, zz), .02, 'alu', 8, denka=(False, False)) for zz in (-d/2+.12, d/2-.12, -d/2+szer-.1, d/2-szer+.1)]
    return s
@element('stojak_prasa')
def stojak_prasa(w=.6, h=1.7):
    s = Siatka(); s.pudelko(-w/2, w/2, .03, .06, -.2, .2, 'alu'); [s.pudelko(x-.012, x+.012, .03, h, -.02, .02, 'alu') for x in (-w/2, w/2)]
    for j in range(5): y = .3+j*.28; [s.obraz(x-.11, x+.11, y, y+.25, .03+.02*(j % 2), SZYLDY.plakat(j+i)) for i, x in enumerate((-.17, .1))]; s.pudelko(-w/2, w/2, y-.02, y, .0, .07, 'alu')
    return s
@element('flipchart')
def flipchart(): s = Siatka(); [s.rura([(0, 1.2, 0), p], .012, 'ciemnoszary', 5) for p in ((-.4, 0, .25), (.4, 0, .25), (0, 0, -.4))]; s.pudelko(-.35, .35, .85, 1.85, -.01, .02, 'tablica_biala'); s.pudelko(-.35, .35, 1.8, 1.87, .02, .035, 'ciemnoszary', 't'); return s
@element('glosnik')
def glosnik(w=.2, h=.32, d=.2): s = Siatka(); s.pudelko(-w/2, w/2, 0, h, 0, d, 'czarny', 't'); s.walec((0, h*.35, d), (0, h*.35, d+.004), w*.36, 'ciemnoszary', 12); s.walec((0, h*.75, d), (0, h*.75, d+.004), w*.2, 'ciemnoszary', 10); return s
@element('drukarka')
def drukarka(): s = Siatka(); s.pudelko(-.23, .23, 0, .26, -.2, .2, '#d9dad6|0.5'); s.pudelko(-.2, .2, .26, .3, -.18, .1, 'ciemnoszary'); s.pudelko(-.17, .17, .06, .09, .2, .3, 'bialy'); return s
@element('puchary')
def puchary(w=1.4, n=7, ziarno=0, kol='#d9c08a|0.6'):
    """skrzynia z pucharami na podłodze"""
    s = Siatka(); s.pudelko(-w/2, w/2, 0, .2, -.18, .18, kol, 'd'); g = np.random.default_rng(ziarno)
    for i in range(n): x = -w/2+.1+(w-.2)*i/(n-1); q = g.uniform(.7, 1.5); s.toczone([(.05*q, 0), (.05*q, .05*q), (.014*q, .07*q), (.014*q, .15*q), (.06*q, .2*q), (.075*q, .33*q)], ['mosiadz', 'chrom', 'mosiadz'][g.integers(3)], 10, c=(x, .2, g.uniform(-.06, .06)))
    return s
@element('tv_stary')
def tv_stary(): s = Siatka(); s.pudelko(-.3, .3, .62, 1.1, -.2, .2, 'd:orzech'); s.pudelko(-.22, .14, .68, 1.04, .2, .206, '#5b6660|0.2', 't'); s.pudelko(.17, .27, .68, 1.04, .2, .204, 'ciemnoszary', 't'); s.pudelko(-.25, .25, .58, .62, -.2, .2, 'plastik_czarny'); [s.walec((x*.9, .58, z*.8), (x*1.2, 0, z), .012, 'plastik_czarny', 6) for x in (-.22, .22) for z in (-.18, .18)]; return s
@element('kolumna_glosnikowa')
def kolumna_glosnikowa(w=.5, h=1.0): s = Siatka(); s.pudelko(-w/2, w/2, .02, h, -.2, .2, 'czarny'); s.walec((0, h*.35, .2), (0, h*.35, .206), w*.38, 'ciemnoszary', 14); s.pudelko(-w*.3, w*.3, h*.7, h*.88, .2, .206, 'ciemnoszary', 't'); return s
@element('plansza')
def plansza(w=.9, h=1.1, nr=0, ramka_kol='d:sosna'):
    s = Siatka(); s.obraz(-w/2, w/2, 0, h, .02, SZYLDY.korek(30+nr % 5, 128, 160, '#e9e4d6')); ramka(s, -w/2-.05, w/2+.05, -.05, h+.05, 0, .055, .035, ramka_kol); return s
@element('statyw')
def statyw(typ='lampa', h=1.9):
    s = Siatka(); s.walec((0, .3, 0), (0, h, 0), .013, 'czarny', 6); [s.rura([(0, .75, 0), (.42*math.cos(a), 0, .42*math.sin(a))], .011, 'czarny' if typ != 'halogen' else '#d9a531|0.5', 5) for a in (.5, 2.6, 4.7)]
    if typ == 'parasol':
        n = 10; c = np.array([0, h+.05, .3]); [s.czworokat([c+np.array([0, 0, .22]), c+np.array([.5*math.cos(t0), .5*math.sin(t0), 0]), c+np.array([.5*math.cos((t0+t1)/2)*1.02, .5*math.sin((t0+t1)/2)*1.02, 0]), c+np.array([.5*math.cos(t1), .5*math.sin(t1), 0])], '#d3d5d6|0.4', dwustronny=True) for t0, t1 in [(2*math.pi*i/n, 2*math.pi*(i+1)/n) for i in range(n)]]; s.pudelko(-.07, .07, h-.05, h+.12, -.12, .1, 'czarny')
    elif typ == 'halogen': [(s.pudelko(x-.12, x+.12, h-.02, h+.16, -.05, .05, '#5b5e60|0.5'), s.pudelko(x-.1, x+.1, h, h+.14, .05, .054, '#f2e2b0|0.3', 't')) for x in (-.18, .18)]
    elif typ == 'kamera': s.pudelko(-.06, .06, h, h+.13, -.14, .12, 'czarny'); s.walec((0, h+.065, .12), (0, h+.065, .2), .035, 'ciemnoszary', 10)
    else: s.pudelko(-.1, .1, h-.04, h+.16, -.12, .1, 'czarny'); [s.czworokat([(x, h-.04, .1), (x*1.9, h-.08, .24), (x*1.9, h+.2, .24), (x, h+.16, .1)], 'czarny', dwustronny=True) for x in (-.1, .1)]
    return s
@element('kurtyna')
def kurtyna(w=3.0, h=2.9, kol='#6f8f9f|0.9'): s = Siatka(); s.walec((-w/2, h+.02, 0), (w/2, h+.02, 0), .015, 'alu', 6); _fald(s, -w/2, w/2, .03, h, 0, kol, .05, int(w/.13)); return s
@element('szafki_uczniowskie')
def szafki_uczniowskie(w=1.2, h=1.8, n=4, m=3, kol='d:sosna'):
    s = Siatka(); s.pudelko(-w/2, w/2, 0, h, -.22, .2, kol, 'd'); [(s.pudelko(-w/2+i*w/n+.008, -w/2+(i+1)*w/n-.008, .04+j*(h-.05)/m+.006, .04+(j+1)*(h-.05)/m-.006, .2, .216, kol, 't'), s.kula((-w/2+(i+1)*w/n-.05, .04+(j+.5)*(h-.05)/m, .225), .012, 'czarny', 6, 4)) for i in range(n) for j in range(m)]; return s
@element('kable_wieszak')
def kable_wieszak(w=.9, h=1.1): s = Siatka(); g = np.random.default_rng(5); [s.rura([(x, h*j, .03), (x+.02, h*j-.22, .05), (x+.05, h*j-.42, .04), (x+.07, h*j-.2, .05), (x+.05, h*j, .03)], .006, ['czerwony', 'czerwony', 'czarny'][g.integers(3)], 4) for j in (1, .5) for x in np.linspace(-w/2, w/2-.08, 9)]; s.pudelko(-w/2-.03, w/2+.03, h, h+.03, 0, .04, 'd:sosna', 't'); s.pudelko(-w/2-.03, w/2+.03, h*.5, h*.5+.03, 0, .04, 'd:sosna', 't'); return s
@element('polka_scienna')
def polka_scienna(w=1.0, d=.2, tresc=True): s = Siatka(); s.pudelko(-w/2, w/2, 0, .025, 0, d, 'd:buk', 't'); g = np.random.default_rng(3); x = -w/2+.03; [s.pudelko(-w/2+.05+i*.07, -w/2+.1+i*.07, .025, .025+g.uniform(.16, .26), .03, .16, ['#8f3a33|0.7', '#2f5078|0.7', '#d8c69a|0.7', '#3f6b4c|0.7'][i % 4], 'd') for i in range(int((w-.2)/.07))] if tresc else None; return s
@element('krata')
def krata(w=1.6, h=2.6, kol='czarny'):
    s = Siatka(); ramka(s, -w/2, w/2, 0, h, -.012, .025, .024, kol); g = np.random.default_rng(50); [s.pudelko(x-.007, x+.007, 0, h, -.007, .007, kol, 'dg') for x in np.linspace(-w/2, w/2, max(3, int(w/.22)))[1:-1]]
    for i in range(int(w*h*2.2)):
        c = np.array([g.uniform(-w/2+.2, w/2-.2), g.uniform(.2, h-.2), .01]); r = g.uniform(.1, .18); a0 = g.uniform(0, 6); s.rura([c+np.array([r*(1-t/14)*math.cos(a0+t*.6), r*(1-t/14)*math.sin(a0+t*.6), 0]) for t in range(12)], .006, kol, 4)
    return s
@element('slup_kw')
def slup_kw(b=.4, h=3.05, kol='#ecd9c4|0.6'): s = Siatka(); s.pudelko(-b/2, b/2, 0, h, -b/2, b/2, kol, 'dg'); return s

# ------------------------------------------------------------------ SPORT
@element('drabinka')
def drabinka(w=.95, h=2.6):
    s = Siatka(); [s.pudelko(x-.02, x+.02, 0, h, 0, .1, 'd:buk', 't') for x in (-w/2+.02, w/2-.02)]; [s.walec((-w/2+.03, y, .08), (w/2-.03, y, .08), .017, 'd:brzoza', 6, denka=(False, False)) for y in np.arange(.15, h-.05, .165)]; return s
@element('kosz_scienny')
def kosz_scienny(wys=1.2, tab=(1.8, 1.05)):
    """tablica do koszykówki na wsporniku; y=0 na wysokości dołu tablicy"""
    s = Siatka(); w, h = tab; _szyba(s, -w/2, w/2, 0, h, wys); s.pudelko(-w/2, w/2, 0, h, wys-.02, wys-.005, '#e6ecee|0.2'); ramka(s, -w/2, w/2, 0, h, wys, .05, .012, 'bialy'); ramka(s, -.3, .3, .15, .6, wys, .05, .014, '#c2452f|0.5')
    [s.rura([(x, .2, 0), (x, .2, wys-.02)], .025, 'niebieski', 6) for x in (-.5, .5)]; [s.rura([(x, h-.1, 0), (x, .2, wys-.05)], .02, 'niebieski', 6) for x in (-.5, .5)]
    n = 14; c = [(.225*math.cos(2*math.pi*i/n), .15, wys+.38+.225*math.sin(2*math.pi*i/n)) for i in range(n+1)]; s.rura(c, .011, '#d9502e|0.5', 5); s.pudelko(-.05, .05, .1, .16, wys, wys+.16, '#d9502e|0.5')
    for i in range(0, n, 1): a, b = c[i], c[(i+1) % n]; s.rura([a, ((a[0]+b[0])/2*.75, -.08, (a[2]-wys-.38)*.75+wys+.38), (b[0]*.55, -.28, (b[2]-wys-.38)*.55+wys+.38)], .004, 'bialy', 3)
    return s
@element('lawka_gim')
def lawka_gim(w=3.6): s = Siatka(); s.pudelko(-w/2, w/2, .27, .3, -.12, .12, 'd:buk'); s.pudelko(-w/2, w/2, .1, .16, -.03, .03, 'd:buk'); [s.pudelko(x-.02, x+.02, 0, .27, -.11, .11, 'd:buk') for x in (-w/2+.25, 0, w/2-.25)]; return s
@element('materac')
def materac(w=2.0, d=1.2, h=.2, kol='#2f5f9a|0.7'): s = Siatka(); s.pudelko(-w/2, w/2, 0, h, -d/2, d/2, kol); return s
