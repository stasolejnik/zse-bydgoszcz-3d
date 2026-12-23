"""Proceduralne, bezszwowe tekstury materiałów (bez użycia zdjęć osób trzecich)."""
import math, numpy as np, colorsys, zlib
from PIL import Image

def hexrgb(h): h = h.lstrip('#'); return np.array([int(h[i:i+2], 16) for i in (0, 2, 4)], float) / 255
def ziarno(nazwa): return np.random.default_rng(zlib.crc32(nazwa.encode()))
def szum(rng, h, w, beta=2.0, fmin=1):
    """okresowy szum 1/f^beta o odchyleniu 1"""
    f = np.fft.fft2(rng.standard_normal((h, w))); fy = np.fft.fftfreq(h)[:, None]*h; fx = np.fft.fftfreq(w)[None]*w
    r = np.hypot(fx, fy); r[0, 0] = 1; g = r**(-beta/2); g[r < fmin] = 0; g[0, 0] = 0
    a = np.real(np.fft.ifft2(f*g)); return (a - a.mean())/a.std()
def gdzie(img, m, c): img[m] = c

def boisko(m, rng):
    """posadzka hali 43,3x23,9 m z polami i liniami (układ linii z panoram i filmu; x od ściany W, y od ściany S)"""
    from PIL import Image, ImageDraw
    B, L, H = 48, 43.3, 23.9; Q = 2; f = B*Q; im = Image.new('RGB', (int(L*f), int(H*f)), m['pas']); d = ImageDraw.Draw(im); cx, cy = 21.65, 12.45
    X = lambda x: x*f; Y = lambda y: (H-y)*f
    def pr(x0, y0, x1, y1, kol=None, linia=None, gr=.05):
        if kol: d.rectangle((X(x0), Y(y1), X(x1), Y(y0)), fill=kol)
        if linia: [d.line((X(a), Y(b), X(c), Y(e)), fill=linia, width=int(gr*f)) for a, b, c, e in ((x0, y0, x1, y0), (x1, y0, x1, y1), (x1, y1, x0, y1), (x0, y1, x0, y0))]
    def luk(x, y, r, a0, a1, kol, gr=.05, kreska=0):
        n = max(8, int(abs(a1-a0)/2)); P = [(X(x+r*math.cos(math.radians(a0+(a1-a0)*i/n))), Y(y+r*math.sin(math.radians(a0+(a1-a0)*i/n)))) for i in range(n+1)]
        for i in range(n):
            if not kreska or i % 2 == 0: d.line((P[i], P[i+1]), fill=kol, width=int(gr*f))
    li = lambda a, b, c, e, kol, gr=.05: d.line((X(a), Y(b), X(c), Y(e)), fill=kol, width=int(gr*f))
    bi, cz, ce = '#eceee9', '#2a2d33', '#c23a38'; pr(cx-20, cy-10, cx+20, cy+10, m['kolor'])
    for z in (-1, 1):                                              # pola bramkowe 6 m
        g = cx+z*20; o = m['pole']; d.rectangle(tuple(sorted((X(g), X(g-z*6)))[:1])+(Y(cy+1.5),)+tuple(sorted((X(g), X(g-z*6)))[1:])+(Y(cy-1.5),), fill=o)
        for q in (-1, 1): a = (180 if z > 0 else 0); s0, s1 = ((180, 270) if q > 0 else (90, 180)) if z > 0 else ((270, 360) if q > 0 else (0, 90)); d.pieslice((X(g-6), Y(cy+q*1.5+6), X(g+6), Y(cy+q*1.5-6)), s0, s1, fill=o)
    pr(cx-9, cy-4.5, cx+9, cy+4.5, m['pole']); pr(cx-20, cy-10, cx+20, cy+10, None, bi)
    for z in (-1, 1):
        g = cx+z*20; a = lambda t: 180-t if z > 0 else t           # kąty liczone od osi boiska
        for r, kr, zas in ((6, 0, 90), (9, 1, 72)):
            li(g-z*r, cy-1.5, g-z*r, cy+1.5, bi) if not kr else [li(g-z*r, cy-1.5+k*.3, g-z*r, cy-1.35+k*.3, bi) for k in range(10)]
            luk(g, cy+1.5, r, a(0), a(zas), bi, .05, kr); luk(g, cy-1.5, r, -a(0), -a(zas), bi, .05, kr)
        li(g-z*7, cy-.5, g-z*7, cy+.5, bi); li(g-z*4, cy-.1, g-z*4, cy+.1, bi)
        # koszykówka (linie czarne)
        b = cx+z*14; pr(min(b, b-z*5.8), cy-2.45, max(b, b-z*5.8), cy+2.45, None, cz, .045); luk(b-z*5.8, cy, 1.8, a(-90), a(90), cz, .045); li(b, cy-6.6, b-z*2.99, cy-6.6, cz, .045); li(b, cy+6.6, b-z*2.99, cy+6.6, cz, .045); luk(b-z*1.575, cy, 6.75, a(-78), a(78), cz, .045); luk(b-z*1.575, cy, 1.25, a(-90), a(90), cz, .045)
        for q in (-1, 1): pr(*sorted((cx+z*10.6, cx+z*16.7))[:1], min(cy+q*2.95, cy+q*9.05), sorted((cx+z*10.6, cx+z*16.7))[1], max(cy+q*2.95, cy+q*9.05), None, ce, .04)
        li(cx+z*3, cy-4.5, cx+z*3, cy+4.5, bi); [li(cx+z*3, cy+q*(4.5+.35*k), cx+z*3, cy+q*(4.65+.35*k), bi) for q in (-1, 1) for k in range(1, 6)]
    pr(cx-14, cy-7.5, cx+14, cy+7.5, None, cz, .045); luk(cx, cy, 1.8, 0, 360, cz, .045); pr(cx-9, cy-4.5, cx+9, cy+4.5, None, bi); li(cx, cy-10, cx, cy+10, bi)
    im = np.asarray(im.resize((2048, 1130), Image.LANCZOS)).astype(float)/255; im *= 1 + szum(rng, 1130, 2048, 1.6)[..., None]*.012
    return (np.roll(np.clip(im, 0, 1), (-round(m['y0']/H*1130), round(m['x0']/L*2048)), (0, 1))*255).round().astype(np.uint8)
