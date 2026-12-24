"""Elementy otoczenia szkoły: samochody, ławki parkowe, latarnie, ogrodzenia, krzewy, wyposażenie dachów."""
import math
import numpy as np
from .siatka import Siatka, PALETA
from .liscie import karta, bryla, kula_kierunkow, CIEN
from .elementy import element

OPONA, FELGA, SZYBA = '#1a1b1d|0.8', '#8d9195|0.4|0.5', '#1d242b|0.15'

def _loft(s, st, kolory):
    """powłoka z przekrojów st = [(z, [(x, y), …])] symetrycznych względem x = 0; kolory(i, j) = kolor pola między przekrojami i, i+1"""
    for i in range(len(st)-1):
        (za, A), (zb, B) = st[i], st[i+1]
        for j in range(len(A)-1):
            a, b, c, d = (*A[j], za), (*B[j], zb), (*B[j+1], zb), (*A[j+1], za); k = kolory(i, j)
            s.czworokat([b, a, d, c], k); s.czworokat([(-a[0], a[1], a[2]), (-b[0], b[1], b[2]), (-c[0], c[1], c[2]), (-d[0], d[1], d[2])], k)
    for (z, A), przod in ((st[0], False), (st[-1], True)):                           # zamknięcia z tyłu i z przodu
        for j in range(len(A)-1):
            q = [(-A[j][0], A[j][1], z), (A[j][0], A[j][1], z), (A[j+1][0], A[j+1][1], z), (-A[j+1][0], A[j+1][1], z)]; s.czworokat(q if przod else q[::-1], kolory(-1, j))

@element('samochod')
def samochod(kol='#8d9296', typ='hatch'):
    """umowny samochód bez marki i numerów, przód na +z"""
    s = Siatka(); kol += '|0.3|0.2'; d = {'suv': .16, 'van': .1}.get(typ, 0); P = lambda z, lo, pas, gora, hd, hp, hg: (z, [(hd, lo), (hp, pas+d*.6), (hg, gora+d), (0, gora+d+.02)])
    tyl = {'kombi': [P(-2.22, .45, .80, .88, .74, .80, .62), P(-2.12, .28, .90, 1.02, .82, .86, .68), P(-1.95, .24, .92, 1.43, .84, .87, .60)], 'van': [P(-2.35, .4, .95, 1.72, .84, .92, .82), P(-2.25, .26, .95, 1.80, .86, .94, .84)]}.get(typ,
           [P(-2.08, .45, .78, .86, .74, .80, .62), P(-1.96, .28, .90, 1.00, .82, .86, .68), P(-1.50, .24, .92, 1.40, .84, .87, .60)])
    if typ == 'van': st = tyl+[P(.75, .24, .95, 1.80, .87, .94, .84), P(1.55, .24, .95, 1.08, .87, .93, .80), P(2.2, .28, .80, .86, .84, .90, .74), P(2.35, .38, .60, .66, .78, .84, .72)]
    else: st = tyl+[P(-.85, .24, .92, 1.47, .84, .87, .60), P(.10, .24, .92, 1.46, .84, .87, .61), P(.98, .24, .90, .95, .84, .87, .74), P(1.72, .25, .78, .82, .83, .86, .70), P(2.00, .30, .62, .68, .80, .83, .68), P(2.10, .38, .54, .58, .74, .77, .66)]
    g = [q[1][2][1]-d for q in st]
    def k(i, j):
        if i < 0 or j == 0: return kol
        wys = min(g[i], g[i+1]), max(g[i], g[i+1])
        if j == 1: return SZYBA if wys[1] > 1.2 and not (typ == 'van' and st[i+1][0] < .5) else kol
        return kol if wys[0] > 1.3 or wys[1] < 1.2 else SZYBA
    _loft(s, st, k); zp, zt = st[-1][0], st[0][0]; s.czworokat([(-.8, .24, zp-.1), (-.8, .24, zt+.1), (.8, .24, zt+.1), (.8, .24, zp-.1)][::-1], OPONA)
    for z in (1.30, -1.28):
        for x in (-1, 1): s.walec((x*.68, .31, z), (x*.885, .31, z), .31, OPONA, 12); s.walec((x*.885, .31, z), (x*.892, .31, z), .2, FELGA, 10)
    y = .62+d*.6
    for x in (-1, 1): s.pudelko(x*.42, x*.74, y-.02, y+.09, zp-.14, zp-.02, '#e8eef2|0.2', 't'); s.pudelko(x*.5, x*.78, y+.08, y+.2, zt+.0, zt+.1, '#a02226|0.3', 'f')
    s.pudelko(-.36, .36, .42, .53, zp-.04, zp+.012, OPONA, 't'); s.pudelko(-.26, .26, .55, .66, zt-.012, zt+.03, '#dfe0de|0.5', 'f'); return s

