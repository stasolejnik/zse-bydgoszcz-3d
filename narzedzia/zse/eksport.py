"""Eksport modelu: model/zse.glb (silniki gier i przeglądarka), model/kolizje.glb, model/swiatlo.png, model/sale.json."""
import hashlib, io, json, os, sys, math, time
import numpy as np, shapely
from PIL import Image
from shapely.geometry import Polygon, MultiPolygon, Point, box
from shapely.ops import unary_union
from scipy.ndimage import distance_transform_edt, maximum_filter, gaussian_filter
from .rdzen import wczytaj, sciezka, Uklad, triangulacja, H0
from .model import zbuduj, GOTOWE
from .scena import Scena, siatka_elementu, obrot
from .siatka import PALETA
from .szyldy import SZYLDY
from .glb import GLB
from . import tekstury

GEST = 5.0; SZER = 2048
def jpg(im, q=86): b = io.BytesIO(); im.convert('RGB').save(b, 'JPEG', quality=q); return b.getvalue()
def png(im): b = io.BytesIO(); im.save(b, 'PNG', optimize=True); return b.getvalue()

# ---------------------------------------------------------------- otoczenie
def raster(plik):
    with open(plik) as f: L = f.read().split('\n')
    n = 0; h = {}
    while L[n] and L[n].split()[0].lower() in ('ncols', 'nrows', 'xllcorner', 'yllcorner', 'xllcenter', 'yllcenter', 'cellsize', 'dx', 'dy', 'nodata_value'): a = L[n].split(); h[a[0].lower()] = float(a[1]); n += 1
    d = np.array(' '.join(L[n:]).split(), float).reshape(int(h['nrows']), int(h['ncols'])); c = h.get('cellsize', h.get('dx')); d[d < 0] = np.median(d[d > 0])
    pol = 0 if 'xllcenter' in h else c/2; return d[::-1], h.get('xllcorner', h.get('xllcenter'))+pol-434780, h.get('yllcorner', h.get('yllcenter'))+pol-584660, c
def odczyt(r, e, n):
    d, x0, y0, c = r; x = np.clip((np.asarray(e)-x0)/c, 0, d.shape[1]-1.001); y = np.clip((np.asarray(n)-y0)/c, 0, d.shape[0]-1.001); i, j = x.astype(int), y.astype(int); u, v = x-i, y-j
    return d[j, i]*(1-u)*(1-v)+d[j, i+1]*u*(1-v)+d[j+1, i]*(1-u)*v+d[j+1, i+1]*u*v
