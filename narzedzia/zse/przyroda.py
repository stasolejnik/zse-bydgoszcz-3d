"""Rośliny, oczko wodne z rybami, drzewa i żywopłoty (układ elementu jak w meble.py: przód na +z)."""
import math
import numpy as np
from .elementy import element
from .siatka import Siatka, PALETA
from .liscie import karta, rura, kula_kierunkow, KEPY, _uv

def lisc(s, p0, az, dl, szer, wznios=60.0, zwis=80.0, kol='lisc', seg=4):
    """łukowato wygięty liść złożony w „V”: start p0, kierunek az (radiany), wznios początkowy i opadanie w stopniach; gładkie normalne"""
    t = np.linspace(0, 1, seg+1); e = np.radians(wznios-zwis*t); r = np.concatenate([[0], np.cumsum((np.cos(e[1:])+np.cos(e[:-1]))/2)])*dl/seg; y = np.concatenate([[0], np.cumsum((np.sin(e[1:])+np.sin(e[:-1]))/2)])*dl/seg
    w = szer*np.sin(np.pi*np.clip(t*.92+.08, 0, 1)**.8); w[-1] = .002; c, q = math.cos(az), math.sin(az); M = np.asarray(p0, float)+np.stack([c*r, y, q*r], 1); B = np.array([-q, 0, c]); W = np.array([0, 1., 0]); P = np.stack([M-B*w[:, None]+W*(w[:, None]*.28), M, M+B*w[:, None]+W*(w[:, None]*.28)], 1)
    st = np.stack([-np.sin(e)*c, np.cos(e), -np.sin(e)*q], 1); N = np.stack([st+B*.27, st, st-B*.27], 1); N /= np.linalg.norm(N, axis=2, keepdims=True); T = np.array([t for i in range(seg) for j in (0, 1) for t in ((3*i+j, 3*i+3+j, 3*i+4+j), (3*i+j, 3*i+4+j, 3*i+1+j))]); P, N = P.reshape(-1, 3), N.reshape(-1, 3); a = P[T[0]]; T = T if np.cross(a[1]-a[0], a[2]-a[0]) @ N[T[0][0]] > 0 else T[:, ::-1]
    U = np.tile(PALETA.uv(kol), (len(P), 1)); s._d('paleta', P, N, U, T); s._d('paleta', P-N*.0012, -N, U, T[:, ::-1])

@element('krzew')
def krzew(h=.5, r=.35, n=14, dl=.32, szer=.06, kol='lisc|lisc2', ziarno=0, seg=4):
    """kępa liści wyrastająca z ziemi"""
    s = Siatka(); g = np.random.default_rng(ziarno+71); k = kol if isinstance(kol, (list, tuple)) else kol.split('|') if not kol.startswith('#') else [kol]
    for i in range(n):
        a = i*2.399+g.uniform(-.25, .25); u = (i+.5)/n; b = r*.35*math.sqrt(u); y = h*.45*(1-u)*g.uniform(.6, 1.1); p = (b*math.cos(a), y, b*math.sin(a))
        if y > .06: s.walec((p[0]*.4, 0, p[2]*.4), p, .006, '#5d7a45|0.7', 4, denka=(False, False))
        lisc(s, p, a, dl*g.uniform(.75, 1.15), szer*g.uniform(.8, 1.15), 72-40*u, 85+30*u, k[i % len(k)], seg)
    return s

def _elipsa(cx, cz, a, b, n=26, g=None):
    t = np.arange(n)*2*math.pi/n; f = 1+(g.uniform(-.06, .06, n) if g is not None else 0); return [(cx+a*f0*math.cos(x), cz+b*f0*math.sin(x)) for x, f0 in zip(t, np.broadcast_to(f, n))]

