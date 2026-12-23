"""Rośliny, oczko wodne z rybami, drzewa i żywopłoty (układ elementu jak w meble.py: przód na +z)."""
import math
import numpy as np
from .elementy import element
from .siatka import Siatka, PALETA
from .liscie import karta, bryla, kula_kierunkow, CIEN

def lisc(s, p0, az, dl, szer, wznios=60.0, zwis=80.0, kol='lisc', seg=3):
    """łukowato wygięty liść: start p0, kierunek az (radiany), wznios początkowy i opadanie w stopniach"""
    t = np.linspace(0, 1, seg+1); e = np.radians(wznios-zwis*t); r = np.concatenate([[0], np.cumsum((np.cos(e[1:])+np.cos(e[:-1]))/2)])*dl/seg; y = np.concatenate([[0], np.cumsum((np.sin(e[1:])+np.sin(e[:-1]))/2)])*dl/seg
    w = szer*np.sin(np.pi*np.clip(t*.92+.08, 0, 1)**.8); w[-1] = .002; c, q = math.cos(az), math.sin(az); O = np.asarray(p0, float); M = O+np.stack([c*r, y, q*r], 1); B = np.array([-q, 0, c])
    for zn in (1, -1):                                                 # dwie połówki lekko złożone w „V”
        K = M+B*(zn*w[:, None])+np.array([0, 1., 0])*(w[:, None]*.28)
        for i in range(seg):
            A = [M[i], K[i], K[i+1], M[i+1]]; s.czworokat(A if zn < 0 else A[::-1], kol, dwustronny=True)

@element('krzew')
def krzew(h=.5, r=.35, n=14, dl=.32, szer=.06, kol='lisc|lisc2', ziarno=0):
    """kępa liści wyrastająca z ziemi"""
    s = Siatka(); g = np.random.default_rng(ziarno+71); k = kol if isinstance(kol, (list, tuple)) else kol.split('|') if not kol.startswith('#') else [kol]
    for i in range(n):
        a = i*2.399+g.uniform(-.25, .25); u = (i+.5)/n; b = r*.35*math.sqrt(u); y = h*.45*(1-u)*g.uniform(.6, 1.1); p = (b*math.cos(a), y, b*math.sin(a))
        if y > .06: s.walec((p[0]*.4, 0, p[2]*.4), p, .006, '#5d7a45|0.7', 4, denka=(False, False))
        lisc(s, p, a, dl*g.uniform(.75, 1.15), szer*g.uniform(.8, 1.15), 72-40*u, 85+30*u, k[i % len(k)])
    return s

def _elipsa(cx, cz, a, b, n=26, g=None):
    t = np.arange(n)*2*math.pi/n; f = 1+(g.uniform(-.06, .06, n) if g is not None else 0); return [(cx+a*f0*math.cos(x), cz+b*f0*math.sin(x)) for x, f0 in zip(t, np.broadcast_to(f, n))]