def otoczenie(zb, zrodla):
    """teren z NMT z wyciętymi budynkami, drzewa z LiDAR, bryły internatu i hali z obrysów EGiB"""
    u0 = Uklad((0, 0), (1, 0)); obr = {b['kod']: Polygon(b['obrys_EN_m']) for b in wczytaj('dane', 'zrodla', 'budynki_egib.json')['budynki']}
    nmt, nmpt = raster(zrodla+'/05_dane/nmt_2024.asc'), raster(zrodla+'/05_dane/nmpt_2024.asc'); szk = unary_union([unary_union([obr[k].buffer(.06, join_style=2) for k in GOTOWE]).buffer(-.26, join_style=2)]+[Polygon(cz.u.en(np.array([(a, b), (c, b), (c, d), (a, d)], float))) for cz in zb.czesci.values() for a, b, c, d in cz.wytnij]); P = []; T = []; ile = 0
    for i in range(-120, 120, 2):
        for j in range(-60, 60, 2):
            q = box(i, j, i+2, j+2)
            if szk.contains(q): continue
            q = q.difference(szk) if szk.intersects(q) else q
            for g in getattr(q, 'geoms', [q]):
                if g.geom_type != 'Polygon' or g.area < 1e-3: continue
                p, t = triangulacja(g); P.append(p); T.append(t+ile); ile += len(p)
    P = np.vstack(P); T = np.vstack(T); teren = (np.stack([P[:, 0], odczyt(nmt, P[:, 0], P[:, 1])-H0-.02, -P[:, 1]], 1), np.stack([(P[:, 0]+120)/240, (60-P[:, 1])/120], 1), T)
    for k in [k for k in 'EFG' if k not in GOTOWE]:
        d = wczytaj('dane', 'uklad.json')['czesci'][k]; c = np.array(obr[k].exterior.coords)
        if obr[k].exterior.is_ccw: c = c[::-1]
        for a, b in zip(c[:-1], c[1:]): zb.sciana(u0, a, b, d['grunt']-1.5, d['dach'], 'elewacja', k+'_bryla', 'pomiar')
        zb.wielokat(u0, obr[k], d['dach'], 'papa', k+'_bryla', 'pomiar', skala=(2, 2))
    d, x0, y0, c = nmpt; E, N = np.meshgrid(x0+np.arange(d.shape[1])*c, y0+np.arange(d.shape[0])*c); w = gaussian_filter(d-odczyt(nmt, E, N), 1.2); bud = unary_union(list(obr.values())).buffer(1.6)
    szczyt = (w == maximum_filter(w, 9)) & (w > 3.2) & ~shapely.contains_xy(bud, E.ravel(), N.ravel()).reshape(E.shape)
    for k, (e, n, h) in enumerate(zip(E[szczyt], N[szczyt], w[szczyt])):
        h = round(float(h)*2)/2; zb.element('drzewo', u0, (e, n), float(odczyt(nmt, e, n)), k*47 % 360, 'pomiar', 'otoczenie', h=min(h, 20.), r=round(min(max(h*.2, 1.2), 2.6), 1), typ='swierk' if e > 60 else 'lisciaste', ziarno=k % 4)
    return teren

# ---------------------------------------------------------------- światło
def swiatlo(zb, prob=48):
    R = []
    for p in zb.platy: m = p.st.max(0); R.append((max(2, math.ceil(m[0]*GEST)), max(2, math.ceil(m[1]*GEST)), m))
    x = y = wys = 0; poz = {}
    for i in sorted(range(len(R)), key=lambda i: -R[i][1]):
        w, h, _ = R[i]
        if x+w+2 > SZER: x = 0; y += wys; wys = 0
        poz[i] = (x+1, y+1); x += w+2; wys = max(wys, h+2)
    H = 2**math.ceil(math.log2(y+wys)); O = []; N = []; X = []; Y = []; uv2 = {}
    for i, p in enumerate(zb.platy):
        w, h, m = R[i]; a, b = poz[i]; m = np.maximum(m, 1e-3); s, t = np.meshgrid((np.arange(w)+.5)/w*m[0], (np.arange(h)+.5)/h*m[1]); s, t = s.ravel(), t.ravel(); px, py = np.meshgrid(a+np.arange(w), b+np.arange(h)); px, py = px.ravel(), py.ravel()
        if p.poly is not None and p.poly.area < .97*m[0]*m[1]:
            q = shapely.contains_xy(p.poly, s, t)
            if q.any(): s, t, px, py = s[q], t[q], px[q], py[q]
        O.append(p.o+s[:, None]*p.S+t[:, None]*p.T); N.append(np.tile(p.n, (len(s), 1))); X.append(px); Y.append(py); uv2[i] = np.stack([(a+p.st[:, 0]/m[0]*w)/SZER, (b+p.st[:, 1]/m[1]*h)/H], 1)
    O, N, X, Y = np.vstack(O), np.vstack(N), np.concatenate(X), np.concatenate(Y); sc = Scena(zb, pomin=('ryba', 'skrzydlo', 'tiul')); rng = np.random.default_rng(7); I = np.zeros(len(O))
    a = np.where(np.abs(N[:, 1:2]) < .9, [[0, 1., 0]], [[1., 0, 0]]); e1 = np.cross(a, N); e1 /= np.linalg.norm(e1, axis=1)[:, None]; e2 = np.cross(N, e1)
    for k in range(prob):
        r, f = (k+rng.random(len(O)))/prob, (k*.61803+rng.random(len(O))*.15)*2*np.pi; q = np.sqrt(r); D = e1*(q*np.cos(f))[:, None]+e2*(q*np.sin(f))[:, None]+N*np.sqrt(1-r)[:, None]; id_, t, _, _ = sc.traf(O+N*.012, D); tr = id_ >= 0
        I += np.where(tr, .38+.62*np.clip(t/2.6, 0, 1)**.6, np.where(D[:, 1] > 0, 1.12, .8))
    I = I/prob*(1+.04*N[:, 1]+.05*N[:, 2]-.03*np.abs(N[:, 0])); A = np.zeros((H, SZER), np.float32); M = np.zeros((H, SZER), bool); A[Y, X] = I; M[Y, X] = True; ix = distance_transform_edt(~M, return_distances=False, return_indices=True); A = A[tuple(ix)]
    L = np.clip(A/1.2, 0, 1); S = np.where(L <= .0031308, L*12.92, 1.055*L**(1/2.4)-.055); print('  światło', len(O), 'tekseli', SZER, H); return Image.fromarray((S*255).round().astype(np.uint8)), uv2

