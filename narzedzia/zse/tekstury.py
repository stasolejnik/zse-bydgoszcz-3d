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
def znak_szkoly(R, f, kol='#e8ddd6', romb=None, obwod=True):
    """uproszczony rysunek znaku z boiska i podłogi starej sali (RGBA, góra znaku u góry obrazu); R w metrach, f px/m"""
    from PIL import Image, ImageDraw
    from .szyldy import czcionka
    q = 3; r = R*f*q; S = int(r*2.12); im = Image.new('RGBA', (S, S), (0, 0, 0, 0)); d = ImageDraw.Draw(im); c = S/2; X = lambda x: c+x*r; gr = max(2, int(.026*r))
    if romb: d.polygon([(X(0), X(-.98)), (X(.62), X(0)), (X(0), X(.72)), (X(-.62), X(0))], fill=romb)
    for k in ((1, .73) if obwod else (.73,)): d.ellipse((X(-k), X(-k), X(k), X(k)), outline=kol, width=gr)
    def luk(tekst, kat, wys, rad, dol=False):                          # litery wzdłuż okręgu; dol = podstawa liter na zewnątrz
        fo = czcionka('sans', wys*r*1.35); w = [fo.getlength(z)*1.06/(rad*r) for z in tekst]; a = math.radians(kat)-(1 if not dol else -1)*sum(w)/2
        for z, b in zip(tekst, w):
            s = a+(b/2 if not dol else -b/2); a += b if not dol else -b; n = int(wys*r*2.4); L = Image.new('L', (n, n), 0); ImageDraw.Draw(L).text((n/2, n/2), z, font=fo, fill=255, anchor='mm'); L = L.rotate(-math.degrees(s)-90 if not dol else -math.degrees(s)+90, Image.BICUBIC)
            im.paste(Image.new('RGBA', (n, n), kol), (int(c+math.cos(s)*rad*r-n/2), int(c+math.sin(s)*rad*r-n/2)), L)
    luk('Zespół', -139, .15, .865); luk('Szkół', -43, .15, .865); luk('Elektronicznych', 90, .15, .865, True)
    p = [(X(0), X(-1.16)), (X(.17), X(-.92)), (X(0), X(-.68)), (X(-.17), X(-.92))]; [d.line((p[i], p[(i+1) % 4]), fill=kol, width=gr) for i in range(4)]
    d.polygon([(X(x), X(y)) for x, y in ((.03, -1.08), (-.07, -.9), (0, -.9), (-.03, -.76), (.08, -.96), (.0, -.96))], fill=kol)
    for a in (25, 85, 145):
        cs, sn = math.cos(math.radians(a)), math.sin(math.radians(a)); d.line([(X(.45*math.cos(t)*cs-.15*math.sin(t)*sn), X(-.2+.45*math.cos(t)*sn+.15*math.sin(t)*cs)) for t in np.linspace(0, 2*np.pi, 60)], fill=kol, width=int(gr*1.5)); d.ellipse((X(.42*cs-.05), X(-.2+.42*sn-.05), X(.42*cs+.05), X(-.2+.42*sn+.05)), fill=kol)
    d.ellipse((X(-.09), X(-.29), X(.09), X(-.11)), fill=kol); d.rectangle((X(-.92), X(.22), X(.92), X(.46)), fill=(0, 0, 0, 0) if not romb else None, outline=kol, width=gr)
    fo = czcionka('sansb', .2*r); d.text((X(0), X(.34)), 'BYDGOSZCZ', font=fo, fill=kol, anchor='mm'); return im.resize((S//q, S//q), Image.LANCZOS)

def podloga_gim(m, rng):
    """podłoga starej sali: linie i znak według zdjęć z 2023 i 2024 r.; x od ściany W, y od okien (y0 = ich odległość od początku układu)"""
    from PIL import Image, ImageDraw
    L, H = m['skala']; f = 100; im = Image.new('RGB', (int(L*f), int(H*f)), m['kolor']); d = ImageDraw.Draw(im); X = lambda x: x*f; Y = lambda y: (H-y)*f; cx, cy = L/2, m['os']; bi, zo = '#dfe2e0', '#d8b93f'
    li = lambda a, b, c, e, kol, gr=.05: d.line((X(a), Y(b), X(c), Y(e)), fill=kol, width=int(gr*f))
    def luk(x, y, r, a0, a1, kol, gr=.05): d.line([(X(x+r*math.cos(math.radians(a))), Y(y+r*math.sin(math.radians(a)))) for a in np.linspace(a0, a1, 60)], fill=kol, width=int(gr*f))
    for y in (-4.5, 4.5): li(cx-9, cy+y, cx+9, cy+y, zo)                     # siatkówka 18 x 9 m
    for x in (-9, -3, 0, 3, 9): li(cx+x, cy-4.5, cx+x, cy+4.5, zo)
    for z in (-1, 1):                                                  # koszykówka: łuk 6,25 m i pole rzutów
        k = cx+z*(L/2-1.5); e = cx+z*(L/2-.35); luk(k, cy, 6.25, 90 if z > 0 else -90, 270 if z > 0 else 90, bi); [li(k, cy+q*6.25, e, cy+q*6.25, bi) for q in (-1, 1) if .1 < cy+q*6.25 < H-.1]
        [li(e, cy+q*3, e-z*5.8, cy+q*1.8, bi) for q in (-1, 1)]; li(e-z*5.8, cy-1.8, e-z*5.8, cy+1.8, bi); luk(e-z*5.8, cy, 1.8, 0, 360, bi); li(e, .3, e, H-.3, bi)
    z = znak_szkoly(2.2, f, '#e9e6df', '#a8403a', False).rotate(180); im.paste(z, (int(X(cx)-z.width/2), int(Y(cy)-z.height/2)), z)
    W2, H2 = 2048, 1024; im = np.asarray(im.resize((W2, H2), Image.LANCZOS)).astype(float)/255; im *= 1+szum(rng, H2, W2, .3, 80)[..., None]*.035+szum(rng, H2, W2, 1.8)[..., None]*.02
    return (np.roll(np.clip(im, 0, 1), -round(m['y0']/H*H2), 0)*255).round().astype(np.uint8)

def tekstura(nazwa, m, px=512):
    """zwraca obraz RGB uint8 (sRGB) dla opisu materiału; rozmiar odpowiada polu 'skala' (domyślnie 2x2 m)"""
    rng = ziarno(nazwa); t = m['typ']; k = hexrgb(m.get('kolor', '#cccccc')); H = W = px
    if t == 'gladki': return (np.ones((8, 8, 3))*k*255).round().astype(np.uint8)
    if t == 'boisko': return boisko(m, rng)
    if t == 'boisko_szkolne': return boisko_szkolne(m, rng)
    if t == 'podloga_gim': return podloga_gim(m, rng)
    if t == 'luksfery':                                       # pustaki szklane, 4 x 4 na kafel
        y, x = np.mgrid[0:H, 0:W]/px*4; i, j = x.astype(int), y.astype(int); u, v = x-i, y-j; g = m.get('spoina', .05); b = np.minimum(np.minimum(u, 1-u), np.minimum(v, 1-v)); ton = 1+(ziarno(nazwa+'p').random(16)[(i*4+j) % 16]-.5)*.22
        img = k*ton[..., None]*(.80+.42*np.clip((b-g)/.22, 0, 1)*(1-.35*v))[..., None]*(1+szum(rng, H, W, 1.4, 6)[..., None]*.05); img = np.where((b < g)[..., None], hexrgb(m['fuga']), img); return (np.clip(img, 0, 1)*255).round().astype(np.uint8)
    if t == 'sciana':
        W, H = 384, 512; wy = m.get('wys', 3.2); img = np.zeros((H, W, 3)); z = (H - .5 - np.arange(H))/H*wy
        for a, b, c in m['pasy']: img[(z >= a) & (z < b)] = hexrgb(c)
        for a, b, c in m['pasy'][1:]:                       # delikatna linia odcięcia farby
            img[np.abs(z - a) < wy/H*0.8] *= 0.93
        n = szum(rng, H, W, 0.4, 40)*0.006 + szum(rng, H, W, 2.4)*0.003
        return (np.clip(img*(1 + n[..., None]), 0, 1)*255).round().astype(np.uint8)
    if t == 'boazeria':
        W, H = 480, 512; z = (H - .5 - np.arange(H))/H*3.2; x = (np.arange(W) + .5)/W*2.4; d = m['deska']; i = (x/d).astype(int); u = x/d - i
        ton = 1 + (ziarno(nazwa+'d').random(int(2.4/d)+2)[i] - .5)*0.08
        n = np.repeat(szum(rng, 1*H//8, W, 0.8), 8, 0)[:H]*0.022
        img = np.ones((H, W, 3))*k*(ton[None, :, None])*(1 + n[..., None]); f = (u < 0.05) | (u > 0.95); img[:, f] *= m.get('fuga', 0.74)
        if m['gora'] < 3.2: img[z > m['gora']] = hexrgb(m['wyzej']); img[np.abs(z - m['gora']) < .03] = k*0.75
        return (np.clip(img, 0, 1)*255).round().astype(np.uint8)
    if t == 'drewno':
        y, x = np.mgrid[0:256, 0:512].astype(float); y += szum(rng, 256, 512, 3.4)*1.6          # słoje wzdłuż x, lekko pofalowane, okresowe w obu osiach
        def slady(h, w, beta):                                          # szum rzadki wzdłuż włókien, gęsty w poprzek
            g = szum(rng, h, w, beta); a = y*h/256; b = x*w/512; i, j = np.floor(a).astype(int), np.floor(b).astype(int); p, q = a-i, b-j; q = q*q*(3-2*q); f = lambda m, n: g[m % h, n % w]
            return (f(i, j)*(1-q) + f(i, j+1)*q)*(1-p) + (f(i+1, j)*(1-q) + f(i+1, j+1)*q)*p
        n = slady(256, 8, .8)*.03 + slady(64, 4, 1.2)*.045 + slady(12, 3, 1.)*.025; n -= np.clip(slady(256, 24, .2)-1.5, 0, 2)*.05
        return (np.clip(k*(1 + n[..., None]), 0, 1)*255).round().astype(np.uint8)
    if t == 'pcv':
        k2 = k+(hexrgb(m['kolor2'])-k)*.55; a = szum(rng, H, W, 0.7, 20); b = szum(rng, H, W, 0.5, 40); img = np.ones((H, W, 3))*k
        img = np.where((a > 0.9)[..., None], k2, img); img = np.where((b > 1.6)[..., None], np.minimum(k*1.035, 1), img)
        img *= 1 + szum(rng, H, W, 2.2)[..., None]*0.004; return (np.clip(img, 0, 1)*255).round().astype(np.uint8)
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
        a = {'tynk': (0.007, 0.003), 'tynk_gruby': (0.035, 0.022), 'beton': (0.03, 0.05), 'papa': (0.06, 0.035), 'asfalt': (0.085, 0.03), 'trawa': (0.17, 0.09)}[t]
        n = szum(rng, H, W, 0.5, 24)*a[0] + szum(rng, H, W, 2.2)*a[1]; img = k*(1 + n[..., None])
        if t == 'trawa': img = img*(1 + szum(rng, H, W, 1.6, 4)[..., None]*np.array([.06, .02, .05]))
        return (np.clip(img, 0, 1)*255).round().astype(np.uint8)
    if t == 'kostka':
        n = 16; y, x = np.mgrid[0:H, 0:W]/px; r = (y*n).astype(int); x2 = (x*n/2 + (r % 2)*0.5) % (n/2); i = x2.astype(int); u, v = x2 - i, y*n - r
        ton = 1 + (ziarno(nazwa+'p').random(4096)[(i*37 + r*101) % 4096] - .5)*0.18; img = k*ton[..., None]*(1 + szum(rng, H, W, 0.8, 20)[..., None]*0.03)
        img = np.where(((u < .04) | (u > .96) | (v < .08) | (v > .92))[..., None], img*0.72, img); return (np.clip(img, 0, 1)*255).round().astype(np.uint8)
    if t == 'plyty':                                          # płyty chodnikowe 50x50 cm
        y, x = np.mgrid[0:H, 0:W]/px*4; i, j = x.astype(int), y.astype(int); u, v = x-i, y-j; ton = 1+(ziarno(nazwa+'p').random(16)[(i*4+j) % 16]-.5)*.10; img = k*ton[..., None]*(1+szum(rng, H, W, .8, 16)[..., None]*.035)
        img = np.where(((u < .02) | (u > .98) | (v < .02) | (v > .98))[..., None], img*.68, img); return (np.clip(img, 0, 1)*255).round().astype(np.uint8)
    if t == 'pustak':                                         # białe bloczki 50x25 cm na 1x1 m
        y, x = np.mgrid[0:H, 0:W]/px; r = (y*4).astype(int); x2 = (x*2+(r % 2)*.5) % 2; i = x2.astype(int); u, v = x2-i, y*4-r; img = np.ones((H, W, 3))*k*(1+szum(rng, H, W, 1.0, 12)[..., None]*.02); img = np.where(((u < .02) | (u > .98) | (v < .04) | (v > .96))[..., None], img*.82, img); return (np.clip(img, 0, 1)*255).round().astype(np.uint8)
    if t == 'dachowka':
        y, x = np.mgrid[0:H, 0:W]/px*2; v = (y*3) % 1; u = (x*4) % 1; img = k*(.78+.26*v[..., None])*(1-.16*np.abs(u-.5)[..., None]*2)*(1+szum(rng, H, W, 1.2)[..., None]*.05); return (np.clip(img, 0, 1)*255).round().astype(np.uint8)
    if t == 'blacha':
        x = np.arange(W)/W*4 % 1; s = np.where(x < .12, .86, np.where(x > .9, 1.06, 1.0)); return (np.clip(np.ones((H, W, 3))*k*s[None, :, None], 0, 1)*255).round().astype(np.uint8)
    raise ValueError(t)

def siatka_drutowa(px=256, n=16):
    """kafel siatki ogrodzeniowej: skośne druty z kanałem alfa"""
    from PIL import Image
    y, x = np.mgrid[0:px, 0:px]*n/px; d = np.minimum(*(np.abs((v+.5) % 1-.5) for v in (x+y, x-y)))/math.sqrt(2)*px/n; a = np.clip(1.25-d, 0, 1); im = np.zeros((px, px, 4)); im[..., :3] = hexrgb('#5b675e'); im[..., 3] = a*.95; return Image.fromarray((im*255).round().astype(np.uint8), 'RGBA')

def haft(px=512, k=3):
    """haftowany tiul z kanałem alfa, 0,48 × 0,96 m: od dołu koronkowy brzeg (do 0,30), kwiaty (do 0,78) i gładka siatka"""
    from PIL import Image, ImageDraw
    f = px*k/.48; H = int(.96*f); im = Image.new('L', (px*k, H), 92); d = ImageDraw.Draw(im); g = np.random.default_rng(11)
    def wsz(x, fn): [fn(x+o) for o in (-.48, 0, .48)]                 # wzór przechodzi przez bok kafla
    def P(x, y): return x*f, H-y*f
    def kolo(x, y, r, w): d.ellipse([*P(x-r, y+r), *P(x+r, y-r)], fill=w)
    def kwiat(x, y, r, n=14, w=214, a0=0.):
        def ry(X):
            for i in range(n):
                a = a0+2*math.pi*i/n; c, s = math.cos(a), math.sin(a); b = r*.62*math.pi/n*1.12; q = [(.26, 0), (.45, .7), (.72, 1.), (.92, .72), (1., 0), (.92, -.72), (.72, -1.), (.45, -.7)]; d.polygon([P(X+c*r*u-s*b*v, y+s*r*u+c*b*v) for u, v in q], fill=w)
            kolo(X, y, r*.21, w); kolo(X, y, r*.10, 110)
        wsz(x, ry)
    def listek(x, y, a, l=.030, w=190):
        def ry(X): c, s = math.cos(a), math.sin(a); d.polygon([P(X+c*l*u-s*l*v, y+s*l*u+c*l*v) for u, v in ((0, 0), (.35, .17), (.7, .15), (1, 0), (.7, -.15), (.35, -.17))], fill=w)
        wsz(x, ry)
    def lodyga(p, w=176): wsz(0, lambda X: d.line([P(X+x, y) for x, y in p], fill=w, width=int(.0022*f), joint='curve'))
    for i, (y, xs) in enumerate(((.38, (.07, .235, .40)), (.54, (.15, .32, .475)), (.70, (.065, .225, .39)))):
        for x in xs:
            r = g.uniform(.036, .047); a = g.uniform(0, 6.28); yk = y+g.uniform(-.012, .012); kwiat(x, yk, r, 14, 214, a); b = g.uniform(-.5, .5); q = [(x+.055*math.sin(b+t*.9)*t*1.3, yk-r*.9-.045*t) for t in np.linspace(0, 1, 7)]; lodyga(q); listek(*q[3], 3.6+b, .026); listek(*q[4], -.5+b, .026)
            for _ in range(3): xk, k2 = x+g.uniform(-.075, .075), y+g.uniform(-.07, .07); wsz(xk, lambda X: kolo(X, k2, .0032, 200))
    lodyga([(x, .155+.022*math.sin(x/.48*4*math.pi)) for x in np.linspace(0, .48, 60)], 200)                      # girlanda nad brzegiem
    for i in range(4): x = .06+i*.12; kwiat(x, .155+(.030 if i % 2 else -.028), .040, 16, 222, i*.4); [listek(x+.06, .155, a, .034, 204) for a in (.7, 2.4, 3.9, 5.5)]; kwiat(x+.06, .245, .019, 9, 200, i*.7)
    for y, w in ((.066, 222), (.073, 206), (.292, 190)): wsz(0, lambda X: d.line([P(X-.01, y), P(X+.49, y)], fill=w, width=int(.0028*f)))
    for i in range(16): x = (i+.5)*.03; kolo(x, .054, .0095, 224); kolo(x, .054, .0050, 14)
    a = np.asarray(im, np.float32); y, x = np.mgrid[0:H, 0:px*k]; x = x/f; y = (H-1-y)/f; luk = .030-.022*np.abs(np.sin(x/.06*math.pi))**.7; a = np.where(y < luk, 0, np.where(y < luk+.012, 226, np.where((y < .046) & (a < 120), 150, a)))
    a = a*(1+.05*np.sin(x*2*math.pi/.48*96)*np.sin(y*2*math.pi/.96*192)); im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).resize((px, 2*px), Image.LANCZOS); o = Image.new('RGBA', im.size, (247, 246, 241, 0)); o.putalpha(im); return o

def boisko_szkolne(m, rng):
    """boiska na zewnątrz: linie według ortofotomapy; układ x wzdłuż boiska, y w dół, w ramce z pola „ramka”"""
    from PIL import Image, ImageDraw
    x0, y0, x1, y1 = m['ramka']; f = 80; im = Image.new('RGB', (int((x1-x0)*f), int((y1-y0)*f)), m['kolor']); d = ImageDraw.Draw(im); X = lambda x: (x-x0)*f; Y = lambda y: (y-y0)*f; bi = m.get('linie', '#e6e9ea')
    def li(*p, gr=.055): d.line([(X(a), Y(b)) for a, b in p], fill=bi, width=int(gr*f))
    def pr(a, b, c, e): li((a, b), (c, b), (c, e), (a, e), (a, b))
    def luk(x, y, r, a0, a1, kreska=False):
        n = max(10, int(abs(a1-a0)/3)); q = [(x+r*math.cos(math.radians(a0+(a1-a0)*i/n)), y+r*math.sin(math.radians(a0+(a1-a0)*i/n))) for i in range(n+1)]
        for i in range(n):
            if not kreska or i % 2 == 0: li(q[i], q[i+1])
    def znak(x, y, r, tlo, kol):
        if tlo: d.ellipse((X(x-r), Y(y-r), X(x+r), Y(y+r)), fill=tlo)
        for q in (1., .72): luk(x, y, r*q, 0, 360)
        for a in (0, 60, 120):
            c, s = math.cos(math.radians(a)), math.sin(math.radians(a)); li(*[(x+r*.6*math.cos(t)*c-r*.22*math.sin(t)*s, y+r*.6*math.cos(t)*s+r*.22*math.sin(t)*c) for t in np.linspace(0, 2*np.pi, 40)], gr=.05)
        d.ellipse((X(x-.12*r), Y(y-.12*r), X(x+.12*r), Y(y+.12*r)), fill=kol)
    if m['uklad'] == 'koszykowka':
        cy = 7.9; pr(1.9, .4, 29.9, 15.4); li((15.9, .4), (15.9, 15.4)); znak(15.9, cy, 1.75, '#a5473f', bi)
        for z, b in ((1, 1.9), (-1, 29.9)): pr(b, cy-2.45, b+z*5.8, cy+2.45); luk(b+z*5.8, cy, 1.8, -90 if z > 0 else 90, 90 if z > 0 else 270); luk(b+z*1.575, cy, 6.25, -90 if z > 0 else 90, 90 if z > 0 else 270); [li((b, cy+q*6.25), (b+z*1.575, cy+q*6.25)) for q in (-1, 1)]; luk(b+z*1.575, cy, 1.25, -90 if z > 0 else 90, 90 if z > 0 else 270)
        pr(33, -1.15, 42, 16.85); li((33, 7.85), (42, 7.85)); li((33, 4.85), (42, 4.85)); li((33, 10.85), (42, 10.85))
    else:
        cy = 10.3; pr(1.55, .35, 40.35, 20.25); li((20.95, .35), (20.95, 20.25)); z = znak_szkoly(1.7, f, bi).rotate(180); d.ellipse((X(20.95-1.7), Y(cy-1.7), X(20.95+1.7), Y(cy+1.7)), fill=m['kolor']); im.paste(z, (int(X(20.95)-z.width/2), int(Y(cy)-z.height/2)), z)
        for z, b in ((1, 1.55), (-1, 40.35)):
            for r, kr in ((6, False), (9, True)):
                if kr: [li((b+z*r, cy-1.5+k*.3), (b+z*r, cy-1.35+k*.3)) for k in range(10)]
                else: li((b+z*r, cy-1.5), (b+z*r, cy+1.5))
                t = 90 if r == 6 else 82; luk(b, cy+1.5, r, 0 if z > 0 else 180, t if z > 0 else 180-t, kr); luk(b, cy-1.5, r, 0 if z > 0 else 180, -t if z > 0 else 180+t, kr)
            li((b+z*7, cy-.5), (b+z*7, cy+.5))
    W, H = 2048, 1024; im = np.asarray(im.resize((W, H), Image.LANCZOS)).astype(float)/255; im *= 1+szum(rng, H, W, .4, 60)[..., None]*.022+szum(rng, H, W, 2.0)[..., None]*.02; return (np.clip(im, 0, 1)*255).round().astype(np.uint8)

def srednia(img):
    """średni kolor w przestrzeni liniowej"""
    a = img.reshape(-1, 3)/255.0; lin = np.where(a <= .04045, a/12.92, ((a+.055)/1.055)**2.4); return lin.mean(0)
