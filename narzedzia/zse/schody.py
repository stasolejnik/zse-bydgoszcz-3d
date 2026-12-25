"""Biegi schodowe, spoczniki, balustrady; do kolizji trafiają gładkie rampy."""
import numpy as np, math
from shapely.geometry import box, Point, Polygon
from shapely.geometry.polygon import orient
from shapely.ops import unary_union

def iloczyn(a, b): return a[0]*b[1]-a[1]*b[0]

def _bieg_z_belka(cz, S, b, G, W, pok, za={}):
    """bieg, którego ostatni podstopień stoi na krawędzi spocznika: stopnie wysunięte poza płytę, pod płytą belka podłużna, boki schodkowe, balustrady po wskazanych stronach.
    b: x|y [od, do] w poprzek, x0|y0, x1|y1 (pierwszy i ostatni podstopień), z0, z1, n; cokol, balustrady: numery boków (0 = mniejsza współrzędna) albo {bok, od, konce, za, powrot}; za = przedłużenia balustrad nad spocznik"""
    zb, u = cz.zb, cz.u; os_x = S['kierunek'] == 'x'; sz, po = ('y', 'x') if os_x else ('x', 'y'); w0, w1 = b[sz]; a0, a1 = b[po+'0'], b[po+'1']; z0, z1, n = b['z0'], b['z1'], b['n']
    dz = (z1-z0)/n; L = abs(a1-a0); t = L/(n-1); zw = 1 if a1 > a0 else -1; mat = S.get('mat', 'lastryko'); bok = S.get('mat_boku', mat); g = b.get('gr', S.get('gr', .2)); nw = S.get('nawis', .05); bel = b.get('belka', S.get('belka', dict(szer=.36, wys=.2))); sk = S.get('skala', (1.5, 1.5))
    if mat.startswith('plytki'):                                        # całe płytki w poprzek biegu, jeden rząd na podstopniu i jeden na stopnicy: fugi schodzą pionowo
        ws = 5*(w1-w0)/max(1, round((w1-w0)/.3)); sk = (ws, 5*dz); sp = (5*(t+.015), ws) if os_x else (ws, 5*(t+.015))
    else: sp = sk
    PL = (lambda s, w: (a0+zw*s, w)) if os_x else (lambda s, w: (w, a0+zw*s)); gl = lambda s, w, z: u.gl(np.array(PL(s, w), float), z); k = dict(pok=pok, kolizja=False); gp = S.get('plyta', 0); spod = S.get('mat_spodu', 'tynk_bialy'); mp = S.get('mat_podst', mat); v0, v1 = w0+nw, w1-nw; dol = np.array([0, -1., 0])
    pas = lambda s0, s1, v0, v1: orient(Polygon([PL(s0, v0), PL(s1, v0), PL(s1, v1), PL(s0, v1)]), 1.0); wz, wp = u.kier(np.array(PL(1, 0), float)-np.array(PL(0, 0), float)), u.kier(np.array(PL(0, 1), float)-np.array(PL(0, 0), float))
    def czw(q, m, zew, skala=(1, 1)):
        q = [np.asarray(p, float) for p in q]; zb.czworokat(q if np.cross(q[1]-q[0], q[2]-q[0]) @ zew > 0 else q[::-1], m, G, W, skala=skala, **k)
    for i in range(n):                                                  # podstopnie, stopnice i listwy na nosku
        s0, zd = i*t, z0+i*dz; zt = zd+dz; e0, e1 = s0-.015, s0+t
        if gp and i < n-1:                                              # stopień z płyty o grubości gp, której końce wystają poza bieg
            czw([gl(s0, v0, zd), gl(s0, v1, zd), gl(s0, v1, zt-gp), gl(s0, v0, zt-gp)], mp, -wz, sk); zb.wielokat(u, pas(e0, e1, w0, w1), zt, mat, G, W, skala=sk, **k)
            czw([gl(e0, w0, zt-gp), gl(e0, w1, zt-gp), gl(e0, w1, zt), gl(e0, w0, zt)], mat, -wz, sk); czw([gl(e0, v0, zt-gp), gl(s0, v0, zt-gp), gl(s0, v1, zt-gp), gl(e0, v1, zt-gp)], mat, dol)
            for w, v, zn in ((w0, v0, -1), (w1, v1, 1)):
                czw([gl(e0, w, zt-gp), gl(e1, w, zt-gp), gl(e1, w, zt), gl(e0, w, zt)], bok, zn*wp, sk); czw([gl(e0, w, zt-gp), gl(e1, w, zt-gp), gl(e1, v, zt-gp), gl(e0, v, zt-gp)], bok, dol, sk); czw([gl(e1, w, zt-gp), gl(e1, v, zt-gp), gl(e1, v, zt), gl(e1, w, zt)], bok, wz, sk)
                zb.trojkat(u, [gl(s0, v, zd), gl(s0+t*(1-gp/dz), v, zt-gp), gl(s0, v, zt-gp)], spod, G, W, zn*wp, **k)
            continue
        czw([gl(s0, w0, zd), gl(s0, w1, zd), gl(s0, w1, zd+dz), gl(s0, w0, zd+dz)], mp, -wz, sk)
        if i < n-1: zb.wielokat(u, pas(s0-.015, s0+t, w0, w1), zd+dz, mat, G, W, skala=sp, przes=(0, 0) if sp is sk else -np.array(pas(s0-.015, s0+t, w0, w1).bounds[:2]), **k); czw([gl(s0-.015, w0, zd+dz-.035), gl(s0-.015, w1, zd+dz-.035), gl(s0-.015, w1, zd+dz), gl(s0-.015, w0, zd+dz)], mat, -wz, sk); czw([gl(s0-.015, w0, zd+dz-.035), gl(s0, w0, zd+dz-.035), gl(s0, w1, zd+dz-.035), gl(s0-.015, w1, zd+dz-.035)], mat, np.array([0, -1., 0]))
        li = S.get('listwa') if i == n-1 else S.get('nosek')
        if li: zb.wielokat(u, pas(s0-(.015 if i < n-1 else 0), s0+(.045 if i == n-1 else .025), w0, w1), zd+dz+.002, li, G, W, **k)
        if i < n-1:
            for w, zn in ((w0, -1), (w1, 1)): q = [gl(s0, w, zd), gl(s0+t, w, zd+dz), gl(s0, w, zd+dz)]; zb.trojkat(u, q, bok, G, W, zn*wp, **k)
    H = lambda s: z0+s/t*dz; Lk = (n-1)*t
    for a, c in ((w0, v0), (v1, w1)) if not gp else (): czw([gl(0, a, H(0)), gl(Lk, a, H(Lk)), gl(Lk, c, H(Lk)), gl(0, c, H(0))], bok, np.array([0, -1., 0]))
    def pasmo(v0, v1, gora, dol, m):                                    # skośna płyta: boki, spód i czoła
        for w, zn in ((v0, -1), (v1, 1)): czw([gl(0, w, H(0)-dol), gl(Lk, w, H(Lk)-dol), gl(Lk, w, H(Lk)-gora), gl(0, w, H(0)-gora)], m, zn*wp, (2, 2))
        czw([gl(0, v0, H(0)-dol), gl(Lk, v0, H(Lk)-dol), gl(Lk, v1, H(Lk)-dol), gl(0, v1, H(0)-dol)], m, np.array([0, -1., 0]), (2, 2))
        for s, zn in ((0, -1), (Lk, 1)): czw([gl(s, v0, H(s)-dol), gl(s, v1, H(s)-dol), gl(s, v1, H(s)-gora), gl(s, v0, H(s)-gora)], m, zn*wz, (2, 2))
    pasmo(v0, v1, 0, g, spod)
    if bel: c = bel.get('os', (w0+w1)/2); pasmo(c-bel['szer']/2, c+bel['szer']/2, g, g+bel['wys'], spod)
    zb.kolizje.append(np.array([gl(0, w0, z0), gl(0, w1, z0), gl(Lk, w1, z1), gl(Lk, w0, z1)])); zb.kolizje.append(np.array([gl(0, w0, z0-g), gl(0, w1, z0-g), gl(Lk, w1, z1-dz-g), gl(Lk, w0, z1-dz-g)]))
    for i in b.get('cokol', []):                                        # schodkowy cokół z płytek na ścianie
        w, zn = ((w0, 1), (w1, -1))[i]; h, gr = S.get('cokol_h', .1), .012
        for j in range(n-1):
            s0, zg = j*t, z0+(j+1)*dz; q = w+zn*gr
            czw([gl(s0-h, q, zg-dz), gl(s0, q, zg-dz), gl(s0, q, zg+h), gl(s0-h, q, zg+h)], mat, zn*wp, sk); czw([gl(s0, q, zg), gl(s0+t-h, q, zg), gl(s0+t-h, q, zg+h), gl(s0, q, zg+h)], mat, zn*wp, sk)
            czw([gl(s0-h, w, zg+h), gl(s0+t-h, w, zg+h), gl(s0+t-h, q, zg+h), gl(s0-h, q, zg+h)], mat, np.array([0, 1., 0])); czw([gl(s0-h, w, zg-dz), gl(s0-h, q, zg-dz), gl(s0-h, q, zg+h), gl(s0-h, w, zg+h)], mat, -wz)
    for i in b.get('balustrady', [0, 1]):
        q = i if isinstance(i, dict) else dict(bok=i); i = q['bok']; w = (w0 if i == 0 else w1)+(q.get('od', .085) if i == 0 else -q.get('od', .085)); obrot = (0 if zw > 0 else 180) if os_x else (90 if zw > 0 else -90)
        lewa = (zw > 0) == (i == 1) if os_x else (zw > 0) == (i == 0)      # po której stronie biegu patrząc w górę; oś z elementu wychodzi w prawo
        zb.element('balustrada', u, PL(0, w), z0, obrot, q.get('warstwa', W), G, pok, L=round(L, 3), dh=round(z1-z0, 3), typ='klatka', n=n, bok=-1 if lewa else 1, konce=tuple(q.get('konce', (False, False))), za=round(q.get('za', za.get((id(b), i), 0.0)), 3), powrot=q.get('powrot', q.get('od', .085)))

