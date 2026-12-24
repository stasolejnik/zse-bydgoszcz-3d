"""Wyposażenie hali sportowej: boisko, trybuny, siłownia i fitness (kształty odtworzone na oko z filmu i zdjęć)."""
import math
import numpy as np
from .siatka import Siatka
from .elementy import element, _szyba
from .meble import ramka
from .szyldy import SZYLDY

STALOWY = '#b9bab4|0.45|0.35'; CZARNY = '#1b1c1e|0.5'; SKAJ = '#17181a|0.35'; NIEB = '#2440a4|0.45'; CZERW = '#c3231f|0.35'; NIEBS = '#1c37b0|0.3'

def _siec(s, P, nx, ny, kol, gr=.006):
    """siatka sznurkowa na czworokącie P (4 punkty): cienkie dwustronne paski"""
    P = [np.asarray(p, float) for p in P]; f = lambda u, v: (P[0]*(1-u)+P[1]*u)*(1-v)+(P[3]*(1-u)+P[2]*u)*v
    du, dv = P[1]-P[0], P[3]-P[0]; du = du/np.linalg.norm(du)*gr/2; dv = dv/np.linalg.norm(dv)*gr/2
    for i in range(nx+1): a, b = f(i/nx, 0), f(i/nx, 1); s.czworokat([a-du, a+du, b+du, b-du], kol, dwustronny=True)
    for j in range(ny+1): a, b = f(0, j/ny), f(1, j/ny); s.czworokat([a-dv, b-dv, b+dv, a+dv], kol, dwustronny=True)
def _krata(s, a, b, w, os, r=.022, kol=NIEB, n=8, rp=.012):
    """kratownica dwupasowa od a do b, pasy rozsunięte o w wzdłuż wektora os"""
    a, b, o = np.asarray(a, float), np.asarray(b, float), np.asarray(os, float)*w/2
    for z in (-1, 1): s.walec(a+o*z, b+o*z, r, kol, 6)
    for k in range(n):
        p, q = a+(b-a)*k/n, a+(b-a)*(k+1)/n; z = 1 if k % 2 else -1; s.walec(p-o*z, q+o*z, rp, kol, 4, denka=(False, False)); s.walec(q-o, q+o, rp, kol, 4, denka=(False, False))
def _wypukla(s, sciany, kol):
    """ściany bryły wypukłej w dowolnej kolejności wierzchołków; każda odwracana na zewnątrz"""
    C = np.mean([np.mean(np.asarray(q, float), 0) for q in sciany], 0)
    for q in sciany:
        q = np.asarray(q, float); n = np.cross(q[1]-q[0], q[2]-q[0]); s.czworokat(q if n @ (q.mean(0)-C) > 0 else q[::-1], kol)
def _obrecz(s, y, z, kol='#e0521f|0.45', siatka=True):
    n = 14; c = [(.225*math.cos(2*math.pi*i/n), y, z+.225*math.sin(2*math.pi*i/n)) for i in range(n+1)]; s.rura(c, .01, kol, 5); s.pudelko(-.06, .06, y-.05, y+.01, z-.38, z-.21, kol)
    if siatka:
        for i in range(n): a, b = c[i], c[i+1]; s.rura([a, ((a[0]+b[0])/2*.75, y-.22, ((a[2]+b[2])/2-z)*.75+z), (b[0]*.55, y-.42, (b[2]-z)*.55+z)], .004, 'bialy', 3)

@element('krzeselka')
def krzeselka(n=10, kol='niebieskie', roz=.5, h=.43, belka=True):
    """rząd kubełkowych krzesełek na belce; środek rzędu w x=0, siedzący patrzy na +z"""
    s = Siatka(); k = {'niebieskie': NIEBS, 'czerwone': CZERW}.get(kol, kol); L = n*roz; X = np.linspace(-.215, .215, 5)
    for i in range(n):
        x = -L/2+(i+.5)*roz; q = lambda u, y, z: (x+u, y, z)
        prof = [(.21, h-.03), (.20, h), (.06, h-.015), (-.12, h-.02), (-.19, h+.05), (-.215, h+.17), (-.235, h+.29)]      # (z, y) wzdłuż siedziska i oparcia
        for (z0, y0), (z1, y1) in zip(prof[:-1], prof[1:]):
            top = 1 if y1 > h+.2 else 0
            for a, b in zip(X[:-1], X[1:]):
                g = lambda u, t: .035*(abs(u)/.215)**2; e = lambda u, t: -.07*(abs(u)/.215)**3 if t else 0
                s.czworokat([q(a, y0+g(a, 0), z0), q(b, y0+g(b, 0), z0), q(b, y1+g(b, 0)+e(b, top), z1), q(a, y1+g(a, 0)+e(a, top), z1)], k, dwustronny=True)
    if belka:
        s.pudelko(-L/2+.05, L/2-.05, h-.12, h-.06, -.05, .03, '#8f9296|0.5')
        for x in np.linspace(-L/2+.3, L/2-.3, max(2, round(L/2))): s.pudelko(x-.025, x+.025, 0, h-.12, -.04, .02, '#8f9296|0.5')
    return s