@element('lawka_park')
def lawka_park(w=1.8):
    s = Siatka(); dr = '#7a4a32|0.7'; m = '#25272a|0.5|0.3'
    for z in (.04, .16, .28, .40): s.pudelko(-w/2, w/2, .43, .465, z-.05, z+.05, dr)
    for y in (.58, .72, .86): s.pudelko(-w/2, w/2, y, y+.1, -.10-(y-.5)*.22, -.065-(y-.5)*.22, dr)
    for x in (-w/2+.18, w/2-.18):
        s.rura([(x, 0, .42), (x, .42, .36), (x, .43, -.02), (x, .97, -.19)], .022, m, 5); s.rura([(x, 0, -.16), (x, .42, .02)], .022, m, 5); s.rura([(x, .43, .34), (x, .66, .38), (x, .66, -.1)], .018, m, 5)
    return s

@element('latarnia')
def latarnia(h=4.0, typ='kula'):
    s = Siatka(); k = '#8f9496|0.5|0.4'
    if typ == 'kula': s.walec((0, 0, 0), (0, .5, 0), .07, k, 8); s.walec((0, .5, 0), (0, h-.3, 0), .04, k, 8); s.walec((0, h-.34, 0), (0, h-.28, 0), .1, k, 10); s.kula((0, h-.08, 0), .22, '#f3f1ea|0.35|0|0.35', 12, 8)
    elif typ == 'stozek': s.walec((0, 0, 0), (0, 1.05, 0), .065, k, 10); s.walec((0, 1.05, 0), (0, h-.36, 0), .04, k, 10); s.toczone([(.045, h-.40), (.09, h-.36), (.25, h-.12), (.28, h-.07)], '#e9e7df|0.4|0|0.3', 16); s.toczone([(.28, h-.07), (.29, h-.05), (.2, h-.01), (0, h)], k, 16)
    else:
        s.walec((0, 0, 0), (0, h, 0), .085, k, 8, .05); s.rura([(0, h-.05, 0), (0, h+.35, .5), (0, h+.42, 1.3)], .035, k, 6); s.pudelko(-.13, .13, h+.38, h+.48, 1.1, 1.75, '#c9ccce|0.4|0.3'); s.pudelko(-.1, .1, h+.37, h+.38, 1.15, 1.7, '#eceadd|0.3')
    return s