@element('oczko_wodne')
def oczko_wodne(w=1.9, d=3.87, a=.5, b=.88, cx=-.08, cz=-.35):
    """zagłębienie w posadzce (y=0 to posadzka) z ziemią, kamieniami, roślinami i taflą wody pośrodku"""
    from shapely.geometry import Polygon, box
    from .rdzen import triangulacja
    from .siatka import PALETA
    s = Siatka(); g = np.random.default_rng(12); X, Z = w/2, d/2; tafla = _elipsa(cx, cz, a, b, 26, g); zi, wo, dno = -.07, -.115, -.5
    for (x0, z0), (x1, z1) in (((-X, -Z), (X, -Z)), ((X, -Z), (X, Z)), ((X, Z), (-X, Z)), ((-X, Z), (-X, -Z))): s.czworokat([(x0, zi, z0), (x1, zi, z1), (x1, 0, z1), (x0, 0, z0)], '#77736b|0.8')      # ścianki przy posadzce
    P, T = triangulacja(box(-X, -Z, X, Z).difference(Polygon(tafla))); s._d('paleta', np.stack([P[:, 0], np.full(len(P), zi), P[:, 1]], 1), np.tile((0, 1, 0), (len(P), 1)), np.tile(PALETA.uv('ziemia'), (len(P), 1)), T[:, ::-1])
    for (x0, z0), (x1, z1) in zip(tafla, tafla[1:]+tafla[:1]): s.czworokat([(x1, dno, z1), (x0, dno, z0), (x0, zi, z0), (x1, zi, z1)], '#2c3a34|0.7') if False else s.czworokat([(x0*.86+cx*.14, dno, z0*.86+cz*.14), (x1*.86+cx*.14, dno, z1*.86+cz*.14), (x1, zi, z1), (x0, zi, z0)], '#33423a|0.8')
    for m, y, k, sk in (('paleta', dno, '#26332c|0.9', .86), ('woda', wo, 'niebieski', .985)):
        P, T = triangulacja(Polygon([(cx+(x-cx)*sk, cz+(z-cz)*sk) for x, z in tafla])); s._d(m, np.stack([P[:, 0], np.full(len(P), y), P[:, 1]], 1), np.tile((0, 1, 0), (len(P), 1)), np.stack([P[:, 0], P[:, 1]], 1) if m == 'woda' else np.tile(PALETA.uv(k), (len(P), 1)), T[:, ::-1])
    for i in range(24):                                                # otoczaki na brzegu
        t = (i+g.uniform(-.3, .3))*2*math.pi/24; r = g.uniform(.055, .115); s.kula((cx+(a+.05)*math.cos(t), zi+r*.12, cz+(b+.05)*math.sin(t)), r, ['#8c8880|0.8', '#6f6d69|0.8', '#a59d90|0.8', '#7d746a|0.8'][g.integers(4)], 7, 4, g.uniform(.45, .7))
    wolne = lambda x, z, m: ((x-cx)/(a+m))**2+((z-cz)/(b+m))**2 > 1 and abs(x) < X-.07 and abs(z) < Z-.08
    for x, z, h in ((.62, -1.66, .5), (.28, -1.7, .42), (.74, -1.25, .46), (-.1, -1.72, .34)): s.wstaw(krzew(h, .4, 15, .36, .066, ('#3a6231|0.7', '#4b7639|0.7'), int(x*100) % 50), x, zi, z)       # szerokolistne przy obrzeżu od strony holu
    n = 0
    while n < 46:                                                       # zwarta, ciemniejsza zieleń dookoła wody
        x, z = g.uniform(-X, X), g.uniform(-Z, Z)
        if not wolne(x, z, .16): continue
        h = g.uniform(.2, .34)+(.22 if z > 1.0 else 0); s.wstaw(krzew(h, .3, 9, g.uniform(.15, .24), .038, ['#2f5229|0.75', '#3b6334|0.75', '#274824|0.75'][n % 3], n), x, zi, z); n += 1
    for i in range(240):                                               # drobne liście płożące
        x, z = g.uniform(-X, X), g.uniform(-Z, Z)
        if not wolne(x, z, .03): continue
        t = g.uniform(0, 6.28); r = g.uniform(.03, .055); y = zi+g.uniform(.02, .09); c, q = math.cos(t)*r, math.sin(t)*r
        s.czworokat([(x-c, y, z-q), (x+q*.6, y+.012, z-c*.6), (x+c, y+.004, z+q), (x-q*.6, y+.012, z+c*.6)], ['#3b6431|0.75', '#2f562c|0.75', '#50783d|0.75'][i % 3], dwustronny=True)
    return s

@element('ryba')
def ryba(dl=.13, kol='#e0641c|0.35', brzuch='#f3b98a|0.35'):
    """karaś ozdobny; pysk na +z"""
    s = Siatka(); t = np.array([-.5, -.38, -.18, .05, .28, .43, .5]); hh = np.array([.035, .05, .135, .17, .13, .07, .012])*dl; ww = np.array([.012, .03, .08, .1, .085, .05, .01])*dl; n = 8; A = np.arange(n)*2*math.pi/n
    R = [np.stack([ww[i]*np.cos(A), hh[i]*np.sin(A), np.full(n, t[i]*dl)], 1) for i in range(len(t))]
    for i in range(len(t)-1):
        for j in range(n): k = (j+1) % n; s.czworokat([R[i][j], R[i][k], R[i+1][k], R[i+1][j]], kol if math.sin((A[j]+A[j]+2*math.pi/n)/2) > -.5 else brzuch)
    f = lambda *p: s.czworokat([np.array(q, float)*dl for q in p], kol, dwustronny=True)
    f((0, 0, -.46), (0, .15, -.82), (0, .02, -.70), (0, .0, -.52)); f((0, 0, -.46), (0, -.0, -.52), (0, -.02, -.70), (0, -.15, -.82)); f((0, .15, .14), (0, .15, -.24), (0, .27, -.22), (0, .24, .04))
    for z in (-1, 1): f((z*.08, -.05, .16), (z*.08, -.07, .02), (z*.24, -.13, -.06), (z*.2, -.1, .06)); s.kula((z*.055*dl, .03*dl, .40*dl), .018*dl, 'czarny', 5, 3)
    return s

