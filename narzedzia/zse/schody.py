"""Biegi schodowe, spoczniki, balustrady; do kolizji trafiają gładkie rampy."""
import numpy as np, math
from shapely.geometry import box

def buduj_schody(cz, k, grupa=None):
    zb, u = cz.zb, cz.u
    for S in k.get('schody', []):
        G = grupa or k['grupa']; W = S.get('warstwa', 'umowne'); mat = S.get('mat', 'lastryko'); pok = f"{cz.kod}_schody_{S['id']}"; os_x = S['kierunek'] == 'x'
        sz = 'x' if not os_x else 'y'; po = 'y' if not os_x else 'x'; GR = .16
        P = (lambda a, b: (a, b)) if os_x else (lambda a, b: (b, a))      # (wzdłuż, w poprzek) -> (x,y)
        for b in S['biegi']:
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
            x0, y0, x1, y1 = s['obrys']; pl = box(x0, y0, x1, y1); zb.wielokat(u, pl, s['z'], s.get('mat', mat), G, W, skala=(2, 2) if 'mat' in s else (1.5, 1.5), pok=pok); zb.wielokat(u, pl, s['z']-GR, 'tynk_bialy', G, W, gora=False, skala=(2, 2), pok=pok)
            if os_x: xk = x0 if min(b['x0'] for b in S['biegi']) < x0 else x1; a, b = (xk, y0), (xk, y1); kier = (-1 if xk == x0 else 1, 0)
            else: yk = y0 if min(b['y0'] for b in S['biegi']) < y0 else y1; a, b = (x0, yk), (x1, yk); kier = (0, -1 if yk == y0 else 1)
            a, b = np.array(a, float), np.array(b, float)
            if self_lewa(a, b, np.array(kier, float)) < 0: a, b = b, a
            zb.sciana(u, a, b, s['z']-GR, s['z'], mat, G, W, skala=(1.5, 1.5), pok=pok)
        for s in S.get('zabezpieczenia', []):
            a, b = np.array(s['a'], float), np.array(s['b'], float); d = b-a; L = float(np.hypot(*d)); zb.element('balustrada', u, a, s['z'], math.degrees(math.atan2(d[1], d[0])), W, G, pok, L=round(L, 3), dh=0.0, typ=S.get('balustrada', 'szkolna'))

def self_lewa(a, b, kier):
    """>0 gdy lewa strona a->b patrzy w kierunku kier"""
    d = b-a; return float(np.array([-d[1], d[0]]) @ kier)
