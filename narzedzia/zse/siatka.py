"""Siatki wyposażenia. Wszystkie meble korzystają z jednego materiału „paleta”: atlasu z polami
kolorów i pasami słojów drewna, dzięki czemu wyglądają tak samo w każdym silniku gry.

Układ elementu: x w prawo, y w górę, z do przodu (przód elementu patrzy na +z)."""
import math, zlib
import numpy as np
from PIL import Image
from .tekstury import hexrgb, szum

ATLAS = 1024; POLE = 16; PAS = 96; ILE_PASOW = 8; Y_POL = PAS*ILE_PASOW   # 8 pasów drewna, niżej pola kolorów
GESTOSC = 256.0                                                              # px na metr w pasach drewna
DREWNO = {'sosna': '#c98a52', 'buk': '#c08a5e', 'brzoza': '#dcc096', 'mahon': '#6d3320', 'dab': '#b88d5a', 'orzech': '#5f4433', 'bordo': '#6f3b30', 'olcha': '#b57a50'}
PASY = list(DREWNO)

class Paleta:
    """rejestr kolorów: nazwa albo '#rrggbb', opcjonalnie '#rrggbb|szorstkość|metal|emisja'"""
    NAZWY = {'bialy': '#f2f1ed|0.45', 'krem': '#ece4cf|0.5', 'szary': '#9b9ea1|0.55', 'jasnoszary': '#cfd0cf|0.5', 'ciemnoszary': '#4c4f53|0.55', 'czarny': '#1d1e20|0.45',
             'chrom': '#c9ccd0|0.25|0.9', 'stal': '#a5a9ad|0.4|0.7', 'alu': '#c2c5c8|0.4|0.6', 'mosiadz': '#b98f45|0.35|0.8', 'braz': '#5b3f33|0.55', 'czerwony': '#b3302a|0.5', 'zolty': '#e3b431|0.55',
             'zielony': '#3f7a55|0.6', 'niebieski': '#2f5f9a|0.55', 'granat': '#26355a|0.8', 'bordo': '#6a2731|0.85', 'ekran': '#15181c|0.2', 'ekran_wl': '#5c86b5|0.3|0|0.55',
             'lampa': '#ffffff|0.6|0|1.0', 'plastik_czarny': '#2a2b2e|0.6', 'grzejnik': '#eeece6|0.4', 'zeliwo': '#e6e1d4|0.5', 'tablica_ziel': '#2a4538|0.75', 'tablica_biala': '#f7f8f8|0.22', 'korek': '#c49b67|0.9',
             'lisc': '#4f7f3c|0.7', 'lisc2': '#6b9a4a|0.7', 'doniczka': '#a9623f|0.8', 'ziemia': '#3c2e25|0.95', 'tapicerka_ziel': '#5f9a56|0.9', 'tapicerka_zolta': '#d9ad34|0.9', 'tapicerka_czarna': '#2d2e31|0.9'}
    def __init__(self): self.pola = {}; self.lista = []
    def opis(self, k):
        s = self.NAZWY.get(k, k); c = s.split('|'); v = [hexrgb(c[0])] + [float(x) for x in c[1:]]
        return v[0], (v[1] if len(v) > 1 else .6), (v[2] if len(v) > 2 else 0.), (v[3] if len(v) > 3 else 0.)
    def uv(self, k):
        if k not in self.pola:
            self.pola[k] = len(self.lista); self.lista.append(k)
            if len(self.lista) > (ATLAS//POLE)*((ATLAS-Y_POL)//POLE): raise RuntimeError('za dużo kolorów w palecie')
        i = self.pola[k]; n = ATLAS//POLE; return ((i % n + .5)*POLE/ATLAS, (Y_POL + (i//n + .5)*POLE)/ATLAS)
    def obrazy(self):
        """kolor, metaliczność/szorstkość, emisja"""
        kol = np.zeros((ATLAS, ATLAS, 3)); mr = np.zeros((ATLAS, ATLAS, 3)); em = np.zeros((ATLAS, ATLAS, 3)); mr[..., 1] = .6
        for j, n in enumerate(PASY):
            rng = np.random.default_rng(zlib.crc32(n.encode())); k = hexrgb(DREWNO[n]); a = np.repeat(szum(rng, PAS, 64, .7, 2), 16, 1)*.05 + szum(rng, PAS, 1024, 1.8, 2)*.012
            fala = np.sin((np.arange(PAS)[:, None]/PAS*2*np.pi)*3 + szum(rng, PAS, 1024, 3)*.7)*.02
            kol[j*PAS:(j+1)*PAS] = np.clip(k*(1 + (a+fala)[..., None]), 0, 1); mr[j*PAS:(j+1)*PAS, :, 1] = .5
        n = ATLAS//POLE
        for i, k in enumerate(self.lista):
            c, r, m, e = self.opis(k); y, x = Y_POL + (i//n)*POLE, (i % n)*POLE; s = np.s_[y:y+POLE, x:x+POLE]; kol[s] = c; mr[s] = (0, r, m); em[s] = c*e
        f = lambda a: Image.fromarray((a*255).round().astype(np.uint8)); return f(kol), f(mr), f(em)
    def kolor_lin(self, k):
        c = hexrgb(DREWNO[k[2:]]) if k.startswith('d:') else self.opis(k)[0]; return np.where(c <= .04045, c/12.92, ((c+.055)/1.055)**2.4)
PALETA = Paleta()

class Siatka:
    """zbiór trójkątów podzielony na materiały (paleta, szklo, szyldy, …)"""
    def __init__(self): self.cz = {}
    def _d(self, mat, P, N, UV, T, C=None):
        c = self.cz.setdefault(mat, dict(p=[], n=[], uv=[], c=[], t=[], k=0)); P = np.asarray(P, float); c['p'].append(P); c['n'].append(np.asarray(N, float)); c['uv'].append(np.asarray(UV, float)); c['c'].append(C if C is None else np.asarray(C, float))
        c['t'].append(np.asarray(T, int) + c['k']); c['k'] += len(P)
    def czworokat(self, p, kol, mat='paleta', uv=None, dwustronny=False):
        """p: 4 punkty przeciwnie do wskazówek patrząc od przodu; kol: kolor z palety albo None przy podanym uv [(u0,v0)..]"""
        p = np.asarray(p, float); (a, b, c), (d, e, f) = (p[1]-p[0]).tolist(), (p[3]-p[0]).tolist(); n = np.array([b*f-c*e, c*d-a*f, a*e-b*d]); n /= max(math.sqrt(n @ n), 1e-12)
        if uv is None: uv = self._uv(p, kol)
        self._d(mat, p, np.tile(n, (4, 1)), uv, [(0, 1, 2), (0, 2, 3)])
        if dwustronny: self._d(mat, p[::-1], np.tile(-n, (4, 1)), np.asarray(uv)[::-1], [(0, 1, 2), (0, 2, 3)])
    def _uv(self, p, kol):
        if not kol.startswith('d:'): return np.tile(PALETA.uv(kol), (len(p), 1))
        j = PASY.index(kol[2:]); a = p[1]-p[0]; b = p[3]-p[0]; la, lb = np.linalg.norm(a), np.linalg.norm(b); U = np.array([0, 1, 1, 0.]); V = np.array([0, 0, 1, 1.])
        if lb > la: U, V = V, U; la, lb = lb, la
        w = min(la*GESTOSC, ATLAS-8)/ATLAS; h = min(lb*GESTOSC, PAS-6); r = zlib.crc32(np.round(p, 3).tobytes()) ; ox = (r % 997)/997*(1 - w - 8/ATLAS) + 4/ATLAS; oy = ((r//997) % 991)/991*(PAS - 6 - h) + 3
        return np.stack([ox + U*w, (j*PAS + oy + V*h)/ATLAS], 1)
    def pudelko(self, x0, x1, y0, y1, z0, z1, kol, bez='', mat='paleta'):
        """prostopadłościan; bez: pominięte ściany (d dół, g góra, l lewa, p prawa, t tył, f przód)"""
        if x1 < x0: x0, x1 = x1, x0
        if y1 < y0: y0, y1 = y1, y0
        if z1 < z0: z0, z1 = z1, z0
        S = {'f': [(x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)], 't': [(x1, y0, z0), (x0, y0, z0), (x0, y1, z0), (x1, y1, z0)], 'l': [(x0, y0, z0), (x0, y0, z1), (x0, y1, z1), (x0, y1, z0)],
             'p': [(x1, y0, z1), (x1, y0, z0), (x1, y1, z0), (x1, y1, z1)], 'g': [(x0, y1, z1), (x1, y1, z1), (x1, y1, z0), (x0, y1, z0)], 'd': [(x0, y0, z0), (x1, y0, z0), (x1, y0, z1), (x0, y0, z1)]}
        for k, p in S.items():
            if k not in bez: self.czworokat(p, kol, mat)
        return self
    def walec(self, a, b, r, kol, n=8, r2=None, denka=(True, True), mat='paleta'):
        a = np.asarray(a, float); b = np.asarray(b, float); r2 = r if r2 is None else r2; d = b-a; L = np.linalg.norm(d); d = d/max(L, 1e-9); h = np.array([1., 0, 0]) if abs(d[0]) < .9 else np.array([0, 1., 0])
        e1 = np.cross(d, h); e1 /= np.linalg.norm(e1); e2 = np.cross(d, e1); t = np.arange(n+1)/n*2*np.pi; K = np.cos(t)[:, None]*e1 + np.sin(t)[:, None]*e2
        P = np.vstack([a + K*r, b + K*r2]); N = K + d*((r-r2)/max(L, 1e-9)); N /= np.linalg.norm(N, axis=1)[:, None]; T = [];
        for i in range(n): T += [(i, i+1, n+2+i), (i, n+2+i, n+1+i)]
        q = PALETA.uv(kol) if not kol.startswith('d:') else ((.5), (PASY.index(kol[2:])*PAS + PAS/2)/ATLAS)
        self._d(mat, P, np.vstack([N, N]), np.tile(q, (len(P), 1)), T)
        for c, rr, zn, czy in ((a, r, -1, denka[0]), (b, r2, 1, denka[1])):
            if czy and rr > 1e-4:
                P = c + K[:-1]*rr; T = [(0, i, i+1) if zn > 0 else (0, i+1, i) for i in range(1, n-1)]; self._d(mat, P, np.tile(d*zn, (n, 1)), np.tile(q, (n, 1)), T)
        return self
    def rura(self, pkt, r, kol, n=6, mat='paleta'):
        pkt = [np.asarray(p, float) for p in pkt]
        for a, b in zip(pkt[:-1], pkt[1:]): self.walec(a, b, r, kol, n, denka=(True, True), mat=mat)
        return self
    def tasma(self, pkt, h, g, kol, mat='paleta'):
        """płaskownik ustawiony na sztorc wzdłuż łamanej: pkt = środek dolnej krawędzi, h wysokość, g grubość"""
        P = np.asarray(pkt, float); d = np.diff(P[:, [0, 2]], axis=0); d /= np.linalg.norm(d, axis=1)[:, None]; k = np.vstack([d[:1], d[:-1]+d[1:], d[-1:]]); k /= np.linalg.norm(k, axis=1)[:, None]
        c = np.concatenate([[1.], np.abs((k[1:]*d).sum(1))]).clip(.5); b = np.stack([-k[:, 1]/c, 0*c, k[:, 0]/c], 1)*g/2; u = np.array([0, h, 0]); A, B = P+b, P-b      # b wskazuje prawą stronę kierunku łamanej
        for i in range(len(P)-1): j = i+1; [self.czworokat(q, kol, mat) for q in ([A[i], A[j], A[j]+u, A[i]+u], [B[j], B[i], B[i]+u, B[j]+u], [A[i]+u, A[j]+u, B[j]+u, B[i]+u], [B[i], B[j], A[j], A[i]])]
        self.czworokat([B[0], A[0], A[0]+u, B[0]+u], kol, mat); self.czworokat([A[-1], B[-1], B[-1]+u, A[-1]+u], kol, mat); return self
    def kula(self, c, r, kol, n=10, m=6, sy=1.0, mat='paleta'):
        c = np.asarray(c, float); P = []; T = []
        for j in range(m+1):
            f = math.pi*j/m
            for i in range(n+1): t = 2*math.pi*i/n; P.append((math.sin(f)*math.cos(t), math.cos(f), math.sin(f)*math.sin(t)))
        for j in range(m):
            for i in range(n): a = j*(n+1)+i; T += [(a, a+1, a+n+2), (a, a+n+2, a+n+1)]
        P = np.array(P); N = P/np.array([1, sy, 1]); N /= np.linalg.norm(N, axis=1)[:, None]; self._d(mat, c + P*r*np.array([1, sy, 1]), N, np.tile(PALETA.uv(kol), (len(P), 1)), T); return self
    def toczone(self, prof, kol, n=12, mat='paleta', c=(0, 0, 0)):
        """bryła obrotowa: prof = [(promień, wysokość), …] od dołu"""
        for (r0, y0), (r1, y1) in zip(prof[:-1], prof[1:]): self.walec((c[0], c[1]+y0, c[2]), (c[0], c[1]+y1, c[2]), max(r0, 1e-4), kol, n, max(r1, 1e-4), (False, False), mat) if abs(y1-y0) > 1e-5 else self._pierscien(c, r0, r1, y0, kol, n, mat)
        return self
    def _pierscien(self, c, r0, r1, y, kol, n, mat):
        t = np.arange(n+1)/n*2*np.pi; K = np.stack([np.cos(t), 0*t, np.sin(t)], 1); o = np.array([c[0], c[1]+y, c[2]]); zn = 1 if r1 < r0 else -1
        P = np.vstack([o + K*r0, o + K*r1]); T = []
        for i in range(n): T += [(i, n+1+i, i+1), (i+1, n+1+i, n+2+i)] if zn < 0 else [(i, n+1+i, i+1), (i+1, n+1+i, n+2+i)]
        P2 = P[np.array(T)]; nn = np.cross(P2[:, 1]-P2[:, 0], P2[:, 2]-P2[:, 0])[:, 1]; T = [t if (v > 0) == (zn > 0) else t[::-1] for t, v in zip(T, nn)]
        self._d(mat, P, np.tile((0, zn, 0), (len(P), 1)), np.tile(PALETA.uv(kol), (len(P), 1)), T)
    def wielokat(self, pkt, y0, y1, kol, mat='paleta', spod=True):
        """płyta o obrysie pkt [(x,z)…] między y0 i y1"""
        from shapely.geometry import Polygon
        from .rdzen import triangulacja
        P, T = triangulacja(Polygon(pkt)); q = PALETA.uv(kol) if not kol.startswith('d:') else (.5, (PASY.index(kol[2:])*PAS + PAS/2)/ATLAS)
        g = np.stack([P[:, 0], np.full(len(P), y1), P[:, 1]], 1); self._d(mat, g, np.tile((0, 1, 0), (len(P), 1)), np.tile(q, (len(P), 1)), T[:, ::-1])
        if spod: d = g.copy(); d[:, 1] = y0; self._d(mat, d, np.tile((0, -1, 0), (len(P), 1)), np.tile(q, (len(P), 1)), T)
        from shapely.geometry.polygon import orient
        c = list(orient(Polygon(pkt), 1.0).exterior.coords)
        for (xa, za), (xb, zb) in zip(c[:-1], c[1:]): self.czworokat([(xb, y0, zb), (xa, y0, za), (xa, y1, za), (xb, y1, zb)], kol, mat)
        return self
    def obraz(self, x0, x1, y0, y1, z, uvr, mat='szyldy', tyl=False):
        """prostokąt z obrazem z atlasu szyldów; uvr=(u0,v0,u1,v1), v0 = góra"""
        u0, v0, u1, v1 = uvr; p = [(x0, y0, z), (x1, y0, z), (x1, y1, z), (x0, y1, z)]
        if tyl: p = [(x1, y0, z), (x0, y0, z), (x0, y1, z), (x1, y1, z)]
        self.czworokat(p, None, mat, uv=np.array([(u0, v1), (u1, v1), (u1, v0), (u0, v0)])); return self
    def wstaw(self, s, dx=0, dy=0, dz=0, kat=0.0, skala=1.0):
        """dołącza inną siatkę przesuniętą i obróconą (kat w stopniach wokół y)"""
        c, k = math.cos(math.radians(kat)), math.sin(math.radians(kat)); R = np.array([[c, 0, k], [0, 1, 0], [-k, 0, c]])
        for m in s.cz:
            P, N, U, T = s.tablice(m); self._d(m, P*skala @ R.T + np.array([dx, dy, dz]), N @ R.T, U, T, s.barwy(m))
        return self
    def tablice(self, m):
        z = self.cz[m]; return np.vstack(z['p']), np.vstack(z['n']), np.vstack(z['uv']), np.vstack(z['t'])
    def barwy(self, m):
        """barwy wierzchołków (RGBA 0–1), przez które mnoży się tekstura; None, gdy materiał ich nie ma"""
        z = self.cz[m]; return None if all(c is None for c in z['c']) else np.vstack([np.ones((len(p), 4)) if c is None else c for p, c in zip(z['p'], z['c'])])
    def trojkaty(self):
        """(n,3,3) wszystkie nieprzezroczyste trójkąty i ich kolor liniowy"""
        w = [self.tablice(m) for m in self.cz if m != 'szklo']; return np.vstack([P[T] for P, _, _, T in w]) if w else np.zeros((0, 3, 3))