@element('siatkowka')
def siatkowka(L=11.0, h=2.43):
    """słupki i siatka do siatkówki, siatka wzdłuż x"""
    s = Siatka()
    for x in (-L/2, L/2): s.walec((x, 0, 0), (x, 2.55, 0), .045, '#d6d7d6|0.4|0.3', 10); s.pudelko(x-.05, x+.05, .8, 1.25, -.09, -.04, 'szary')
    a = 4.75; _siec(s, [(-a, h-1, 0), (a, h-1, 0), (a, h, 0), (-a, h, 0)], 95, 10, '#26282a|0.8', .005)
    for y0, y1 in ((h-.07, h), (h-1, h-.95)): s.pudelko(-a, a, y0, y1, -.006, .006, 'bialy')
    for x in (-4.5, 4.5): s.pudelko(x-.025, x+.025, h-1, h, -.008, .008, 'bialy'); [s.walec((x, h-1+k*.18, 0), (x, h-1+(k+1)*.18, 0), .006, 'czerwony' if k % 2 else 'bialy', 5) for k in range(10)]
    for z in (-1, 1): s.rura([(z*a, h-.03, 0), (z*L/2, 2.48, 0)], .005, 'czarny', 4); s.rura([(z*a, h-.97, 0), (z*L/2, 1.4, 0)], .004, 'czarny', 4)
    return s

@element('bramka')
def bramka(w=3.0, h=2.0, d=1.1):
    """bramka do piłki ręcznej, otwarta na +z"""
    s = Siatka(); b = .08; n = 10; m = 7
    for x in (-w/2-b/2, w/2+b/2): [s.pudelko(x-b/2, x+b/2, h*k/n, h*(k+1)/n, -b/2, b/2, 'bialy' if k % 2 else CZERW) for k in range(n)]
    N = 15; [s.pudelko(-w/2-b+(w+2*b)*k/N, -w/2-b+(w+2*b)*(k+1)/N, h, h+b, -b/2, b/2, CZERW if k % 2 == 0 else 'bialy') for k in range(N)]
    for x in (-w/2-b/2, w/2+b/2): s.rura([(x, h+.03, -.04), (x, h-.02, -.5), (x, .03, -d), (x, .03, 0)], .018, 'szary', 6)
    s.walec((-w/2, .03, -d), (w/2, .03, -d), .018, 'szary', 6); k = '#e9e9e4|0.8'
    _siec(s, [(-w/2, .03, -d), (w/2, .03, -d), (w/2, h, -.5), (-w/2, h, -.5)], 20, 13, k); _siec(s, [(-w/2, h, -.5), (w/2, h, -.5), (w/2, h+.02, -.03), (-w/2, h+.02, -.03)], 20, 3, k)
    for x in (-w/2, w/2): _siec(s, [(x, .03, -d), (x, .03, -.04), (x, h, -.04), (x, h, -.5)], m, 13, k)
    return s

@element('kosz_podwieszany')
def kosz_podwieszany(H=8.0, tyl=3.6, dol=2.9):
    """kosz na niebieskiej kratownicy opuszczanej spod dachu; tablica w z=0, H = wysokość szyn, tyl = odległość do ściany"""
    s = Siatka(); w, h = 1.8, 1.05; _szyba(s, -w/2, w/2, dol, dol+h, 0); s.pudelko(-w/2, w/2, dol, dol+h, -.02, -.008, '#dfe8ea|0.15')
    ramka(s, -w/2, w/2, dol, dol+h, -.03, .04, .045, 'bialy'); ramka(s, -.295, .295, dol+.15, dol+.6, 0, .05, .006, 'bialy'); s.pudelko(-w/2-.02, w/2+.02, dol-.05, dol+.03, -.045, .03, NIEB); _obrecz(s, dol+.15, .38)
    for z in (-.12, -.42): _krata(s, (0, dol+.1, z), (0, H, z), .75, (1, 0, 0), n=8)
    for x in (-.375, .375):
        for k in range(8): y0, y1 = dol+.1+(H-dol-.1)*k/8, dol+.1+(H-dol-.1)*(k+1)/8; a, b = (-.12, -.42) if k % 2 else (-.42, -.12); s.walec((x, y0, a), (x, y1, b), .01, NIEB, 4, denka=(False, False))
    z1 = -max(1.6, tyl-1.0); _krata(s, (0, dol+.5, -.44), (0, H-.15, z1), .5, (1, 0, 0), r=.02, n=9)
    for x in (-.45, .45): s.pudelko(x-.04, x+.04, H-.02, H+.08, -tyl, 1.2, '#1c1d22|0.5')
    return s

@element('kosz_przejezdny')
def kosz_przejezdny():
    s = Siatka(); s.wielokat([(-.45, -1.5), (.45, -1.5), (.45, -.35), (-.45, -.35)], .06, .28, NIEB)
    p = [(-1.35, .28), (-.35, .28), (-.35, .5), (-.75, 2.1), (-.95, 2.1)]
    for q in ([(-.3, .28, -1.35), (-.3, .28, -.35), (-.3, .5, -.35), (-.3, .5, -1.3)], [(-.3, .5, -1.3), (-.3, .5, -.35), (-.3, 2.1, -.75), (-.3, 2.1, -.95)]):
        r = [(-x, y, z) for x, y, z in q]; _wypukla(s, [q, r]+[[q[i], q[(i+1) % 4], r[(i+1) % 4], r[i]] for i in range(4)], NIEB)
    for x in (-.12, .12): s.rura([(x, 1.7, -.85), (x, 3.15, -.05)], .035, NIEB, 6); s.rura([(x, 2.0, -.95), (x, 3.55, -.05)], .02, NIEB, 6)
    w, h, y = 1.2, .9, 2.9; s.pudelko(-w/2, w/2, y, y+h, -.03, 0, 'bialy'); ramka(s, -w/2, w/2, y, y+h, 0, .04, .006, 'czarny'); ramka(s, -.3, .3, y+.13, y+.55, 0, .04, .006, 'czarny'); _obrecz(s, 3.05, .38); return s