def obly(s, P, kol, zamkniety=True):
    """gładka powierzchnia z siatki punktów (pierścienie, punkty na pierścieniu); normalne uśrednione"""
    m, n = P.shape[:2]; a = np.roll(P, -1, 1)-np.roll(P, 1, 1); b = np.gradient(P, axis=0); N = np.cross(a, b); N /= np.maximum(np.linalg.norm(N, axis=2, keepdims=True), 1e-9)
    for i in (0, m-1):
        if np.ptp(P[i], axis=0).max() < 1e-6: d = P[i, 0]-P[1 if i == 0 else m-2].mean(0); N[i] = d/max(np.linalg.norm(d), 1e-9)
    T = []
    for i in range(m-1):
        for j in range(n): k = (j+1) % n; A, B, C, D = i*n+j, i*n+k, (i+1)*n+k, (i+1)*n+j; T += [(A, B, C), (A, C, D)]
    P, N, T = P.reshape(-1, 3), N.reshape(-1, 3), np.array(T); q = P[T]; f = np.cross(q[:, 1]-q[:, 0], q[:, 2]-q[:, 0]); ok = np.linalg.norm(f, axis=1) > 1e-12; T, f = T[ok], f[ok]
    if (f*N[T[:, 0]]).sum() < 0: T = T[:, ::-1]
    s._d('paleta', P, N, np.tile(PALETA.uv(kol), (len(P), 1)), T)

def otoczak(s, p, r, kol, g, sy=.6, n=14, m=8):
    """wygładzony wodą kamień: spłaszczona kula z kilkoma łagodnymi garbami"""
    f = np.arange(n)*2*math.pi/n; t = np.linspace(0, math.pi, m+1); D = np.stack([np.sin(t)[:, None]*np.cos(f), np.broadcast_to(np.cos(t)[:, None], (m+1, n)), np.sin(t)[:, None]*np.sin(f)], 2); w = 1+sum(g.uniform(.03, .10)*np.cos(k*(D @ v)+g.uniform(0, 6.28)) for k, v in ((1.7, kierunek(g)), (2.3, kierunek(g)), (3.1, kierunek(g))))
    a = g.uniform(0, 3.14); c, q = math.cos(a), math.sin(a); P = D*w[..., None]*r*np.array([g.uniform(1., 1.3), sy, g.uniform(.8, 1.)]); obly(s, P @ np.array([[c, 0, q], [0, 1, 0], [-q, 0, c]])+np.asarray(p, float), kol)
def kierunek(g): v = g.normal(size=3); return v/np.linalg.norm(v)