@element('ogrodzenie')
def ogrodzenie(L=2.5, h=1.5, typ='siatka', koniec=False, rama=False):
    """przęsło wzdłuż x od słupka do słupka; siatka z półprzezroczystego materiału „siatka”"""
    s = Siatka(); k = {'prety': '#1e2022|0.5|0.3', 'siatka': '#4d5a50|0.6', 'pilkochwyt': '#1f4a3b|0.5', 'sztachety': '#4a3a30|0.85', 'zolty': '#d9ad2c|0.5'}[typ]; r = {'pilkochwyt': .045, 'siatka': .024}.get(typ, .03)
    for x in (-L/2, L/2)[:2 if koniec else 1]: s.walec((x, -.3, 0), (x, h+.04, 0), r, k, 7)
    if typ == 'prety':
        for y in (.12, h-.12): s.pudelko(-L/2, L/2, y, y+.035, -.018, .018, k)
        n = max(1, round(L/.13))
        for i in range(1, n): x = -L/2+i*L/n; s.pudelko(x-.009, x+.009, .06, h, -.009, .009, k, 'gd')
    elif typ == 'sztachety':
        for y in (.35, h-.35): s.pudelko(-L/2, L/2, y, y+.05, -.03, 0, k)
        n = max(1, round(L/.14)); [s.pudelko(-L/2+(i+.5)*L/n-.05, -L/2+(i+.5)*L/n+.05, .08, h-.04*(i % 2), 0, .02, k, 'gd') for i in range(n)]
    elif typ == 'zolty': [s.walec((-L/2, y, 0), (L/2, y, 0), .024, k, 6, denka=(False, False)) for y in (h*.5, h)]
    else:
        for y in (.05, h): s.walec((-L/2, y, 0), (L/2, y, 0), .045 if rama and y > 1 else .008 if typ == 'siatka' else .012, k, 6 if rama else 4, denka=(False, False))
        q = 1. if typ == 'siatka' else .5; s.czworokat([(-L/2, .04, 0), (L/2, .04, 0), (L/2, h, 0), (-L/2, h, 0)], None, 'siatka', [(0, 0), (L*q, 0), (L*q, h*q), (0, h*q)])
    return s

@element('krzak')
def krzak(h=1.0, r=.5, kol='zielen', ziarno=0):
    s = Siatka(); g = np.random.default_rng(ziarno+83)
    if kol in ('iglak', 'swierk'):
        S = np.array([0, h*.25, 0]); m = 4
        for i in range(m):
            u = i/m; y = h*(.03+.90*u); R = r*(1-u)**.8; H = h*.42; n = 6; a = np.arange(n)*2*math.pi/n+i; P = np.array([(0, min(h, y+H), 0)]+[(R*.78*math.cos(q), y, R*.78*math.sin(q)) for q in a]); N = P-S; N /= np.linalg.norm(N, axis=1)[:, None]; s._d('paleta', P, N, np.tile(PALETA.uv(CIEN['swierk']+'|0.95'), (n+1, 1)), [(0, 1+(q+1) % n, 1+q) for q in range(n)])
            for q in range(6-i): b = i*.5+q*2*math.pi/(6-i); w = np.array([math.cos(b), 0, math.sin(b)]); dl = max(.10*h, R*.62); n0 = w*H+np.array([0, R, 0]); karta(s, w*(R-dl*.8)+[0, y+H*.32, 0], n0/np.linalg.norm(n0), dl, 'swierk', g, S, -w*R+np.array([0, H, 0]), .12)
        return s
    S = np.array([0, h*.3, 0]); K = [(np.array([0, h*.5, 0]), r*.86, h*.44)]+[(np.array([r*.5*math.cos(a), h*.34, r*.5*math.sin(a)]), r*.55, h*.30) for a in g.uniform(0, 6.3, 2)]
    for c, R, ry in K: bryla(s, c, R*.88, ry*.9, kol, g, S)
    for i, (c, R, ry) in enumerate(K):
        for d in kula_kierunkow(20 if i == 0 else 9, i):
            if d[1] > -.75: karta(s, c+d*[R*.95, ry*.95, R*.95], d, r*.36*g.uniform(.85, 1.15), kol, g, S-[0, h*.2, 0], None, .35)
    return s

@element('kontener')
def kontener(kol='#2c63ad'):
    s = Siatka(); s.wielokat([(-.62, -.46), (.62, -.46), (.62, .46), (-.62, .46)], .2, 1.1, kol+'|0.6'); s.pudelko(-.68, .68, 1.1, 1.24, -.53, .53, kol+'|0.6'); s.pudelko(-.55, .55, .75, .8, .46, .5, '#d8d8d4|0.6', 't')
    for x in (-.5, .5): [s.walec((x-.03, .1, z), (x+.03, .1, z), .1, OPONA, 8) for z in (-.36, .36)]
    return s

