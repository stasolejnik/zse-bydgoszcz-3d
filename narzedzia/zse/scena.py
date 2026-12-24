"""Scena do śledzenia promieni (Embree): płaty architektury i wyposażenie jako jedna siatka trójkątów."""
import io, math
import numpy as np
from embreex import rtcore_scene as rs
from embreex.mesh_construction import TriangleMesh
from .rdzen import wczytaj
from .elementy import REJESTR
from .siatka import PALETA
from .szyldy import SZYLDY
from .liscie import atlas
from . import tekstury, meble, przyroda, sport, zewn, internat, szkola, podworko, pojazdy, gimnastyczna, sale      # noqa: F401  (rejestrują swoje elementy)

_PAM = {}; LISCIE = atlas()
def siatka_elementu(e):
    k = (e['typ'], tuple(sorted((a, tuple(b) if isinstance(b, list) else b) for a, b in e['par'].items())))
    if k not in _PAM: _PAM[k] = REJESTR[e['typ']](**e['par'])
    return k, _PAM[k]
def obrot(kat):
    c, s = math.cos(kat), math.sin(kat); return np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]])

class Scena:
    def __init__(self, zb, szklo=False, pomin=()):
        self.zb = zb; V = []; UV = []; N = []; M = []; EL = []; PL = []; self.maty = wczytaj('dane', 'style.json')['materialy']; self.nazwy = []; idx = {}
        def mi(n):
            if n not in idx: idx[n] = len(self.nazwy); self.nazwy.append(n)
            return idx[n]
        for i, p in enumerate(zb.platy):
            P = p.pkt()[p.tri]; V.append(P); UV.append(p.uv[p.tri]); N.append(np.broadcast_to(p.n, P.shape)); n = len(p.tri); M.append(np.full(n, mi(p.mat))); EL.append(np.full(n, -1)); PL.append(np.full(n, i))
        for i, e in enumerate(zb.elementy):
            if e['typ'] in pomin: continue
            _, s = siatka_elementu(e); R = obrot(e['kat'])
            for m in s.cz:
                if m in ('szklo', 'liscie', 'siatka') and not szklo: continue
                P, Nn, U, T = s.tablice(m); P = (P*e['skala'] if e.get('skala') else P) @ R.T + e['poz']; Nn = Nn @ R.T; V.append(P[T]); UV.append(U[T]); N.append(Nn[T]); n = len(T); M.append(np.full(n, mi('_'+m))); EL.append(np.full(n, i)); PL.append(np.full(n, -1))
        self.V = np.concatenate(V).astype(np.float32); self.UV = np.concatenate(UV).astype(np.float32); self.N = np.concatenate(N).astype(np.float32); self.M = np.concatenate(M).astype(np.int32); self.EL = np.concatenate(EL).astype(np.int32); self.PL = np.concatenate(PL).astype(np.int32)
        self.sc = rs.EmbreeScene(); self.mesh = TriangleMesh(self.sc, self.V); self.tex = None
    def traf(self, O, D, maxd=1e9):
        """zwraca (indeks trójkąta, odległość, u, v)"""
        r = self.sc.run(np.asarray(O, np.float32), np.asarray(D, np.float32), dists=np.full(len(O), maxd, np.float32), query='INTERSECT', output=True) if False else self.sc.run(np.asarray(O, np.float32), np.asarray(D, np.float32), output=1)
        return r['primID'], r['tfar'], r['u'], r['v']
    def tekstury(self):
        if self.tex is None:
            self.tex = []
            lin = lambda a: np.where(a <= .04045, a/12.92, ((a+.055)/1.055)**2.4).astype(np.float32); kol, _, em = PALETA.obrazy()
            for n in self.nazwy:
                if n == '_paleta': self.tex.append((lin(np.asarray(kol)/255.), lin(np.asarray(em)/255.)))
                elif n == '_szyldy': self.tex.append((lin(np.asarray(SZYLDY.im)/255.), None))
                elif n == '_liscie': self.tex.append((lin(np.asarray(LISCIE.convert('RGB'))/255.), None))
                elif n in ('_firana', '_siatka'): self.tex.append((np.full((1, 1, 3), .82 if n == '_firana' else .15, np.float32), None))
                elif n.startswith('_'): self.tex.append((np.full((1, 1, 3), .02, np.float32), None))
                else: self.tex.append((lin(tekstury.tekstura(n, self.maty[n])/255.), None))
        return self.tex
    def kolor(self, pid, u, v):
        """albedo i emisja (liniowo) w punktach trafień"""
        T = self.tekstury(); w = 1-u-v; uv = self.UV[pid]; q = uv[:, 0]*w[:, None]+uv[:, 1]*u[:, None]+uv[:, 2]*v[:, None]; A = np.zeros((len(pid), 3), np.float32); E = np.zeros_like(A); m = self.M[pid]
        for k in np.unique(m):
            s = m == k; a, e = T[k]; H, W = a.shape[:2]; gora = self.nazwy[k].startswith('_'); x = np.floor((q[s, 0] % 1)*W).astype(int) % W; y = np.floor(((q[s, 1] % 1) if gora else (1-(q[s, 1] % 1)))*H).astype(int) % H; A[s] = a[y, x]
            if e is not None: E[s] = e[y, x]
        return A, E

def kamera(poz, yaw, pitch, fov, w, h):
    """promienie kamery; yaw geograficzny w stopniach od północy zgodnie z zegarem"""
    f = (w/2)/math.tan(math.radians(fov/2)); x = (np.arange(w)+.5-w/2)/f; y = -(np.arange(h)+.5-h/2)/f; X, Y = np.meshgrid(x, y); p = math.radians(pitch); Y2 = Y*math.cos(p)+math.sin(p); F = -Y*math.sin(p)+math.cos(p); a = math.radians(yaw)
    E = X*math.cos(a)+F*math.sin(a); Nn = -X*math.sin(a)+F*math.cos(a); D = np.stack([E, Y2, -Nn], -1).reshape(-1, 3); return np.tile(np.asarray(poz, np.float32), (len(D), 1)), (D/np.linalg.norm(D, axis=1)[:, None]).astype(np.float32)

def podglad(sc, poz, yaw, pitch=0, fov=75, w=640, h=480, swiatlo=None):
    from PIL import Image
    O, D = kamera(poz, yaw, pitch, fov, w, h); C = np.zeros((len(O), 3), np.float32); pid, t, u, v = sc.traf(O, D); m = pid >= 0; C[~m] = np.array([.62, .74, .92])*(.75+.35*np.clip(D[~m, 1:2], 0, 1))
    A, E = sc.kolor(pid[m], u[m], v[m]); n = sc.N[pid[m], 0]
    if swiatlo is not None: I = swiatlo(pid[m], u[m], v[m], O[m]+D[m]*t[m][:, None])
    else: I = (.52+.22*n[:, 1:2]*np.sign(.5)+.16*np.abs(n[:, :1])+.10*n[:, 2:3])*np.ones(3)*1.15
    C[m] = A*I + E*1.2; C = np.clip(C, 0, 1); S = np.where(C <= .0031308, C*12.92, 1.055*C**(1/2.4)-.055); return Image.fromarray((S.reshape(h, w, 3)*255).round().astype(np.uint8))