# ---------------------------------------------------------------- zapis
BEZ_KOLIZJI = {'skrzydlo', 'oscieznica', 'lampa', 'parapet', 'krzeslo', 'kosz', 'portal', 'zaslona', 'ryba', 'grzejnik', 'mata', 'wycieraczka', 'szyld', 'okablowanie', 'tiul', 'porecz_scienna', 'skrzydlo_przesuwne', 'kinkiet', 'daszek_wejscia'}
def pudla(zb):
    """uproszczone kolizje mebli: obrócone prostopadłościany"""
    V = []; T = []; rzut = []; F = np.array([(0, 1, 3), (0, 3, 2), (4, 6, 7), (4, 7, 5), (0, 4, 5), (0, 5, 1), (2, 3, 7), (2, 7, 6), (0, 2, 6), (0, 6, 4), (1, 5, 7), (1, 7, 3)])
    for e in zb.elementy:
        if e['typ'] in BEZ_KOLIZJI: continue
        s = siatka_elementu(e)[1]; P = np.vstack([s.tablice(m)[0] for m in s.cz]); a, b = P.min(0), P.max(0); R = obrot(e['kat'])
        if e['typ'] == 'oczko_wodne': a[1], b[1] = 0, 1.1
        if e['typ'] == 'drzewo': a[0], a[2], b[0], b[2] = -.2, -.2, .2, .2
        if e['typ'] == 'balustrada' and e['par'].get('dh'):
            p, _, _, t = s.tablice('paleta'); V.append(p @ R.T+e['poz']); T.append(t+sum(len(v) for v in V[:-1])); continue
        dno = e['poz'][1]+a[1]; pod = max([q['z0']-H0 for q in zb.pomieszczenia if q['id'] == e['pok']] or [dno]) if e['typ'] != 'okno' else dno
        if e['typ'] != 'okno' and (dno-pod > 1.3 or e['poz'][1]+b[1]-pod < .35): continue
        q = np.array([(x, y, z) for x in (a[0], b[0]) for y in (a[1], b[1]) for z in (a[2], b[2])]) @ R.T+e['poz']; T.append(F+sum(len(v) for v in V)); V.append(q); rzut.append((q[:, 1].min(), q[:, 1].max(), MultiPolygon([Polygon(q[[0, 1, 5, 4]][:, [0, 2]])]) if False else Polygon(q[[0, 1, 5, 4]][:, [0, 2]]).buffer(0)))
    return np.vstack(V), np.vstack(T), rzut

