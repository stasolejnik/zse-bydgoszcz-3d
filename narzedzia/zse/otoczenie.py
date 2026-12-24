"""Otoczenie szkoły z dane/otoczenie.json i danych GUGiK: teren z nawierzchniami, boiska, sąsiednie budynki, drzewa,
ogrodzenia, samochody, wyposażenie dachów oraz mapa cieni terenu."""
import math
import numpy as np, shapely
from PIL import Image
from shapely.geometry import Polygon, LineString, box
from shapely.ops import unary_union, linemerge
from scipy.ndimage import maximum_filter, gaussian_filter
from .rdzen import wczytaj, Uklad, triangulacja, H0
from .model import GOTOWE

OBSZAR = box(-120, -60, 120, 60); PX = 2048/240; SLONCE = (-.4, -.7)      # przesunięcie ku słońcu [E, N] na 1 m wysokości: mapa cieni w pliku modelu, dla silników gier

def raster(plik):
    with open(plik) as f: L = f.read().split('\n')
    n = 0; h = {}
    while L[n] and L[n].split()[0].lower() in ('ncols', 'nrows', 'xllcorner', 'yllcorner', 'xllcenter', 'yllcenter', 'cellsize', 'dx', 'dy', 'nodata_value'): a = L[n].split(); h[a[0].lower()] = float(a[1]); n += 1
    d = np.array(' '.join(L[n:]).split(), float).reshape(int(h['nrows']), int(h['ncols'])); c = h.get('cellsize', h.get('dx')); d[d < 0] = np.median(d[d > 0])
    pol = 0 if 'xllcenter' in h else c/2; return d[::-1], h.get('xllcorner', h.get('xllcenter'))+pol-434780, h.get('yllcorner', h.get('yllcenter'))+pol-584660, c
def odczyt(r, e, n):
    d, x0, y0, c = r; x = np.clip((np.asarray(e)-x0)/c, 0, d.shape[1]-1.001); y = np.clip((np.asarray(n)-y0)/c, 0, d.shape[0]-1.001); i, j = x.astype(int), y.astype(int); u, v = x-i, y-j
    return d[j, i]*(1-u)*(1-v)+d[j, i+1]*u*(1-v)+d[j+1, i]*(1-u)*v+d[j+1, i+1]*u*v

def normalne(h, e, n, d=.8):
    """kierunki prostopadłe do terenu, wprost z modelu wysokości: gładkie także na granicy nawierzchni"""
    a, b = np.clip(e+d, -120, 120), np.clip(e-d, -120, 120); c, f = np.clip(n+d, -60, 60), np.clip(n-d, -60, 60); N = np.stack([-(h(a, n)-h(b, n))/(a-b), np.ones(len(e)), (h(e, c)-h(e, f))/(c-f)], 1); return N/np.linalg.norm(N, axis=1)[:, None]

def boisko_uklad(b):
    """układ boiska: x wzdłuż dłuższego boku, y w dół (na południe) od narożnika płn.-zach."""
    a = math.radians(b['kat']); X = np.array([math.cos(a), math.sin(a)]); Y = np.array([math.sin(a), -math.cos(a)]); return np.array(b['p'], float), X, Y
def boisko_obrys(b):
    o, X, Y = boisko_uklad(b); return unary_union([Polygon([o+x*X+y*Y for x, y in ((a, c), (d, c), (d, e), (a, e))]) for a, c, d, e in b['ksztalt']])
def nawierzchnia(q):
    return LineString(q['os']).buffer(q['szer']/2, cap_style=2, join_style=2) if 'os' in q else Polygon(q['obrys']).buffer(0)

