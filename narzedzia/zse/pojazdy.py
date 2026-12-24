"""Samochody na parkingach: umowne, bez marek i numerów (układ elementu jak w meble.py: przód na +z)."""
import math
import numpy as np
from scipy.interpolate import PchipInterpolator
from .elementy import element
from .siatka import Siatka, PALETA

SZYBA, CZERN, GUMA, PLASTIK, WNEKA, FELGA, CHROM = '#0d1115|0.06', '#101114|0.2', '#17181b|0.85', '#1d1e21|0.6', '#060708|0.95', '#a9acb0|0.42|0.6', '#d5d8da|0.15|0.95'
REFLEKTOR, KLOSZ, TYLNE, TYLNE2, TABLICA = '#c9d2d8|0.07|0.35', '#f4f7f8|0.05', '#7a0a10|0.1', '#c8262c|0.12', '#e3e4e2|0.45'
# długość, połowa szerokości, połowa dachu, promień koła, osie, prześwit, linia góry, linia okien, szyba przednia i tylna (dół, góra), środkowy słupek, koniec okien bocznych
KSZTALT = {
    'hatch': dict(L=4.10, W=.885, D=.565, r=.312, os=(1.27, -1.25), p=.20, gora=[(-2.05, .60), (-2.03, .87), (-1.97, 1.0), (-1.66, 1.37), (-1.38, 1.44), (-.55, 1.475), (.20, 1.44), (1.02, .975), (1.4, .905), (1.78, .79), (1.98, .66), (2.05, .50)], pas=[(-2.05, .58), (-2.0, .91), (-1.5, .95), (-.6, .915), (.9, .875), (1.5, .80), (1.9, .68), (2.05, .49)], przod=(.99, .22), tyl=(-1.95, -1.66), slup=-.25, okna=-1.42),
    'kompakt': dict(L=3.82, W=.855, D=.56, r=.30, os=(1.22, -1.20), p=.20, gora=[(-1.91, .62), (-1.90, .92), (-1.85, 1.05), (-1.64, 1.42), (-1.36, 1.495), (-.5, 1.53), (.28, 1.49), (1.05, 1.0), (1.38, .93), (1.68, .82), (1.85, .68), (1.91, .52)], pas=[(-1.91, .60), (-1.87, .95), (-1.4, .975), (-.5, .94), (.9, .90), (1.4, .82), (1.78, .70), (1.91, .51)], przod=(1.02, .30), tyl=(-1.83, -1.64), slup=-.20, okna=-1.36),
    'sedan': dict(L=4.56, W=.90, D=.56, r=.318, os=(1.40, -1.36), p=.19, gora=[(-2.28, .60), (-2.26, .92), (-2.16, 1.0), (-1.62, 1.03), (-1.0, 1.355), (-.68, 1.41), (-.15, 1.435), (.32, 1.40), (1.12, .96), (1.55, .89), (1.98, .78), (2.21, .64), (2.28, .50)], pas=[(-2.28, .58), (-2.22, .90), (-1.7, .955), (-.6, .915), (1.0, .865), (1.65, .79), (2.12, .67), (2.28, .49)], przod=(1.09, .34), tyl=(-1.58, -.98), slup=-.20, okna=-1.12),
    'kombi': dict(L=4.56, W=.895, D=.575, r=.318, os=(1.40, -1.34), p=.19, gora=[(-2.28, .60), (-2.265, .92), (-2.21, 1.02), (-1.96, 1.375), (-1.68, 1.44), (-.6, 1.475), (.28, 1.44), (1.10, .97), (1.55, .90), (1.98, .79), (2.21, .65), (2.28, .50)], pas=[(-2.28, .58), (-2.23, .92), (-1.7, .955), (-.6, .92), (1.0, .87), (1.65, .80), (2.12, .68), (2.28, .49)], przod=(1.07, .30), tyl=(-2.19, -1.97), slup=-.24, okna=-1.92),
    'suv': dict(L=4.42, W=.92, D=.61, r=.352, os=(1.35, -1.31), p=.27, gora=[(-2.21, .78), (-2.19, 1.05), (-2.13, 1.18), (-1.86, 1.56), (-1.56, 1.62), (-.6, 1.655), (.24, 1.62), (1.02, 1.15), (1.42, 1.09), (1.86, .97), (2.13, .82), (2.21, .62)], pas=[(-2.21, .76), (-2.16, 1.08), (-1.6, 1.12), (-.6, 1.09), (.9, 1.05), (1.55, .97), (2.05, .84), (2.21, .61)], przod=(.99, .26), tyl=(-2.11, -1.87), slup=-.26, okna=-1.68),
    'van': dict(L=4.80, W=.95, D=.80, r=.33, os=(1.55, -1.42), p=.22, gora=[(-2.40, .62), (-2.39, 1.20), (-2.36, 1.74), (-2.2, 1.82), (0, 1.86), (.80, 1.80), (1.62, 1.12), (1.95, 1.03), (2.24, .86), (2.40, .58)], pas=[(-2.40, .60), (-2.36, 1.0), (.4, 1.02), (1.4, .99), (1.9, .91), (2.25, .77), (2.40, .57)], przod=(1.58, .84), tyl=(-9, -9), slup=.42, okna=.42)}

