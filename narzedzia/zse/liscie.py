"""Listowie drzew, krzewów i żywopłotów: atlas kęp liści z kanałem alfa oraz karty rozkładane na powierzchni koron."""
import math
import numpy as np
from PIL import Image, ImageDraw
from .tekstury import hexrgb
from .siatka import PALETA

KEPY = ['zielen', 'oliwka', 'purpura', 'rude', 'jasna', 'swierk', 'zywoplot', 'zolty']; POLE = 256
BARWY = {'zielen': '#668a41', 'oliwka': '#868e50', 'purpura': '#6b3f45', 'rude': '#a87442', 'jasna': '#93a94c', 'swierk': '#5e7a58', 'zywoplot': '#587d3c', 'zolty': '#bba748'}
CIEN = {k: '#'+''.join(f'{round(int(v[i:i+2], 16)*.84):02x}' for i in (1, 3, 5)) for k, v in BARWY.items()}          # wnętrze korony

def atlas():
    """obraz RGBA 4x2 pola; kolor pod przezroczystością to średnia barwa liści, żeby krawędzie nie ciemniały"""
    out = np.zeros((2*POLE, 4*POLE, 4)); q = 3; n = POLE*q
    for i, k in enumerate(KEPY):
        g = np.random.default_rng(i+5); im = Image.new('RGBA', (n, n), (0, 0, 0, 0)); d = ImageDraw.Draw(im); b = hexrgb(BARWY[k])*255; kol = lambda j: tuple(int(v) for v in np.clip(b*j*(1+g.normal(0, .035, 3)), 0, 255))+(255,)
        if k == 'swierk':                                                # opadające gałązki z igłami, rozchodzące się od góry pola
            for j in sorted(g.uniform(.6, 1.2, 17)):
                a = math.radians(g.uniform(-62, 62)); L = n*g.uniform(.6, .9)*math.cos(a*.75); x0, y0 = n*(.5+g.uniform(-.08, .08)), n*g.uniform(.03, .14); w = kol(j)
                for t in np.linspace(.04, 1, 46):
                    x, y = x0+math.sin(a)*L*t, y0+math.cos(a)*L*t*(.9+.1*t); m = n*.075*(1-.55*t)
                    for z in (-1, 1): f = a+z*(.95+g.uniform(-.2, .2)); d.line((x, y, x+math.sin(f)*m, y+math.cos(f)*m), fill=w, width=int(n*.0085))
        else:
            ile = 680 if k == 'zywoplot' else 640
            for j in np.sort(g.uniform(.66, 1.12, ile)):
                if k == 'zywoplot': x, y = g.uniform(.07, .93, 2)*n
                else: r, a = n*.43*math.sqrt(g.random()), g.uniform(0, 2*math.pi); x, y = n/2+r*math.cos(a), n/2+r*math.sin(a)
                L = n*g.uniform(.024, .040); f = g.uniform(0, 2*math.pi); c, s = math.cos(f), math.sin(f); z = np.linspace(-1, 1, 7); B = L*g.uniform(.45, .62)*(1-z*z)
                p = [(L*u, v) for u, v in zip(z, B)]+[(L*u, -v) for u, v in zip(z[::-1], B[::-1])]; d.polygon([(x+u*c-v*s, y+u*s+v*c) for u, v in p], fill=kol(j)); d.line((x-L*.8*c, y-L*.8*s, x+L*.8*c, y+L*.8*s), fill=kol(j*1.06), width=2)
        a = np.asarray(im).astype(float); al = a[..., 3:]/255; m = (a[..., :3]*al).sum((0, 1))/al.sum(); zm = lambda v: v.reshape(POLE, q, POLE, q, -1).mean((1, 3)); A = zm(al); C = np.where(A > .02, zm(a[..., :3]*al)/np.maximum(A, .02), m)
        out[i//4*POLE:(i//4+1)*POLE, i % 4*POLE:(i % 4+1)*POLE] = np.concatenate([C, A*255], -1)
    return Image.fromarray(np.clip(out, 0, 255).round().astype(np.uint8), 'RGBA')

def karta(s, p, n, r, kol, g, srodek, gora=None, pochyl=.45):
    """kwadrat 2r z kępą liści w punkcie p; cieniowanie według kierunku od środka korony"""
    n = np.asarray(n, float)+g.normal(0, pochyl, 3); n /= np.linalg.norm(n); h = np.asarray(gora, float) if gora is not None else g.normal(0, 1, 3); v = h-(h @ n)*n; v /= max(np.linalg.norm(v), 1e-6); u = np.cross(v, n)
    P = np.array([p-u*r-v*r, p+u*r-v*r, p+u*r+v*r, p-u*r+v*r]); N = P-srodek; N /= np.linalg.norm(N, axis=1)[:, None]; i = KEPY.index(kol); x, y = i % 4, i//4; e = 2/POLE
    s._d('liscie', P, N, [((x+a)/4, (y+b)/2) for a, b in ((e, 1-e), (1-e, 1-e), (1-e, e), (e, e))], [(0, 1, 2), (0, 2, 3)])

def bryla(s, c, r, ry, kol, g, srodek, n=7, m=4):
    """ciemne wnętrze kępy widoczne między liśćmi"""
    f = 1+g.uniform(-.14, .14, (m+1, n)); f[0], f[m] = 1, 1; t = np.arange(n)*2*math.pi/n; P = np.array([[(c[0]+f[j, i]*r*math.sin(math.pi*j/m)*math.cos(t[i]), c[1]+f[j, i]*ry*math.cos(math.pi*j/m), c[2]+f[j, i]*r*math.sin(math.pi*j/m)*math.sin(t[i])) for i in range(n)] for j in range(m+1)]).reshape(-1, 3)
    N = P-srodek; N /= np.maximum(np.linalg.norm(N, axis=1), 1e-6)[:, None]; T = []
    for j in range(m):
        for i in range(n):
            a, b, d, e = j*n+i, j*n+(i+1) % n, (j+1)*n+(i+1) % n, (j+1)*n+i
            if j: T.append((a, b, d))
            if j < m-1: T.append((a, d, e))
    s._d('paleta', P, N, np.tile(PALETA.uv(CIEN[kol]+'|0.95'), (len(P), 1)), T)

def kula_kierunkow(n, faza=0.):
    i = np.arange(n)+.5; y = 1-2*i/n; r = np.sqrt(1-y*y); a = i*2.39996+faza; return np.stack([r*np.cos(a), y, r*np.sin(a)], 1)