def _siatka_terenu(reg, h, oczko=2):
    """trójkąty regionu pociętego oczkami siatki wysokości"""
    P = []; T = []; ile = 0; shapely.prepare(reg); x0, y0, x1, y1 = reg.bounds
    for i in range(math.floor(x0/oczko)*oczko, math.ceil(x1/oczko)*oczko, oczko):
        for j in range(math.floor(y0/oczko)*oczko, math.ceil(y1/oczko)*oczko, oczko):
            q = box(i, j, i+oczko, j+oczko)
            if not reg.intersects(q): continue
            if reg.contains(q): p = np.array([(i, j), (i+oczko, j), (i+oczko, j+oczko), (i, j+oczko)], float); P.append(p); T.append(np.array([(0, 1, 2), (0, 2, 3)])+ile); ile += 4; continue
            for g in getattr(reg.intersection(q), 'geoms', None) or [reg.intersection(q)]:
                if g.geom_type != 'Polygon' or g.area < 1e-3: continue
                p, t = triangulacja(g); P.append(p); T.append(np.asarray(t)+ile); ile += len(p)
    P = np.vstack(P); T = np.vstack(T); a, b, c = (P[T[:, k]] for k in range(3)); zn = (b[:, 0]-a[:, 0])*(c[:, 1]-a[:, 1])-(b[:, 1]-a[:, 1])*(c[:, 0]-a[:, 0]); T = np.where(zn[:, None] < 0, T[:, ::-1], T); return P, T[np.abs(zn) > 1e-7]

def _mapa(P): return np.stack([(P[:, 0]+120)/240, (60-P[:, 1])/120], 1)

def cienie(nmt, nmpt):
    """2048x1024: słońce i otwartość nieba nad terenem z modelu pokrycia (budynki i drzewa z LiDAR)"""
    W, H = 2048, 1024; E, N = np.meshgrid(-120+(np.arange(W)+.5)/PX, 60-(np.arange(H)+.5)/PX); G = odczyt(nmt, E, N).astype(np.float32); K = odczyt(nmpt, E, N).astype(np.float32); K = np.where(K-G > 2.4, K, G)
    m = int(26*PX); Kp = np.pad(K, m, mode='edge')
    def pzes(de, dn): i, j = int(round(de*PX)), int(round(-dn*PX)); return Kp[m+j:m+j+H, m+i:m+i+W]      # wysokość w punkcie przesuniętym o (de, dn) metrów
    slonce = np.ones((H, W), np.float32); nieb = np.zeros((H, W), np.float32)
    for t in np.arange(.4, 24, .2): slonce[pzes(SLONCE[0]*t, SLONCE[1]*t) > G+t+.35] = 0
    for k in range(8):
        a = k*math.pi/4; hz = np.zeros((H, W), np.float32)
        for d in (.4, 1., 2., 3.5, 6., 10.): hz = np.maximum(hz, (pzes(d*math.cos(a), d*math.sin(a))-G)/d)
        hz = np.maximum(hz, 0); nieb += hz*hz/(1+hz*hz)/8
    L = gaussian_filter(.62*(1-.52*nieb)+.38*gaussian_filter(slonce, 1.3), .7); L[:12, :12] = .97          # narożnik: jasne pole dla terenu spoza mapy
    return Image.fromarray((np.clip(L, 0, 1)*255).round().astype(np.uint8))

def _barwa(ort, e, n, r=1.8):
    """średnia barwa oświetlonej części korony na ortofotomapie i jej jasność"""
    x, y = (e+120)/240*ort.shape[1], (60-n)/120*ort.shape[0]; d = r/240*ort.shape[1]; q = ort[max(0, int(y-d)):int(y+d)+1, max(0, int(x-d)):int(x+d)+1].reshape(-1, 3); j = q.sum(1); a, b = np.quantile(j, [.45, .92]); return q[(j >= a) & (j <= b)].mean(0)
def _krzak(h, r):
    """wzorzec krzewu najbliższy podanej wysokości i promieniowi oraz skala, która go do nich dopasowuje"""
    H, R = min(((1., .5), (2., .95), (3.1, 1.15), (5., 1.35)), key=lambda q: abs(math.log(q[0]/h))+.5*abs(math.log(q[1]/r))); return dict(h=H, r=R, skala=(r/R, h/H, r/R))

def _gatunek(k):
    """rodzaj korony z barwy na ortofotomapie"""
    r, g, b = np.maximum(k, 1); rg, bg = r/g, b/g
    if rg > 1.06: return 'purpura' if bg > .9 else 'rude'
    if bg > .835 and rg < 1. and r+g+b > 210: return 'swierk'
    return 'jasna' if bg < .70 else 'oliwka' if rg > .972 else 'zielen'