@element('kosz_maly')
def kosz_maly(d=.6):
    """tablica 1,2×0,9 na niebieskim wsporniku nad drabinkami; y=0 to dół tablicy"""
    s = Siatka(); w, h = 1.2, .9; s.pudelko(-w/2, w/2, 0, h, d-.03, d, 'bialy'); ramka(s, -w/2, w/2, 0, h, d, .035, .006, 'czarny'); ramka(s, -.3, .3, .13, .55, d, .035, .006, 'czarny'); _obrecz(s, .15, d+.38)
    for x in (-.4, .4): s.rura([(x, .1, 0), (x, .1, d-.03)], .02, NIEB, 6); s.rura([(x, .8, 0), (x, .8, d-.03)], .02, NIEB, 6); s.rura([(x, .1, 0), (x, .8, d-.03)], .012, NIEB, 5)
    return s

@element('drabinki')
def drabinki(n=4, w=.92, h=2.55, szczeble=15, kol='d:brzoza', gl=.11, gr=.02, wys=None):
    """n par słupków drabinek gimnastycznych obok siebie"""
    s = Siatka(); L = n*w
    for i in range(n+1): x = -L/2+i*w; s.pudelko(x-gr, x+gr, 0, h, 0, gl, kol, 't')
    wys = wys or [.14+j*(h-.2)/(szczeble-1) for j in range(szczeble)]
    for j, y in enumerate(wys): z = gl-.025 if j < len(wys)-1 else gl+.015; s.pudelko(-L/2, L/2, y-.017, y+.017, z-.013, z+.013, kol, 'lp')
    return s

@element('siatka_ochronna')
def siatka_ochronna(w=1.2, h=6.0, zebrana=True, kol='#55604b|0.9'):
    """piłkochwyt zebrany w pęk (zebrana) albo rozciągnięty przy ścianie"""
    s = Siatka(); s.walec((-w/2, h, .12), (w/2, h, .12), .012, 'czarny', 5)
    if zebrana:
        for k in range(16): x = -w/2+w*(k+.5)/16; s.rura([(x, h, .12+.05*(k % 2)), (x*.55, h*.45, .13+.04*(k % 3)), (x*.4+.08, .15, .16+.04*(k % 2))], .009, kol, 3)
    else: _siec(s, [(-w/2, .15, .12), (w/2, .15, .12), (w/2, h, .12), (-w/2, h, .12)], int(w/.16), int(h/.32), '#7d8172|0.9', .006)
    return s

@element('ekran_led')
def ekran_led(w=4.0, h=2.3):
    s = Siatka(); s.pudelko(-w/2, w/2, 0, h, .12, .36, '#0d0e10|0.35', 't')
    for i in range(1, 4): s.pudelko(-w/2+i*w/4-.004, -w/2+i*w/4+.004, 0, h, .36, .361, '#1d1f22|0.5')
    for x in (-w*.38, 0, w*.38): s.pudelko(x-.05, x+.05, -.35, .1, 0, .3, 'czarny')
    s.pudelko(-w/2, w/2, -.12, -.04, .16, .24, 'czarny'); return s

@element('dzwigar')
def dzwigar(L=23.5, b=.2, h0=1.0, h1=1.35, spad=.4, kal=.4, kon=None):
    """dźwigar z drewna klejonego wzdłuż x; y=0 = góra na początku, kalenica w ułamku kal, wyższy o spad"""
    kon = spad*.35 if kon is None else kon; s = Siatka(); k = '#b9814b|0.55'; X = [0, L*kal, L]; T = [0, spad, kon]; D = [-h0, spad-h1, kon-h0]
    for (x0, x1), (t0, t1), (d0, d1) in zip(zip(X, X[1:]), zip(T, T[1:]), zip(D, D[1:])):
        s.czworokat([(x0, d0, b/2), (x1, d1, b/2), (x1, t1, b/2), (x0, t0, b/2)], k); s.czworokat([(x1, d1, -b/2), (x0, d0, -b/2), (x0, t0, -b/2), (x1, t1, -b/2)], k); s.czworokat([(x0, d0, -b/2), (x1, d1, -b/2), (x1, d1, b/2), (x0, d0, b/2)], k)
    for x, t, d, z in ((0, T[0], D[0], -1), (L, T[2], D[2], 1)): p = [(x, d, -b/2), (x, d, b/2), (x, t, b/2), (x, t, -b/2)]; s.czworokat(p if z < 0 else p[::-1], k)
    return s