def _nadwozie(k):
    """siatka powłoki: (przekroje, punkty przekroju, 3) i położenia przekrojów"""
    L, W, r, R = k['L']/2, k['W'], k['r'], k['r']+.052; gora, pas = (PchipInterpolator(*np.array(k[n]).T) for n in ('gora', 'pas'))
    Z = [s*L*f for s in (-1, 1) for f in (1, .996, .98, .95, .905, .85)]+[c+R*math.cos(math.pi*i/10) for c in k['os'] for i in range(11)]+[c+s*(R+.014) for c in k['os'] for s in (-1, 1)]+[*k['przod'], *[z for z in k['tyl'] if z > -5], k['slup']-.04, k['slup']+.04, k['okna'], k['przod'][0]-.16, k['przod'][1]-.35, (k['przod'][0]+k['przod'][1])/2, (k['slup']+k['okna'])/2, .5*(k['przod'][0]+L)]
    Z = np.array(sorted(z for z in Z if abs(z) <= L)); Z = Z[np.concatenate([[True], np.diff(Z) > .008])]; Z[-1] = L; y = lambda a, b, t: a+(b-a)*t; G = []
    for z in Z:
        u = abs(z)/L; w = W*(1-.035*u*u-.215*max(0, (u-.80)/.20)**2.3); dol = k['p']+.07*max(0, (u-.8)/.2); g, b = float(gora(z)), float(pas(z)); b = min(b, g-.012)
        for c in k['os']:
            if abs(z-c) <= R+1e-6: dol = max(dol, r+math.sqrt(max(R*R-(z-c)**2, 0)))
        bok = lambda h: w*(1-.06*max(0, (.60-h)/.35)**2-.032*max(0, (h-.60)/.35)**2)
        t = np.clip((g-b-.12)/.23, 0, 1); t = t*t*(3-2*t); ye = y(b+.5*(g-b), g-.048, t); wb = bok(b)-.035; we = wb-(wb-k['D']*(1-.05*u))*min(1, max(0, (ye-b)/.47))**.92; P = [(bok(dol)-.03, dol), (bok(dol+.012), dol+.012)]
        for i, h in enumerate((.36, .50, .63)): h = min(max(h+(k['p']-.2), dol+.03*(i+1)), b-.05-.012*(3-i)); h = max(h, P[-1][1]+.004); P.append((bok(h), h))
        h = max(b-.045, P[-1][1]+.004); P += [(bok(h), h), (bok(b)-.012, max(b, h+.004)), (wb, max(b, h+.004)+.012), (y(wb, we, .5)+.010, y(b, ye, .5)+.004), (we+.010, y(b, ye, .93)), (we, max(ye, b+.02)), (we*.70, y(ye, g, .72)), (we*.35, y(ye, g, .95)), (0, g)]; G.append(P)
    G = np.array(G); P = np.concatenate([G, G[:, -2::-1]*[-1, 1]], 1); return np.dstack([P, np.broadcast_to(Z[:, None], P.shape[:2])]), Z