@element('oczko_wodne')
def oczko_wodne(w=3.12, d=4.35, a=.39, b=.63, cx=.72, cz=-.225, bieg=.06):
    """wnętrze donicy przy schodach (y=0 to poziom, od którego liczone są głębokości): ziemia, płaskie kamienie, pnącza i tafla wody; na lewo od x=bieg rośliny mieszczą się pod schodami"""
    from shapely.geometry import Polygon, box
    from .rdzen import triangulacja
    s = Siatka(); g = np.random.default_rng(12); X, Z = w/2, d/2; tafla = _elipsa(cx, cz, a, b, 30, g); zi, wo, dno = -.07, -.115, -.5
    P, T = triangulacja(box(-X, -Z, X, Z).difference(Polygon(tafla))); s._d('paleta', np.stack([P[:, 0], np.full(len(P), zi), P[:, 1]], 1), np.tile((0, 1, 0), (len(P), 1)), np.tile(PALETA.uv('ziemia'), (len(P), 1)), T[:, ::-1])
    for (x0, z0), (x1, z1) in zip(tafla, tafla[1:]+tafla[:1]): s.czworokat([(x0*.86+cx*.14, dno, z0*.86+cz*.14), (x1*.86+cx*.14, dno, z1*.86+cz*.14), (x1, zi, z1), (x0, zi, z0)], '#2e322c|0.8')
    for m, y, k, sk in (('paleta', dno, '#2a2a24|0.85', .86), ('woda', wo, 'niebieski', .985)):
        P, T = triangulacja(Polygon([(cx+(x-cx)*sk, cz+(z-cz)*sk) for x, z in tafla])); s._d(m, np.stack([P[:, 0], np.full(len(P), y), P[:, 1]], 1), np.tile((0, 1, 0), (len(P), 1)), np.stack([P[:, 0], P[:, 1]], 1) if m == 'woda' else np.tile(PALETA.uv(k), (len(P), 1)), T[:, ::-1])
    def plaski(x, z, dl, sz, h, kat, kol, y=zi):                        # płaski, łupany kamień o nieregularnym obrysie
        n = 9; t = np.sort(np.arange(n)*2*math.pi/n+g.uniform(-.22, .22, n)); f = g.uniform(.82, 1.08, n); c, q = math.cos(kat), math.sin(kat); O = [(x+c*dl/2*u*math.cos(v)-q*sz/2*u*math.sin(v), z+q*dl/2*u*math.cos(v)+c*sz/2*u*math.sin(v)) for u, v in zip(f, t)]; s.wielokat(O, y, y+h, kol, spod=False)
    J = ['#b7a88c|0.8', '#a89a80|0.8', '#c2b498|0.8', '#9c8d76|0.8']; B = ['#7d6450|0.8', '#8b7058|0.8', '#6d5a4a|0.8']
    for i in range(9): t = math.radians(28+124*(i+g.uniform(-.2, .2))/8); plaski(cx+(a+.07)*math.cos(t), cz+(b+.08)*math.sin(t), g.uniform(.17, .24), g.uniform(.10, .15), g.uniform(.04, .06), t+math.pi/2+g.uniform(-.2, .2), J[i % 4])      # jasny łuk od strony ściany
    for i, (x, z, dl, sz, kat) in enumerate(((-.14, -.30, .34, .24, .3), (-.20, .02, .36, .26, 1.1), (-.10, .28, .30, .22, .2), (-.36, -.12, .30, .22, .7), (-.02, -.62, .28, .20, 2.2), (.12, -.92, .26, .18, 2.7))): [plaski(cx-a-.06+x+g.uniform(-.03, .03), cz+z+g.uniform(-.03, .03), dl*(1-.12*j), sz*(1-.1*j), .055, kat+j*.5, (J if (i+j) % 3 else B)[(i+j) % 3], zi+j*.055) for j in range(1+i % 3)]      # warstwy płaskich kamieni od strony schodów
    for x, z, r, k in ((-.62, .42, .23, 0), (-.50, .78, .17, 1), (-.78, -.42, .16, 2), (.30, 1.02, .13, 1)): otoczak(s, (cx+x, zi+r*.25, cz+z), r, B[k], g, .62)
    for i in range(26): t = g.uniform(0, 6.28); q = g.uniform(.05, .13); r = g.uniform(.018, .04); otoczak(s, (cx+(a+q)*math.cos(t), zi+r*.2, cz+(b+q)*math.sin(t)), r, (J+B)[g.integers(7)], g, .6, 9, 5)
    for i in range(60): t = g.uniform(0, 6.28); q = .84*math.sqrt(g.uniform()); r = g.uniform(.02, .05); otoczak(s, (cx+a*q*math.cos(t), dno+r*.15, cz+b*q*math.sin(t)), r, ['#55594f|0.8', '#3f463f|0.8', '#6b6a5e|0.8', '#4a4438|0.8'][g.integers(4)], g, .55, 9, 5)
    s.rura([(cx+.02, wo-.2, cz+.36), (cx+.05, wo+.03, cz+.47), (cx+.13, zi+.10, cz+.62), (cx+.16, zi+.11, cz+.80), (cx+.10, zi+.05, cz+1.0)], .009, '#9a9c98|0.5', 6)      # wężyk pompki
    wys = lambda x, z: 9. if x > bieg+.04 else ((z+Z+.30)*.558-.36 if not -.98 < x < -.52 else (z+Z+.30)*.558-.56)      # miejsce pod biegiem schodów
    wolne = lambda x, z, m: ((x-cx)/(a+m))**2+((z-cz)/(b+m))**2 > 1 and abs(x) < X-.05 and abs(z) < Z-.05
    kam = lambda x, z: cx-a-.55 < x < cx-a+.02 and abs(z-cz) < .55
    PN = ['#3c6b34|0.55', '#335f2e|0.55', '#467a3b|0.55', '#2d5429|0.6', '#5a8c45|0.55']; n = 0
    while n < 900:                                                      # pnącza: szerokie liście zachodzące na siebie, najgęściej przy obrzeżu
        x, z = g.uniform(-X, X), g.uniform(-Z, Z); u = min(X-x, z+Z, Z-z); h = wys(x, z)
        if not wolne(x, z, .05) or kam(x, z) and g.uniform() < .8 or h < .12 or x < bieg and g.uniform() < .55 or u > .75 and g.uniform() < .35: continue
        y = zi+g.uniform(.02, min(.17+.10*(z > 1.35), h*.7)); lisc(s, (x, y, z), g.uniform(0, 6.28), g.uniform(.09, .15), g.uniform(.034, .052), g.uniform(15, 55), g.uniform(55, 95), PN[int(g.integers(5)) if u < .5 else int(g.integers(4))], 3); n += 1
    for x, z, h, k in ((-.2, 1.95, .46, 0), (.45, 1.9, .34, 1), (-.75, 1.75, .40, 2), (1.15, 1.8, .30, 1), (-1.2, 1.2, .34, 0)): s.wstaw(krzew(h, .26, 12, .17, .045, [PN[k], PN[(k+1) % 4]], int(abs(x)*100), 5), x, zi, z)      # wyższe przy ścianie
    HO = ['#7fb35e|0.5', '#74a856|0.5', '#8bbd68|0.5']                  # jasna roślina w narożniku od strony holu, liście wystają nad obrzeże
    for i in range(17): t = i*2.399; q = (i+.5)/17; lisc(s, (X-.20+.05*math.cos(t), .02+.16*(1-q), -Z+.24+.05*math.sin(t)), t, g.uniform(.30, .40), g.uniform(.050, .062), 82-46*q, 58+42*q, HO[i % 3], 6)
    for i in range(9): x, z = ((X-.55-.13*i, -Z+.10+g.uniform(0, .1)) if i < 5 else (X-.10-g.uniform(0, .08), -Z+.75+.2*(i-5))); lisc(s, (x, .02, z), g.uniform(0, 6.28), .15, .05, 40, 80, '#a9c96b|0.5', 4)      # pojedyncze żółtawe liście
    return s