@element('drzewo')
def drzewo(h=12.0, r=3.0, typ='lisciaste', ziarno=0, kol='zielen'):
    """drzewo: pień z konarami, ciemne kępy i karty z liśćmi; rozmiar docelowy nadaje skala elementu"""
    s = Siatka(); g = np.random.default_rng(ziarno+401)
    if typ == 'swierk':
        s.walec((0, -.3, 0), (0, h*.96, 0), .017*h, '#5c4a3a|0.9', 7, .015); m = max(7, int(h/.95)); y0 = h*.05; S = lambda y: np.array([0, y-h*.12, 0])
        for i in range(m):
            u = i/m; y = y0+(h-y0)*u; R = r*(1-u)**.8*g.uniform(.93, 1.05); H = (h-y0)/m*2.1; n = 7; f = g.uniform(0, 6.28); a = f+np.arange(n)*2*math.pi/n
            P = np.array([(0, min(h, y+H), 0)]+[(R*.74*math.cos(q), y+.04*R, R*.74*math.sin(q)) for q in a]); N = P-S(y); N /= np.linalg.norm(N, axis=1)[:, None]; s._d('paleta', P, N, np.tile(PALETA.uv(CIEN['swierk']+'|0.95'), (n+1, 1)), [(0, 1+(q+1) % n, 1+q) for q in range(n)])
            for q in range(max(5, int(4.2*R+3.5))):
                b = f+q*2*math.pi/max(5, int(4.2*R+3.5))+g.uniform(-.2, .2); w = np.array([math.cos(b), 0, math.sin(b)]); dl = max(.34, R*.56); p = w*(R-dl*.86)+[0, y+H*.30-R*.06, 0]; gora = -w*R+np.array([0, H*.62, 0]); n0 = w*H*.62+np.array([0, R, 0]); karta(s, p, n0/np.linalg.norm(n0), dl, 'swierk', g, S(y), gora, .13)
        return s
    pien = '#6b5a49|0.9'; s.walec((0, -.3, 0), (0, h*.6, 0), .014*h+.05, pien, 8, .006*h+.02)
    for i in range(5): a = i*2.4+g.uniform(-.3, .3); y = h*(.26+.06*i); s.walec((0, y, 0), (r*.6*math.cos(a), y+h*.2, r*.6*math.sin(a)), .006*h+.012, pien, 5, .012)
    n = 11; dol = h*.24; S = np.array([0, dol+(h-dol)*.45, 0]); K = []
    for i in range(n): t = (i+.5)/n; a = i*2.399; R = r*.60*math.sin(math.pi*min(.93, .20+.76*t))**.6; q = r*.52*math.sin(math.pi*(.12+.80*t)); K.append((np.array([q*math.cos(a), dol+(h-dol)*(.13+.75*t), q*math.sin(a)]), R, (h-dol)*.16+R*.25))
    for c, R, ry in K: bryla(s, c, R*.66, ry*.66, kol, g, S)
    k = max(.45, r*.25)                                                  # połowa boku karty z liśćmi
    for i, (c, R, ry) in enumerate(K):
        for d in kula_kierunkow(max(13, int(14.5*(R/k)**1.1)), i*.7):
            q = g.uniform(.74, 1.02); p = c+d*[R*q, ry*q, R*q]; w = p-S
            if d @ w < -.25*r or any(np.linalg.norm((p-c2)/[R2*.62, r2*.62, R2*.62]) < 1 for j, (c2, R2, r2) in enumerate(K) if j != i): continue
            karta(s, p, d, k*g.uniform(.85, 1.15), kol, g, S-[0, h*.10, 0])
    return s
def _kepa(s, c, r, ry, ko, g, n=9, m=5):
    f = 1+g.uniform(-.16, .16, (m+1, n)); c = np.asarray(c, float); P = np.array([[c+f[j, i]*np.array([r*math.sin(math.pi*j/m)*math.cos(2*math.pi*i/n), ry*math.cos(math.pi*j/m), r*math.sin(math.pi*j/m)*math.sin(2*math.pi*i/n)]) for i in range(n)] for j in range(m+1)]); P[0] = P[0].mean(0); P[m] = P[m].mean(0)
    for j in range(m):
        for i in range(n): k = (i+1) % n; s.czworokat([P[j, i]+1e-5, P[j, k], P[j+1, k], P[j+1, i]+1e-5], ko[(i*3+j*5) % 3])
@element('zywoplot')
def zywoplot(L=6.0, h=1.0, w=.8, ziarno=0):
    s = Siatka(); g = np.random.default_rng(ziarno+11); n = max(2, int(L/.7)); ko = ['#3c5a2a|0.95', '#42612e|0.95', '#365325|0.95']
    X = np.linspace(-L/2, L/2, n+1); R = lambda: g.uniform(-.06, .06); G = [[(x+R(), y*h+(R() if y else 0), z*w/2*(1 if y < 1 else .8)+R()) for z, y in ((1, 0), (1.05, .5), (.9, 1), (-.9, 1), (-1.05, .5), (-1, 0))] for x in X]
    for i in range(n):
        for j in range(5): s.czworokat([G[i][j], G[i+1][j], G[i+1][j+1], G[i][j+1]], ko[(i+j*2) % 3])
    for q, z in ((G[0], 1), (G[-1], -1)): q = q if z > 0 else q[::-1]; s.czworokat([q[0], q[1], q[4], q[5]], ko[0], dwustronny=True); s.czworokat([q[1], q[2], q[3], q[4]], ko[1], dwustronny=True)
    for i in range(int(L*9)):                                              # liście na bokach i górze
        x = -L/2+(i+g.random())*L/int(L*9); k = i % 5; z = (.98 if k < 2 else -.98 if k < 4 else g.uniform(-.7, .7)); y = g.uniform(.12, .92) if k < 4 else 1.0; karta(s, np.array([x, y*h, z*w/2]), (0, .25, z) if k < 4 else (0, 1, 0), .21, 'zywoplot', g, np.array([x, h*.35, 0]), (0, 1, 0) if k < 4 else None, .3)
    return s