def _pary(S):
    """sąsiednie biegi, między którymi poręcz przechodzi nad duszą: (bieg, bok, bieg następny, bok, odległość krawędzi)"""
    os_x = S['kierunek'] == 'x'; sz, po = ('y', 'x') if os_x else ('x', 'y')
    def ma(b, bok, k): q = [i for i in b.get('balustrady', [0, 1]) if (i['bok'] if isinstance(i, dict) else i) == bok]; return bool(q) and not (isinstance(q[0], dict) and q[0].get('konce', (0, 0))[k])      # poręcz z własnym zakończeniem nie przechodzi dalej
    for b, c in zip(S['biegi'], S['biegi'][1:]):
        if abs(b['z1']-c['z0']) > .01 or abs(b[po+'1']-c[po+'0']) > .5: continue
        i = int(np.mean(b[sz]) < np.mean(c[sz]))
        if ma(b, i, 1) and ma(c, 1-i, 0): yield b, i, c, 1-i, (c[po+'0']-b[po+'1'])*(1 if b[po+'1'] > b[po+'0'] else -1)

def _laczniki(cz, S, G, W, pok):
    """poręcze między sąsiednimi biegami po stronie duszy: krótki łuk albo (laczniki = 'prety') odcinek balustrady na końcu przedłużonego biegu"""
    os_x = S['kierunek'] == 'x'; sz, po = ('y', 'x') if os_x else ('x', 'y'); od = lambda b, bok: next((i.get('od', .085) if isinstance(i, dict) else .085) for i in b.get('balustrady', [0, 1]) if (i['bok'] if isinstance(i, dict) else i) == bok)
    for b, i, c, j, dl in _pary(S):
        w = [d[sz][k]+(-1 if k else 1)*od(d, k) for d, k in ((b, i), (c, j))]; zw = 1 if b[po+'1'] > b[po+'0'] else -1; f = np.array((zw, 0.) if os_x else (0., zw)); th = math.atan2(f[0], -f[1]); prety = S['laczniki'] == 'prety'; x = b[po+'1']+(dl*zw if prety else 0)
        p, q = [np.array((x, v) if os_x else (v, x), float) for v in w]; dx = round(float((q-p) @ np.array([math.cos(th), math.sin(th)])), 3); k = (b.get('warstwa', W), G, pok); dh = (c['z1']-c['z0'])/c['n']
        if prety: cz.zb.element('zawrot_poreczy', cz.u, p, b['z1'], math.degrees(th), *k, dx=dx, y0=round(dl*(b['z1']-b['z0'])/b['n']*(b['n']-1)/abs(b[po+'1']-b[po+'0']), 3), y1=round(dh, 3))
        else: cz.zb.element('lacznik_poreczy', cz.u, p, b['z1'], math.degrees(th), *k, dx=dx, dh=round(dh, 4), **({'dl': round(dl, 3)} if dl > .02 else {}))