@element('ryba')
def ryba(dl=.13, kol='#e0641c|0.35', brzuch='#f3b98a|0.35'):
    """karaś ozdobny; pysk na +z"""
    s = Siatka(); t0 = [-.5, -.42, -.30, -.12, .05, .22, .36, .45, .5]; t = np.linspace(-.5, .5, 19); hh = np.interp(t, t0, [.030, .042, .085, .150, .172, .150, .105, .058, .004])*dl; ww = np.interp(t, t0, [.010, .020, .050, .088, .100, .092, .070, .040, .003])*dl
    for _ in range(2): hh[1:-1] = (hh[:-2]+2*hh[1:-1]+hh[2:])/4; ww[1:-1] = (ww[:-2]+2*ww[1:-1]+ww[2:])/4
    A = np.arange(16)*2*math.pi/16; P = np.stack([ww[:, None]*np.cos(A), hh[:, None]*np.sin(A), np.broadcast_to((t*dl)[:, None], (19, 16))], 2); obly(s, P, kol); q = P.copy(); q[..., 1] = q[..., 1]*.985-.0012*dl*10; q[..., 0] *= .93; q[..., 2] *= .97; obly(s, q, brzuch)
    def f(*p):                                                          # płetwa: cienka, z obu stron
        p = np.array(p, float)*dl; m = p.mean(0); k = len(p); n = np.cross(p[1]-p[0], p[-1]-p[0]); n = n/np.linalg.norm(n); V = np.vstack([p, m]); T = np.array([(i, (i+1) % k, k) for i in range(k)]); T = T if np.cross(V[T[0, 1]]-V[T[0, 0]], V[T[0, 2]]-V[T[0, 0]]) @ n > 0 else T[:, ::-1]; U = np.tile(PALETA.uv(kol), (k+1, 1)); s._d('paleta', V, np.tile(n, (k+1, 1)), U, T); s._d('paleta', V, np.tile(-n, (k+1, 1)), U, T[:, ::-1])
    f((0, .03, -.46), (0, .08, -.60), (0, .15, -.76), (0, .17, -.86), (0, .10, -.80), (0, .03, -.68), (0, 0, -.60)); f((0, -.03, -.46), (0, 0, -.60), (0, -.03, -.68), (0, -.10, -.80), (0, -.17, -.86), (0, -.15, -.76), (0, -.08, -.60)); f((0, .14, .16), (0, .24, .08), (0, .27, -.04), (0, .25, -.18), (0, .20, -.24), (0, .12, -.22)); f((0, -.10, -.22), (0, -.12, -.30), (0, -.20, -.36), (0, -.17, -.28))
    for z in (-1, 1): f((z*.08, -.05, .18), (z*.09, -.07, .06), (z*.17, -.13, -.04), (z*.23, -.14, -.06), (z*.24, -.11, .0), (z*.18, -.08, .10)); s.kula((z*.058*dl, .035*dl, .375*dl), .017*dl, 'czarny', 8, 5)
    return s

