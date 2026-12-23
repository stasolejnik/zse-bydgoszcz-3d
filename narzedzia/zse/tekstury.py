"""Proceduralne, bezszwowe tekstury materiałów (bez użycia zdjęć osób trzecich)."""
import numpy as np, colorsys, zlib
from PIL import Image

def hexrgb(h): h = h.lstrip('#'); return np.array([int(h[i:i+2], 16) for i in (0, 2, 4)], float) / 255
def ziarno(nazwa): return np.random.default_rng(zlib.crc32(nazwa.encode()))
def szum(rng, h, w, beta=2.0, fmin=1):
    """okresowy szum 1/f^beta o odchyleniu 1"""
    f = np.fft.fft2(rng.standard_normal((h, w))); fy = np.fft.fftfreq(h)[:, None]*h; fx = np.fft.fftfreq(w)[None]*w
    r = np.hypot(fx, fy); r[0, 0] = 1; g = r**(-beta/2); g[r < fmin] = 0; g[0, 0] = 0
    a = np.real(np.fft.ifft2(f*g)); return (a - a.mean())/a.std()
def gdzie(img, m, c): img[m] = c

def tekstura(nazwa, m, px=512):
    """zwraca obraz RGB uint8 (sRGB) dla opisu materiału; rozmiar odpowiada polu 'skala' (domyślnie 2x2 m)"""
    rng = ziarno(nazwa); t = m['typ']; k = hexrgb(m.get('kolor', '#cccccc')); H = W = px
    if t == 'gladki': return (np.ones((8, 8, 3))*k*255).round().astype(np.uint8)
    if t == 'sciana':
        W, H = 384, 512; img = np.zeros((H, W, 3)); z = (H - .5 - np.arange(H))/H*3.2
        for a, b, c in m['pasy']: img[(z >= a) & (z < b)] = hexrgb(c)
        for a, b, c in m['pasy'][1:]:                       # delikatna linia odcięcia farby
            img[np.abs(z - a) < 3.2/H*0.8] *= 0.93
        n = szum(rng, H, W, 1.2, 6)*0.010 + szum(rng, H, W, 2.4)*0.012
        return (np.clip(img*(1 + n[..., None]), 0, 1)*255).round().astype(np.uint8)
    if t == 'boazeria':
        W, H = 480, 512; z = (H - .5 - np.arange(H))/H*3.2; x = (np.arange(W) + .5)/W*2.4; d = m['deska']; i = (x/d).astype(int); u = x/d - i
        ton = 1 + (ziarno(nazwa+'d').random(int(2.4/d)+2)[i] - .5)*0.16; sl = szum(rng, 32, W, 0.4)[0]*0.0
        sloj = np.array([szum(rng, 1, 1, 1)]) if False else None
        n = np.repeat(szum(rng, 1*H//8, W, 0.8), 8, 0)[:H]*0.05
        img = np.ones((H, W, 3))*k*(ton[None, :, None])*(1 + n[..., None]); f = (u < 0.05) | (u > 0.95); img[:, f] *= 0.62
        if m['gora'] < 3.2: img[z > m['gora']] = hexrgb(m['wyzej']); img[np.abs(z - m['gora']) < .03] = k*0.75
        return (np.clip(img, 0, 1)*255).round().astype(np.uint8)
    if t == 'drewno':
        n = np.repeat(szum(rng, 16, 512, 1.0), 16, 0)*0.02 + np.repeat(szum(rng, 256, 32, 0.6), 16, 1)*0.055
        return (np.clip(k*(1 + n[..., None]), 0, 1)*255).round().astype(np.uint8)
    if t == 'pcv':
        k2 = hexrgb(m['kolor2']); a = szum(rng, H, W, 0.7, 20); b = szum(rng, H, W, 0.5, 40); img = np.ones((H, W, 3))*k
        img = np.where((a > 0.9)[..., None], k2, img); img = np.where((b > 1.6)[..., None], np.minimum(k*1.08, 1), img)
        img *= 1 + szum(rng, H, W, 2.2)[..., None]*0.010; return (np.clip(img, 0, 1)*255).round().astype(np.uint8)
    if t == 'wykladzina':
        n = szum(rng, H, W, 0.2, 60)*0.10 + szum(rng, H, W, 1.5)*0.03; return (np.clip(k*(1 + n[..., None]), 0, 1)*255).round().astype(np.uint8)
    if t == 'lastryko':
        a = szum(rng, H, W, 0.6, 30); b = szum(rng, H, W, 0.6, 30); img = np.ones((H, W, 3))*k; img[a > 1.0] = np.minimum(k*1.28, 1); img[b > 1.2] = k*0.62
        return (np.clip(img*(1 + szum(rng, H, W, 2)[..., None]*0.02), 0, 1)*255).round().astype(np.uint8)
    if t == 'plytki':
        sk = m.get('skala', [2, 2])[0]; p = m['plytka']; ile = max(1, round(sk/p)); 
        y, x = np.mgrid[0:H, 0:W]/px*ile
        if m.get('skos'): x, y = (x + y), (x - y)
        i, j = np.floor(x).astype(int), np.floor(y).astype(int); u, v = x - i, y - j; g = 0.012*ile/ (ile)*1.6
        ton = 1 + (ziarno(nazwa+'p').random(4096)[(((i % ile)*37 + (j % ile)*101) if not m.get('skos') else ((i % (2*ile))*37 + (j % (2*ile))*101)) % 4096] - .5)*0.07
        img = np.ones((H, W, 3))*k*ton[..., None]*(1 + szum(rng, H, W, 1.6)[..., None]*0.015); f = (u < g) | (u > 1-g) | (v < g) | (v > 1-g); img[f] = hexrgb(m['fuga'])
        return (np.clip(img, 0, 1)*255).round().astype(np.uint8)
    if t == 'panele':
        y, x = np.mgrid[0:H, 0:W]/px*2.0; i = (x/0.2).astype(int); y2 = (y + (i*0.73) % 1.0) % 2.0; j = y2 >= 1.0; u = x/0.2 - i; v = y2 % 1.0
        ton = 1 + (ziarno(nazwa+'p').random(64)[(i*2 + j) % 64] - .5)*0.22; n = np.repeat(szum(rng, H//16, W, 0.7), 16, 0)[:H]*0.05
        img = k*ton[..., None]*(1 + n[..., None]); img = np.where(((u < .015) | (v < .003))[..., None], img*0.7, img); return (np.clip(img, 0, 1)*255).round().astype(np.uint8)
    if t == 'kaseton':
        y, x = np.mgrid[0:H, 0:W]/px*2; u, v = x % 1, y % 1; n = szum(rng, H, W, 0.3, 40); img = np.ones((H, W, 3))*k; img[n > 1.7] *= 0.90
        g = 0.02; f = (u < g) | (u > 1-g) | (v < g) | (v > 1-g); img[f] = np.minimum(k*1.03, 1); f2 = ((np.abs(u-g) < .008) | (np.abs(u-1+g) < .008) | (np.abs(v-g) < .008) | (np.abs(v-1+g) < .008)); img[f2] = k*0.78
        return (np.clip(img, 0, 1)*255).round().astype(np.uint8)
    if t in ('tynk', 'tynk_gruby', 'beton', 'papa', 'asfalt', 'trawa'):
        a = {'tynk': (0.010, 0.010), 'tynk_gruby': (0.035, 0.022), 'beton': (0.03, 0.05), 'papa': (0.06, 0.035), 'asfalt': (0.085, 0.03), 'trawa': (0.17, 0.09)}[t]
        n = szum(rng, H, W, 0.5, 24)*a[0] + szum(rng, H, W, 2.2)*a[1]; img = k*(1 + n[..., None])
        if t == 'trawa': img = img*(1 + szum(rng, H, W, 1.6, 4)[..., None]*np.array([.06, .02, .05]))
        return (np.clip(img, 0, 1)*255).round().astype(np.uint8)
    if t == 'kostka':
        n = 16; y, x = np.mgrid[0:H, 0:W]/px; r = (y*n).astype(int); x2 = (x*n/2 + (r % 2)*0.5) % (n/2); i = x2.astype(int); u, v = x2 - i, y*n - r
        ton = 1 + (ziarno(nazwa+'p').random(4096)[(i*37 + r*101) % 4096] - .5)*0.18; img = k*ton[..., None]*(1 + szum(rng, H, W, 0.8, 20)[..., None]*0.03)
        img = np.where(((u < .04) | (u > .96) | (v < .08) | (v > .92))[..., None], img*0.72, img); return (np.clip(img, 0, 1)*255).round().astype(np.uint8)
    if t == 'blacha':
        x = np.arange(W)/W*4 % 1; s = np.where(x < .12, .86, np.where(x > .9, 1.06, 1.0)); return (np.clip(np.ones((H, W, 3))*k*s[None, :, None], 0, 1)*255).round().astype(np.uint8)
    raise ValueError(t)

def srednia(img):
    """średni kolor w przestrzeni liniowej"""
    a = img.reshape(-1, 3)/255.0; lin = np.where(a <= .04045, a/12.92, ((a+.055)/1.055)**2.4); return lin.mean(0)