def _rzut(P, T, o, d):
    """punkty przecięcia prostych o + t·d (d: oś) z siatką; bierze najdalsze w kierunku d"""
    A, B, C = P[T[:, 0]], P[T[:, 1]], P[T[:, 2]]; e, f = B-A, C-A; h = np.cross(d, f); a = (e*h).sum(1); ok = np.abs(a) > 1e-9; W = []
    for q in o:
        s = q-A; u = (s*h).sum(1)/np.where(ok, a, 1); c = np.cross(s, e); v = (c @ d)/np.where(ok, a, 1); t = (f*c).sum(1)/np.where(ok, a, 1); m = ok & (u >= -1e-6) & (v >= -1e-6) & (u+v <= 1+1e-6); W.append(q+d*(t[m].max() if m.any() else np.nan))
    return np.array(W)

@element('samochod')
def samochod(kol='#8d9296', typ='hatch'):
    """umowny samochód bez marki i numerów, przód na +z"""
    s = Siatka(); k = KSZTALT[typ]; L, W = k['L']/2, k['W']; lak = kol+'|0.3|0.2'; P, Z = _nadwozie(k); n, m = P.shape[:2]; pol = m//2; idx = np.arange(n*m).reshape(n, m); Q = P.reshape(-1, 3); T, K = [], []
    vz0, vz1, tz0, tz1 = *k['przod'], *k['tyl']; h = P[:, pol-3, 1]-P[:, 6, 1]
    for i in range(n-1):
        z = (Z[i]+Z[i+1])/2; okno = k['okna'] < z < vz0-.15 and min(h[i], h[i+1]) > .09; slup = abs(z-k['slup']) < .041
        for j in range(m-1):
            q = j if j < pol else m-2-j; b = lak
            if q == 0: b = PLASTIK
            elif okno and q in (7, 8): b = CZERN if slup else SZYBA
            elif okno and q in (6, 9): b = CZERN
            elif q >= 10 and (vz1 < z < vz0 or tz0 < z < tz1): b = SZYBA
            a, c, d, e = idx[i, j], idx[i+1, j], idx[i+1, j+1], idx[i, j+1]; T += [(a, c, d), (a, d, e)]; K += [b, b]
    for i, zn in ((0, -1), (n-1, 1)):                                     # przód i tył zamknięte pasami w poprzek
        for j in range(pol): a, b, c, d = idx[i, j], idx[i, m-1-j], idx[i, m-2-j], idx[i, j+1]; t = [(a, b, c), (a, c, d)] if c != d else [(a, b, c)]; T += [x if zn > 0 else x[::-1] for x in t]; K += [PLASTIK if j == 0 else lak]*len(t)
    T = np.array(T); f = np.cross(Q[T[:, 1]]-Q[T[:, 0]], Q[T[:, 2]]-Q[T[:, 0]]); sr = Q[T].mean(1)-[0, .7, 0]
    if (f*sr).sum() < 0: T = T[:, ::-1]; f = -f
    N = np.zeros_like(Q); [np.add.at(N, T[:, i], f) for i in range(3)]; N /= np.maximum(np.linalg.norm(N, axis=1), 1e-12)[:, None]; K = np.array(K)
    def dodaj(P, N, T, b): u, t = np.unique(T, return_inverse=True); s._d('paleta', P[u], N[u], np.tile(PALETA.uv(b), (len(u), 1)), t.reshape(-1, 3))
    for b in dict.fromkeys(K): dodaj(Q, N, T[K == b], b)
    # naklejki: łaty ułożone na powłoce, rzutowane z przodu, z tyłu albo z boku; rogi (u, v): dół-początek, dół-koniec, góra-koniec, góra-początek
    def lata(rogi, os, b, nu=3, nv=1, g=.004, lustro=True):
        A = np.array(rogi, float); u, v = np.meshgrid(np.linspace(0, 1, nu+1), np.linspace(0, 1, nv+1)); u, v = u.ravel()[:, None], v.ravel()[:, None]; q = (A[0]*(1-u)+A[1]*u)*(1-v)+(A[3]*(1-u)+A[2]*u)*v; d = np.array(dict(p=(0, 0, 1.), t=(0, 0, -1.), b=(1., 0, 0), g=(0, 1., 0))[os])
        o = np.stack([0*q[:, 0], q[:, 1], q[:, 0]], 1) if os == 'b' else np.stack([q[:, 0], .3+0*q[:, 0], q[:, 1]], 1) if os == 'g' else np.stack([q[:, 0], q[:, 1], 0*q[:, 0]], 1); X = _rzut(Q, T, o, d)
        if np.isnan(X).any(): return
        i = np.arange(nv)[:, None]*(nu+1)+np.arange(nu); i = i.ravel(); t = np.concatenate([np.stack([i, i+1, i+nu+2], 1), np.stack([i, i+nu+2, i+nu+1], 1)]); f = np.cross(X[t[:, 1]]-X[t[:, 0]], X[t[:, 2]]-X[t[:, 0]]); M = np.zeros_like(X); [np.add.at(M, t[:, c], f) for c in range(3)]; M /= np.maximum(np.linalg.norm(M, axis=1), 1e-12)[:, None]
        if (M @ d).mean() < 0: M = -M; t = t[:, ::-1]
        if nv > 2: X = X+M*np.minimum(.012, .5*np.abs((X @ d)-np.median(X @ d)))[:, None]*.6                        # na załamaniu karoserii łata musi trochę wystawać
        for l in ((1, -1) if lustro else (1,)): z = np.array([l, 1, 1]); s._d('paleta', (X+M*g)*z, M*z, np.tile(PALETA.uv(b), (len(X), 1)), t if l > 0 else t[:, ::-1])
    y = k['p']-.2+(.05 if typ == 'suv' else 0); hp = .60+y+(.06 if typ == 'van' else 0)
    lata([(.40, hp-.035), (.72, hp-.015), (.735, hp+.095), (.44, hp+.035)], 'p', CZERN, 5, 2); lata([(.43, hp-.022), (.70, hp-.004), (.715, hp+.08), (.47, hp+.028)], 'p', REFLEKTOR, 5, 2, .007); lata([(.56, hp+.003), (.655, hp+.010), (.665, hp+.058), (.575, hp+.040)], 'p', KLOSZ, 2, 1, .011)
    lata([(-.36, hp-.045), (.36, hp-.045), (.39, hp+.018), (-.39, hp+.018)], 'p', CZERN, 6, 1, .004, False); lata([(-.38, hp-.012), (.38, hp-.012), (.382, hp-.004), (-.382, hp-.004)], 'p', CHROM, 6, 1, .009, False)
    lata([(-.50, .285+y), (.50, .285+y), (.44, .40+y), (-.44, .40+y)], 'p', PLASTIK, 6, 1, .004, False); lata([(.55, .30+y), (.66, .31+y), (.66, .39+y), (.57, .39+y)], 'p', CZERN, 2, 1); lata([(-.26, .425+y), (.26, .425+y), (.26, .515+y), (-.26, .515+y)], 'p', TABLICA, 2, 1, .012, False)
    ht = {'van': .95, 'suv': .92, 'sedan': .74}.get(typ, .77); lata([(.46, ht-.03), (.70, ht-.05), (.72, ht+.10), (.50, ht+.085)] if typ != 'van' else [(.60, .74), (.72, .72), (.72, 1.16), (.64, 1.16)], 't', TYLNE, 8, 5, .006); lata([(.49, ht), (.64, ht-.008), (.65, ht+.022), (.51, ht+.028)] if typ != 'van' else [(.64, .82), (.70, .82), (.70, .92), (.65, .92)], 't', TYLNE2, 5, 3, .013)
    lata([(-.26, .56+y), (.26, .56+y), (.26, .66+y), (-.26, .66+y)], 't', TABLICA, 2, 1, .012, False); lata([(-.52, .30+y), (.52, .30+y), (.50, .40+y), (-.50, .40+y)], 't', PLASTIK, 5, 1, .004, False)
    if typ == 'van': lata([(.05, 1.12), (.62, 1.12), (.58, 1.58), (.05, 1.58)], 't', SZYBA, 3, 2)
    def linia(pkt, os, b=WNEKA, w=.004, g=.003, nu=4, lustro=True):       # wąski pasek wzdłuż łamanej na powłoce
        for (a0, b0), (a1, b1) in zip(pkt[:-1], pkt[1:]): l = math.hypot(a1-a0, b1-b0); u, v = -(b1-b0)/l*w, (a1-a0)/l*w; lata([(a0-u, b0-v), (a1-u, b1-v), (a1+u, b1+v), (a0+u, b0+v)], os, b, nu, 1, g, lustro)
    xg = W-.17; zp = vz0+.045; ph = L-.16; linia([(0, zp), (xg*.7, zp-.03), (xg, zp+.02)], 'g'); linia([(xg, zp+.02), (xg-.05, (zp+ph)/2), (xg-.16, ph)], 'g', nu=6); linia([(xg-.16, ph), (0, ph+.03)], 'g')      # maska
    if typ != 'van': yk = .62+y; yg = ht+.13; linia([(0, yk-.02), (.60, yk-.01), (.68, yk+.05), (.70, ht-.045)], 't'); linia([(-.10, yk+.055), (.10, yk+.055)], 't', PLASTIK, .012, .006, 2, False)      # klapa bagażnika z uchwytem
    else: linia([(0, .50), (0, 1.62)], 't', nu=8, lustro=False)
    for x0, x1 in ((-.02, .50), (-.56, -.06)): linia([(x0, vz0+.01), (x1, vz0-.055)], 'g', '#0a0a0b|0.6', .008, .012, 5, False)                                                                         # wycieraczki
    pas = lambda z: float(np.interp(z, Z, P[:, 5, 1])); dolny = k['p']+.10; dz = [vz0-.36, k['slup'], k['okna']+.06] if typ != 'van' else [vz0-.40, k['slup']]
    for z in dz:                                                          # szczeliny drzwi
        a = max(dolny, k['r']+.40 if min(abs(z-c) for c in k['os']) < k['r']+.06 else 0); lata([(z-.005, a), (z+.005, a), (z+.005, pas(z)), (z-.005, pas(z))], 'b', WNEKA, 1, 5, .003)
    linia([(q, pas(q)+.020) for q in np.linspace(k['okna']+.02, vz0-.17, 5)], 'b', CZERN, .008, .006, 2)                                  # listwa pod szybami
    for z in dz[1:]: lata([(z+.05, pas(z)-.075), (z+.21, pas(z)-.075), (z+.21, pas(z)-.052), (z+.05, pas(z)-.052)], 'b', lak if typ == 'kompakt' else CHROM, 2, 1, .022)      # klamki
    lata([(dz[-1], dolny+.10), (dz[0], dolny+.10), (dz[0], dolny+.115), (dz[-1], dolny+.115)], 'b', PLASTIK, 6, 1, .006)
    for x in (-1, 1):                                                     # lusterka
        z, b = vz0-.40, pas(vz0-.40); c = np.array([x*(W+.055), b+.115, z]); r = np.array([.082, .062, .042]); V = np.array([(a, b_, e) for a in (-1, 1) for b_ in (-1, 1) for e in (-1, 1)], float); F = np.array([(0, 1, 3), (0, 3, 2), (4, 6, 7), (4, 7, 5), (0, 4, 5), (0, 5, 1), (2, 3, 7), (2, 7, 6), (0, 2, 6), (0, 6, 4), (1, 5, 7), (1, 7, 3)]); nn = V/math.sqrt(3); f = np.cross(V[F[:, 1]]-V[F[:, 0]], V[F[:, 2]]-V[F[:, 0]]); F = np.where(((f*V[F].mean(1)).sum(1) > 0)[:, None], F, F[:, ::-1])
        dodaj(c+V*r*np.where(V[:, 2:] > 0, .82, 1), nn, F, lak); s.walec((x*(W-.05), b+.06, z), (x*(W+.03), b+.09, z), .016, PLASTIK, 6, denka=(False, False))
    # nadkola i spód
    r, R = k['r'], k['r']+.052; s.czworokat([(-.6, k['p']+.03, -L+.2), (.6, k['p']+.03, -L+.2), (.6, k['p']+.03, L-.2), (-.6, k['p']+.03, L-.2)], WNEKA)
    for c in k['os']:
        t = np.linspace(0, math.pi, 11); zz, yy = c+R*np.cos(t), r+R*np.sin(t)
        for x in (-1, 1):
            A = np.stack([np.full(11, x*(W-.035)), yy, zz], 1); B = A*[0, 1, 1]+[x*.52, 0, 0]; X = np.vstack([A, B]); M = np.tile(np.stack([0*t, -np.sin(t), -np.cos(t)], 1), (2, 1)); i = np.arange(10); t2 = np.concatenate([np.stack([i, i+1, i+12], 1), np.stack([i, i+12, i+11], 1)]); f = np.cross(X[t2[:, 1]]-X[t2[:, 0]], X[t2[:, 2]]-X[t2[:, 0]]); t2 = np.where(((f*M[t2[:, 0]]).sum(1) > 0)[:, None], t2, t2[:, ::-1]); dodaj(X, M, t2, WNEKA)
            X = np.vstack([[(x*.52, r, c)], B]); t3 = np.stack([0*i, i+1, i+2], 1); f = np.cross(X[t3[:, 1]]-X[t3[:, 0]], X[t3[:, 2]]-X[t3[:, 0]]); t3 = t3 if f[0][0]*x > 0 else t3[:, ::-1]; dodaj(X, np.tile((x, 0, 0), (len(X), 1)), t3, WNEKA); _kolo(s, x, x*(W-.105), r, c)
    return s