def _szkielet(A, dol, g, krok=.42, zabij=.8, wplyw=4.5):
    """gałęzie rosnące ku punktom A korony: węzły i numery rodziców"""
    P = [np.array([0, -.3, 0])]; r = [-1]; x = np.zeros(3)
    while P[-1][1] < dol: x = P[-1]+[g.normal(0, .028), krok, g.normal(0, .028)]; P.append(x); r.append(len(P)-2)
    for _ in range(160):
        if not len(A): break
        Q = np.array(P); d = np.linalg.norm(A[:, None]-Q[None], axis=2); j = d.argmin(1); m = d.min(1); nowe = []
        if m.min() > wplyw: wplyw = m.min()+.1
        for k in np.unique(j[m < wplyw]):
            w = A[(j == k) & (m < wplyw)]-Q[k]; v = (w/np.linalg.norm(w, axis=1)[:, None]).mean(0)+g.normal(0, .10, 3)+[0, .10, 0]; x = Q[k]+krok*v/max(np.linalg.norm(v), 1e-6)
            if np.linalg.norm(Q-x, axis=1).min() > krok*.45: nowe.append((x, k))
        if not nowe: break
        for x, k in nowe: P.append(x); r.append(int(k))
        A = A[np.linalg.norm(A[:, None]-np.array([x for x, _ in nowe])[None], axis=2).min(1) > zabij]
    return np.array(P), np.array(r)