def _spocznik(cz, S, s, G, W, pok):
    """spocznik o dowolnym obrysie (lista punktów): czola = krawędzie [[x0, y0], [x1, y1]] nad biegami, z miejscem na ostatni podstopień; lica = pozostałe odsłonięte boki; brzeg = krawędzie z gumową listwą;
    pasek = {od, szer, material, poza: [[x0, y0, x1, y1], …]} biegnie dalej w sąsiednich posadzkach"""
    zb, u = cz.zb, cz.u; os_x = S['kierunek'] == 'x'; po, sz = ('x', 'y') if os_x else ('y', 'x'); j = 1 if os_x else 0; z, gr = s['z'], s.get('gr', .2); mat = s.get('mat', S.get('mat', 'lastryko')); pl = orient(Polygon(s['obrys']), 1.0); sk = (2, 2); mc = s.get('mat_czola', 'tynk_bialy')
    pola = [(pl, mat, sk)]; q = s.get('pasek')
    if q:
        c = pl.union(unary_union([box(*w) for w in q.get('poza', [])])).buffer(-q['od'], join_style=2); d = c.buffer(-q['szer'], join_style=2); pola = [(pl.difference(c), mat, sk), (pl.intersection(c.difference(d)), q['material'], (1, 1)), (pl.intersection(d), mat, sk)]
    for w, m, k in pola:
        for w in getattr(w, 'geoms', [w]): w.geom_type == 'Polygon' and w.area > 1e-5 and zb.wielokat(u, w, z, m, G, W, skala=k, pok=pok)
    zb.wielokat(u, pl, z-gr, 'tynk_bialy', G, W, gora=False, skala=sk, pok=pok); c = [np.array(w) for w in pl.exterior.coords]
    for p, q in [(np.array(p, float), np.array(q, float)) for p, q in s['czola']+s.get('lica', [])]:
        e = max(((b-a)/np.hypot(*(b-a)) for a, b in zip(c, c[1:]) if abs(iloczyn(b-a, p-a)) < 1e-3 and abs(iloczyn(b-a, q-a)) < 1e-3), key=lambda e: abs(e @ (q-p)))
        if e @ (q-p) > 0: p, q = q, p                                    # wnętrze spocznika po prawej, lico patrzy na zewnątrz
        L = float(np.hypot(*(q-p))); d = (q-p)/L; f = box(0, z-gr, L, z)
        for b in S['biegi']:
            if abs(d[j]) > .9 and abs(b['z1']-z) < .01 and abs(b[po+'1']-p[1-j]) < .02: t = sorted((w-p[j])/d[j] for w in b[sz]); f = f.difference(box(t[0], z-(b['z1']-b['z0'])/b['n'], t[1], z+1))
        zb.sciana_pole(u, p, q, f, mc, G, W, lambda x, y: (x/2, y/2), pok=pok)
    for p, q in s.get('brzeg', []):                                      # guma na krawędzi: pasek na wierzchu i na czole
        p, q = np.array(p, float), np.array(q, float); d = (q-p)/np.hypot(*(q-p)); n = np.array([-d[1], d[0]]); n = n if pl.contains(Point(*((p+q)/2+n*.05))) else -n; li = S.get('listwa', 'guma_czarna'); k = dict(pok=pok, kolizja=False)
        zb.wielokat(u, orient(Polygon([p-n*.004, q-n*.004, q+n*.045, p+n*.045]), 1.0), z+.003, li, G, W, **k); a, b = (q, p) if self_lewa(p, q, -n) < 0 else (p, q); zb.sciana(u, a-n*.004, b-n*.004, z-.045, z+.003, li, G, W, **k); zb.wielokat(u, orient(Polygon([p-n*.004, q-n*.004, q, p]), 1.0), z-.045, li, G, W, gora=False, **k)

