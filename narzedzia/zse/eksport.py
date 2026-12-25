"""Eksport modelu: model/zse.glb (silniki gier i przeglądarka), model/kolizje.glb, model/swiatlo* i model/sondy.webp, model/sale.json."""
import hashlib, io, json, os, sys, time
import numpy as np, shapely
from PIL import Image
from shapely.geometry import Polygon
from shapely.ops import unary_union
from .rdzen import wczytaj, sciezka, H0
from .model import zbuduj
from .otoczenie import otoczenie
from .scena import siatka_elementu, obrot, LISCIE
from .siatka import PALETA
from .elementy import OKNA
from .szyldy import SZYLDY
from .glb import GLB
from . import tekstury, swiatlo

def jpg(im, q=86): b = io.BytesIO(); im.convert('RGB').save(b, 'JPEG', quality=q); return b.getvalue()
def jpg_szary(im, q=88): b = io.BytesIO(); im.convert('L').save(b, 'JPEG', quality=q); return b.getvalue()
def png(im): b = io.BytesIO(); im.save(b, 'PNG', optimize=True); return b.getvalue()

# ---------------------------------------------------------------- zapis
BEZ_KOLIZJI = {'skrzydlo', 'oscieznica', 'lampa', 'parapet', 'krzeslo', 'kosz', 'portal', 'zaslona', 'ryba', 'grzejnik', 'mata', 'wycieraczka', 'szyld', 'okablowanie', 'tiul', 'porecz_scienna', 'skrzydlo_przesuwne', 'kinkiet', 'daszek_wejscia', 'maszty', 'krzak', 'okno_sasiad', 'kanal_dach', 'wiazar', 'stezenie', 'zebra_stropu', 'nagrzewnica', 'tablica_kosz', 'kolka_gim', 'tasma_ostrzegawcza', 'siatka_okienna', 'naswietlacz_para', 'schodki', 'litery', 'krata_okienna', 'rura_spustowa', 'maszt_antenowy', 'zegar_led', 'zegar_brazowy', 'boazeria', 'ekran_zwiniety', 'plansza_nauka', 'doniczka', 'szklo_lab', 'komputer_blat', 'choragiewka', 'wiertarka_stolowa', 'imadlo', 'kuweta', 'kaseta_przycisk', 'gablota_wiszaca', 'lacznik_poreczy'}
def pola_okna(e):
    """przeszklenie z drzwiami: kolizje tylko tam, gdzie nie ma skrzydeł"""
    o = OKNA.get(e['par'].get('uklad'), {}) if e['typ'] == 'okno' else {}
    if 'puste' not in o: return None
    w, h = e['par']['w'], e['par']['h']; g = o['g']; k = np.cumsum([0]+o['k'])/sum(o['k'])*(w-g)+g/2-w/2; r = [0]+[z-e['par']['z0'] for z in o['zh']]+[h]
    return [((k[i], r[j], -.07), (k[i+1], r[j+1], 0)) for i in range(len(k)-1) for j in range(len(r)-1) if (i, j) not in o['puste']]
