"""Rdzeń generatora: układy współrzędnych, płaskie płaty i zbiór geometrii.

Cała architektura składa się z płaskich płatów (Plat). Płat pamięta własną ramę
(początek, oś s, oś t), dzięki czemu można mu policzyć lightmapę bez rozwijania siatki.
Współrzędne końcowe są w układzie glTF: x = E, y = H-37, z = -N.
"""
import json, os, math
import numpy as np
from shapely.geometry import Polygon, MultiPolygon, box
from shapely.geometry.polygon import orient
import mapbox_earcut as earcut

KATALOG = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
H0 = 37.0

def sciezka(*a): return os.path.join(KATALOG, *a)
def wczytaj(*a):
    with open(sciezka(*a), encoding='utf-8') as f: return json.load(f)   # ścieżki bezwzględne przechodzą bez zmian

class Uklad:
    """Układ lokalny części budynku (x na wschód, y na północ, H bezwzględne)."""
    def __init__(self, p0, os_x):
        self.p0 = np.array(p0, float)
        x = np.array(os_x, float); x /= np.hypot(*x)
        self.x = x; self.y = np.array([-x[1], x[0]])
        self.kat = math.degrees(math.atan2(x[1], x[0]))
    def en(self, p):
        p = np.asarray(p, float)
        return self.p0 + p[..., :1] * self.x + p[..., 1:2] * self.y
    def lok(self, en):
        d = np.asarray(en, float) - self.p0
        return np.stack([d @ self.x, d @ self.y], -1)
    def gl(self, p, h):
        """punkt lokalny (x,y) i rzędna H -> glTF"""
        en = self.en(p); h = np.broadcast_to(np.asarray(h, float), en.shape[:-1])
        return np.stack([en[..., 0], h - H0, -en[..., 1]], -1)
    def kier(self, d):
        """kierunek poziomy lokalny -> glTF"""
        d = np.asarray(d, float); e = d[0] * self.x + d[1] * self.y
        return np.array([e[0], 0.0, -e[1]])

def triangulacja(poly):
    """trójkąty wielokąta shapely (z otworami): punkty 2D i indeksy, zwrot przeciwny do ruchu wskazówek"""
    poly = orient(poly, 1.0)
    pier = [np.array(poly.exterior.coords)[:-1]] + [np.array(r.coords)[:-1] for r in poly.interiors]
    pkt = np.vstack(pier); konce = np.cumsum([len(r) for r in pier]).astype(np.uint32)
    tri = earcut.triangulate_float64(pkt, konce).reshape(-1, 3).astype(np.int64)
    a, b, c = pkt[tri[:, 0]], pkt[tri[:, 1]], pkt[tri[:, 2]]
    zn = (b[:, 0]-a[:, 0])*(c[:, 1]-a[:, 1]) - (b[:, 1]-a[:, 1])*(c[:, 0]-a[:, 0])
    tri = np.where(zn[:, None] < 0, tri[:, ::-1], tri)
    return pkt, tri[np.abs(zn) > 1e-9]

class Plat:
    """Płaski fragment powierzchni. P = o + s*S + t*T, normalna = S x T."""
    __slots__ = ('o', 'S', 'T', 'n', 'st', 'tri', 'uv', 'mat', 'grupa', 'warstwa', 'pok', 'gest', 'poly', 'wykres', 'kolizja')
    def __init__(self, o, S, T, st, tri, uv, mat, grupa, warstwa, pok=None, gest=None, poly=None, kolizja=True):
        self.o = np.asarray(o, float); self.S = np.asarray(S, float); self.T = np.asarray(T, float)
        self.n = np.cross(self.S, self.T); self.st = np.asarray(st, float); self.tri = np.asarray(tri, np.int64)
        self.uv = np.asarray(uv, float); self.mat = mat; self.grupa = grupa; self.warstwa = warstwa
        self.pok = pok; self.gest = gest; self.poly = poly; self.wykres = None; self.kolizja = kolizja
    def pkt(self): return self.o + self.st[:, :1] * self.S + self.st[:, 1:2] * self.T
    def pole(self):
        a, b, c = (self.st[self.tri[:, k]] for k in range(3))
        return float(np.abs((b[:, 0]-a[:, 0])*(c[:, 1]-a[:, 1]) - (b[:, 1]-a[:, 1])*(c[:, 0]-a[:, 0])).sum() / 2)