@element('okno_sasiad')
def okno_sasiad(w=1.2, h=1.4): s = Siatka(); s.pudelko(-w/2-.06, w/2+.06, -.06, h+.06, 0, .03, '#e9e8e2|0.6', 't'); s.pudelko(-w/2, -.03, 0, h, .03, .034, SZYBA, 'tlpgd'); s.pudelko(.03, w/2, 0, h, .03, .034, SZYBA, 'tlpgd'); return s

# ------------------------------------------------------------------ dachy
@element('kominek')
def kominek(w=1.7, d=.55, h=.6, n=5):
    """murowany blok wywiewek wentylacyjnych"""
    s = Siatka(); k = '#8d877c|0.85'; s.pudelko(-w/2, w/2, -.1, h, -d/2, d/2, k, 'd'); s.pudelko(-w/2-.05, w/2+.05, h, h+.07, -d/2-.05, d/2+.05, '#a19b8f|0.8')
    for i in range(n): x = -w/2+(i+.5)*w/n; [s.pudelko(x-w/n*.3, x+w/n*.3, h*.45, h*.85, z, z+.004*np.sign(z), '#1c1b1a|0.9', 't' if z > 0 else 'f') for z in (d/2, -d/2)]
    return s

@element('pv')
def pv(n=12, rzedy=4, odstep=1.35, w=1.7):
    """rzędy paneli fotowoltaicznych pochylonych na południe (przód na +z)"""
    s = Siatka(); L = n*w; c, q = math.cos(math.radians(15)), math.sin(math.radians(15)); gl = 1.03
    for r in range(rzedy):
        z = (r-(rzedy-1)/2)*odstep; a, b = (z+gl*c/2, .16), (z-gl*c/2, .16+gl*q); s.czworokat([(-L/2, a[1], a[0]), (L/2, a[1], a[0]), (L/2, b[1], b[0]), (-L/2, b[1], b[0])], '#1d2b45|0.2|0.2', dwustronny=True); u = lambda t: (.004+a[1]+(b[1]-a[1])*t, a[0]+(b[0]-a[0])*t)
        for i in range(n+1): x = -L/2+i*w; p0, p1 = u(0), u(1); s.czworokat([(x-.016, *p0), (x+.016, *p0), (x+.016, *p1), (x-.016, *p1)], '#aab1b8|0.4|0.6')
        for t in (.0, .5, .97): p0, p1 = u(t), u(t+.03); s.czworokat([(-L/2, *p0), (L/2, *p0), (L/2, *p1), (-L/2, *p1)], '#aab1b8|0.4|0.6' if t != .5 else '#5d6b80|0.3')
        for i in range(0, n+1, 2): x = -L/2+i*w; s.pudelko(x-.02, x+.02, 0, b[1], b[0]-.02, b[0]+.02, '#9aa0a5|0.4|0.6', 'gd'); s.pudelko(x-.02, x+.02, 0, a[1], a[0]-.04, a[0], '#9aa0a5|0.4|0.6', 'gd')
    return s