@element('lampa_hali')
def lampa_hali(): s = Siatka(); s.pudelko(-.32, .32, -.09, 0, -.16, .16, '#e4e5e4|0.5', 'gd'); s.czworokat([(-.3, -.09, -.14), (.3, -.09, -.14), (.3, -.09, .14), (-.3, -.09, .14)], 'lampa'); return s
@element('naglosnienie')
def naglosnienie(zw=1.1): s = Siatka(); s.walec((0, -zw, 0), (0, 0, 0), .015, 'bialy', 6); [s.pudelko(x-.16, x+.16, -zw-.32, -zw-.02, -.14, .14, '#e6e5df|0.5') for x in (-.22, .22)]; return s
@element('kanal_went')
def kanal_went(L=10.0, w=.55, h=.42, dysze=6):
    s = Siatka(); s.pudelko(-L/2, L/2, 0, h, 0, w, '#eceae2|0.6', 't')
    for k in range(dysze): x = -L/2+(k+.5)*L/dysze; s.walec((x, h*.4, w), (x, h*.4, w+.07), .11, '#d9d7ce|0.6', 12)
    return s

# ------------------------------------------------------------------ SIŁOWNIA
def _talerz(s, x, y, z, r, os='x', gr=.045): d = np.array([1., 0, 0] if os == 'x' else [0, 0, 1.])*gr/2; c = np.array([x, y, z], float); s.walec(c-d, c+d, r, '#26272a|0.6', 18); s.walec(c-d*1.15, c+d*1.15, r*.28, '#44474b|0.6', 10)
def _poduszka(s, a, b, w, gr=.06, kol=SKAJ):
    """poduszka od a do b (y,z), szerokość w"""
    (ya, za), (yb, zb) = a, b; d = np.array([yb-ya, zb-za]); n = np.array([-d[1], d[0]])/np.hypot(*d)*gr; n = n if n[0] > 0 or (abs(n[0]) < 1e-6 and n[1] > 0) else -n
    P = lambda x, q: (x, q[0], q[1]); A, B = np.array(a), np.array(b); C, D = B+n, A+n
    _wypukla(s, ([P(-w/2, D), P(w/2, D), P(w/2, C), P(-w/2, C)], [P(-w/2, A), P(-w/2, B), P(w/2, B), P(w/2, A)], [P(-w/2, A), P(-w/2, D), P(-w/2, C), P(-w/2, B)], [P(w/2, A), P(w/2, B), P(w/2, C), P(w/2, D)], [P(-w/2, A), P(w/2, A), P(w/2, D), P(-w/2, D)], [P(-w/2, B), P(-w/2, C), P(w/2, C), P(w/2, B)]), kol)
@element('wieza_porecze')
def wieza_porecze(h=1.75):
    """poręcze z oparciem do unoszenia nóg"""
    s = Siatka(); s.pudelko(-.3, .3, 0, .06, -.5, -.43, STALOWY); s.pudelko(-.035, .035, 0, .06, -.45, .5, STALOWY); s.pudelko(-.32, .32, 0, .06, .43, .5, STALOWY); s.pudelko(-.035, .035, .06, h, -.45, -.38, STALOWY); s.pudelko(-.34, .34, 1.18, 1.24, -.42, -.36, STALOWY)
    s.pudelko(-.14, .14, 1.15, 1.72, -.38, -.31, SKAJ)
    for x in (-.3, .3): s.pudelko(x-.03, x+.03, 1.18, 1.24, -.36, .18, STALOWY); s.pudelko(x-.065, x+.065, 1.24, 1.31, -.28, .1, SKAJ); s.walec((x, 1.24, .14), (x, 1.42, .16), .018, CZARNY, 7)
    s.pudelko(-.28, -.1, .3, .33, .0, .25, CZARNY); s.pudelko(.1, .28, .3, .33, .0, .25, CZARNY); s.pudelko(-.28, .28, .27, .3, .1, .14, STALOWY); s.pudelko(-.03, .03, .06, .3, .1, .14, STALOWY); return s
@element('stojak_uchwyty')
def stojak_uchwyty(h=1.95):
    s = Siatka(); [s.pudelko(*q, STALOWY) for q in ((-.5, .5, 0, .06, -.03, .03), (-.03, .03, 0, .06, -.5, .5), (-.035, .035, .06, h, -.035, .035))]
    for x, z in ((.32, 0), (-.32, 0), (0, .32), (0, -.32)): s.rura([(x, .05, z), (0, .42, 0)], .02, STALOWY, 5)
    for y in (1.28, 1.42, 1.72, 1.86): s.walec((-.05, y, 0), (-.42, y, .05), .02, CZARNY, 7); s.walec((.05, y, 0), (.42, y, .05), .02, CZARNY, 7)
    return s
@element('lawka_skosna')
def lawka_skosna(kat=18, L=1.25, rolki=True):
    s = Siatka(); s.pudelko(-.25, .25, 0, .06, -.62, -.55, STALOWY); s.pudelko(-.25, .25, 0, .06, .55, .62, STALOWY); s.pudelko(-.03, .03, 0, .06, -.6, .6, STALOWY); s.pudelko(-.03, .03, .06, .52, .42, .48, STALOWY)
    k = math.radians(kat); y0 = .3; a = (y0, -.6); b = (y0+L*math.sin(k), -.6+L*math.cos(k)); _poduszka(s, a, b, .28); s.rura([(0, y0-.02, -.55), (0, b[0]-.03, b[1]-.1)], .025, STALOWY, 5); s.pudelko(-.03, .03, .05, y0, -.58, -.52, STALOWY)
    if rolki: [s.walec((-.26, y, z), (.26, y, z), .045, SKAJ, 9) for y, z in ((b[0]+.12, b[1]+.05), (b[0]-.12, b[1]+.12))]; s.rura([(0, b[0]-.15, b[1]+.12), (0, b[0]+.12, b[1]+.05)], .018, STALOWY, 5)
    return s
