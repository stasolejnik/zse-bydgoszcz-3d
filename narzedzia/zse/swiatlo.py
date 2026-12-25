"""Światło modelu: przygotowanie sceny dla programu sciezki.cpp, uruchomienie go, odszumienie i zapis plików model/swiatlo_*.webp.
Punkty liczenia: teksele ścian (UV2), teksele terenu oraz siatki punktów w salach i na zewnątrz (światło dla wyposażenia)."""
import hashlib, json, math, os, shutil, subprocess, sys, tempfile, time
import numpy as np, shapely
from PIL import Image
from scipy.ndimage import distance_transform_edt
from .rdzen import H0
from .scena import Scena, siatka_elementu, obrot, LISCIE
from .siatka import PALETA, ATLAS, POLE, Y_POL
from .szyldy import SZYLDY
from . import tekstury, niebo

SZER = 2048; TW, TH = 2048, 1024                                             # szerokość atlasu ścian, wymiary mapy terenu
def gestosc(p): return 2. if p.grupa.startswith('otoczenie') or 'dach' in p.mat else 6.      # teksele na metr

# ---------------------------------------------------------------- lampy: strumień w tysiącach lumenów i barwa
CIEPLA, NEUTRALNA, LED, ZIMNA = (1., .74, .46), (1., .88, .73), (1., .93, .84), (.95, .97, 1.)
LAMPY = {'raster': (3.4, NEUTRALNA), 'raster_poprzeczne': (3.4, NEUTRALNA), 'led60': (3.8, LED), 'kaseton_raster': (3.2, NEUTRALNA), 'swietlowka': (3.2, NEUTRALNA), 'liniowe': (3.2, LED), 'kule': (2.8, CIEPLA), 'kule_biale': (3., CIEPLA), 'oczka': (.8, CIEPLA), 'plafon': (1.6, CIEPLA), 'arena': (26., ZIMNA), 'naswietlacz': (11., NEUTRALNA),
         'lampa_hali': (17., ZIMNA), 'kinkiet': (.7, CIEPLA), 'kinkiet_muszla': (1.7, CIEPLA), 'oprawa_elewacyjna': (1.4, CIEPLA), 'latarnia': (5., CIEPLA), 'latarnia_stozek': (7., CIEPLA), 'latarnia_ulica': (17., CIEPLA), 'naswietlacz_para': (9., NEUTRALNA), 'daszek_wejscia': (4.8, CIEPLA)}
KLUCZE = {'latarnia': ('#f3f1ea|0.35|0|0.35', '#e9e7df|0.4|0|0.3', '#eceadd|0.3|0|0.9'), 'naswietlacz_para': ('#c9ccc9|0.25',), 'kinkiet': ('#ffeeb0|0.5|0|0.9', '#f7f1e3|0.5|0|0.85')}
BEZ_CIENIA = {'lampa', 'lampa_hali', 'kinkiet', 'oprawa_elewacyjna', 'latarnia', 'naswietlacz_para', 'ryba'}
STALE = ('korytarz', 'hol', 'klatka', 'hala_kor', 'internat_hol', 'internat_kor', 'wiatrolap', 'izba')      # tu lampy palą się cały dzień, podobnie w salach bez okien

def grupy_lamp(zb):
    """sale, w których lampy palą się przez cały dzień"""
    okna = {o['k'].wl.id for cz in zb.czesci.values() for o in cz.okna if o.get('k') is not None and hasattr(o['k'].wl, 'id')} | {c['r'].id for cz in zb.czesci.values() for o in cz.okna for c in o.get('czesci', [])}; return {r['id'] for r in zb.pomieszczenia if r['styl'].startswith(STALE) or r['id'] not in okna}

# ---------------------------------------------------------------- punkty
def atlas(zb):
    """rozkład płatów w mapie światła; zwraca współrzędne UV2 oraz teksele z położeniem"""
    R = []
    for p in zb.platy: g = gestosc(p); m = p.st.max(0); R.append((max(2, math.ceil(m[0]*g)), max(2, math.ceil(m[1]*g)), m))
    x = y = wys = 0; poz = {}
    for i in sorted(range(len(R)), key=lambda i: -R[i][1]):
        w, h, _ = R[i]; w, h = w+4+w % 2, h+4+h % 2                                # dwa teksele marginesu z każdej strony i parzyste położenie: pomniejszona mapa nie miesza sąsiadów
        if w > SZER: raise RuntimeError('płat szerszy niż atlas')
        if x+w > SZER: x = 0; y += wys; wys = 0
        poz[i] = (x+2, y+2); x += w; wys = max(wys, h)
    H = 256*math.ceil((y+wys)/256); P = []; X = []; Y = []; I = []; uv2 = {}
    for i, p in enumerate(zb.platy):
        w, h, m = R[i]; a, b = poz[i]; m = np.maximum(m, 1e-3); s, t = np.meshgrid((np.arange(w)+.5)/w*m[0], (np.arange(h)+.5)/h*m[1]); s, t = s.ravel(), t.ravel(); px, py = np.meshgrid(a+np.arange(w), b+np.arange(h)); px, py = px.ravel(), py.ravel()
        if p.poly is not None and p.poly.area < .97*m[0]*m[1]:
            q = shapely.contains_xy(p.poly, s, t)
            if q.any(): s, t, px, py = s[q], t[q], px[q], py[q]
        P.append(np.hstack([p.o+s[:, None]*p.S+t[:, None]*p.T, np.tile(np.concatenate([p.n, p.S*m[0]/w, p.T*m[1]/h]), (len(s), 1))])); X.append(px); Y.append(py); I.append(np.full(len(s), i)); uv2[i] = np.stack([(a+p.st[:, 0]/m[0]*w)/SZER, (b+p.st[:, 1]/m[1]*h)/H], 1)
    return dict(P=np.vstack(P).astype(np.float32), X=np.concatenate(X), Y=np.concatenate(Y), I=np.concatenate(I), H=H, uv2=uv2, pola=[(poz[i][0]-2, poz[i][1]-2, R[i][0]+4+R[i][0] % 2, R[i][1]+4+R[i][1] % 2) for i in range(len(R))])