def _kolo(s, x, x0, r, z):
    """opona i felga o pięciu podwójnych szprychach; x: strona auta, x0: środek opony"""
    n = 16; t = np.arange(n+1)*2*math.pi/n; c, q = np.cos(t), np.sin(t)
    def obrot(prof, b):
        p = np.array(prof, float); d = np.gradient(p, axis=0); M = np.stack([d[:, 1], -d[:, 0]], 1); M /= np.linalg.norm(M, axis=1)[:, None]; X = np.stack([x0+x*np.repeat(p[:, 1], n+1), r+np.outer(p[:, 0], q).ravel(), z+np.outer(p[:, 0], c).ravel()], 1); N = np.stack([x*np.repeat(M[:, 1], n+1), np.outer(M[:, 0], q).ravel(), np.outer(M[:, 0], c).ravel()], 1)
        T = np.array([v for j in range(len(p)-1) for i in range(n) for a in (j*(n+1)+i,) for v in ((a, a+1, a+n+2), (a, a+n+2, a+n+1))]); f = np.cross(X[T[:, 1]]-X[T[:, 0]], X[T[:, 2]]-X[T[:, 0]]); T = T if (f*N[T].sum(1)).sum() > 0 else T[:, ::-1]
        if (f*N[T].sum(1)).sum() == 0: return
        s._d('paleta', X, N, np.tile(PALETA.uv(b), (len(X), 1)), T)
    ri = r*.70; obrot([(r*.93, -.085), (r, -.065), (r, .055), (r*.955, .083), (r*.80, .092), (ri, .080)], GUMA); obrot([(ri, .080), (ri*.955, .076), (ri*.93, .03)], FELGA)
    def krag(ro, dx, b, m=16): a = np.arange(m)*2*math.pi/m; X = np.vstack([[(x0+x*dx, r, z)], np.stack([np.full(m, x0+x*dx), r+ro*np.sin(a), z+ro*np.cos(a)], 1)]); i = np.arange(m); T = np.stack([0*i, i+1, (i+1) % m+1], 1); T = T[:, ::-1] if x > 0 else T; s._d('paleta', X, np.tile((x, 0, 0), (m+1, 1)), np.tile(PALETA.uv(b), (m+1, 1)), T)
    krag(ri*.95, .02, WNEKA); krag(ri*.55, .03, '#5d6064|0.4|0.7', 12); krag(ri*.20, .078, FELGA, 10)
    for i in range(10):
        a = (i//2)*2*math.pi/5+(.17 if i % 2 else -.17); b = (i//2)*2*math.pi/5; u, v = np.array([0, math.sin(a), math.cos(a)]), np.array([0, math.cos(a), -math.sin(a)]); w = np.array([0, math.sin(b), math.cos(b)]); o = np.array([x0, r, z]); X = [o+w*ri*.13+v*.018+[x*.074, 0, 0], o+w*ri*.13-v*.018+[x*.074, 0, 0], o+u*ri*.96-v*.013+[x*.068, 0, 0], o+u*ri*.96+v*.013+[x*.068, 0, 0]]; f = np.cross(X[1]-X[0], X[2]-X[0]); s.czworokat(X if f[0]*x > 0 else X[::-1], FELGA)