def _lisciaste(h, r, kol, g):
    s = Siatka(); dol = h*.17; S = np.array([0, dol+(h-dol)*.48, 0]); hk = (h-dol)/2; m = 23; K = []
    for d in kula_kierunkow(m, g.uniform(0, 6)): K.append((S+d*[r*.68, hk*.72, r*.68]*g.uniform(.84, 1.08), g.uniform(.28, .38)))      # kępy, między którymi zostają prześwity
    K += [(S+[g.uniform(-.2, .2)*r, hk*y, g.uniform(-.2, .2)*r], q) for y, q in ((.30, .42), (-.12, .40), (-.50, .30))]
    A = []
    for c, q in K: d = g.normal(0, 1, (22, 3)); d /= np.linalg.norm(d, axis=1)[:, None]; A.append(c+d*g.random((22, 1))**.45*[r*q, hk*q*.95, r*q])
    A = np.vstack(A); e = (A-S)/[r, hk, r]; l = np.linalg.norm(e, axis=1); A = S+e/np.maximum(l, 1)[:, None]*[r, hk, r]; sk = h/12; P, ro = _szkielet(A, h*.24, g, .42*sk**.5, .72*sk**.5); n = len(P); R = np.zeros(n); dz = [[] for _ in range(n)]
    for i in range(1, n): dz[ro[i]].append(i)
    for i in range(n-1, -1, -1): R[i] = sum(R[j]**2.35 for j in dz[i])**(1/2.35) if dz[i] else .010                        # przekrój gałęzi = suma przekrojów odgałęzień
    R = .010+(R-.010)*(.0105*h+.030-.010)/max(R[0]-.010, 1e-6); st = [(0, None)]
    GA = []
    while st:                                                            # łańcuchy: dalej biegnie najgrubsze odgałęzienie, reszta zaczyna nowe
        i, sk0 = st.pop(); L = [sk0, i] if sk0 is not None else [i]; F = [min(R[sk0]*.9, R[i]*1.25), R[i]] if sk0 is not None else [R[i]]
        while dz[i]: q = max(dz[i], key=lambda j: R[j]); st += [(j, i) for j in dz[i] if j != q]; i = q; L.append(i); F.append(R[i])
        if max(F) < .0165 and len(L) < 4: continue
        z = [0]+[k for k in range(1, len(L)-1) if k % (2 if F[k] > .05 else 3) == 0]+[len(L)-1]; Q = P[L][z]; F = np.array(F)[z]
        if sk0 is None: F[0] *= 1.45; Q = np.vstack([Q[:1], Q[:1]+[0, .75, 0], Q[1:]]); F = np.concatenate([F[:1], [F[0]/1.32], F[1:]])      # rozszerzenie u podstawy
        y = np.clip((Q[:, 1]-dol)/(h-dol), 0, 1); GA.append((-F[0], len(GA), Q, F, y))
    for _, _, Q, F, y in sorted(GA, key=lambda q: q[:2]): rura(s, Q, F, 'kora', 9 if F[0] > .09 else 5 if F[0] > .04 else 4 if F[0] > .022 else 3, (.95-.35*y[0], .95-.35*y[-1]))      # od najgrubszych
    kon = [i for i in range(1, n) if R[i] < .026]; ile = int(1500*(r/3.1)**.5); wag = np.array([1.6 if not dz[i] else 1. for i in kon]); wyb = np.concatenate([kon, g.choice(kon, max(0, ile-len(kon)), p=wag/wag.sum())])[:ile] if len(kon) < ile else g.choice(kon, ile, False, wag/wag.sum())
    for i in wyb:
        i = int(i); a = P[i]-P[ro[i]]; a /= max(np.linalg.norm(a), 1e-9); q = (P[i]-S)/[r, hk, r]; e = np.linalg.norm(q); w = (P[i]-S)/max(np.linalg.norm(P[i]-S), 1e-6); v = a*.5+w*.45+np.array([0, .10, 0])+g.normal(0, .50, 3); n0 = np.array([0, .70, 0])+w*.60+g.normal(0, .60, 3); dl = .67*(r/3.1)**.7*g.uniform(.74, 1.22)
        karta(s, P[i]-a*.12, v, n0, dl, dl*g.uniform(.92, 1.1), kol, g, S-[0, hk*.35, 0], min(1, .42+.60*min(e, 1.05)**1.5)*(.84+.16*np.clip(q[1]*.5+.5, 0, 1)), zwis=g.uniform(.02, .2) if g.random() < .35 else 0)
    return s

def _swierk(h, r, g):
    """świerk: okółki gałęzi opadających na dole, wzniesionych u góry; każda gałąź to oś i zwisające boczne pędy"""
    s = Siatka(); rura(s, [(0, -.3, 0), (0, h*.3, 0), (0, h*.65, 0), (0, h*.97, 0)], [.0165*h, .0125*h, .007*h, .008], 'kora_swierk', 7, (.7, .6)); y = h*.05; f = g.uniform(0, 6)
    while y < h*.975:
        u = y/h; n = 6 if u < .62 else 5 if u < .85 else 4
        for i in range(n):
            f += 2*math.pi/n+g.uniform(-.30, .30); yy = y+g.uniform(-.030, .030)*h*(1-.6*u); uu = np.clip(yy/h, 0, 1); dl = (r*(1-uu)**.86+.06)*g.uniform(.80, 1.10); el = math.radians(g.uniform(-24, -8)+66*uu**1.7); w = np.array([math.cos(f), 0, math.sin(f)]); bok = np.array([-w[2], 0, w[0]]); v = w*math.cos(el)+np.array([0, math.sin(el), 0]); sr = np.array([0, yy-h*.09, 0]); p = np.array([0, yy, 0]); j = .78+.22*uu
            karta(s, p+w*dl*.04, v, np.array([0, 1., 0])+bok*g.uniform(-.45, .45), dl, max(min(dl, 1.7)*.50, .24), 'swierk', g, sr, j, .55, .16*(1-uu)-.05)
            ile = 9 if dl > 2.1 else 7 if dl > 1.6 else 5 if dl > 1.2 else 3 if dl > .6 else 2
            for q in range(ile):                                       # boczne pędy, na przemian w lewo i w prawo
                t = .26+.62*(q+g.uniform(0, .8))/ile; zn = 1 if q % 2 else -1; b = min(dl, 1.5)*(1.02-t)*g.uniform(.62, .86)+.12; o = p+v*dl*t-np.array([0, (.16*(1-uu)-.05)*dl*t*t, 0]); karta(s, o, v*.62+bok*zn*.78+np.array([0, g.uniform(-.42, -.05), 0]), np.array([0, .8, 0])+w*.35+bok*g.uniform(-.7, .7), b, b*.66, 'swierk', g, sr, j*(.80+.22*t), .55)
        y += h*(.040-.014*u)*min(1, 9/h)**.75
    for q in ((0, 0, 1), (1, 0, 0)): karta(s, (0, h*.915, 0), (0, 1, 0), q, h*.09, h*.05, 'swierk', g, np.array([0, h*.7, 0]))
    return s