def punkty_terenu(teren):
    """teksele mapy terenu: rzut z góry na nawierzchnie; narożnik mapy to otwarte pole dla terenu poza zmierzonym obszarem"""
    from embreex import rtcore_scene as rs
    from embreex.mesh_construction import TriangleMesh
    V = np.concatenate([q['p'][q['t']] for q in teren if not q.get('kraw') and not q.get('dal')]).astype(np.float32); sc = rs.EmbreeScene(); TriangleMesh(sc, V)      # noqa: F841
    E, N = np.meshgrid(-120+(np.arange(TW)+.5)*240/TW, 60-(np.arange(TH)+.5)*120/TH); O = np.stack([E.ravel(), np.full(E.size, 60.), -N.ravel()], 1).astype(np.float32); r = sc.run(O, np.tile(np.float32([0, -1, 0]), (len(O), 1)), output=1); t = r['primID'] >= 0; Y = 60-r['tfar']; T = V[np.maximum(r['primID'], 0)]; n = np.cross(T[:, 1]-T[:, 0], T[:, 2]-T[:, 0]); n /= np.maximum(np.linalg.norm(n, axis=1), 1e-9)[:, None]; n *= np.sign(n[:, 1:2]+1e-9)
    P = np.hstack([np.stack([O[:, 0], Y, O[:, 2]], 1), n, np.tile([240/TW, 0, 0, 0, 0, 120/TH], (len(O), 1))]); x, y = np.meshgrid(np.arange(TW), np.arange(TH)); x, y = x.ravel(), y.ravel(); rog = (x < 12) & (y < 12); P[rog] = [-175, -.6, 0, 0, 1, 0, 1, 0, 0, 0, 0, 1]; t |= rog; wys = np.where(t, Y, np.nan).reshape(TH, TW); return P[t].astype(np.float32), x[t], y[t], wys

def sondy(zb, wys):
    """siatki punktów: po jednej na salę (w jej osiach) i jedna na zewnątrz; ułożone w bryle SX x SZ x warstwy"""
    B = []
    for r in zb.pomieszczenia:
        ob = np.array(r['obrys'], float)*[1, -1]; d = np.roll(ob, -1, 0)-ob; k = np.argmax(np.hypot(*d.T)); c, s = d[k]/np.hypot(*d[k]); X = ob @ [c, s]; Z = ob @ [-s, c]; y0, y1 = r['z0']-H0, r['z1']-H0; L = (np.ptp(X), y1-y0, np.ptp(Z)); n = [int(np.clip(math.ceil(L[0]/1.05), 2, 40)), int(np.clip(math.ceil(L[1]/1.15), 3, 14)), int(np.clip(math.ceil(L[2]/1.05), 2, 40))]
        B.append(dict(id=r['id'], o=(X.min(), y0, Z.min()), L=L, c=c, s=s, n=n, pl=shapely.Polygon(ob).buffer(0)))
    zew = dict(id='', o=(-120., 0., -60.), L=(240., 1., 120.), c=1., s=0., n=[64, 6, 32], pl=None); B = [zew]+B; S = 64; kol = sorted(range(len(B)), key=lambda i: (-B[i]['n'][1], -B[i]['n'][2])); x = z = wz = y = wy = 0
    for i in kol:
        n = B[i]['n']; wy = wy or n[1]
        if x+n[0] > S: x = 0; z += wz; wz = 0
        if z+n[2] > S: y += wy; wy = n[1]; x = z = wz = 0
        B[i]['a'] = (x, y, z); x += n[0]; wz = max(wz, n[2])
    W = (S, y+wy, S); P = []; A = []; G = []
    for i, b in enumerate(B):
        n = b['n']; j, k, l = np.meshgrid(*(np.arange(q) for q in n), indexing='ij'); j, k, l = j.ravel(), k.ravel(), l.ravel(); u = [(q+.5)/m for q, m in zip((j, k, l), n)]; X, Z = b['o'][0]+u[0]*b['L'][0], b['o'][2]+u[2]*b['L'][2]
        if i: x, zz, Y = X*b['c']-Z*b['s'], X*b['s']+Z*b['c'], b['o'][1]+u[1]*b['L'][1]; w = shapely.contains_xy(b['pl'], x, zz)
        else: x, zz = X, Z; h = np.nan_to_num(wys, nan=np.nanmedian(wys))[np.clip(((zz+60)/120*TH).astype(int), 0, TH-1), np.clip(((x+120)/240*TW).astype(int), 0, TW-1)]; Y = h+np.array(PIETRA)[k]; w = np.ones(len(x), bool)
        P.append(np.stack([x, Y, zz], 1)); A.append(np.stack([b['a'][0]+j, b['a'][1]+k, b['a'][2]+l], 1)); G.append(np.stack([np.full(len(j), i), w], 1))
    return dict(B=B, W=W, P=np.vstack(P).astype(np.float32), A=np.vstack(A), G=np.vstack(G))