def pudla(zb):
    """uproszczone kolizje mebli: obrócone prostopadłościany"""
    V = []; T = []; rzut = []; F = np.array([(0, 1, 3), (0, 3, 2), (4, 6, 7), (4, 7, 5), (0, 4, 5), (0, 5, 1), (2, 3, 7), (2, 7, 6), (0, 2, 6), (0, 6, 4), (1, 5, 7), (1, 7, 3)])
    for e in zb.elementy:
        if e['typ'] in BEZ_KOLIZJI: continue
        s = siatka_elementu(e)[1]; P = np.vstack([s.tablice(m)[0] for m in s.cz]); a, b = P.min(0), P.max(0); R = obrot(e['kat'])
        if e.get('skala'): a, b = a*e['skala'], b*e['skala']
        if e['typ'] == 'oczko_wodne': a[:], b[:] = (.10, 0, -2.17), (1.56, 1.1, 2.17)      # bez pasa pod biegiem schodów
        if e['typ'] == 'slup_okragly': r = e['par'].get('r', .2); a[0], a[2], b[0], b[2] = -r, -r, r, r
        if e['typ'] == 'drzewo': a[0], a[2], b[0], b[2] = -.2, -.2, .2, .2
        if e['typ'] == 'balustrada' and e['par'].get('dh'):
            L, dh = e['par']['L'], e['par']['dh']; V.append(np.array([(x, dh*x/L+y, z) for x in (0, L) for y in (0, 1.05) for z in (-.04, .04)]) @ R.T+e['poz']); T.append(F+sum(len(v) for v in V[:-1])); continue
        dno = e['poz'][1]+a[1]; pod = max([q['z0']-H0 for q in zb.pomieszczenia if q['id'] == e['pok']] or [dno]) if e['typ'] != 'okno' else dno
        if e['typ'] != 'okno' and (dno-pod > 1.3 or e['poz'][1]+b[1]-pod < .35): continue
        for a, b in pola_okna(e) or [(a, b)]: q = np.array([(x, y, z) for x in (a[0], b[0]) for y in (a[1], b[1]) for z in (a[2], b[2])]) @ R.T+e['poz']; T.append(F+sum(len(v) for v in V)); V.append(q); rzut.append((q[:, 1].min(), q[:, 1].max(), Polygon(q[[0, 1, 5, 4]][:, [0, 2]]).buffer(0)))
    return np.vstack(V), np.vstack(T), rzut

def wersja(kat, pliki):
    """Skróty i rozmiary plików modelu. Strona dokleja skróty do adresów, więc przeglądarka nie łączy starych plików z nowymi."""
    W = {n: [hashlib.sha256(open(f'{kat}/{n}', 'rb').read()).hexdigest()[:8], os.path.getsize(f'{kat}/{n}')] for n in ('zse.glb', 'kolizje.glb', 'sale.json', *pliki)}
    with open(kat+'/wersja.json', 'w') as f: json.dump(W, f)


