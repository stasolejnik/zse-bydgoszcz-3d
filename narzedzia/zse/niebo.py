"""Słońce i niebo nad szkołą: położenie słońca o danej godzinie oraz jasność nieba z rozpraszania w atmosferze.
Te same wzory są w web/shadery.src.js. Jednostki: natężenie w tysiącach luksów, luminancja w tysiącach cd/m2."""
import math
import numpy as np

SZEROKOSC = 53.12; DEKLINACJA = 5.0; POLUDNIE = 12.749                     # 10 września, czas letni
PORY = (6.6, 8.0, 10.25, 12.75, 15.25, 17.5, 18.9, 19.75)                   # godziny, dla których liczone jest światło
RZ, RA = 6360., 6460.; E0 = 120.; MGLA = 1.6                                # km; MGLA: krotność zapylenia
BR = np.array([5.802, 13.558, 33.1])*1e-3; BM = 3.996e-3*MGLA; BME = 4.44e-3*MGLA; OZ = np.array([.650, 1.881, .085])*1e-3; G = .8

def slonce(godz):
    """kierunek ku słońcu w układzie glTF (E, góra, -N)"""
    f, d, h = math.radians(SZEROKOSC), math.radians(DEKLINACJA), math.radians(15*(godz-POLUDNIE))
    return np.array([-math.cos(d)*math.sin(h), math.sin(f)*math.sin(d)+math.cos(f)*math.cos(d)*math.cos(h), -(math.cos(f)*math.sin(d)-math.sin(f)*math.cos(d)*math.cos(h))])

def _gest(h):
    r = np.exp(-h/8.)[..., None]; m = np.exp(-h/1.2)[..., None]; o = np.maximum(0, 1-np.abs(h-25)/15)[..., None]; return BR*r, BM*m, BR*r+BME*m+OZ*o
def _do_gory(r, mu): return -r*mu+np.sqrt(np.maximum(r*r*(mu*mu-1)+RA*RA, 0))
def _ziemia(r, mu): d = r*r*(mu*mu-1)+RZ*RZ; return (d >= 0) & (mu < 0)
def przepusc(r, mu, n=40):
    """przepuszczalność atmosfery od punktu (promień r, kosinus kąta od zenitu mu) do jej szczytu"""
    r, mu = np.broadcast_arrays(np.asarray(r, float), np.asarray(mu, float)); L = _do_gory(r, mu); s = 0
    for i in range(n): t = L*(i+.5)/n; h = np.sqrt(r*r+t*t+2*r*mu*t)-RZ; s = s+_gest(np.maximum(h, 0))[2]*(L/n)[..., None]
    return np.exp(-s)*(~_ziemia(r, mu))[..., None]
def _wielokrotne(h, mus):
    """udział światła rozproszonego wiele razy (Hillaire 2020), dla wysokości h i kosinusa słońca mus"""
    r = RZ+h; L2 = 0; f = 0; N = 8
    for i in range(N):
        for j in range(N):
            ct = 1-2*(i+.5)/N; ph = 2*math.pi*(j+.5)/N; st = math.sqrt(1-ct*ct); d = np.array([st*math.cos(ph), ct, st*math.sin(ph)]); mu = np.full_like(r, ct); L = _do_gory(r, mu); z = _ziemia(r, mu); L = np.where(z, -r*mu-np.sqrt(np.maximum(r*r*(mu*mu-1)+RZ*RZ, 0)), L); T = np.ones(r.shape+(3,)); n = 20
            for k in range(n):
                t = L*(k+.3)/n; dt = (L/n)[..., None]; x = np.stack([d[0]*t, r+d[1]*t, d[2]*t], -1); rr = np.linalg.norm(x, axis=-1); ms = (x[..., 0]*np.sqrt(1-mus**2)+x[..., 1]*mus)/rr; sr, sm, e = _gest(np.maximum(rr-RZ, 0)); s = sr+sm; w = (1-np.exp(-e*dt))/np.maximum(e, 1e-9); L2 = L2+T*w*s*przepusc(rr, ms, 16)/(4*math.pi); f = f+T*w*s; T = T*np.exp(-e*dt)
            x = np.stack([d[0]*L, r+d[1]*L, d[2]*L], -1); ms = (x[..., 0]*np.sqrt(1-mus**2)+x[..., 1]*mus)/RZ; L2 = L2+(z*np.maximum(ms, 0))[..., None]*T*przepusc(np.full_like(r, RZ+.01), ms, 16)*.3/math.pi
    return L2/N**2/(1-f/N**2)