PIETRA = (.5, 1.8, 4., 8., 13., 20.)                                         # wysokości punktów nad terenem

# ---------------------------------------------------------------- scena
def _maska(n, m):
    """tekstura materiału, rodzaj powierzchni, krycie, odwrócenie obrazu i część światła rozpraszana na drugą stronę"""
    if n == '_tkanina': return np.asarray(PALETA.obrazy()[0].convert('RGB')), 2, 1., 0, .3
    if n == '_paleta': return np.asarray(PALETA.obrazy()[0].convert('RGB')), 0, 1., 0
    if n == '_szyldy': return np.asarray(SZYLDY.im.convert('RGB')), 0, 1., 0
    if n == '_liscie': return np.asarray(LISCIE.convert('RGBA')), 1, 1.25, 0
    if n == '_siatka': return np.asarray(tekstury.siatka_drutowa().convert('RGBA')), 1, 1., 0
    if n == '_firana': return np.full((1, 1, 3), 238, np.uint8), 2, .50, 0
    if n == '_siatka_okno': return np.full((1, 1, 3), 240, np.uint8), 2, .25, 0
    if n.startswith('_'): return np.full((1, 1, 3), 40, np.uint8), 0, 1., 0
    return np.asarray(tekstury.tekstura(n, m[n])), 0, 1., 1
def _sala(zb):
    """funkcja (x, y, z) -> numer sali (0 = na zewnątrz)"""
    P = [shapely.Polygon(np.array(r['obrys'], float)*[1, -1]).buffer(.02) for r in zb.pomieszczenia]; T = shapely.STRtree(P); Z = [(r['z0']-H0, r['z1']-H0) for r in zb.pomieszczenia]
    def sala(x, y, z): p = shapely.Point(x, z); q = [i for i in T.query(p) if Z[i][0]-.4 < y < Z[i][1]+.1 and P[i].contains(p)]; return max(q, key=lambda i: Z[i][0])+1 if q else 0
    return sala
def sale_platow(zb):
    sala = _sala(zb); W = np.zeros(len(zb.platy), np.int32); we = _wewn(zb)
    for i, p in enumerate(zb.platy):
        if we[i]: P = p.pkt()[p.tri]; k = np.argmax(np.linalg.norm(np.cross(P[:, 1]-P[:, 0], P[:, 2]-P[:, 0]), axis=1)); W[i] = sala(*(P[k].mean(0)+np.asarray(p.n)*.12))
    return W

def _poza_sala(zb, A, sale):
    """teksele wystające poza swoją salę, w mur albo na zewnątrz; ościeża, które całe leżą w murze, się nie liczą"""
    pok = sale[A['I']]; X = A['P'][:, 0]+A['P'][:, 3]*.05; Z = A['P'][:, 2]+A['P'][:, 5]*.05; z = np.zeros(len(pok), bool)
    for i, r in enumerate(zb.pomieszczenia):
        q = np.flatnonzero(pok == i+1)
        if len(q): w = shapely.contains_xy(shapely.Polygon(np.array(r['obrys'], float)*[1, -1]).buffer(.03), X[q], Z[q]); j = A['I'][q]-A['I'][q].min(); z[q] = ~w & ((np.bincount(j, w)/np.maximum(np.bincount(j), 1))[j] > .3)
    return z