def _drzewo(zb, u, p, z, kat, warstwa, h, r, kol, k):
    """jedno z kilku wzorcowych drzew dopasowane skalą do zmierzonej wysokości i szerokości"""
    sw = kol == 'swierk'; H, R = (6., 1.7) if h < 8.5 and not sw else (12., 3.1) if not sw else (9., 1.9) if h < 12 else (16., 3.3); q = r/R; zb.element('drzewo', u, p, z, kat, warstwa, 'otoczenie_zielen', skala=(q, h/H, q), h=H, r=R, typ='swierk' if sw else 'lisciaste', kol=kol, ziarno=k % 2)

def _dach_dwuspadowy(zb, u, b, c, G, maty):
    """dach dwuspadowy na czworokącie: kalenica łączy środki krótszych boków"""
    c = [np.array(q) for q in c[:4]]
    if np.hypot(*(c[1]-c[0]))+np.hypot(*(c[3]-c[2])) > np.hypot(*(c[2]-c[1]))+np.hypot(*(c[0]-c[3])): c = c[1:]+c[:1]          # bok 0-1 jest krótszy (szczyt)
    z1, zk = b['z'][1], b['kalenica']; k0, k1 = (c[0]+c[1])/2, (c[2]+c[3])/2; P = lambda q, z: u.gl(q, z); sk = maty[b['dach']].get('skala', (2, 2)); s2 = maty[b['sciana']].get('skala', (3, 3))
    zb.czworokat([P(c[2], z1), P(c[1], z1), P(k0, zk), P(k1, zk)], b['dach'], G, 'pomiar', skala=sk); zb.czworokat([P(c[0], z1), P(c[3], z1), P(k1, zk), P(k0, zk)], b['dach'], G, 'pomiar', skala=sk)
    for a, e, k in ((c[1], c[0], k0), (c[3], c[2], k1)): L = float(np.hypot(*(e-a))); zb.sciana_profil(u, e, a, z1, [(0, z1), (L/2, zk), (L, z1)], b['sciana'], G, 'pomiar', skala=s2)