def eksport(zrodla, wyj):
    t0 = time.time(); os.makedirs(wyj, exist_ok=True); zb = zbuduj(); teren, cien = otoczenie(zb, zrodla); maty = wczytaj('dane', 'style.json')['materialy']; g = GLB('ZSE 3D')
    for e in zb.elementy: siatka_elementu(e)                       # wypełnia atlasy palety i szyldów
    sw = swiatlo.licz(zb, teren, maty); uv2 = sw['A']['uv2']; strony = swiatlo.strony(zb, swiatlo.grupy_lamp(zb)); wezly = []
    def pbr(tex, r=.8, **k): return dict(pbrMetallicRoughness=dict(baseColorTexture=dict(index=tex), metallicFactor=0, roughnessFactor=r), **k)
    def mat(n): return g.material(n, **pbr(g.tekstura(n, jpg(Image.fromarray(tekstury.tekstura(n, maty[n]))), 'image/jpeg'), .35 if n.startswith(('pcv', 'lastryko', 'plytki', 'pan', 'park', 'boisko')) else .85))
    kol, mr, em = PALETA.obrazy(); szk = dict(pbrMetallicRoughness=dict(baseColorFactor=[.72, .84, .88, .16], metallicFactor=0, roughnessFactor=.08), alphaMode='BLEND', doubleSided=True)
    M = dict(paleta=g.material('paleta', pbrMetallicRoughness=dict(baseColorTexture=dict(index=g.tekstura('paleta', png(kol), 'image/png', False)), metallicRoughnessTexture=dict(index=g.tekstura('paleta_mr', png(mr), 'image/png', False))), emissiveTexture=dict(index=g.tekstura('paleta_em', png(em), 'image/png', False)), emissiveFactor=[1, 1, 1]),
             szyldy=g.material('szyldy', **pbr(g.tekstura('szyldy', jpg(SZYLDY.im, 90), 'image/jpeg', False), .6)), szklo=g.material('szklo', **szk), szklo_slepe=g.material('szklo_slepe', pbrMetallicRoughness=dict(baseColorFactor=[.12, .16, .19, 1], metallicFactor=0, roughnessFactor=.15)),
             firana=g.material('firana', pbrMetallicRoughness=dict(baseColorTexture=dict(index=g.tekstura('firana', png(tekstury.haft()), 'image/png')), metallicFactor=0, roughnessFactor=.95), alphaMode='BLEND', doubleSided=True),
             siatka_okno=g.material('siatka_okno', pbrMetallicRoughness=dict(baseColorFactor=[.95, .95, .92, .22], metallicFactor=0, roughnessFactor=.95), alphaMode='BLEND', doubleSided=True),
             siatka=g.material('siatka', pbrMetallicRoughness=dict(baseColorTexture=dict(index=g.tekstura('siatka', png(tekstury.siatka_drutowa()), 'image/png')), metallicFactor=0, roughnessFactor=.6), alphaMode='BLEND', doubleSided=True),
             liscie=g.material('liscie', pbrMetallicRoughness=dict(baseColorTexture=dict(index=g.tekstura('liscie', png(LISCIE), 'image/png', False)), metallicFactor=0, roughnessFactor=.9), alphaMode='MASK', alphaCutoff=.45),
             woda=g.material('woda', pbrMetallicRoughness=dict(baseColorFactor=[.1, .27, .25, .5], metallicFactor=0, roughnessFactor=.05), alphaMode='BLEND'))
    kor = g.wezel('ZSE'); W = {}
    def wezel(G, w):
        if G not in W: W[G] = g.wezel(G, kor)
        if (G, w) not in W: W[(G, w)] = g.wezel(f'{G}_{w}', W[G], extras=dict(warstwa=w))
        return W[(G, w)]
    maska = g.tekstura('teren_cienie', jpg_szary(cien), 'image/jpeg', False); cz = []
    for q in teren:
        P, T = q['p'], q['t']; n = np.zeros_like(P); f = np.cross(P[T[:, 1]]-P[T[:, 0]], P[T[:, 2]]-P[T[:, 0]])
        for k in range(3): np.add.at(n, T[:, k], f)
        n[np.linalg.norm(n, axis=1) < 1e-9] = (0, 1, 0); n /= np.linalg.norm(n, axis=1)[:, None]; n = q.get('n', n); m = q['mat']; tx = g.tekstura(m, jpg(Image.fromarray(tekstury.tekstura(m, maty[m]))), 'image/jpeg', not m.startswith('boisko'))
        cz.append(dict(p=P, n=n, uv=q['uv'], uv2=q['uv2'], c=q['c'], t=T, mat=g.material(m if m.startswith('teren') else 'teren_'+m, **pbr(tx, 1.), occlusionTexture=dict(index=maska, texCoord=1))))
    g.wezel('teren', wezel('otoczenie', 'pomiar'), g.siatka('teren', cz))
    gr = {}
    for i, p in enumerate(zb.platy): gr.setdefault((p.grupa, p.warstwa), {}).setdefault(p.mat, []).append((i, p))
    for (G, w), mm in gr.items():
        cz = []
        for m, L in mm.items():
            o = np.cumsum([0]+[len(p.st) for _, p in L]); cz.append(dict(p=np.vstack([p.pkt() for _, p in L]), n=np.vstack([np.tile(p.n, (len(p.st), 1)) for _, p in L]), uv=np.vstack([p.uv for _, p in L])*[1, -1], uv2=np.vstack([uv2[i] for i, _ in L]), t=np.vstack([p.tri+a for (_, p), a in zip(L, o)]), mat=mat(m)))
        g.wezel(f'{G}_{w}_architektura', wezel(G, w), g.siatka(f'{G}_{w}', cz))
    S = {}
    for e, str_ in zip(zb.elementy, strony):
        k, s = siatka_elementu(e)
        if k not in S: S[k] = g.siatka(e['typ'], [dict(p=a, n=b, uv=c, t=t, mat=M[m], c=None if s.barwy(m) is None else np.round(np.clip(s.barwy(m), 0, 1)*255)) for m in s.cz for a, b, c, t in [s.tablice(m)]])
        w = g.wezel(e.get('nazwa') or e['typ'], wezel(e['grupa'], e['warstwa']), S[k], e['poz'], e['kat'], e.get('extras'), e.get('skala')); wezly += [w, *str_]
        r = (e.get('extras') or {}).get('ruch')
        if r:                                                          # ryby krążą także w silnikach gier (animacja o okresie obiegu)
            t = np.linspace(0, r['okres'], 33); f = (t/r['okres']+r['faza'])*2*np.pi*r['zwrot']; y = np.unwrap(np.arctan2(-r['a']*np.sin(f)*r['zwrot'], r['b']*np.cos(f)*r['zwrot']))
            g.animacja((e.get('nazwa') or e['typ']).replace('|', '_'), w, t, e['poz']+np.stack([r['a']*np.cos(f), 0*f, r['b']*np.sin(f)], 1), np.stack([0*y, np.sin(y/2), 0*y, np.cos(y/2)], 1))
    pliki = swiatlo.zapisz(sw, zb, wyj, wezly)
    print('  zse.glb', round(g.zapisz(wyj+'/zse.glb')/1e6, 1), 'MB')
    V, F, rzut = pudla(zb); K = [(q['p'], q['t']) for q in teren if not q.get('kraw')]+[(V, F)]+[(p.pkt(), p.tri) for p in zb.platy if p.kolizja]+[(np.asarray(q), np.array([(0, 1, 2), (0, 2, 3)])) for q in zb.kolizje]; o = np.cumsum([0]+[len(a) for a, _ in K]); h = GLB('ZSE 3D'); PK = np.vstack([a for a, _ in K]); h.wezel('kolizje', None, h.siatka('kolizje', [dict(p=PK, n=np.tile((0, 1, 0), (len(PK), 1)), uv=np.zeros((len(PK), 2)), t=np.vstack([t+b for (_, t), b in zip(K, o)]), mat=h.material('kolizje'))])); print('  kolizje.glb', round(h.zapisz(wyj+'/kolizje.glb')/1e6, 1), 'MB')
    sale = []
    for r in zb.pomieszczenia:
        ob = np.array(r['obrys']); y = r['z0']-H0; pl = Polygon(np.stack([ob[:, 0], -ob[:, 1]], 1)).buffer(0); prz = unary_union([q for a, b, q in rzut if b > y+.2 and a < y+1.7 and q.intersects(pl)]+[pl.exterior]); x0, y0, x1, y1 = pl.bounds; X, Y = np.meshgrid(np.linspace(x0, x1, 30), np.linspace(y0, y1, 30)); q = shapely.contains_xy(pl, X.ravel(), Y.ravel()); pt = np.stack([X.ravel()[q], Y.ravel()[q]], 1); c = pt[np.argmax(shapely.distance(shapely.points(pt), prz))] if not r['start'] else (r['start'][0], r['start'][2])
        sale.append(dict(id=r['id'], nazwa=r['nazwa'], grupa=r['grupa'], warstwa=r['warstwa'], zrodla=r['zrodla'], y=round(y, 2), y1=round(r['z1']-H0, 2), obrys=[[round(a, 2), round(b, 2)] for a, b in pl.exterior.coords[:-1]], start=[round(float(c[0]), 2), round(float(c[1]), 2)], **({'ys': r['start'][1]} if r['start'] else {})))
    json.dump(sale, open(wyj+'/sale.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':')); wersja(wyj, pliki); print('  razem', round(time.time()-t0), 's')

if __name__ == '__main__': eksport(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else sciezka('model'))