@element('drzewo')
def drzewo(h=12.0, r=3.0, typ='lisciaste', ziarno=0, kol='zielen'):
    """drzewo: pień, konary rozrastające się ku kępom korony i karty z liśćmi na końcach gałęzi; rozmiar docelowy nadaje skala elementu"""
    g = np.random.default_rng(ziarno+401); return _swierk(h, r, g) if typ == 'swierk' else _lisciaste(h, r, kol, g)

@element('zywoplot')
def zywoplot(L=6.0, h=1.0, w=.8, ziarno=0):
    """strzyżony żywopłot: nieprzejrzyste wnętrze i gałązki wystające z boków i góry"""
    s = Siatka(); g = np.random.default_rng(ziarno+11); n = max(2, int(L/.75)); X = np.linspace(-L/2, L/2, n+1); R = lambda: g.uniform(-.025, .025); pr = ((.96, 0), (1., .35), (.98, .74), (.80, .94), (0, .985), (-.80, .94), (-.98, .74), (-1., .35), (-.96, 0)); m = len(pr); G = np.array([[(x+R(), y*h+(R()*h if y else 0), z*w/2*.90+R()*w) for z, y in pr] for x in X]); gest = KEPY.index('gestwa')
    N = np.zeros_like(G); N[:, :, 1:] = np.array([(.05, 1), (.1, 1), (.35, .9), (.9, .45), (1, 0), (.9, -.45), (.35, -.9), (.1, -1), (.05, -1)]); P = []; NN = []; U = []; T = []; C = []
    for i in range(n):
        for j in range(m-1):
            k = len(P); q = ((i, j), (i+1, j), (i+1, j+1), (i, j+1)); P += [G[a] for a in q]; NN += [N[a] for a in q]; f = (i*3+j) % 2; U += [_uv(gest, abs(f-u), v) for u, v in ((0, 0), (1, 0), (1, .75), (0, .75))]; T += [(k, k+1, k+2), (k, k+2, k+3)]; C += [(z, z, z, 1.) for z in (.50+.50*min(1, pr[b][1]*1.15) for _, b in q)]
    for e, zn in ((0, -1), (n, 1)):
        k = len(P); P += list(G[e]); NN += [(zn, .1, 0)]*m; U += [_uv(gest, .5+z*.48, y*.98) for z, y in pr]; C += [(z, z, z, 1.) for z in (.50+.50*min(1, y*1.15) for _, y in pr)]; T += [(k, k+q, k+q+1) if zn > 0 else (k, k+q+1, k+q) for q in range(1, m-1)]
    s._d('liscie', np.array(P), np.array(NN, float), U, T, np.array(C))
    for i in range(int(L*44)):
        x = -L/2+(i+g.random())*L/int(L*44); a = g.random()*3.0; b = g.uniform(.20, .31); S = np.array([x, h*.15, 0])
        if a < 2: zn = 1 if a < 1 else -1; y = g.uniform(.03, .90); o = np.array([0, .18+y*.4, zn]); p = np.array([x, y*h, zn*w/2*.86])
        else: z = g.uniform(-.92, .92); y = 1.; o = np.array([0, 1., z*.4]); p = np.array([x, h*(.965-.05*abs(z)), z*w/2*.86])
        karta(s, p-o*b*.25, o*.55+np.array([g.uniform(-.8, .8), .45, g.uniform(-.5, .5)]), o+g.normal(0, .45, 3), b, b*1.02, 'zywoplot', g, S, .52+.48*min(1, y*1.1), .6)
    return s