def otoczenie(zb, zrodla):
    """dokłada do zbioru elementy otoczenia i zwraca części terenu [dict(mat, p, uv, uv2, c, t)] oraz mapę cieni"""
    O = wczytaj('dane', 'otoczenie.json'); maty = wczytaj('dane', 'style.json')['materialy']; u0 = Uklad((0, 0), (1, 0)); obr = {b['kod']: Polygon(b['obrys_EN_m']) for b in wczytaj('dane', 'zrodla', 'budynki_egib.json')['budynki']}
    nmt, nmpt = raster(zrodla+'/05_dane/nmt_2024.asc'), raster(zrodla+'/05_dane/nmpt_2024.asc'); h = lambda e, n: odczyt(nmt, e, n); ort = np.asarray(Image.open(zrodla+'/02_mapy/ortofoto_HR.jpg').convert('RGB').resize((2400, 1200), Image.LANCZOS)).astype(float)
    wyt = [Polygon(cz.u.en(np.array([(a, b), (c, b), (c, d), (a, d)], float))) for cz in zb.czesci.values() for a, b, c, d in cz.wytnij]
    szk = unary_union([unary_union([obr[k].buffer(.06, join_style=2) for k in GOTOWE]).buffer(-.26, join_style=2)]+wyt)
    sas = {b['id']: Polygon(b['obrys']).buffer(0) for b in O['budynki']}; wolne = OBSZAR.difference(szk).difference(unary_union([p.buffer(-.1, join_style=2) for p in sas.values()]))
    # --- nawierzchnie: późniejsze przykrywają wcześniejsze
    reg = {}; pola = [(b['mat'], boisko_obrys(b), b) for b in O['boiska']]+[(q['mat'], nawierzchnia(q), None) for q in reversed(O['nawierzchnie'])]
    for m, p, b in pola:
        c = p.intersection(wolne); wolne = wolne.difference(p)
        if c.area > .05: reg.setdefault(m, []).append(c)
    reg = {m: unary_union(v) for m, v in reg.items()}; reg['trawa'] = unary_union([reg.get('trawa', Polygon()), wolne]); cz = []; suche = np.stack([gaussian_filter(ort[..., k], 14) for k in range(3)], -1)
    for m, r in reg.items():
        P, T = _siatka_terenu(r, h); b = next((b for mm, _, b in pola if mm == m and b), None); c = None
        if b: o, X, Y = boisko_uklad(b); x0, y0, x1, y1 = b['ramka']; d = P-o; uv = np.stack([(d @ X-x0)/(x1-x0), (d @ Y-y0)/(y1-y0)], 1)
        else: uv = P/np.array(maty[m].get('skala', [2, 2]))*[1, -1]
        if m in ('trawa', 'teren_sucha'):                            # duże plamy bujnej i suchej trawy według barwy ortofotomapy
            k = suche[np.clip(((60-P[:, 1])*10).astype(int), 0, 1199), np.clip(((P[:, 0]+120)*10).astype(int), 0, 2399)]; s = np.clip((k[:, 0]/k[:, 1]-.93)/.2, 0, 1)[:, None]; c = np.hstack([(1-s)*[.84, .95, .80]+s*[1., .95, .82], np.ones((len(P), 1))]); c = np.round(np.clip(c, 0, 1)*255)
        cz.append(dict(mat=m, p=np.stack([P[:, 0], h(P[:, 0], P[:, 1])-H0-.02, -P[:, 1]], 1), n=normalne(h, P[:, 0], P[:, 1]), uv=uv, uv2=_mapa(P), c=c, t=T))
    # --- obrzeża wycięć (podesty, schody): bez pustki pod trawnikiem, który leży wyżej od płytek
    V = np.vstack([c['p'] for c in cz]); V = np.unique(np.round(np.stack([V[:, 0], -V[:, 2]], 1), 6), axis=0); P = []; brzeg = szk.boundary
    for p in wyt:
        l = p.exterior if p.exterior.is_ccw else LineString(p.exterior.coords[::-1]); q = V[shapely.distance(l, shapely.points(V)) < 1e-5]; s = shapely.line_locate_point(l, shapely.points(q)); q = q[np.argsort(s)]; s = np.sort(s)
        for a, b, d in zip(q, np.roll(q, -1, 0), (np.roll(s, -1)-s) % l.length):
            if 1e-3 < d < 3 and brzeg.distance(shapely.Point(*(a+b)/2)) < 1e-3: P.append([(*k, float(h(*k))-H0-.02-g) for k, g in ((a, .6), (a, 0), (b, 0), (b, .6))])
    if P: P = np.array(P).reshape(-1, 3); i = np.arange(0, len(P), 4)[:, None]; cz.append(dict(mat='teren_kraweznik', p=np.stack([P[:, 0], P[:, 2], -P[:, 1]], 1), uv=np.stack([P[:, 0]+P[:, 1], P[:, 2]], 1), uv2=_mapa(P), c=None, t=np.vstack([i+[0, 1, 2], i+[0, 2, 3]]), kraw=True))
    # --- krawężniki na granicy trawy z nawierzchnią i jezdni z chodnikiem
    tw = unary_union([r for m, r in reg.items() if m not in ('trawa', 'teren_sucha', 'beton')]); mk = unary_union([reg['trawa'], reg.get('teren_sucha', Polygon())]).buffer(.03); gr = [tw.boundary.intersection(mk)]
    if 'teren_asfalt' in reg and 'teren_plyty' in reg: gr.append(reg['teren_asfalt'].boundary.intersection(reg['teren_plyty'].buffer(.03)))
    P = []; T = []; U = []
    for g in gr:
        g = linemerge(g) if g.geom_type == 'MultiLineString' else g
        for l in getattr(g, 'geoms', [g]):
            if l.geom_type != 'LineString' or l.length < .4: continue
            q = np.array(l.simplify(.03).segmentize(2.0).coords); d = np.gradient(q, axis=0); d /= np.maximum(np.linalg.norm(d, axis=1), 1e-9)[:, None]; m = np.stack([-d[:, 1], d[:, 0]], 1)*.05; z = h(q[:, 0], q[:, 1])-H0; s = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))])
            for (a, za), (b, zc) in zip([(m, -.1), (m, .05), (-m, .05)], [(m, .05), (-m, .05), (-m, -.1)]):
                n = len(q); k = sum(len(x) for x in P); L, R = q+a, q+b; P += [np.stack([L[:, 0], z+za, -L[:, 1]], 1), np.stack([R[:, 0], z+zc, -R[:, 1]], 1)]; U += [np.stack([s, 0*s], 1), np.stack([s, 0*s+.12], 1)]; i = np.arange(n-1); T += [np.stack([k+i, k+i+1, k+n+i+1], 1), np.stack([k+i, k+n+i+1, k+n+i], 1)]
    P = np.vstack(P); cz.append(dict(mat='teren_kraweznik', p=P, uv=np.vstack(U), uv2=_mapa(P*[1, 1, -1] @ np.array([[1, 0], [0, 0], [0, 1.]])), c=None, t=np.vstack(T), kraw=True))
    # --- pas wokół zmierzonego obszaru, żeby teren nie kończył się krawędzią
    q = np.vstack([c['p'][:, [0, 2]]*[1, -1] for c in cz if not c.get('kraw')]+[np.array([(-120, -60), (120, -60), (120, 60), (-120, 60)], float)]); q = np.unique(np.round(q[(np.abs(np.abs(q[:, 0])-120) < 1e-6) | (np.abs(np.abs(q[:, 1])-60) < 1e-6)], 6), axis=0)      # te same wierzchołki co na brzegu terenu: bez szpar
    l = LineString(np.array(OBSZAR.exterior.coords)[::-1]); B = q[np.argsort(shapely.line_locate_point(l, shapely.points(q)))]; B = np.vstack([B, B[:1]]); z = h(B[:, 0], B[:, 1])-H0-.02; w = B/np.maximum(np.abs(B[:, :1])/120, np.abs(B[:, 1:])/60); ring = []
    for t in (0, 1.5, 4, 8, 13, 19, 26, 60, 280): f = min(t/26, 1); f = f*f*(3-2*f); ring.append((w*[1+t/120, 1+t/60] if t else B, z*(1-f)-1.2*f))
    n = len(B); i = np.arange(n-1); P = np.vstack([np.stack([a[:, 0], b, -a[:, 1]], 1) for a, b in ring]); T = np.vstack([np.vstack([np.stack([k*n+i, k*n+i+1, k*n+n+i+1], 1), np.stack([k*n+i, k*n+n+i+1, k*n+n+i], 1)]) for k in range(len(ring)-1)])
    N = np.zeros_like(P); f = np.cross(P[T[:, 1]]-P[T[:, 0]], P[T[:, 2]]-P[T[:, 0]]); f *= np.sign(f[:, 1:2]+1e-12); [np.add.at(N, T[:, k], f) for k in range(3)]; N /= np.maximum(np.linalg.norm(N, axis=1), 1e-9)[:, None]; N[:n] = normalne(h, B[:, 0], B[:, 1]); cz.append(dict(mat='trawa', p=P, n=N, uv=P[:, [0, 2]]/3., uv2=np.full((len(P), 2), [5/2048, 5/1024]), c=np.tile([222, 236, 208, 255], (len(P), 1)), t=T, dal=True))
    # --- sąsiednie budynki
    for b in O['budynki']:
        p = sas[b['id']]; z0, z1 = b['z']; c = np.array(p.exterior.coords)[::-1] if p.exterior.is_ccw else np.array(p.exterior.coords); G = 'otoczenie_budynki'
        if 'kalenica' in b: _dach_dwuspadowy(zb, u0, b, c, G, maty)
        for a, e in zip(c[:-1], c[1:]):
            L = float(np.hypot(*(e-a))); zb.sciana(u0, a, e, z0-1.2, z1, b['sciana'], G, 'pomiar', skala=maty[b['sciana']].get('skala', (3, 3)))
            if b.get('okna') and L > 4 and OBSZAR.buffer(-.8).contains(shapely.Point(*(a+e)/2)):
                n = int((L-1)//3.2); d = (e-a)/L; m = np.array([-d[1], d[0]]); kat = math.degrees(math.atan2(-d[1], -d[0]))
                for pt in range(max(1, int((z1-z0-.4)//3))):
                    for k in range(n): zb.element('okno_sasiad', u0, a+d*(L/2+(k-(n-1)/2)*3.2)+m*.01, z0+1.0+pt*3, kat, 'umowne', G)
        if 'kalenica' not in b: zb.wielokat(u0, p, z1, b['dach'], G, 'pomiar', skala=maty[b['dach']].get('skala', (2, 2)))
    # --- drzewa i krzewy z NMPT, gatunek z barwy korony
    d, x0, y0, c = nmpt; E, N = np.meshgrid(x0+np.arange(d.shape[1])*c, y0+np.arange(d.shape[0])*c); w = gaussian_filter(d-odczyt(nmt, E, N), 1.2); f = lambda g: shapely.contains_xy(g, E.ravel(), N.ravel()).reshape(E.shape); bud = f(unary_union(list(obr.values())+list(sas.values())).buffer(1.4)); G = 'otoczenie_zielen'
    bz = O.get('bez_zieleni', {}); nie = f(unary_union([Polygon(q) for q in bz.get('obrysy', [])]+[shapely.Point(*q).buffer(1.3) for q in bz.get('punkty', [])])); bud |= nie
    popr = {(a, b): t for a, b, t in O.get('gatunki', [])}; bliski = lambda e, n, r: next((t for (a, b), t in popr.items() if np.hypot(a-e, b-n) < r), None)
    for k, (e, n, t) in enumerate(zip(*(a[(w == maximum_filter(w, 9)) & (w > 3.2) & ~bud] for a in (E, N, w)))):
        g = bliski(e, n, 2.2) or _gatunek(_barwa(ort, e, n)); t = min(float(t), 20.); _drzewo(zb, u0, (e, n), float(h(e, n)), k*47 % 360, 'pomiar', t, min(max(t*(.19 if g == 'swierk' else .27), 1.3), 3.9), g, k)
    w = gaussian_filter(d-odczyt(nmt, E, N), .6); pas = f(unary_union([tw.buffer(.3)]+[p for p in sas.values()]).union(unary_union(list(obr.values())).buffer(.55))) | nie
    for k, (e, n, t) in enumerate(zip(*(a[(w == maximum_filter(w, 3)) & (w > .6) & (w <= 3.2) & ~pas] for a in (E, N, w)))):
        g = _gatunek(_barwa(ort, e, n, .6)); t = float(t)*1.15; r = min(max(t*.5, .45), 1.1); g = {'rude': 'zolty'}.get(g, g); zb.element('krzak', u0, (e, n), float(h(e, n))-.05, k*67 % 360, 'pomiar', G, **_krzak(t, r), kol=g, ziarno=k % 2)
    rng = np.random.default_rng(11)                                    # drzewa poza zmierzonym obszarem: umowne tło
    for k in range(120): a = rng.uniform(0, 2*math.pi); q = np.array([math.cos(a), math.sin(a)]); q /= max(abs(q[0])/120, abs(q[1])/60); q *= 1+rng.uniform(6, 75)/np.hypot(*q); t = float(rng.uniform(7, 16)); _drzewo(zb, u0, q, H0-1.2, float(rng.integers(360)), 'umowne', t, t*.27, ('zielen', 'oliwka', 'zielen', 'jasna', 'swierk')[k % 5], k)
    # --- samochody, ogrodzenia, drobne elementy, dachy
    G = 'otoczenie_wyposazenie'
    for e, n, az, kol, typ in O['samochody']:
        if typ == 'hatch': typ = ('hatch', 'sedan', 'kompakt', 'hatch', 'sedan')[int(abs(e*7.3+n*3.1)) % 5]      # rodzaj nadwozia umowny
        if OBSZAR.contains(shapely.Point(e, n)): zb.element('samochod', u0, (e, n), float(h(e, n)), 180-az, 'zdjecia', G, kol=kol, typ=typ)
    for q in O['ploty']:
        l = LineString(q['linia']); dl = 5.0 if q['typ'] == 'pilkochwyt' else 2.5
        for a, b in zip(l.coords[:-1], l.coords[1:]):
            a, b = np.array(a), np.array(b); L = np.hypot(*(b-a)); n = max(1, round(L/dl))
            if 'przesla' in q:                                          # zmierzone przęsła: skrajne w ramie, środkowe na lince
                w = np.array(q['przesla'], float); w *= L/w.sum(); s0 = np.cumsum(w)-w/2; prz = (b-a)/L; kat = math.degrees(math.atan2(prz[1], prz[0]))
                for i, (c, l) in enumerate(zip(s0, w)): p = a+prz*c; zb.element('ogrodzenie', u0, p, float(h(*p)), kat, 'pomiar', G, L=round(float(l), 2), h=q['h'], typ=q['typ'], koniec=i == len(w)-1, rama=i in (0, len(w)-1))
                continue
            for i in range(n):
                p = a+(b-a)*(i+.5)/n; prz = (b-a)/L; kat = math.degrees(math.atan2(prz[1], prz[0]))
                if OBSZAR.contains(shapely.Point(*p)) and not szk.contains(shapely.Point(*p)): zb.element('ogrodzenie', u0, p, float(h(*p)), kat, 'zdjecia', G, skala=(L/n/dl, 1, 1), L=dl, h=q['h'], typ=q['typ'], koniec=i == n-1)
    for q in O.get('murki', []):
        for a, b in zip(q['linia'][:-1], q['linia'][1:]): a, b = np.array(a, float), np.array(b, float); L = float(np.hypot(*(b-a))); zb.element('murek', u0, (a+b)/2, q['z'][0], math.degrees(math.atan2(*(b-a)[::-1])), 'pomiar', G, skala=(L+q['w'], q['z'][1]-q['z'][0], q['w']))
    for q in O['zywoploty']:
        a, b = np.array(q['linia'], float); L = float(np.hypot(*(b-a))); n = max(1, round(L/6)); kat = math.degrees(math.atan2(*(b-a)[::-1]))
        for i in range(n): p = a+(b-a)*(i+.5)/n; zb.element('zywoplot', u0, p, float(h(*p))-.05, kat, 'pomiar', G, skala=(L/n/6, q['h'], q['w']), L=6., h=1., w=1., ziarno=i % 2)
    for q in O['elementy']:
        k = {a: b for a, b in q.items() if a not in ('typ', 'p', 'az', 'rodzaj', 'z')}; k.update({'typ': q['rodzaj']} if 'rodzaj' in q else {}); sk = _krzak(k.pop('h'), k.pop('r')) if q['typ'] == 'krzak' else {}
        zb.element(q['typ'], u0, q['p'], q['z'] if 'z' in q else float(h(*q['p'])), 180-q['az'], 'zdjecia', 'otoczenie_zielen' if q['typ'] == 'krzak' else G, **sk, **k)
    for q in O['dachy']:
        k = {a: b for a, b in q.items() if a not in ('typ', 'p', 'z', 'kat')}; e, n = q['p']
        if 'linia' in k: s = [(round(a-e, 2), round(b-n, 2)) for a, b in k['linia']]; k['linia'] = tuple(s); L = np.array(LineString(q['linia']).segmentize(1.).coords)
        else: L = np.array([(e+a, n+b) for a in (-1.5, 0, 1.5) for b in (-1.5, 0, 1.5)])
        zb.element(q['typ'], u0, (e, n), q.get('z') or round(float(np.quantile(odczyt(nmpt, L[:, 0], L[:, 1]), .15)), 2), q.get('kat', 0), 'zdjecia', 'dachy', **k)
    return cz, cienie(nmt, nmpt)