def buduj_schody(cz, k, grupa=None):
    zb, u = cz.zb, cz.u
    for S in k.get('schody', []):
        G = grupa or k['grupa']; W = S.get('warstwa', 'umowne'); mat = S.get('mat', 'lastryko'); pok = f"{cz.kod}_schody_{S['id']}"; os_x = S['kierunek'] == 'x'
        sz = 'x' if not os_x else 'y'; po = 'y' if not os_x else 'x'; GR = .16
        P = (lambda a, b: (a, b)) if os_x else (lambda a, b: (b, a))      # (wzdłuż, w poprzek) -> (x,y)
        za = {(id(b), i): dl for b, i, c, j, dl in _pary(S)} if S.get('laczniki') == 'prety' else {}
        for b in S['biegi']:
            if S.get('rodzaj') == 'belka': _bieg_z_belka(cz, S, b, G, b.get('warstwa', W), pok, za); continue
            w0, w1 = b[sz]; a0, a1 = b[po+'0'], b[po+'1']; z0, z1, n = b['z0'], b['z1'], b['n']; t = (a1-a0)/n; dz = (z1-z0)/n; zw = 1 if t > 0 else -1
            for i in range(n):
                x0, x1 = a0+i*t, a0+(i+1)*t; zt = z0+(i+1)*dz; lo, hi = min(x0, x1), max(x0, x1)
                pl = box(*P(lo, w0), *P(hi, w1)) if os_x else box(w0, lo, w1, hi); zb.wielokat(u, pl, zt, mat, G, W, skala=(1.5, 1.5), pok=pok, kolizja=False)
                q, r = np.array(P(x0, w0)), np.array(P(x0, w1))            # podstopień widoczny od strony wejścia
                if (os_x and zw > 0) or (not os_x and zw < 0): q, r = r, q
                q, r = (r, q) if self_lewa(q, r, np.array(P(-zw, 0))) < 0 else (q, r)
                zb.sciana(u, q, r, zt-dz, zt, mat, G, W, skala=(1.5, 1.5), pok=pok, kolizja=False)
                # noski
                nl, nh = (x0, x0+zw*.045) ; nl, nh = min(nl, nh), max(nl, nh); zb.wielokat(u, box(*P(nl, w0), *P(nh, w1)) if os_x else box(w0, nl, w1, nh), zt+.002, S.get('listwa', 'nosek') if i == n-1 else S.get('nosek', 'nosek'), G, W, pok=pok, kolizja=False)
            # spód i boki
            gl = lambda a, w, z: u.gl(np.array(P(a, w), float), z)
            A, B, C, D = gl(a0, w0, z0-GR*.2), gl(a0, w1, z0-GR*.2), gl(a1, w1, z1-GR), gl(a1, w0, z1-GR); q = [A, B, C, D]; nrm = np.cross(q[1]-q[0], q[2]-q[0])
            zb.czworokat(q if nrm[1] < 0 else q[::-1], 'tynk_bialy', G, W, skala=(2, 2), pok=pok, kolizja=False)
            for w, zn in ((w0, -1), (w1, 1)):
                q = [gl(a0, w, z0-GR*.2), gl(a1, w, z1-GR), gl(a1, w, z1), gl(a0, w, z0+dz)]; nrm = np.cross(q[1]-q[0], q[2]-q[0]); kier = u.kier(P(0, zn)); zb.czworokat(q if nrm @ kier > 0 else q[::-1], mat, G, W, skala=(1.5, 1.5), pok=pok, kolizja=False)
            zb.kolizje.append(np.array([gl(a0, w0, z0), gl(a0, w1, z0), gl(a1, w1, z1), gl(a1, w0, z1)]))
            zb.kolizje.append(np.array([gl(a0, w0, z0-.05), gl(a0, w1, z0-.05), gl(a1, w1, z1-GR), gl(a1, w0, z1-GR)]))
            # balustrada po stronie duszy
            inne = [c for c in S['biegi'] if c is not b]; sr = np.mean([np.mean(c[sz]) for c in S['biegi']]) if inne else w1+1
            w = w1-.04 if np.mean(b[sz]) < sr else w0+.04; L = abs(a1-a0); 
            if S.get('balustrada', 'szkolna'): zb.element('balustrada', u, P(a0, w), z0+dz*.5, 0 if (os_x and zw > 0) else 180 if os_x else (90 if zw > 0 else -90), W, G, pok, L=round(L, 3), dh=round(z1-z0, 3), typ=S.get('balustrada', 'szkolna'))
        for s in S.get('spoczniki', []):
            if 'czola' in s: _spocznik(cz, S, s, G, W, pok); continue
            GR = s.get('gr', .16); x0, y0, x1, y1 = s['obrys']; pl = box(x0, y0, x1, y1)
            if s.get('pasek') and not s.get('bez_gory'):                 # brązowy pasek w posadzce równolegle do krawędzi, jak w holach
                q = s['pasek']; we = pl.buffer(-q['od'], join_style=2); wn = we.buffer(-q['szer'], join_style=2); zb.wielokat(u, we.difference(wn), s['z']+.0015, q['material'], G, W, pok=pok, kolizja=False)
            s.get('bez_gory') or zb.wielokat(u, pl, s['z'], s.get('mat', mat), G, W, skala=(2, 2) if 'mat' in s else (1.5, 1.5), pok=pok); zb.wielokat(u, pl, s['z']-GR, 'tynk_bialy', G, W, gora=False, skala=(2, 2), pok=pok)
            if os_x: xk = x0 if min(b['x0'] for b in S['biegi']) < x0 else x1; a, b = (xk, y0), (xk, y1); kier = (-1 if xk == x0 else 1, 0)
            else: yk = y0 if min(b['y0'] for b in S['biegi']) < y0 else y1; a, b = (x0, yk), (x1, yk); kier = (0, -1 if yk == y0 else 1)
            a, b = np.array(a, float), np.array(b, float)
            if self_lewa(a, b, np.array(kier, float)) < 0: a, b = b, a
            if S.get('rodzaj') == 'belka':                               # czoło bez miejsc, w których stoi ostatni podstopień biegu
                L = float(np.hypot(*(b-a))); i = int(not os_x) ^ 1; e = Polygon([(0, s['z']-GR), (L, s['z']-GR), (L, s['z']), (0, s['z'])]); d = (b-a)/L; po = 'x' if os_x else 'y'; sz = 'y' if os_x else 'x'; j = 1 if os_x else 0
                for c in S['biegi']:
                    if abs(c['z1']-s['z']) < .01 and abs(c[po+'1']-a[1-j]) < .02: t = sorted((w-a[j])/d[j] for w in c[sz]); e = e.difference(box(t[0], s['z']-(c['z1']-c['z0'])/c['n'], t[1], s['z']+1))
                zb.sciana_pole(u, a, b, e, s.get('mat_czola', mat), G, W, lambda x, y: (x/1.5, y/1.5), pok=pok)
                for q, m in s.get('lica', {}).items():                   # odsłonięte boki spocznika
                    c = {'W': ((x0, y1), (x0, y0)), 'E': ((x1, y0), (x1, y1)), 'S': ((x0, y0), (x1, y0)), 'N': ((x1, y1), (x0, y1))}[q]; zb.sciana(u, c[1], c[0], s['z']-GR, s['z'], m, G, W, skala=(1.5, 1.5), pok=pok)
            else: zb.sciana(u, a, b, s['z']-GR, s['z'], mat, G, W, skala=(1.5, 1.5), pok=pok)
        if S.get('laczniki'): _laczniki(cz, S, G, W, pok)
        for s in S.get('zabezpieczenia', []):
            a, b = np.array(s['a'], float), np.array(s['b'], float); d = b-a; L = float(np.hypot(*d)); zb.element('balustrada', u, a, s['z'], math.degrees(math.atan2(d[1], d[0])), W, G, pok, L=round(L, 3), dh=0.0, typ=s.get('typ', S.get('balustrada', 'szkolna')), **{q: s[q] for q in ('konce', 'bok', 'wys') if q in s})

def self_lewa(a, b, kier):
    """>0 gdy lewa strona a->b patrzy w kierunku kier"""
    d = b-a; return float(np.array([-d[1], d[0]]) @ kier)