_MS = {}
def niebo(D, sl, n=40):
    """luminancja bezchmurnego nieba w kierunkach D (m, 3), bez tarczy słońca"""
    D = np.asarray(D, float); r0 = RZ+.1; mus = float(sl[1]); H = np.linspace(0, 1, 24)**2*99
    k = round(mus, 5)
    if k not in _MS: g = np.linspace(-.35, 1, 48); A, B = np.meshgrid(H, g, indexing='ij'); _MS['tab'] = _MS.get('tab', None) if 'tab' in _MS else _wielokrotne(A.ravel(), B.ravel()).reshape(24, 48, 3); _MS[k] = 1
    tab = _MS['tab']; mu = D[:, 1]; z = _ziemia(r0, mu); L = np.where(z, -r0*mu-np.sqrt(np.maximum(r0*r0*(mu*mu-1)+RZ*RZ, 0)), _do_gory(np.full(len(D), r0), mu)); c = D @ sl; pr = 3/(16*math.pi)*(1+c*c); pm = 3/(8*math.pi)*(1-G*G)*(1+c*c)/((2+G*G)*(1+G*G-2*G*c)**1.5); T = np.ones((len(D), 3)); S = np.zeros((len(D), 3)); u = (np.arange(n+1)/n)**2
    for i in range(n):
        t = L*(u[i]+u[i+1])/2; dt = (L*(u[i+1]-u[i]))[:, None]; x = D*t[:, None]+[0, r0, 0]; r = np.linalg.norm(x, axis=1); ms = (x @ sl)/r; h = np.clip(r-RZ, 0, 99.9); sr, sm, e = _gest(h); a = np.sqrt(h/99)*23; b = np.clip((ms+.35)/1.35, 0, 1)*47; i0 = np.minimum(a.astype(int), 22); j0 = np.minimum(b.astype(int), 46); fa, fb = (a-i0)[:, None], (b-j0)[:, None]
        M = (tab[i0, j0]*(1-fa)+tab[i0+1, j0]*fa)*(1-fb)+(tab[i0, j0+1]*(1-fa)+tab[i0+1, j0+1]*fa)*fb; q = (sr*pr[:, None]+sm*pm[:, None])*przepusc(r, ms, 20)+(sr+sm)*M; w = (1-np.exp(-e*dt))/np.maximum(e, 1e-9); S += T*w*q; T *= np.exp(-e*dt)
    return S*E0
def oswietlenie(sl): return E0*przepusc(np.array([RZ+.1]), np.array([sl[1]]))[0]      # natężenie światła słonecznego prostopadle do promieni

def mapa(godz, W=256, H=128, chmury=.2, grunt=(.19, .20, .15)):
    """niebo jako mapa (H, W, 3): kolumna = azymut atan2(z, x), wiersz = od zenitu do nadiru; z lekkim zachmurzeniem i gruntem pod horyzontem"""
    sl = slonce(godz); th = (np.arange(H)+.5)/H*math.pi; ph = (np.arange(W)+.5)/W*2*math.pi; P, T = np.meshgrid(ph, th); D = np.stack([np.sin(T)*np.cos(P), np.cos(T), np.sin(T)*np.sin(P)], -1); g = D[..., 1] > 0; M = np.zeros((H, W, 3)); M[g] = niebo(D[g], sl); w = np.sin(T)*math.pi/H*2*math.pi/W
    Es = oswietlenie(sl); En = (M*(w*np.maximum(D[..., 1], 0))[..., None]).sum((0, 1)); ch = (Es*.11+En*1.05)/math.pi*(.75+.9*np.maximum(D @ sl, 0)[..., None]**3); k = chmury*np.clip(D[..., 1]/.12, 0, 1)[..., None]; M = np.where(g[..., None], M*(1-k)+ch*k, 0)
    En = (M*(w*np.maximum(D[..., 1], 0))[..., None]).sum((0, 1)); M[~g] = np.array(grunt)/math.pi*(En+Es*max(sl[1], 0)); return M, sl, Es*(sl[1] > 0), En