def wersja(kat):
    """Skróty i rozmiary plików modelu. Strona dokleja skróty do adresów, więc przeglądarka nie łączy starych plików z nowymi."""
    W = {n: [hashlib.sha256(open(f'{kat}/{n}', 'rb').read()).hexdigest()[:8], os.path.getsize(f'{kat}/{n}')] for n in ('zse.glb', 'kolizje.glb', 'swiatlo.png', 'sale.json')}
    with open(kat+'/wersja.json', 'w') as f: json.dump(W, f)


def eksport(zrodla, wyj):
    t0 = time.time(); os.makedirs(wyj, exist_ok=True); zb = zbuduj(); teren = otoczenie(zb, zrodla); lm, uv2 = swiatlo(zb); lm.save(wyj+'/swiatlo.png', optimize=True); maty = wczytaj('dane', 'style.json')['materialy']; g = GLB('ZSE 3D')
    def pbr(tex, r=.8, **k): return dict(pbrMetallicRoughness=dict(baseColorTexture=dict(index=tex), metallicFactor=0, roughnessFactor=r), **k)
    def mat(n): return g.material(n, **pbr(g.tekstura(n, jpg(Image.fromarray(tekstury.tekstura(n, maty[n]))), 'image/jpeg'), .35 if n.startswith(('pcv', 'lastryko', 'plytki', 'pan', 'park')) else .85))
    for e in zb.elementy: siatka_elementu(e)                       # wypełnia atlasy palety i szyldów
    kol, mr, em = PALETA.obrazy(); szk = dict(pbrMetallicRoughness=dict(baseColorFactor=[.72, .84, .88, .16], metallicFactor=0, roughnessFactor=.08), alphaMode='BLEND', doubleSided=True)
    M = dict(paleta=g.material('paleta', pbrMetallicRoughness=dict(baseColorTexture=dict(index=g.tekstura('paleta', png(kol), 'image/png', False)), metallicRoughnessTexture=dict(index=g.tekstura('paleta_mr', png(mr), 'image/png', False))), emissiveTexture=dict(index=g.tekstura('paleta_em', png(em), 'image/png', False)), emissiveFactor=[1, 1, 1]),
             szyldy=g.material('szyldy', **pbr(g.tekstura('szyldy', jpg(SZYLDY.im, 90), 'image/jpeg', False), .6)), szklo=g.material('szklo', **szk), szklo_slepe=g.material('szklo_slepe', pbrMetallicRoughness=dict(baseColorFactor=[.12, .16, .19, 1], metallicFactor=0, roughnessFactor=.15)),
             firana=g.material('firana', pbrMetallicRoughness=dict(baseColorFactor=[.93, .93, .91, .58], metallicFactor=0, roughnessFactor=.95), alphaMode='BLEND', doubleSided=True),
             woda=g.material('woda', pbrMetallicRoughness=dict(baseColorFactor=[.1, .27, .25, .5], metallicFactor=0, roughnessFactor=.05), alphaMode='BLEND'))
    kor = g.wezel('ZSE'); W = {}
    def wezel(G, w):
        if G not in W: W[G] = g.wezel(G, kor)
        if (G, w) not in W: W[(G, w)] = g.wezel(f'{G}_{w}', W[G], extras=dict(warstwa=w))
        return W[(G, w)]
    P, U, T = teren; n = np.zeros_like(P); f = np.cross(P[T[:, 1]]-P[T[:, 0]], P[T[:, 2]]-P[T[:, 0]]); T = np.where(f[:, 1:2] < 0, T[:, ::-1], T); f *= np.sign(f[:, 1:2])
    for k in range(3): np.add.at(n, T[:, k], f)
    n[np.linalg.norm(n, axis=1) < 1e-9] = (0, 1, 0); n /= np.linalg.norm(n, axis=1)[:, None]; ort = Image.open(zrodla+'/02_mapy/ortofoto_HR.jpg').resize((2048, 1024), Image.LANCZOS); g.wezel('teren', wezel('otoczenie', 'pomiar'), g.siatka('teren', [dict(p=P, n=n, uv=U, t=T, mat=g.material('teren', **pbr(g.tekstura('orto', jpg(ort, 82), 'image/jpeg', False), 1.)))]))
    gr = {}
    for i, p in enumerate(zb.platy): gr.setdefault((p.grupa, p.warstwa), {}).setdefault(p.mat, []).append((i, p))
    for (G, w), mm in gr.items():
        cz = []
        for m, L in mm.items():
            o = np.cumsum([0]+[len(p.st) for _, p in L]); cz.append(dict(p=np.vstack([p.pkt() for _, p in L]), n=np.vstack([np.tile(p.n, (len(p.st), 1)) for _, p in L]), uv=np.vstack([p.uv for _, p in L])*[1, -1], uv2=np.vstack([uv2[i] for i, _ in L]), t=np.vstack([p.tri+a for (_, p), a in zip(L, o)]), mat=mat(m)))
        g.wezel(f'{G}_{w}_architektura', wezel(G, w), g.siatka(f'{G}_{w}', cz))
    S = {}
    for e in zb.elementy:
        k, s = siatka_elementu(e)
        if k not in S: S[k] = g.siatka(e['typ'], [dict(p=a, n=b, uv=c, t=t, mat=M[m]) for m in s.cz for a, b, c, t in [s.tablice(m)]])
        g.wezel(e.get('nazwa') or e['typ'], wezel(e['grupa'], e['warstwa']), S[k], e['poz'], e['kat'], e.get('extras'))
    print('  zse.glb', round(g.zapisz(wyj+'/zse.glb')/1e6, 1), 'MB')
    V, F, rzut = pudla(zb); K = [(P, T), (V, F)]+[(p.pkt(), p.tri) for p in zb.platy if p.kolizja]+[(np.asarray(q), np.array([(0, 1, 2), (0, 2, 3)])) for q in zb.kolizje]; o = np.cumsum([0]+[len(a) for a, _ in K]); h = GLB('ZSE 3D'); PK = np.vstack([a for a, _ in K]); h.wezel('kolizje', None, h.siatka('kolizje', [dict(p=PK, n=np.tile((0, 1, 0), (len(PK), 1)), uv=np.zeros((len(PK), 2)), t=np.vstack([t+b for (_, t), b in zip(K, o)]), mat=h.material('kolizje'))])); print('  kolizje.glb', round(h.zapisz(wyj+'/kolizje.glb')/1e6, 1), 'MB')
    sale = []
    for r in zb.pomieszczenia:
        ob = np.array(r['obrys']); y = r['z0']-H0; pl = Polygon(np.stack([ob[:, 0], -ob[:, 1]], 1)).buffer(0); prz = unary_union([q for a, b, q in rzut if b > y+.2 and a < y+1.7 and q.intersects(pl)]+[pl.exterior]); x0, y0, x1, y1 = pl.bounds; X, Y = np.meshgrid(np.linspace(x0, x1, 30), np.linspace(y0, y1, 30)); q = shapely.contains_xy(pl, X.ravel(), Y.ravel()); pt = np.stack([X.ravel()[q], Y.ravel()[q]], 1); c = pt[np.argmax(shapely.distance(shapely.points(pt), prz))] if not r['start'] else (r['start'][0], r['start'][2])
        sale.append(dict(id=r['id'], nazwa=r['nazwa'], grupa=r['grupa'], warstwa=r['warstwa'], zrodla=r['zrodla'], y=round(y, 2), y1=round(r['z1']-H0, 2), obrys=[[round(a, 2), round(b, 2)] for a, b in pl.exterior.coords[:-1]], start=[round(float(c[0]), 2), round(float(c[1]), 2)], **({'ys': r['start'][1]} if r['start'] else {})))
    json.dump(sale, open(wyj+'/sale.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':')); wersja(wyj); print('  razem', round(time.time()-t0), 's')

if __name__ == '__main__': eksport(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else sciezka('model'))