def scena(zb, teren, maty, kat, A, sale, elementy):
    """pliki wejściowe programu; sale: numer sali każdego płatu, elementy: wynik funkcji strony"""
    LU = []; PO = []; V = []; UV = []; NN = []; M = []; nazwy = {}; mi = lambda n: nazwy.setdefault(n, len(nazwy)); LT = []; LM = []; ZEW = []; stale = grupy_lamp(zb); moc = {r.id: r.dane.get('lampy_moc', 1) for cz in zb.czesci.values() for r in cz.pokoje}; g = np.random.default_rng(3)
    def dodaj(P, U, N, m, lm=None, pok=0): LU.append(np.full((len(P), 6), -1, np.float32) if lm is None else lm.reshape(-1, 6).astype(np.float32)); PO.append(np.full(len(P), pok, np.int32)); V.append(P.astype(np.float32)); UV.append(U.astype(np.float32)); NN.append(N.astype(np.float32)); M.append(np.full(len(P), mi(m)))
    for i, p in enumerate(zb.platy): P = p.pkt()[p.tri]; dodaj(P, p.uv[p.tri], np.broadcast_to(p.n, (len(P), 3)), p.mat, A['uv2'][i][p.tri]*[SZER, A['H']], sale[i])
    for q in teren:
        P = q['p'][q['t']]; n = np.cross(P[:, 1]-P[:, 0], P[:, 2]-P[:, 0]); n /= np.maximum(np.linalg.norm(n, axis=1), 1e-12)[:, None]; dodaj(P, q['uv'][q['t']]*[1, -1], n, q['mat'], q['uv2'][q['t']]*[TW, TH]+[0, A['H']])
    for e, (pok, _, _) in zip(zb.elementy, elementy):
        _, s = siatka_elementu(e); R = obrot(e['kat']); sk = e.get('skala'); nazwa = e['par'].get('typ', 'raster') if e['typ'] == 'lampa' else e['typ']; nazwa = f"{nazwa}_{e['par'].get('typ')}" if f"{nazwa}_{e['par'].get('typ')}" in LAMPY else nazwa
        for m in s.cz:
            if m in ('szklo', 'woda'): continue
            P, N, U, T = s.tablice(m); T = T[np.sort(np.unique(np.sort(T, 1), axis=0, return_index=True)[1])] if m == 'liscie' else T; P = (P*sk if sk else P) @ R.T+e['poz']; Q = P[T]; n = np.cross(Q[:, 1]-Q[:, 0], Q[:, 2]-Q[:, 0]); ln = np.linalg.norm(n, axis=1); n /= np.maximum(ln, 1e-12)[:, None]; n *= np.where((n*(N[T].mean(1) @ R.T)).sum(1) < 0, -1, 1)[:, None]
            if m == 'paleta': k = np.round((U[T][:, 0]*ATLAS-[POLE/2, Y_POL+POLE/2])/POLE).astype(int); k = k[:, 1]*(ATLAS//POLE)+k[:, 0]
            if m == 'paleta' and nazwa in LAMPY:
                ok = {PALETA.pola[c] for c in KLUCZE.get(e['typ'], ('lampa',)) if c in PALETA.pola}; w = np.isin(k, list(ok)) & (ln > 1e-9)
                if w.any():
                    F, bar = LAMPY[nazwa]; q = Q[w]; f = np.cross(q[:, 1]-q[:, 0], q[:, 2]-q[:, 0]); zle = (f*n[w]).sum(1) < 0; q[zle] = q[zle][:, ::-1]; A = ln[w]/2; mm = (n[w]*A[:, None]).sum(0); kula = np.linalg.norm(mm) < .6*A.sum(); F *= moc.get(e['pok'], 1)*g.uniform(.92, 1.06); bar = np.array(bar)*[1, g.uniform(.97, 1.03), g.uniform(.94, 1.06)]
                    LM.append([*((q.mean(1)*A[:, None]).sum(0)/A.sum()), *(mm/max(np.linalg.norm(mm), 1e-9)), A.sum(), *(bar*F/(math.pi*A.sum())), 0 if e['pok'] in stale else 1, sum(len(x) for x in LT), len(q), float(kula)]); LT.append(q)
                    if not pok: ZEW.append([*(round(float(x), 2) for x in LM[-1][:3]), round(F/6.28, 3)])
            tk = np.isin(k, [i for c, i in PALETA.pola.items() if PALETA.opis(c)[1] > .8 and abs(PALETA.opis(c)[2]-.1) < .03]) if m == 'paleta' and e['typ'] == 'zaslona' else np.zeros(len(Q), bool)
            if e['typ'] not in BEZ_CIENIA:
                for w, b in ((~tk, '_'+m), (tk, '_tkanina')):
                    if w.any(): dodaj(Q[w], U[T][w], n[w], b, None, pok)
    tex = []; opis = []; poz = 0; typy = {}
    for n in nazwy:
        a, typ, alfa, odwr, *prz = _maska(n, maty); b = a.tobytes(); b += b'\0'*(-len(b) % 64); opis.append([typ, a.shape[1], a.shape[0], a.shape[2], poz//64, alfa, odwr, *(prz or [.5])]); typy[nazwy[n]] = typ; tex.append(b); poz += len(b)
    V, UV, NN, M = np.concatenate(V), np.concatenate(UV), np.concatenate(NN), np.concatenate(M); p = np.array([typy[i] for i in range(len(typy))])[M] > 0; o = np.concatenate([np.flatnonzero(~p), np.flatnonzero(p)])
    z = lambda n, a, t=np.float32: np.ascontiguousarray(a, t).tofile(f'{kat}/{n}'); z('tri.f32', V[o]); z('uv.f32', UV[o]); z('nor.f32', NN[o]); z('mat.i32', M[o], np.int32); z('lm.f32', np.concatenate(LU)[o]); z('pok.i32', np.concatenate(PO)[o], np.int32); z('maty.f32', np.array(opis)); open(f'{kat}/tex.u8', 'wb').write(b''.join(tex)); z('lampy_tri.f32', np.concatenate(LT)); z('lampy.f32', np.array(LM))
    N = []; S = []
    for h in niebo.PORY: a, s, e, _ = niebo.mapa(h); N.append(a); S.append([*s, *e])
    N = np.stack(N, 2); z('niebo.f32', N); z('slonca.f32', np.array(S)); z('wymiary.i32', [int((~p).sum()), N.shape[2], N.shape[0], N.shape[1]], np.int32); print(f'  scena światła: {len(V)} trójkątów, {len(LM)} lamp ({sum(1 for q in LM if q[10] == 0)} stale)'); return ZEW

def program():
    """buduje sciezki.cpp, gdy zmieniło się źródło"""
    zr = os.path.join(os.path.dirname(__file__), 'sciezki.cpp'); k = os.path.join(tempfile.gettempdir(), 'zse-sciezki-'+hashlib.sha256(open(zr, 'rb').read()).hexdigest()[:12])
    if not os.path.exists(k): subprocess.run(['g++', '-O3', '-march=native', '-ffast-math', '-std=c++17', zr, '-lembree4', '-lpthread', '-o', k+'.tmp'], check=True); os.replace(k+'.tmp', k)
    return k

def wynik(pam, K):
    """wynik drugiego przebiegu; pominięte w nim punkty, w części zakryte, mają wartości z pierwszego"""
    r = lambda n, *w: np.fromfile(f'{pam}/{n}.f32', np.float32).reshape(*w); W = r('wynik2', -1, K, 3); Z = r('zle2', -1); m = Z > .3; W[m] = r('wynik1', -1, K, 3)[m]; return dict(W=W, Z=Z, SW=r('sondy_w2', -1, K, 3, 4), SZ=r('sondy_zle2', -1))

def licz(zb, teren, maty, prob=int(os.environ.get('ZSE_PROB', 512))):
    """liczy światło w dwóch przebiegach; wynik (surowy) trafia do pamięci podręcznej, więc ponowny eksport bez zmian w geometrii go nie powtarza"""
    A = atlas(zb); PT, tx, ty, wys = punkty_terenu(teren); S = sondy(zb, wys); sale = sale_platow(zb); K = len(niebo.PORY)+2; kat = tempfile.mkdtemp(prefix='zse-swiatlo-')
    try:
        lat = scena(zb, teren, maty, kat, A, sale, strony(zb, grupy_lamp(zb))); np.vstack([A['P'], PT]).tofile(kat+'/punkty.f32'); S['P'].tofile(kat+'/sondy.f32'); np.concatenate([np.where(_poza_sala(zb, A, sale), -2, sale[A['I']]), np.full(len(PT), -1)]).astype(np.int32).tofile(kat+'/punkty_pok.i32'); S['G'][:, 0].astype(np.int32).tofile(kat+'/sondy_pok.i32'); h = hashlib.sha256(open(program(), 'rb').read()+str(prob).encode())
        for n in sorted(os.listdir(kat)): h.update(open(f'{kat}/{n}', 'rb').read())
        pam = os.path.join(os.environ.get('ZSE_PAMIEC', os.path.join(tempfile.gettempdir(), 'zse-pamiec')), h.hexdigest()[:16]); baza = dict(A=A, S=S, n=len(A['P']), tx=tx, ty=ty, wys=wys, pam=pam, latarnie=lat); r = lambda n, *w: np.fromfile(f'{pam}/{n}.f32', np.float32).reshape(*w)
        def przebieg(nr, p, ps):
            if os.path.exists(f'{pam}/gotowe{nr}'): return
            print(f'  światło, przebieg {nr}: {len(A["P"])} tekseli ścian ({SZER}x{A["H"]}), {len(PT)} terenu, {len(S["P"])} sond, {p} prób', flush=True); os.makedirs(pam, exist_ok=True); subprocess.run([program(), kat, str(p), str(ps), '7' if nr == 1 else '5', str(nr)], check=True)
            for n in ('wynik', 'zle', 'sondy_w', 'sondy_zle'): shutil.move(f'{kat}/{n}.f32', f'{pam}/{n}{nr}.f32')
            open(f'{pam}/gotowe{nr}', 'w').close()
        przebieg(1, max(48, prob//5), 48)
        if not os.path.exists(pam+'/gotowe2'):                               # wynik pierwszego przebiegu, odszumiony, jako mapa dla drugiego
            M = np.zeros((A['H']+TH, SZER, 32), np.float16)
            for k, E in enumerate(mapy(dict(baza, W=r('wynik1', -1, K, 3), Z=r('zle1', -1)), zb, wzm=False)): M[..., k*3:k*3+3] = np.minimum(E, 6e4)
            M.tofile(kat+'/mapa1.f16'); np.array([SZER, A['H']+TH, len(zb.pomieszczenia)], np.int32).tofile(kat+'/mapa_wym.i32'); shutil.copy(pam+'/zle1.f32', kat+'/zle1.f32'); del M
        przebieg(2, prob, prob*4); return dict(baza, **wynik(pam, K))
    finally: shutil.rmtree(kat, ignore_errors=True)

# ---------------------------------------------------------------- odszumienie i zapis
WNETRZE = 2.6                                                                # wzmocnienie światła dziennego we wnętrzach: ekran nie odda różnicy między słońcem a cieniem sali
PROGI = ((.008, 60.), (.0015, 6.))                                            # najmniejsza rozróżniana i największa wartość (klx): pory dnia, lampy
def zakoduj(E, g): return np.log2(np.maximum(E, 0)/g[0]+1)/math.log2(g[1]/g[0]+1)
def _odszum(I):
    try: from pyoidn import Device, Filter, OIDN_FILTER_TYPE_RT_LIGHTMAP, OIDN_IMAGE_COLOR, OIDN_IMAGE_OUTPUT, OIDN_FORMAT_FLOAT3
    except ImportError as e: print('  UWAGA: światło bez odszumienia, brakuje pyoidn:', e); return I
    a = np.ascontiguousarray(I, np.float32); b = np.zeros_like(a)
    with Device() as d:
        d.commit()
        with Filter(d, OIDN_FILTER_TYPE_RT_LIGHTMAP) as f: f.set_image(OIDN_IMAGE_COLOR, a, OIDN_FORMAT_FLOAT3); f.set_image(OIDN_IMAGE_OUTPUT, b, OIDN_FORMAT_FLOAT3); f.commit(); f.execute()
        if d.get_error(): raise RuntimeError(d.get_error())
    return b
def _najblizszy(m): return distance_transform_edt(~m, return_distances=False, return_indices=True)
def _wypelnienie(A, zle, ok):
    """dla każdego teksela atlasu numer punktu, z którego bierze światło: własny, a gdy leży w murze albo na marginesie, najbliższy dobry z tego samego płatu"""
    H = A['H']; nr = np.full((H, SZER), -1, np.int64); nr[A['Y'], A['X']] = np.arange(len(A['X'])); W = np.zeros((H, SZER), np.int64); od = np.searchsorted(A['I'], np.arange(len(A['pola'])+1))
    for i, (x, y, w, h) in enumerate(A['pola']):
        q = nr[y:y+h, x:x+w]; m = (q >= 0) & ok[np.maximum(q, 0)]
        if not m.any(): m = (q >= 0) & (zle[np.maximum(q, 0)] < .92)           # wąskie ościeże w połowie zakryte ramą okna
        if not m.any(): m = q == od[i]+np.argmin(zle[od[i]:od[i+1]])
        W[y:y+h, x:x+w] = q if m.all() else q[tuple(_najblizszy(m))]
    return W

def _wewn(zb): return np.array([not (p.grupa.endswith('_bryla') or p.grupa.startswith(('otoczenie', 'dachy'))) for p in zb.platy])
def mapy(R, zb, odszum=True, wzm=True):
    """obrazy natężenia (H+TH, SZER, 3) dla każdej pory i obu grup lamp: atlas ścian, pod nim teren"""
    A, n = R['A'], R['n']; ok = R['Z'] < .22; ia = _wypelnienie(A, R['Z'][:n], ok[:n]); mt = np.zeros((TH, TW), bool); mt[R['ty'][ok[n:]], R['tx'][ok[n:]]] = True; it = _najblizszy(mt)
    we = _wewn(zb)[A['I']]; K = R['W'].shape[1]; sa = (A['Y'][ia], A['X'][ia])
    for k in range(K):
        w = R['W'][:n, k]/(1-.95*np.minimum(R['Z'][:n], .92))[:, None]; w[we] *= WNETRZE if wzm and k < K-2 else 1; t = np.zeros((TH, TW, 3), np.float32); t[R['ty'], R['tx']] = R['W'][n:, k]; a, t = w[ia], t[tuple(it)]
        if odszum: a, t = _odszum(a)[sa], _odszum(t)[tuple(it)]                   # marginesy jeszcze raz, już z gładkich wartości
        yield np.vstack([a, t])

def sondy_wynik(R):
    """światło w siatkach punktów: barwa (średnie natężenie) i kierunek; punkty w murach i meblach przejmują wartość najbliższego dobrego"""
    from scipy.spatial import cKDTree
    S = R['S']; G = S['G']; SW = R['SW'].copy(); K = SW.shape[1]; ok = (G[:, 1] > 0) & (R['SZ'] < .25)
    for i in range(len(S['B'])):
        q = np.flatnonzero(G[:, 0] == i); d = q[ok[q]]; z = q[~ok[q]]
        if not len(d): d = q[np.argsort(R['SZ'][q])[:1]]; z = np.setdiff1d(q, d)
        if len(z): SW[z] = SW[d[cKDTree(S['P'][d]).query(S['P'][z])[1]]]
        if i: SW[q, :K-2] *= WNETRZE
    A0 = SW[..., 0]; lum = np.array([.2126, .7152, .0722], np.float32); L = np.maximum(A0 @ lum, 1e-9); A1 = np.einsum('ikcj,c->ikj', SW[..., 1:], lum)/(2*L[..., None]); l = np.linalg.norm(A1, axis=2, keepdims=True); A1 *= np.minimum(1, .98/np.maximum(l, 1e-9)); return A0, A1

def _webp(im, plik, **k): Image.fromarray(im).save(plik, 'WEBP', method=6, **k); return os.path.getsize(plik)
SLONCE = np.array([-.4, 1, .7])/math.hypot(.4, 1, .7)                         # w swiatlo.png: południowy zachód, 51° nad horyzontem
def dla_silnikow(R, zb, E, plik):
    """jedna mapa z wypalonym słońcem (sRGB, biel = 1,8); wnętrza i elewacje mają osobną skalę, bo zwykły obraz nie zmieści różnicy między nimi"""
    A = R['A']; P, N = A['P'][:, :3], A['P'][:, 3:6]; ks = N @ SLONCE; q = np.flatnonzero(ks > .02); sc = Scena(zb, pomin=('ryba', 'skrzydlo', 'tiul', 'ogrodzenie', 'siatka_okienna')); g = np.random.default_rng(7); w = np.zeros(len(P), np.float32)
    for _ in range(4): w[q] += (sc.traf(P[q]+N[q]*.015, SLONCE+g.normal(0, .014, (len(q), 3)))[0] < 0)/4
    we = _wewn(zb)[A['I']]; I = np.zeros((A['H'], SZER, 3), np.float32); I[A['Y'], A['X']] = (w*ks)[:, None]*[1.5, 1.42, 1.27]; m = np.zeros(I.shape[:2], bool); m[A['Y'], A['X']] = True; W = np.zeros(I.shape[:2], bool); W[A['Y'], A['X']] = we; f = tuple(_najblizszy(m)); I, W = I[f], W[f]
    I += E[:A['H']]*np.where(W, .42, .035)[..., None]; L = np.clip(I/1.8, 0, 1); Image.fromarray((np.where(L <= .0031308, L*12.92, 1.055*L**(1/2.4)-.055)*255+.5).astype(np.uint8)).save(plik, optimize=True)

def zapisz(R, zb, wyj, wezly, q=int(os.environ.get('ZSE_JAKOSC_MAP', 90)), odszum=True):
    """model/swiatlo_0…7.webp (pory dnia), swiatlo_l0/l1.webp (lampy), sondy.webp, swiatlo.json oraz swiatlo.png dla silników gier. wezly: kolejno numer węzła GLB i trzy liczby z funkcji strony"""
    K = R['W'].shape[1]; pl = []; suma = 0; jeden = 0
    for k, E in enumerate(mapy(R, zb, odszum)):
        n = f'swiatlo_{k}' if k < K-2 else f'swiatlo_l{k-K+2}'; g = PROGI[k >= K-2]
        if k in (4, K-2): jeden = jeden+E
        for kon, e in (('', E), ('m', E.reshape(E.shape[0]//2, 2, SZER//2, 2, 3).mean((1, 3)))): suma += _webp((np.clip(zakoduj(e, g), 0, 1)*255+.5).astype(np.uint8), f'{wyj}/{n}{kon}.webp', quality=q); pl.append(n+kon+'.webp')      # m: połowa rozmiaru, dla telefonów
    dla_silnikow(R, zb, jeden, wyj+'/swiatlo.png'); A0, A1 = sondy_wynik(R); S = R['S']; W = S['W']; N = W[0]*W[1]*W[2]; Z = np.zeros((K, N, 3), np.uint8); D = np.full((K, N, 3), 128, np.uint8); j = S['A'][:, 0]+W[0]*(S['A'][:, 1]+W[1]*S['A'][:, 2])
    for k in range(K): Z[k, j] = np.clip(zakoduj(A0[:, k], PROGI[k >= K-2]), 0, 1)*255+.5; D[k, j] = np.clip(A1[:, k]*.5+.5, 0, 1)*255+.5
    szer = 1024; h = math.ceil(N/szer); im = np.zeros((2*K*h, szer, 3), np.uint8)
    for k in range(K): im[k*h:(k+1)*h].reshape(-1, 3)[:N] = Z[k]; im[(K+k)*h:(K+k+1)*h].reshape(-1, 3)[:N] = D[k]
    suma += _webp(im, wyj+'/sondy.webp', lossless=True); r = lambda *a: [round(float(x), 3) for x in a]
    sale = [dict(o=r(*b['o']), l=r(*b['L']), c=round(float(b['c']), 5), s=round(float(b['s']), 5), a=[int(x) for x in b['a']], n=b['n']) for b in S['B']]
    json.dump(dict(latarnie=R.get('latarnie', []), pory=niebo.PORY, niebo=[r(*niebo.mapa(h)[3]) for h in niebo.PORY], widok=widocznosc(zb, R['wys']), wys=R['A']['H'], teren=TH, progi=PROGI, W=W, wiersze=h, sale=sale, wezly=wezly), open(wyj+'/swiatlo.json', 'w'), separators=(',', ':')); print(f'  światło: {suma/1e6:.1f} MB w {len(pl)+3} plikach'); return pl+['sondy.webp', 'swiatlo.json', 'swiatlo.png']

def strony(zb, stale):
    """dla każdego elementu: numer sali po stronie przodu, po stronie tyłu (0 = na zewnątrz) i rodzaj lampy (1 stała, 2 wieczorna)"""
    sala = _sala(zb); nr = {r['id']: i+1 for i, r in enumerate(zb.pomieszczenia)}; W = []; na = {'okno', 'oscieznica', 'skrzydlo', 'parapet', 'krata_okienna', 'siatka_okienna'}
    for e in zb.elementy:
        a = b = nr.get(e['pok'], 0); p = e['poz']; l = 0 if e['typ'] not in ('lampa', 'lampa_hali', 'kinkiet', 'oprawa_elewacyjna', 'latarnia', 'daszek_wejscia', 'naswietlacz_para') else 1 if e['pok'] in stale else 2
        if e['typ'] in na or not a:
            c, s = math.sin(e['kat']), math.cos(e['kat']); h = p[1]+min(1., e['par'].get('h', 1.)/2); g = max(e['par'].get('gl', .2), .2)
            if e['typ'] in ('okno', 'oscieznica', 'skrzydlo'):
                szukaj = lambda *L: [next((w for w in (sala(p[0]+c*z*d, h, p[2]+s*z*d) for d in L) if w), 0) for z in (1, -1)]; a, b = szukaj(g+.12, g+.3, .5)
                if not (a or b or e['par'].get('slepe')): a, b = szukaj(.65, .85, 1.05)      # grubszy mur
            elif not a: a = b = sala(p[0]+c*.1, p[1]+.2, p[2]+s*.1)
        W.append((int(a), int(b), l))
    return W

# ---------------------------------------------------------------- co widać z której sali
KRATA = (24, 12, 10.)                                                        # patrzący na zewnątrz: kratki 10 m; cele na zewnątrz: 3 x 2 pola po 80 x 60 m
def widocznosc(zb, wys, prob=900):
    """dla każdej sali i każdej kratki na zewnątrz: które sale i pola otoczenia można z niej zobaczyć (drzwi, szyby i meble nie zasłaniają). Zapis: bity w napisach szesnastkowych"""
    from embreex import rtcore_scene as rs
    from embreex.mesh_construction import TriangleMesh
    sc = rs.EmbreeScene(); TriangleMesh(sc, np.concatenate([p.pkt()[p.tri] for p in zb.platy]).astype(np.float32)); g = np.random.default_rng(5); n = len(zb.pomieszczenia); P = []      # noqa: F841
    for r in zb.pomieszczenia: pl = shapely.Polygon(np.array(r['obrys'], float)*[1, -1]).buffer(-.06); x0, z0, x1, z1 = pl.bounds; q = g.uniform((x0, z0), (x1, z1), (60000, 2)); q = q[shapely.contains_xy(pl, *q.T)][:prob]; q = np.resize(q, (prob, 2)); P.append(np.stack([q[:, 0], g.uniform(r['z0']-H0+.05, r['z1']-H0-.05, prob), q[:, 1]], 1))
    kx, kz, b = KRATA; h = np.nan_to_num(wys, nan=np.nanmedian(wys)); ter = lambda q: h[np.clip(((q[:, 1]+60)/120*TH).astype(int), 0, TH-1), np.clip(((q[:, 0]+120)/240*TW).astype(int), 0, TW-1)]; Z = []; C = []
    for j in range(kz):
        for i in range(kx): q = g.uniform((-120+i*b, -60+j*b), (-110+i*b, -50+j*b), (prob, 2)); Z.append(np.stack([q[:, 0], ter(q)+g.uniform(.4, 2.6, prob), q[:, 1]], 1))
    for j in range(2):
        for i in range(3): q = g.uniform((-120+80*i, -60+60*j), (-40+80*i, 60*j), (prob, 2)); C.append(np.stack([q[:, 0], ter(q)+g.uniform(.1, 9, prob), q[:, 1]], 1))
    cel = np.stack(P+C); W = []
    for i, a in enumerate(P+Z):
        ok = np.zeros(len(cel), bool); od = np.stack([a[g.permutation(prob)] for _ in cel]); D = cel-od; L = np.maximum(np.linalg.norm(D, axis=2), .05); r = sc.run(od.reshape(-1, 3).astype(np.float32), (D/L[..., None]).reshape(-1, 3).astype(np.float32), dists=(L-.02).ravel().astype(np.float32), query='OCCLUDED').reshape(len(cel), prob); ok = (r < 0).any(1) if r.dtype != bool else (~r).any(1)
        if i < n: ok[i] = True
        W.append(ok)
    W = np.array(W); W[:n, :n] |= W[:n, :n].T; b = np.packbits(W, axis=1, bitorder='little'); return [x.tobytes().hex() for x in b]