@element('lawka_regulowana')
def lawka_regulowana(kat=55):
    s = Siatka(); s.pudelko(-.22, .22, 0, .06, -.6, -.53, STALOWY); s.pudelko(-.22, .22, 0, .06, .5, .57, STALOWY); s.pudelko(-.03, .03, 0, .06, -.55, .52, STALOWY); s.pudelko(-.03, .03, .06, .4, .02, .08, STALOWY); _poduszka(s, (.42, .1), (.4, .48), .28)
    k = math.radians(kat); _poduszka(s, (.43, .06), (.43+.8*math.sin(k), .06-.8*math.cos(k)), .28); s.rura([(0, .06, -.5), (0, .43+.45*math.sin(k), .02-.45*math.cos(k))], .02, STALOWY, 5); return s
@element('sztanga')
def sztanga(L=1.7, r=.17, n=2, y=.17): 
    s = Siatka(); s.walec((-L/2, y, 0), (L/2, y, 0), .014, STALOWY, 7); [_talerz(s, z*(L/2-.12-k*.055), y, 0, r-(.03*k)) for z in (-1, 1) for k in range(n)]; return s
@element('stojak_sztanga')
def stojak_sztanga(lawka=True):
    """ławka do wyciskania ze stojakiem i sztangą"""
    s = Siatka()
    for x in (-.5, .5): s.pudelko(x-.03, x+.03, 0, 1.15, -.55, -.49, STALOWY); s.pudelko(x-.03, x+.03, 0, .05, -.8, -.2, STALOWY); s.rura([(x, 1.05, -.5), (x, 1.05, -.42), (x, 1.14, -.4)], .014, STALOWY, 5); [s.walec((x+.03, y, -.52), (x+.07, y, -.52), .008, CZARNY, 5) for y in (.5, .65, .8, .95)]
    s.pudelko(-.5, .5, .1, .15, -.55, -.49, STALOWY); s.wstaw(sztanga(2.0, .2, 3, 1.09), 0, 0, -.45)
    if lawka: _poduszka(s, (.42, -.42), (.42, .75), .28); s.pudelko(-.03, .03, 0, .42, .6, .66, STALOWY); s.pudelko(-.25, .25, 0, .05, .6, .66, STALOWY); s.pudelko(-.03, .03, .34, .42, -.45, .7, STALOWY)
    return s
@element('hantle_stojak')
def hantle_stojak(w=2.4):
    s = Siatka(); n = int(w/.155); K = '#8f1f28|0.45'
    for x in (-w/2+.08, w/2-.08): s.pudelko(x-.03, x+.03, 0, .06, -.25, .3, CZARNY); s.rura([(x, .05, .2), (x, .85, -.12)], .03, CZARNY, 6)
    for y, z in ((.45, .1), (.8, -.03)):
        s.pudelko(-w/2, w/2, y-.03, y, z-.13, z-.09, CZARNY); s.pudelko(-w/2, w/2, y-.06, y-.03, z+.07, z+.11, CZARNY)
        for i in range(n):
            x = -w/2+(i+.5)*w/n; r = .055+.02*(1-i/n)
            for dz in (-.1, .1): s.walec((x, y+r, z+dz-.045), (x, y+r, z+dz+.045), r, CZARNY, 10); s.walec((x, y+r, z+dz+.045), (x, y+r, z+dz+.048), r*.6, K, 8, denka=(False, True))
            s.walec((x, y+r, z-.06), (x, y+r, z+.06), .013, 'stal', 6, denka=(False, False))
    return s