def tekstura(nazwa, m, px=512):
    """zwraca obraz RGB uint8 (sRGB) dla opisu materiału; rozmiar odpowiada polu 'skala' (domyślnie 2x2 m)"""
    rng = ziarno(nazwa); t = m['typ']; k = hexrgb(m.get('kolor', '#cccccc')); H = W = px
    if t == 'gladki': return (np.ones((8, 8, 3))*k*255).round().astype(np.uint8)
    if t == 'boisko': return boisko(m, rng)
    if t == 'sciana':
        W, H = 384, 512; img = np.zeros((H, W, 3)); z = (H - .5 - np.arange(H))/H*3.2
        for a, b, c in m['pasy']: img[(z >= a) & (z < b)] = hexrgb(c)
        for a, b, c in m['pasy'][1:]:                       # delikatna linia odcięcia farby
            img[np.abs(z - a) < 3.2/H*0.8] *= 0.93
        n = szum(rng, H, W, 1.2, 6)*0.010 + szum(rng, H, W, 2.4)*0.012
        return (np.clip(img*(1 + n[..., None]), 0, 1)*255).round().astype(np.uint8)
    if t == 'boazeria':
        W, H = 480, 512; z = (H - .5 - np.arange(H))/H*3.2; x = (np.arange(W) + .5)/W*2.4; d = m['deska']; i = (x/d).astype(int); u = x/d - i
        ton = 1 + (ziarno(nazwa+'d').random(int(2.4/d)+2)[i] - .5)*0.08
        n = np.repeat(szum(rng, 1*H//8, W, 0.8), 8, 0)[:H]*0.022
        img = np.ones((H, W, 3))*k*(ton[None, :, None])*(1 + n[..., None]); f = (u < 0.05) | (u > 0.95); img[:, f] *= m.get('fuga', 0.74)
        if m['gora'] < 3.2: img[z > m['gora']] = hexrgb(m['wyzej']); img[np.abs(z - m['gora']) < .03] = k*0.75
        return (np.clip(img, 0, 1)*255).round().astype(np.uint8)
    if t == 'drewno':
        n = np.repeat(szum(rng, 16, 512, 1.0), 16, 0)*0.02 + np.repeat(szum(rng, 256, 32, 0.6), 16, 1)*0.055
        return (np.clip(k*(1 + n[..., None]), 0, 1)*255).round().astype(np.uint8)
    if t == 'pcv':
        k2 = k+(hexrgb(m['kolor2'])-k)*.55; a = szum(rng, H, W, 0.7, 20); b = szum(rng, H, W, 0.5, 40); img = np.ones((H, W, 3))*k
        img = np.where((a > 0.9)[..., None], k2, img); img = np.where((b > 1.6)[..., None], np.minimum(k*1.035, 1), img)
        img *= 1 + szum(rng, H, W, 2.2)[..., None]*0.010; return (np.clip(img, 0, 1)*255).round().astype(np.uint8)
    if t == 'wykladzina':
        n = szum(rng, H, W, 0.2, 60)*0.10 + szum(rng, H, W, 1.5)*0.03; return (np.clip(k*(1 + n[..., None]), 0, 1)*255).round().astype(np.uint8)
    if t == 'lastryko':
        a = szum(rng, H, W, 0.6, 30); b = szum(rng, H, W, 0.6, 30); img = np.ones((H, W, 3))*k; img[a > 1.0] = np.minimum(k*1.15, 1); img[b > 1.2] = k*0.80
        return (np.clip(img*(1 + szum(rng, H, W, 2)[..., None]*0.02), 0, 1)*255).round().astype(np.uint8)
    if t == 'plytki':
        sk = m.get('skala', [2, 2])[0]; p = m['plytka']; ile = max(1, round(sk/p)); 
        y, x = np.mgrid[0:H, 0:W]/px*ile
        if m.get('skos'): x, y = (x + y), (x - y)
        i, j = np.floor(x).astype(int), np.floor(y).astype(int); u, v = x - i, y - j; g = 0.012*ile/ (ile)*1.6
        ton = 1 + (ziarno(nazwa+'p').random(4096)[(((i % ile)*37 + (j % ile)*101) if not m.get('skos') else ((i % (2*ile))*37 + (j % (2*ile))*101)) % 4096] - .5)*0.07
        img = np.ones((H, W, 3))*k*ton[..., None]*(1 + szum(rng, H, W, 1.6)[..., None]*0.015); f = (u < g) | (u > 1-g) | (v < g) | (v > 1-g); img[f] = hexrgb(m['fuga'])
        return (np.clip(img, 0, 1)*255).round().astype(np.uint8)
    if t == 'cegla':                                          # płytki klinkierowe 25x7,1 cm na 1x1 m, jasne fugi
        y, x = np.mgrid[0:H, 0:W]/px; r = (y*14).astype(int); x2 = (x*4+(r % 2)*.5) % 4; i = x2.astype(int); u, v = x2-i, y*14-r
        ton = 1+(ziarno(nazwa+'p').random(256)[(i*37+r*101) % 256]-.5)*.07; img = k*ton[..., None]*(1+szum(rng, H, W, 1.0, 12)[..., None]*.02)
        img = np.where(((u < .022) | (u > .978) | (v < .07) | (v > .93))[..., None], hexrgb(m['fuga']), img); return (np.clip(img, 0, 1)*255).round().astype(np.uint8)
    if t == 'panele':
        y, x = np.mgrid[0:H, 0:W]/px*2.0; i = (x/0.2).astype(int); y2 = (y + (i*0.73) % 1.0) % 2.0; j = y2 >= 1.0; u = x/0.2 - i; v = y2 % 1.0
        ton = 1 + (ziarno(nazwa+'p').random(64)[(i*2 + j) % 64] - .5)*0.12; n = np.repeat(szum(rng, H//16, W, 0.7), 16, 0)[:H]*0.03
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