@element('kanal_dach')
def kanal_dach(linia=((0, 0), (4, 0)), w=.8, h=.7, y=.25):
    """kanał wentylacyjny z blachy: linia = punkty [E, N] względem pierwszego"""
    s = Siatka(); k, kr = '#aeb9bf|0.35|0.5', '#98a4ab|0.35|0.5'; P = [np.array((p[0], -p[1]), float) for p in linia]
    for a, b in zip(P[:-1], P[1:]):
        L = np.linalg.norm(b-a); d = (b-a)/L; m = np.array([-d[1], d[0]])*w/2; a2, b2 = a-d*w/2, b+d*w/2
        def skrz(p, q, m, y0, y1, k):
            c = [p-m, p+m, q+m, q-m]; D = [(v[0], y0, v[1]) for v in c]; G = [(v[0], y1, v[1]) for v in c]; ce = np.array([(p+q)[0]/2, (y0+y1)/2, (p+q)[1]/2])
            for f in ([D[0], D[1], G[1], G[0]], [D[1], D[2], G[2], G[1]], [D[2], D[3], G[3], G[2]], [D[3], D[0], G[0], G[3]], G):
                n = np.cross(np.subtract(f[1], f[0]), np.subtract(f[3], f[0])); s.czworokat(f if n @ (np.mean(f, 0)-ce) > 0 else f[::-1], k)
        skrz(a2, b2, m, y, y+h, k)
        for t in np.arange(1.5, L, 1.5): skrz(a+d*(t-.03), a+d*(t+.03), m*1.07, y-.02, y+h+.02, kr)
        for t in np.arange(.5, L, 3.): skrz(a+d*(t-.04), a+d*(t+.04), m, 0, y, kr)
    return s

@element('centrala')
def centrala(w=4.0, d=1.6, h=1.5):
    s = Siatka(); k = '#c5cbce|0.45|0.2'; s.pudelko(-w/2, w/2, .15, h, -d/2, d/2, k); s.pudelko(-w/2+.05, w/2-.05, 0, .15, -d/2+.05, d/2-.05, 'ciemnoszary', 'gd')
    for i in range(max(2, int(w/1.2))+1): x = -w/2+i*w/max(2, int(w/1.2)); s.pudelko(x-.02, x+.02, .15, h+.01, -d/2-.01, d/2+.01, '#a9b1b6|0.45|0.3', 'd')
    for x in np.arange(-w/2+.7, w/2-.3, 1.3): s.walec((x, h, 0), (x, h+.12, 0), min(.45, d*.3), '#8b9398|0.5|0.3', 14); s.walec((x, h+.12, 0), (x, h+.125, 0), min(.4, d*.27), '#2a2c2f|0.6', 14)
    return s

@element('kosz_boisko')
def kosz_boisko():
    """kosz do koszykówki na słupie; obręcz 1,2 m przed słupem, przód na +z"""
    s = Siatka(); k = '#2f4a3a|0.6'; s.walec((0, 0, 0), (0, 3.2, 0), .08, k, 10); s.rura([(0, 3.1, 0), (0, 3.45, .75)], .06, k, 8); s.rura([(0, 2.5, 0), (0, 3.15, .75)], .04, k, 6); s.pudelko(-.9, .9, 2.9, 3.95, .75, .78, '#eceae4|0.5')
    for x0, x1, y0, y1 in ((-.9, .9, 2.9, 2.95), (-.9, .9, 3.9, 3.95), (-.9, -.85, 2.9, 3.95), (.85, .9, 2.9, 3.95), (-.3, .3, 3.05, 3.09), (-.3, .3, 3.46, 3.5), (-.3, -.26, 3.05, 3.5), (.26, .3, 3.05, 3.5)): s.pudelko(x0, x1, y0, y1, .78, .784, '#b3302a|0.5', 't')
    t = np.arange(15)/14*2*np.pi; s.rura([(.225*math.cos(a), 3.05, 1.03+.225*math.sin(a)) for a in t], .011, '#c4551f|0.5', 5)
    for i in range(12): a, b = i*math.pi/6, (i+1)*math.pi/6; s.rura([(.22*math.cos(a), 3.04, 1.03+.22*math.sin(a)), (.13*math.cos(b), 2.65, 1.03+.13*math.sin(b))], .004, '#f0efe9|0.8', 3)
    return s