class Zbior:
    """Wszystkie płaty i elementy wyposażenia modelu."""
    def __init__(self):
        self.platy = []; self.elementy = []; self.kolizje = []; self.pomieszczenia = []; self.uwagi = []
        self.drzwi = []; self.lampy = []
    def plat(self, *a, **k):
        p = Plat(*a, **k)
        if len(p.tri): self.platy.append(p)
        return p
    def wielokat(self, u, poly, h, mat, grupa, warstwa, gora=True, skala=(1, 1), przes=(0, 0), obrot=0, **k):
        """poziomy wielokąt (posadzka gdy gora=True, sufit gdy False); uv w metrach / skala"""
        if poly.is_empty: return
        if isinstance(poly, MultiPolygon):
            for g in poly.geoms: self.wielokat(u, g, h, mat, grupa, warstwa, gora, skala, przes, obrot, **k)
            return
        if poly.area < 1e-4: return
        pkt, tri = triangulacja(poly)
        o = pkt.min(0); st = pkt - o
        c, s = math.cos(math.radians(obrot)), math.sin(math.radians(obrot))
        uvp = np.stack([pkt[:, 0]*c + pkt[:, 1]*s, -pkt[:, 0]*s + pkt[:, 1]*c], 1)
        uv = (uvp + np.array(przes)) / np.array(skala)
        O = u.gl(o, h); X = u.kier((1, 0)); Y = u.kier((0, 1))
        pl = Polygon(np.array(poly.exterior.coords) - o, [np.array(r.coords) - o for r in poly.interiors])
        if gora:
            return self.plat(O, X, Y, st, tri, uv, mat, grupa, warstwa, poly=pl, **k)
        # sufit: odwracamy oś s, żeby normalna patrzyła w dół
        L = st[:, 0].max(); st2 = np.stack([L - st[:, 0], st[:, 1]], 1)
        pl2 = Polygon([(L - a, b) for a, b in pl.exterior.coords], [[(L - a, b) for a, b in r.coords] for r in pl.interiors])
        return self.plat(O + X * L, -X, Y, st2, tri[:, ::-1], uv, mat, grupa, warstwa, poly=pl2, **k)
    def sciana(self, u, a, b, z0, z1, mat, grupa, warstwa, otwory=(), skala=(1, 1), s0=0.0, zbaz=None, **k):
        """Pionowy prostokąt od a do b (lokalne x,y), widoczny z lewej strony kierunku a->b.
        otwory: lista (s0,s1,z0,z1) w metrach wzdłuż a->b i rzędnych H."""
        a = np.asarray(a, float); b = np.asarray(b, float); d = b - a; L = float(np.hypot(*d))
        if L < 1e-4 or z1 - z0 < 1e-4: return
        d /= L
        otw = []
        for q in otwory:
            q0, q1 = max(0, q[0]), min(L, q[1]); w0, w1 = max(z0, q[2]), min(z1, q[3])
            if q1 - q0 > 1e-3 and w1 - w0 > 1e-3: otw.append((q0, q1, w0, w1))
        ss = sorted({0.0, L, *[round(q[i], 5) for q in otw for i in (0, 1)]})
        zz = sorted({z0, z1, *[round(q[i], 5) for q in otw for i in (2, 3)]})
        ss = [s for i, s in enumerate(ss) if i == 0 or s - ss[i-1] > 1e-4]; zz = [z for i, z in enumerate(zz) if i == 0 or z - zz[i-1] > 1e-4]
        idx = {}; st = []; tri = []
        def w(i, j):
            if (i, j) not in idx: idx[(i, j)] = len(st); st.append((ss[i], zz[j] - z0))
            return idx[(i, j)]
        for i in range(len(ss)-1):
            for j in range(len(zz)-1):
                sm, zm = (ss[i]+ss[i+1])/2, (zz[j]+zz[j+1])/2
                if any(q[0] < sm < q[1] and q[2] < zm < q[3] for q in otw): continue
                A, B, C, D = w(i, j), w(i+1, j), w(i+1, j+1), w(i, j+1)
                tri += [(A, C, B), (A, D, C)]
        if not tri: return
        st = np.array(st); zb = z0 if zbaz is None else zbaz
        # lewa strona a->b: normalna = (-dy, dx); rama: S = -d (od b do a), T = góra
        S = u.kier(-d); T = np.array([0, 1.0, 0])
        O = u.gl(b, z0)
        st2 = np.stack([L - st[:, 0], st[:, 1]], 1)
        uv = np.stack([(s0 + st[:, 0]) / skala[0], (st[:, 1] + z0 - zb) / skala[1]], 1)
        pl = box(0, 0, L, z1 - z0)
        if otw: pl = pl.difference(MultiPolygon([box(L-q[1], q[2]-z0, L-q[0], q[3]-z0) for q in otw]) if len(otw) > 1 else box(L-otw[0][1], otw[0][2]-z0, L-otw[0][0], otw[0][3]-z0))
        return self.plat(O, S, T, st2, np.array(tri), uv, mat, grupa, warstwa, poly=pl, **k)
    def sciana_profil(self, u, a, b, z0, gora, mat, grupa, warstwa, otwory=(), skala=(1, 1), s0=0.0, zbaz=None, **k):
        """ściana od a do b z łamaną górną krawędzią: gora = [(s, z), ...] wzdłuż a->b (szczyty, skosy); widoczna z lewej"""
        L = float(np.hypot(*(np.asarray(b, float) - np.asarray(a, float)))); zb = z0 if zbaz is None else zbaz
        po = Polygon([(0, z0), (L, z0)] + [(min(max(s, 0), L), z) for s, z in reversed(gora)]).buffer(0)
        for q in otwory: po = po.difference(box(q[0], q[2], q[1], q[3]))
        self.sciana_pole(u, a, b, po, mat, grupa, warstwa, lambda s, z: ((s0 + s) / skala[0], (z - zb) / skala[1]), **k)
    def sciana_pole(self, u, a, b, pole, mat, grupa, warstwa, uvf, **k):
        """część ściany od a do b wycięta wielokątem (s, z); uvf(s, z) = współrzędne tekstury; widoczna z lewej"""
        a = np.asarray(a, float); b = np.asarray(b, float); d = b - a; L = float(np.hypot(*d)); d /= L
        S = u.kier(-d); T = np.array([0, 1.0, 0])
        for g in getattr(pole, 'geoms', [pole]):
            if g.geom_type != 'Polygon' or g.area < 1e-3: continue
            pkt, tri = triangulacja(Polygon([(L-s, z) for s, z in g.exterior.coords], [[(L-s, z) for s, z in r.coords] for r in g.interiors])); o = pkt.min(0)
            pl = Polygon([(L-s-o[0], z-o[1]) for s, z in g.exterior.coords], [[(L-s-o[0], z-o[1]) for s, z in r.coords] for r in g.interiors])
            self.plat(u.gl(b, o[1]) + S*o[0], S, T, pkt - o, tri, np.stack(uvf(L - pkt[:, 0], pkt[:, 1]), 1), mat, grupa, warstwa, poly=pl, **k)
    def czworokat(self, p, mat, grupa, warstwa, skala=(1, 1), **k):
        """dowolny płaski czworokąt: p = 4 punkty glTF, przeciwnie do ruchu wskazówek patrząc z przodu"""
        p = np.asarray(p, float); S = p[1] - p[0]; Ls = np.linalg.norm(S)
        if Ls < 1e-5: return
        S /= Ls; n = np.cross(S, p[2] - p[0]); ln = np.linalg.norm(n)
        if ln < 1e-9: return
        n /= ln; T = np.cross(n, S)
        st = np.stack([(p - p[0]) @ S, (p - p[0]) @ T], 1); o = st.min(0)
        pl = Polygon(st - o)
        return self.plat(p[0] + o[0]*S + o[1]*T, S, T, st - o, [(0, 1, 2), (0, 2, 3)], st / np.array(skala), mat, grupa, warstwa, poly=pl if pl.is_valid else None, **k)
    def trojkat(self, u, p, mat, grupa, warstwa, zew, **k):
        """trójkąt o punktach glTF w płaszczyźnie pionowej, zwrócony w stronę zew"""
        p = [np.asarray(q, float) for q in p]; p = p if np.cross(p[1]-p[0], p[2]-p[0]) @ zew > 0 else p[::-1]; n = np.cross(p[1]-p[0], p[2]-p[0]); n /= np.linalg.norm(n); S = np.cross([0, 1., 0], n); S /= np.linalg.norm(S); T = np.array([0, 1., 0])
        q = np.array([((a-p[0]) @ S, (a-p[0]) @ T) for a in p]); o = q.min(0); q = q-o; self.plat(p[0]+S*o[0]+T*o[1], S, T, q, np.array([(0, 1, 2)]), q.copy(), mat, grupa, warstwa, poly=Polygon(q), **k)
    def element(self, typ_, u, p, rz, obrot=0.0, warstwa="zdjecia", grupa=None, pok=None, skala=None, **par):
        """Wyposażenie: typ, punkt lokalny, rzędna spodu, obrót w stopniach (przeciwnie do wskazówek, 0 = przód na południe lokalne)."""
        e = dict(typ=typ_, poz=u.gl(np.array(p, float), rz), kat=math.radians(obrot + u.kat), warstwa=warstwa, grupa=grupa, pok=pok, par=par, **({'skala': tuple(skala)} if skala is not None else {}))
        self.elementy.append(e); return e