@element('atlas')
def atlas(typ='brama', h=2.1):
    """urządzenia ze stosem: brama (suwnica Smitha z talerzami), wyciag, motyl, nogi"""
    s = Siatka()
    def stos(x, z, w=.24, hh=1.45, sk=True):
        s.pudelko(x-w/2, x+w/2, .08, hh, z-.09, z+.09, '#25272a|0.6' if sk else CZARNY); [s.walec((x+d, .05, z), (x+d, h-.05, z), .01, 'chrom', 5) for d in (-w*.3, w*.3)]
        if sk: s.pudelko(x-w/2-.01, x+w/2+.01, .1, hh, z+.09, z+.1, '#3c4046|0.8', 't')
    if typ == 'brama':
        for x in (-.75, .75):
            for z in (-.45, .45): s.pudelko(x-.035, x+.035, 0, h, z-.035, z+.035, STALOWY)
            s.pudelko(x-.035, x+.035, 0, .06, -.7, .7, STALOWY); s.pudelko(x-.035, x+.035, h-.06, h, -.45, .45, STALOWY); s.walec((x*.93, .1, .25), (x*.93, h-.1, .25), .014, 'chrom', 6)
            for y, r in ((.55, .2), (.95, .17), (1.3, .12)): [_talerz(s, x*1.16+(.05*k if x > 0 else -.05*k), y, -.45, r) for k in range(2)]
        for z in (-.45, .45): s.pudelko(-.75, .75, h-.06, h, z-.035, z+.035, STALOWY)
        s.walec((-1.0, 1.35, .25), (1.0, 1.35, .25), .014, STALOWY, 7); [_talerz(s, x, 1.35, .25, .17) for x in (-.9, .9)]
    elif typ == 'wyciag':
        for x in (-.16, .16): s.pudelko(x-.03, x+.03, 0, h, -.5, -.44, STALOWY)
        s.pudelko(-.3, .3, 0, .06, -.55, -.4, STALOWY); s.pudelko(-.03, .03, 0, .06, -.5, .7, STALOWY); s.pudelko(-.3, .3, 0, .06, .64, .7, STALOWY); s.pudelko(-.035, .035, h-.08, h, -.5, .55, STALOWY); stos(0, -.47); s.walec((-.02, h-.12, .5), (.02, h-.12, .5), .05, CZARNY, 10)
        s.rura([(0, h-.16, .5), (0, h-.42, .5)], .004, CZARNY, 4); s.rura([(-.55, h-.55, .5), (-.42, h-.44, .5), (.42, h-.44, .5), (.55, h-.55, .5)], .014, 'chrom', 6); _poduszka(s, (.42, .15), (.42, .5), .3); s.pudelko(-.03, .03, .06, .42, .3, .36, STALOWY); s.walec((-.25, .58, .5), (.25, .58, .5), .05, SKAJ, 9)
    elif typ == 'motyl':
        s.pudelko(-.35, .35, 0, .06, -.55, -.48, STALOWY); s.pudelko(-.03, .03, 0, .06, -.5, .6, STALOWY); s.pudelko(-.3, .3, 0, .06, .55, .62, STALOWY); s.pudelko(-.17, -.11, .06, 1.75, -.5, -.44, STALOWY); s.pudelko(.11, .17, .06, 1.75, -.5, -.44, STALOWY); stos(0, -.47, .2, 1.3); _poduszka(s, (.45, .0), (.45, .4), .3); s.pudelko(-.03, .03, .06, .45, .15, .21, STALOWY); s.pudelko(-.14, .14, .62, 1.3, -.08, .0, SKAJ)
        for x in (-1, 1): s.walec((x*.2, 1.5, -.35), (x*.2, 1.5, -.25), .1, CZARNY, 12); s.rura([(x*.2, 1.5, -.3), (x*.42, 1.35, -.05), (x*.42, 1.0, .1)], .025, STALOWY, 6); s.pudelko(x*.42-.05, x*.42+.05, .85, 1.2, .08, .16, SKAJ)
    else:                                                          # nogi: prostowanie i uginanie nóg
        s.pudelko(-.3, .3, 0, .06, -.75, -.68, STALOWY); s.pudelko(-.03, .03, 0, .06, -.7, .75, STALOWY); s.pudelko(-.3, .3, 0, .06, .7, .77, STALOWY); s.pudelko(-.03, .03, .06, .5, -.35, -.29, STALOWY); s.pudelko(-.03, .03, .06, .5, .3, .36, STALOWY)
        _poduszka(s, (.5, -.75), (.56, .02), .3); _poduszka(s, (.56, .02), (.47, .55), .3); s.rura([(0, .47, .5), (0, .3, .85)], .025, STALOWY, 6); [s.walec((-.27, y, z), (.27, y, z), .055, SKAJ, 9) for y, z in ((.3, .85), (.62, .72))]; s.rura([(0, .47, .55), (0, .62, .72)], .02, STALOWY, 5); _talerz(s, .2, .3, .2, .2); s.walec((0, .3, .2), (.25, .3, .2), .014, STALOWY, 6)
    return s
@element('waga')
def waga():
    """lekarska waga kolumnowa, zielona"""
    s = Siatka(); k = '#4f9a6a|0.5'; s.pudelko(-.17, .17, 0, .09, -.22, .22, k); s.pudelko(-.15, .15, .09, .1, -.1, .2, CZARNY); s.pudelko(-.03, .03, .09, 1.35, -.19, -.13, k); s.pudelko(-.2, .2, 1.3, 1.36, -.2, -.12, k); s.pudelko(-.22, .22, 1.42, 1.45, -.17, -.15, 'stal'); s.walec((-.2, 1.42, -.16), (-.2, 1.42, -.1), .03, 'stal', 8); return s