# ------------------------------------------------------------------ szczyt budynku A, ogródek
_LIT = {'T': [(0, 1, 1, 1), (.5, 1, .5, 0)], 'E': [(0, 0, 0, 1), (0, 1, 1, 1), (0, .5, .85, .5), (0, 0, 1, 0)], 'C': [(1, 1, 0, 1), (0, 1, 0, 0), (0, 0, 1, 0)], 'H': [(0, 0, 0, 1), (1, 0, 1, 1), (0, .5, 1, .5)],
        'N': [(0, 0, 0, 1), (0, 1, 1, 0), (1, 0, 1, 1)], 'I': [(.5, 0, .5, 1)], 'K': [(0, 0, 0, 1), (0, .45, 1, 1), (.25, .58, 1, 0)], 'U': [(0, 1, 0, 0), (0, 0, 1, 0), (1, 0, 1, 1)], 'M': [(0, 0, 0, 1), (0, 1, .5, .35), (.5, .35, 1, 1), (1, 1, 1, 0)],
        'L': [(0, 1, 0, 0), (0, 0, 1, 0)], 'R': [(0, 0, 0, 1), (0, 1, 1, 1), (1, 1, 1, .5), (1, .5, 0, .5), (.45, .5, 1, 0)], 'O': [(0, 0, 0, 1), (0, 1, 1, 1), (1, 1, 1, 0), (1, 0, 0, 0)], 'Z': [(0, 1, 1, 1), (1, 1, 0, 0), (0, 0, 1, 0)]}

@element('litery')
def litery(tekst='TECHNIKUM', w=3.85, h=.7, gl=.14, kol='#d5cab6|0.8'):
    """wypukły napis z prostych liter na ścianie; y=0 to dolna krawędź, x=0 środek napisu"""
    s = Siatka(); szer = [.35 if z == 'I' else 1.15 if z == 'M' else 1. for z in tekst]; k = w/(sum(szer)+.42*(len(tekst)-1)); g = h*.17; x = -w/2
    for z, q in zip(tekst, szer):
        b = q*k
        for x0, y0, x1, y1 in _LIT[z]:
            a, e = np.array([x+g/2+x0*(b-g) if z != 'I' else x+b/2, g/2+y0*(h-g)]), np.array([x+g/2+x1*(b-g) if z != 'I' else x+b/2, g/2+y1*(h-g)]); d = (e-a)/np.hypot(*(e-a)); n = np.array([-d[1], d[0]])*g/2; a, e = a-d*g/2, e+d*g/2; c = [a-n, e-n, e+n, a+n]
            s.czworokat([(*v, gl) for v in c], kol)
            for i in range(4): p, r = c[i], c[(i+1) % 4]; s.czworokat([(*p, 0), (*r, 0), (*r, gl), (*p, gl)], kol)
        x += b+.42*k
    return s

@element('murek')
def murek(L=1., h=1., w=1., kol='#a99c82|0.9'):
    """prosty murek wzdłuż x (rozmiar nadaje skala)"""
    s = Siatka(); s.pudelko(-L/2, L/2, 0, h, -w/2, w/2, kol, 'd'); return s

@element('schodki')
def schodki(w=5.6, n=4, gl=.42, wys=.13, kol='#c9c8c1|0.85'):
    """szerokie betonowe stopnie; y=0 to najniższy poziom, z=0 krawędź górna, schody opadają w stronę +z"""
    s = Siatka(); [s.pudelko(-w/2, w/2, -.3, (n-i)*wys, i*gl, (i+1)*gl, kol, 'dt') for i in range(n)]; return s

@element('maszt_antenowy')
def maszt_antenowy(h=3.2):
    s = Siatka(); s.walec((0, 0, 0), (0, h, 0), .025, '#6f7377|0.5|0.4', 6); [s.walec((-.45+.1*i, h-.3-.35*i, 0), (.45-.1*i, h-.3-.35*i, 0), .012, '#8d9195|0.4|0.4', 4) for i in range(3)]; s.walec((0, h*.45, .05), (0, h*.45, .14), .3, '#c9cbca|0.5', 14); return s
