"""Elementy otoczenia szkoły: ławki parkowe, latarnie, ogrodzenia, krzewy, wyposażenie dachów."""
import math
import numpy as np
from .siatka import Siatka, PALETA
from .liscie import karta, rura, kula_kierunkow
from .elementy import element

OPONA, SZYBA = '#1a1b1d|0.8', '#1d242b|0.15'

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
        s.walec((0, 0, 0), (0, h, 0), .085, k, 8, .05); s.rura([(0, h-.05, 0), (0, h+.35, .5), (0, h+.42, 1.3)], .035, k, 6); s.pudelko(-.13, .13, h+.38, h+.48, 1.1, 1.75, '#c9ccce|0.4|0.3'); s.pudelko(-.1, .1, h+.37, h+.38, 1.15, 1.7, '#eceadd|0.3|0|0.9')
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
        n = max(1, round(L/.14)); g = np.random.default_rng(5); K = [k, '#524236|0.85', '#42332a|0.85', '#4d3b2d|0.85', '#574a40|0.85']                 # deski różnie zwietrzałe
        for i in range(n): x = -L/2+(i+.5)*L/n; s.pudelko(x-.05, x+.05, .08, h-.04*(i % 2), 0, .02, K[int(g.integers(len(K)))], 'gd')
    elif typ == 'zolty': [s.walec((-L/2, y, 0), (L/2, y, 0), .024, k, 6, denka=(False, False)) for y in (h*.5, h)]
    else:
        for y in (.05, h): s.walec((-L/2, y, 0), (L/2, y, 0), .045 if rama and y > 1 else .008 if typ == 'siatka' else .012, k, 6 if rama else 4, denka=(False, False))
        q = 1. if typ == 'siatka' else .5; s.czworokat([(-L/2, .04, 0), (L/2, .04, 0), (L/2, h, 0), (-L/2, h, 0)], None, 'siatka', [(0, 0), (L*q, 0), (L*q, h*q), (0, h*q)])
    return s

@element('krzak')
def krzak(h=1.0, r=.5, kol='zielen', ziarno=0):
    """krzew ozdobny albo mały iglak: gałązki wychodzące ze środka ku powierzchni, w dwóch warstwach"""
    s = Siatka(); g = np.random.default_rng(ziarno+83); b0 = (r/.5)**.5
    if kol in ('iglak', 'swierk'):
        y = h*.03; f = 0; rura(s, [(0, -.05, 0), (0, h*.9, 0)], [.022*h, .006], 'kora_swierk', 5, (.6, .6))
        while y < h*.95:
            u = y/h; R = r*(1-u)**.8+.05
            for i in range(7 if h < 1.5 else 9): f += .94+g.uniform(-.2, .2); w = np.array([math.cos(f), 0, math.sin(f)]); karta(s, np.array([0, y, 0]), w+[0, .15+.7*u, 0], np.array([0, 1., 0])+np.cross(w, [0, 1., 0])*g.uniform(-.8, .8), R*g.uniform(.95, 1.15), R*.8, 'swierk', g, np.array([0, y-h*.2, 0]), .72+.28*u, .6)
            y += h*.085/(1 if h < 1.5 else 1.45)
        return s
    S = np.array([0, h*.12, 0]); C = np.array([0, h*.52, 0]); D = kula_kierunkow(9, ziarno*1.7)+g.normal(0, .25, (9, 3)); W = g.uniform(-.24, .20, 9)       # wypukłości i wcięcia korony
    for i in range(5): a = i*2.5+g.uniform(-.4, .4); rura(s, [(0, -.05, 0), (r*.25*math.cos(a), h*.3, r*.25*math.sin(a)), (r*.55*math.cos(a), h*.68, r*.55*math.sin(a))], [.022, .015, .007], 'kora', 4, (.5, .75))
    for war, n, q, b, j in ((0, 40, .52, .38*b0, .55), (1, 190, .82, .28*b0, 1.)):      # liście tej samej wielkości na każdym krzewie: większy ma ich więcej
        for d in kula_kierunkow(int(n*r*h/.5/b0**2), war+ziarno):
            if d[1] < -.72: continue
            p = C+d*[r*q, h*.47*q, r*q]*g.uniform(.84, 1.04)*(1+(W*np.exp(6*(D @ d/np.linalg.norm(D, axis=1)-1))).sum()); v = d*.75+np.array([0, .55, 0])+g.normal(0, .28, 3); karta(s, p-v/np.linalg.norm(v)*b*.45, v, d+g.normal(0, .35, 3)+[0, .25, 0], b*g.uniform(.85, 1.15), b, kol, g, S, j*(.72+.28*np.clip(d[1]*.6+.55, 0, 1)), .62)
    return s

@element('kontener')
def kontener(kol='#2c63ad'):
    s = Siatka(); s.wielokat([(-.62, -.46), (.62, -.46), (.62, .46), (-.62, .46)], .2, 1.1, kol+'|0.6'); s.pudelko(-.68, .68, 1.1, 1.24, -.53, .53, kol+'|0.6'); s.pudelko(-.55, .55, .75, .8, .46, .5, '#d8d8d4|0.6', 't')
    for x in (-.5, .5): [s.walec((x-.03, .1, z), (x+.03, .1, z), .1, OPONA, 8) for z in (-.36, .36)]
    return s

@element('okno_sasiad')
def okno_sasiad(w=1.2, h=1.4): s = Siatka(); s.pudelko(-w/2-.06, w/2+.06, -.06, h+.06, 0, .03, '#e9e8e2|0.6', 't'); s.czworokat([(-w/2, 0, .032), (w/2, 0, .032), (w/2, h, .032), (-w/2, h, .032)], None, 'szklo_slepe', [(0, 0), (1, 0), (1, 1), (0, 1)]); s.pudelko(-.03, .03, 0, h, .03, .042, '#e9e8e2|0.6', 'tgd'); return s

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