@element('talerze')
def talerze(n=4, r=.17): s = Siatka(); [s.walec((.02*(k % 2), k*.035, .015*(k % 3)), (.02*(k % 2), k*.035+.032, .015*(k % 3)), r-(.015*k), '#26272a|0.6', 18) for k in range(n)]; return s
@element('hantelki')
def hantelki(n=6):
    s = Siatka(); K = ['#3fa05a|0.5', '#c43a34|0.5', '#c9558a|0.5']
    for i in range(n):
        x, z, k = (i-n/2+.5)*.13, .05*(i % 2), K[i*3//n]; s.walec((x, .04, z-.06), (x, .04, z+.06), .015, k, 6); [s.walec((x, .04, z+d-.025), (x, .04, z+d+.025), .038, k, 8) for d in (-.07, .07)]
    return s
@element('dysk')
def dysk(): s = Siatka(); s.toczone([(.13, 0), (.15, .02), (.15, .035), (.001, .04)], CZARNY, 16); return s

# ------------------------------------------------------------------ FITNESS
@element('wioslarz')
def wioslarz():
    """ergometr wioślarski z kołem powietrznym; koło na -z"""
    s = Siatka(); s.pudelko(-.03, .03, .27, .34, -.25, 1.25, 'alu'); s.pudelko(-.09, .09, .4, .45, .75, 1.0, CZARNY); s.pudelko(-.03, .03, .34, .4, .8, .95, CZARNY); s.pudelko(-.03, .03, 0, .3, 1.15, 1.2, CZARNY); s.pudelko(-.22, .22, 0, .04, 1.14, 1.21, CZARNY)
    s.rura([(0, .3, -.2), (0, .52, -.75)], .05, '#26282b|0.5', 7); s.walec((-.09, .55, -.88), (.09, .55, -.88), .27, '#1f2123|0.55', 24); [s.walec((z*.091, .55, -.88), (z*.095, .55, -.88), r, k, 24, denka=(True, True)) for z in (-1, 1) for r, k in ((.2, '#3a3d40|0.7'), (.05, '#c9cf3a|0.5'))]
    for x in (-.24, .24): s.rura([(x*.4, .5, -.88), (x, .02, -1.0)], .02, CZARNY, 6)
    s.pudelko(-.28, .28, 0, .04, -1.03, -.97, CZARNY); [s.pudelko(x-.06, x+.06, .28, .5, -.3, -.24, CZARNY) for x in (-.13, .13)]; s.rura([(0, .75, -.7), (0, 1.0, -.55)], .015, CZARNY, 5); s.pudelko(-.09, .09, .95, 1.1, -.57, -.53, CZARNY); s.pudelko(-.24, .24, .52, .55, -.55, -.52, CZARNY); return s
@element('stol_tenis')
def stol_tenis(kol='#1f3f36|0.35', paletki=True):
    s = Siatka(); L, W, h = 2.74, 1.525, .76; s.pudelko(-L/2, L/2, h-.025, h, -W/2, W/2, kol); b = .02; y = h+.0012; k = 'bialy'
    for q in ((-L/2, L/2, -W/2, -W/2+b), (-L/2, L/2, W/2-b, W/2), (-L/2, -L/2+b, -W/2, W/2), (L/2-b, L/2, -W/2, W/2), (-L/2, L/2, -.0015, .0015)): s.czworokat([(q[0], y, q[3]), (q[1], y, q[3]), (q[1], y, q[2]), (q[0], y, q[2])], k)
    s.pudelko(-L/2+.02, L/2-.02, h-.075, h-.025, -W/2+.02, -W/2+.045, CZARNY); s.pudelko(-L/2+.02, L/2-.02, h-.075, h-.025, W/2-.045, W/2-.02, CZARNY)
    for x in (-1.15, 1.15):
        for z in (-.6, .6): s.walec((x, 0, z), (x, h-.03, z), .018, CZARNY, 6)
        s.walec((x, .3, -.6), (x, .3, .6), .012, CZARNY, 5)
    for x in (-.28, .28):
        s.walec((x, .08, -.55), (x, .08, .55), .02, CZARNY, 6); s.pudelko(x-.02, x+.02, .08, h-.03, -.02, .02, CZARNY); [s.walec((x-.015, .045, z), (x+.015, .045, z), .045, CZARNY, 10) for z in (-.55, .55)]
    _siec(s, [(0, h+.005, W/2+.1), (0, h+.005, -W/2-.1), (0, h+.15, -W/2-.1), (0, h+.15, W/2+.1)], 60, 6, '#2f6b52|0.8', .004); s.pudelko(-.006, .006, h+.14, h+.155, -W/2-.12, W/2+.12, 'bialy'); [s.pudelko(-.02, .02, h-.06, h+.16, z-.015, z+.015, CZARNY) for z in (-W/2-.13, W/2+.13)]
    if paletki:
        for x, z, a in ((-.95, .3, 20), (.9, -.25, -40)):
            t = np.linspace(0, 2*math.pi, 13)[:-1]; c, d = math.cos(math.radians(a)), math.sin(math.radians(a)); s.wielokat([(x+.075*math.cos(q), z+.08*math.sin(q)) for q in t], h+.002, h+.014, '#3fae57|0.6'); s.wielokat([(x+c*u-d*v, z+d*u+c*v) for u, v in ((.07, -.013), (.17, -.013), (.17, .013), (.07, .013))], h+.002, h+.02, 'd:brzoza')
    return s
@element('rower')
def rower(typ='spin'):
    """rower treningowy (spin) albo ergometr narciarski (ski)"""
    s = Siatka()
    if typ == 'ski':
        s.pudelko(-.3, .3, 0, .03, -.3, .7, CZARNY); s.pudelko(-.05, .05, .03, 2.0, -.24, -.18, CZARNY); s.walec((-.08, .62, -.12), (.08, .62, -.12), .24, '#1f2123|0.55', 20); s.pudelko(-.09, .09, 1.35, 1.52, -.16, -.12, CZARNY)
        for x in (-.18, .18): s.rura([(0, 2.0, -.21), (x, 2.05, .0), (x, 1.75, .05)], .012, 'szary', 5)
        return s
    s.pudelko(-.25, .25, 0, .05, -.55, -.48, CZARNY); s.pudelko(-.25, .25, 0, .05, .5, .57, CZARNY); s.pudelko(-.03, .03, .03, .08, -.5, .52, CZARNY); s.walec((-.03, .38, -.3), (.03, .38, -.3), .25, '#303338|0.5', 22); s.rura([(0, .08, -.4), (0, 1.05, -.42)], .03, CZARNY, 6); s.rura([(0, .1, .3), (0, .9, .32)], .03, CZARNY, 6); s.rura([(0, .35, .05), (0, .75, -.4)], .03, CZARNY, 6)
    s.pudelko(-.1, .1, .9, .97, .2, .47, SKAJ); s.rura([(-.22, 1.1, -.25), (-.22, 1.1, -.45), (.22, 1.1, -.45), (.22, 1.1, -.25)], .015, CZARNY, 6); s.pudelko(-.1, .1, 1.18, 1.34, -.48, -.45, CZARNY); s.walec((-.12, .35, .05), (.12, .35, .05), .06, 'szary', 10); return s
@element('stopnie_step')
def stopnie_step(n=5): s = Siatka(); [s.pudelko(-.55, .55, k*.105, k*.105+.1, -.2, .2, ['#26272a|0.6', '#3b3d42|0.6'][k % 2]) for k in range(n)]; return s
@element('pilka')
def pilka(r=.11, kol='#d9822b|0.6'): s = Siatka(); s.kula((0, r, 0), r, kol, 14, 9); return s
@element('sciana_skladana')
def sciana_skladana(w=.9, h=3.0, n=5): s = Siatka(); [s.pudelko(-w/2, w/2, .02, h, i*.1, i*.1+.085, '#e4e0d6|0.5') for i in range(n)]; return s

@element('kotara')
def kotara(L=20.0, zwis=.45):
    """ciemna kotara działowa podwinięta pod dach; wzdłuż x, y=0 to szyna"""
    s = Siatka(); n = max(2, round(L/1.9)); s.walec((0, 0, 0), (L, 0, 0), .03, 'czarny', 6)
    for k in range(n):
        a = L*k/n; b = L/n; P = [(a+b*t, -.12-zwis*4*t*(1-t), .03*(-1)**i) for i, t in enumerate((0, .17, .33, .5, .67, .83, 1))]; s.rura(P, .13, '#17181c|0.95', 7)
    return s

# ------------------------------------------------------------------ SZATNIE I SANITARIATY
@element('lawka_szatniowa')
def lawka_szatniowa(L=2.0):
    """ławka z listwą haczyków; tył w z=0"""
    s = Siatka()
    for z in (.1, .2, .3): s.pudelko(-L/2, L/2, .42, .445, z-.04, z+.04, 'd:brzoza')
    for x in np.linspace(-L/2+.15, L/2-.15, max(2, round(L/1.2)+1)): s.pudelko(x-.02, x+.02, 0, .42, .06, .34, 'szary')
    s.pudelko(-L/2, L/2, 1.62, 1.74, 0, .025, 'd:brzoza', 't')
    for x in np.arange(-L/2+.12, L/2, .24): s.pudelko(x-.008, x+.008, 1.63, 1.71, .025, .08, 'stal')
    return s
@element('umywalka')
def umywalka(lustro=True):
    s = Siatka(); s.pudelko(-.27, .27, .70, .86, 0, .42, '#f4f4f1|0.15', 't'); s.pudelko(-.21, .21, .855, .862, .09, .36, '#d9dcdb|0.1', 'd'); s.walec((0, .42, .14), (0, .70, .14), .05, '#f4f4f1|0.15', 8); s.rura([(0, .86, .07), (0, .98, .07), (0, .98, .19)], .012, 'chrom', 6)
    if lustro: s.pudelko(-.25, .25, 1.15, 1.8, 0, .01, '#c3ced3|0.05|1.0', 't')
    return s
@element('sedes')
def sedes(): s = Siatka(); s.pudelko(-.19, .19, .40, .80, 0, .17, '#f4f4f1|0.15', 't'); s.toczone([(.10, 0), (.12, .12), (.18, .36), (.19, .41), (.001, .42)], '#f4f4f1|0.15', 14, c=(0, 0, .38)); return s
@element('kabina')
def kabina(n=2, w=.95, d=1.4, h=2.0, kol='#d9743a|0.5'):
    """rząd kabin z drzwiami; tył w z=0"""
    s = Siatka(); L = n*w
    for i in range(n+1): x = -L/2+i*w; s.pudelko(x-.012, x+.012, .15, h, 0, d, '#e9e6de|0.5')
    for i in range(n): x = -L/2+i*w; s.pudelko(x+.12, x+w-.12, .15, h-.05, d-.02, d+.01, kol); s.pudelko(x+.012, x+.12, .15, h, d-.02, d, '#e9e6de|0.5'); s.pudelko(x+w-.12, x+w-.012, .15, h, d-.02, d, '#e9e6de|0.5'); s.walec((x+w-.19, 1.05, d+.01), (x+w-.19, 1.05, d+.05), .025, 'alu', 8)
    s.pudelko(-L/2, L/2, h, h+.04, d-.03, d+.01, 'alu'); return s
@element('natrysk')
def natrysk(n=3):
    s = Siatka()
    for i in range(n): x = (i-(n-1)/2)*.9; s.walec((x, 1.0, .03), (x, 2.05, .03), .012, 'chrom', 6); s.walec((x, 2.05, .03), (x, 2.05, .16), .012, 'chrom', 6); s.toczone([(.05, -.02), (.02, .02)], 'chrom', 10, c=(x, 2.03, .17)); s.pudelko(x-.07, x+.07, 1.0, 1.06, 0, .06, 'chrom')
    for i in range(n+1): x = (i-n/2)*.9; s.pudelko(x-.01, x+.01, .1, 1.95, 0, .75, '#dfe6e6|0.2')
    return s
