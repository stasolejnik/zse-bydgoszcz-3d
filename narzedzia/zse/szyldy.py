"""Atlas szyldów, tablic i ekranów. Wszystko rysowane od zera (bez zdjęć)."""
import math, zlib
import numpy as np
from PIL import Image, ImageDraw, ImageFont

F = {'sans': '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf', 'sansb': '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf',
     'serif': '/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf', 'mono': '/usr/share/fonts/truetype/liberation/LiberationMono-Bold.ttf'}
def czcionka(n, px): return ImageFont.truetype(F[n], max(4, int(px)))

def napis(d, tekst, pole, font='sansb', kol='white', maks=None, odstep=1.12):
    """wielowierszowy tekst wyśrodkowany i dopasowany do pola (x0,y0,x1,y1)"""
    x0, y0, x1, y1 = pole; w = tekst.split('\n'); px = maks or (y1-y0)
    while px > 5:
        f = czcionka(font, px); szer = max(d.textlength(t, font=f) for t in w); wys = px*odstep*len(w)
        if szer <= x1-x0 and wys <= y1-y0: break
        px *= .94
    y = (y0+y1)/2 - px*odstep*(len(w)-1)/2
    for t in w: d.text(((x0+x1)/2, y), t, font=f, fill=kol, anchor='mm'); y += px*odstep

def orzel(d, x, y, s, tlo='#c8202b', orl='#f4f2ee', zl='#d9ae3c'):
    """uproszczone godło: tarcza z białym orłem (rysunek własny)"""
    P = lambda *p: [(x + a*s, y + b*s) for a, b in p]
    d.polygon(P((0, 0), (1, 0), (1, .78), (.92, .94), (.62, 1.02), (.5, 1.16), (.38, 1.02), (.08, .94), (0, .78)), fill=tlo, outline=zl)
    for z in (1, -1):
        m = lambda *p: P(*[(.5 + z*(a-.5), b) for a, b in p])
        d.polygon(m((.54, .34), (.66, .16), (.80, .10), (.92, .16), (.94, .30), (.90, .52), (.86, .70), (.80, .60), (.78, .78), (.71, .64), (.68, .80), (.62, .64), (.56, .66)), fill=orl)
        d.line(m((.60, .36), (.76, .22), (.88, .24)), fill='#cfcac0', width=max(1, int(s*.012)))
        d.polygon(m((.54, .74), (.66, .86), (.70, .92), (.62, .90), (.60, .95), (.54, .84)), fill=zl)
    d.polygon(P((.42, .32), (.58, .32), (.60, .62), (.55, .80), (.45, .80), (.40, .62)), fill=orl); d.polygon(P((.44, .80), (.56, .80), (.62, .98), (.54, .94), (.5, 1.02), (.46, .94), (.38, .98)), fill=orl)
    d.ellipse(P((.43, .17), (.56, .34)), fill=orl); d.polygon(P((.44, .22), (.34, .27), (.44, .29)), fill=zl)
    d.polygon(P((.42, .18), (.41, .06), (.46, .11), (.5, .04), (.54, .11), (.59, .06), (.58, .18)), fill=zl)

def polska(d, x, y, s, wyp, obr, gr=2):
    p = [(.16, .11), (.30, .05), (.42, .02), (.50, .01), (.505, .06), (.55, .09), (.60, .07), (.88, .08), (.93, .13), (.95, .30), (.98, .42), (.92, .48), (.96, .62), (1.0, .72), (.98, .80), (.88, .92), (.90, 1.0), (.80, .96), (.72, .97), (.64, .95), (.60, .99), (.55, .95), (.50, .93), (.46, .88), (.40, .84), (.36, .86), (.33, .78), (.24, .74), (.20, .77), (.18, .72), (.10, .69), (.08, .60), (.05, .50), (.04, .42), (0, .34), (.03, .24), (.01, .14)]
    q = [(x+a*s, y+b*s*.93) for a, b in p]; d.polygon(q, fill=wyp); d.line(q+[q[0]], fill=obr, width=gr); return q

class Szyldy:
    def __init__(self, W=2048, H=2048):
        self.W, self.H = W, H; self.im = Image.new('RGB', (W, H), (214, 212, 206)); self.wolne = [(0, 0, W, H)]; self.r = {}
    def miejsce(self, w, h):
        """wybiera najlepiej dopasowany wolny prostokąt (metoda MaxRects) i zwraca lewy górny róg pola w x h"""
        P = min(((min(c-a-w, d-b-h), max(c-a-w, d-b-h), b, a) for a, b, c, d in self.wolne if c-a >= w and d-b >= h), default=None)
        if P is None: return None
        x, y = P[3], P[2]; n = []
        for a, b, c, d in self.wolne:
            if x >= c or x+w <= a or y >= d or y+h <= b: n.append((a, b, c, d)); continue
            n += [q for q in ((a, b, x, d), (x+w, b, c, d), (a, b, c, y), (a, y+h, c, d)) if q[2]-q[0] > 20 and q[3]-q[1] > 12]
        n = sorted(set(n)); self.wolne = [q for q in n if not any(o != q and o[0] <= q[0] and o[1] <= q[1] and o[2] >= q[2] and o[3] >= q[3] for o in n)]; return x, y
    def daj(self, klucz, w, h, rysuj):
        """zwraca (u0,v0,u1,v1); rysuj(obraz_d, w, h, im) wywoływane raz"""
        if klucz in self.r: return self.r[klucz]
        w, h = int(w), int(h); p = self.miejsce(w+4, h+4)
        if p is None: raise RuntimeError(f'atlas szyldów pełny przy {klucz}')
        x, y = p[0]+2, p[1]+2
        im = Image.new('RGB', (w*2, h*2), 'white'); d = ImageDraw.Draw(im); im2 = rysuj(d, w*2, h*2, im); im = (im2 or im).resize((w, h), Image.LANCZOS)
        a = np.asarray(im); b = np.pad(a, ((2, 2), (2, 2), (0, 0)), 'edge'); self.im.paste(Image.fromarray(b), (x-2, y-2))
        self.r[klucz] = ((x+.5)/self.W, (y+.5)/self.H, (x+w-.5)/self.W, (y+h-.5)/self.H); return self.r[klucz]
    # ------- gotowe wzory
    def tabliczka(self, tekst, tlo='#1f3f7a', kol='white', w=96, h=48, font='sansb'):
        def r(d, W, H, im): d.rectangle((0, 0, W, H), fill=tlo); d.rectangle((3, 3, W-4, H-4), outline=kol, width=2); napis(d, tekst, (W*.07, H*.1, W*.93, H*.9), font, kol)
        return self.daj(('tab', tekst, tlo, kol, w, h), w, h, r)
    def czerwona(self, tekst, w=320, h=100):
        def r(d, W, H, im): d.rectangle((0, 0, W, H), fill='#9d1f24'); d.rectangle((8, 8, W-9, H-9), outline='#efe6d8', width=4); napis(d, tekst, (W*.05, H*.1, W*.95, H*.9), 'serif', '#f6efe4')
        return self.daj(('cz', tekst), w, h, r)
    def obiekt(self):
        def r(d, W, H, im):
            d.rectangle((0, 0, W, H), fill='#132a55'); d.rectangle((0, 0, W*.32, H), fill='#132a55'); d.line((W*.33, H*.08, W*.33, H*.92), fill='white', width=3)
            d.polygon([(W*.05, H*.32), (W*.22, H*.2), (W*.27, H*.42), (W*.10, H*.56)], fill='white'); d.ellipse((W*.03, H*.40, W*.10, H*.62), outline='white', width=4); d.line((W*.17, H*.5, W*.22, H*.82), fill='white', width=6)
            napis(d, 'OBIEKT\nMONITOROWANY', (W*.36, H*.08, W*.98, H*.92), 'sansb', 'white')
        return self.daj('obiekt', 192, 56, r)
    def godlo(self):
        def r(d, W, H, im): d.rectangle((0, 0, W, H), fill='#f0eadc'); orzel(d, W*.08, H*.05, W*.84)
        return self.daj('godlo', 128, 160, r)
    def korek(self, nr=0, w=320, h=192, tlo='#c49b67'):
        def r(d, W, H, im):
            g = np.random.default_rng(100+nr); n = np.clip(g.normal(0, 9, (H, W, 1)) + np.array(Image.new('RGB', (1, 1), tlo).getpixel((0, 0))), 0, 255).astype(np.uint8); im.paste(Image.fromarray(np.repeat(n, 1, 2) if n.shape[2] == 3 else n)); d = ImageDraw.Draw(im)
            kol = ['#ffffff', '#fdfdf6', '#f7f3d8', '#e4eef9', '#fbe3dd', '#e5f3e0', '#fff4b8']; x = W*.03
            while x < W*.92:
                bw = g.uniform(.09, .16)*W; y = H*.05
                while y < H*.80:
                    bh = bw*g.choice([1.3, .72, 1.0]); 
                    if y+bh > H*.97: break
                    if g.random() < .82:
                        c = kol[g.integers(len(kol))]; dx, dy = g.uniform(-3, 3, 2); d.rectangle((x+dx, y+dy, x+bw+dx, y+bh+dy), fill=c, outline='#c8c4b8')
                        if g.random() < .45: d.rectangle((x+dx+bw*.1, y+dy+bh*.1, x+dx+bw*.9, y+dy+bh*.45), fill=['#7fa7cf', '#cf8f6f', '#8fb879', '#c9b45c'][g.integers(4)])
                        for k in range(int(bh*.45/7)): yy = y+dy+bh*.52+k*7; d.line((x+dx+bw*.1, yy, x+dx+bw*g.uniform(.6, .9), yy), fill='#8d8d8d', width=2)
                        d.ellipse((x+dx+bw/2-4, y+dy+2, x+dx+bw/2+4, y+dy+10), fill=['#c23b32', '#2f5f9a', '#3f7a55'][g.integers(3)])
                    y += bh + H*.04
                x += bw + W*.025
        return self.daj(('korek', nr, w, h), w, h, r)
    def korek_hol(self, pole):
        """tablica z holu II piętra: rozmieszczenie i barwy kartek z panoramy 22 i kadru 30,0 s, treść umowna; x, y w ułamkach pola"""
        A = [(.03, .10, .10, .32, '#eef0f8', 1), (.11, .24, .17, .34, '#f4f1e8', 0), (.19, .24, .25, .37, '#7c8a4c', 0), (.27, .25, .33, .45, '#f7f7f4', 0), (.33, .25, .40, .44, '#3a4660', 0), (.41, .27, .78, .46, '#f8f7f3', 6), (.03, .42, .13, .65, '#dfe5f6', 1), (.19, .40, .24, .66, '#efeee6', 0), (.24, .48, .38, .67, '#6f7a5e', 1),
             (.43, .50, .64, .72, '#f5f3ee', 4), (.64, .53, .72, .74, '#2f4b41', 0), (.73, .54, .90, .74, '#f5f3ee', 3), (.92, .57, .98, .75, '#e26a6a', 0), (.02, .73, .21, .93, '#d9d3ea', 1), (.22, .77, .42, .94, '#f7f5ee', 2), (.49, .80, .87, .96, '#f2f0f3', 7), (.90, .80, .96, .87, '#f4f1e8', 0)]
        B = [(.02, .04, .30, .32, '#f3f1f6', 1), (.04, .33, .24, .58, '#f58a2c', 0), (.02, .54, .27, .80, '#f7913a', 0), (.42, .12, .60, .50, '#ee5560', 0), (.38, .50, .64, .78, '#f8f8f5', 0), (.77, .32, .95, .50, '#cfe6b4', 0), (.74, .51, .97, .77, '#83c832', 0), (.02, .80, .26, .99, '#f1efea', 3), (.28, .79, .45, .99, '#f7f6f2', 1), (.46, .79, .62, .99, '#f7f6f2', 1), (.64, .78, .80, .99, '#f7f6f2', 1)]
        def r(d, W, H, im):
            g = np.random.default_rng(31); n = np.clip(g.normal(0, 8, (H, W, 1))+np.array([188, 132, 74]), 0, 255).astype(np.uint8); im.paste(Image.fromarray(n)); d = ImageDraw.Draw(im)
            for x0, y0, x1, y1, k, t in (A if pole == 'A2a' else B):
                x0, x1, y0, y1 = x0*W, x1*W, y0*H, y1*H; d.rectangle((x0, y0, x1, y1), fill=k, outline='#b9b4a6')
                for q in range(max(1, t)):
                    a = x0+(x1-x0)*(q+.12)/max(1, t); b = x0+(x1-x0)*(q+.88)/max(1, t)
                    if t > 1: d.line((x0+(x1-x0)*q/t, y0, x0+(x1-x0)*q/t, y1), fill='#c9c5ba')
                    if t: d.rectangle((a, y0+(y1-y0)*.12, a+(b-a)*g.uniform(.4, .95), y0+(y1-y0)*.42), fill=['#8a93a8', '#a6a08c', '#6f7f74', '#9a7f78'][g.integers(4)])
                    for yy in np.arange(y0+(y1-y0)*.55, y1-4, 6): d.line((a, yy, a+(b-a)*g.uniform(.55, .95), yy), fill='#a5a49e' if t else k)
            import math as m
            x, y, k = (.955, .10, '#4bb4d0') if pole == 'A2a' else (.93, .13, '#f2cf2e'); x *= W; y *= H; R = H*.085; d.polygon([(x+m.sin(i*m.pi/5)*R*(1 if i % 2 == 0 else .5), y-m.cos(i*m.pi/5)*R*(1 if i % 2 == 0 else .5)) for i in range(10)], fill=k); d.ellipse((x-R*.25, y-R*.25, x+R*.25, y+R*.25), fill='#f4e58a')
        return self.daj(('korek_hol', pole), 440, 230, r)
    def plakat(self, nr, w=112, h=152):
        def r(d, W, H, im):
            g = np.random.default_rng(500+nr); P = [('#f4f1e6', '#2f5f9a', '#c2452f'), ('#eaf2f7', '#1f3f7a', '#e3a531'), ('#f7efe4', '#6d3320', '#3f7a55'), ('#eef4ea', '#2f5648', '#b3302a'), ('#20304d', '#e8e6df', '#e3b431')][nr % 5]
            d.rectangle((0, 0, W, H), fill=P[0]); d.rectangle((W*.06, H*.05, W*.94, H*.17), fill=P[1]); t = nr % 4
            if t == 0:
                for k in range(6): h0 = g.uniform(.1, .5); d.rectangle((W*(.1+k*.135), H*(.78-h0), W*(.19+k*.135), H*.78), fill=P[1+k % 2])
            elif t == 1:
                for k in range(5): a = g.uniform(0, 6.28); d.line((W*.5, H*.48, W*.5+math.cos(a)*W*.34, H*.48+math.sin(a)*H*.24), fill=P[1], width=5); d.ellipse((W*.5+math.cos(a)*W*.34-14, H*.48+math.sin(a)*H*.24-14, W*.5+math.cos(a)*W*.34+14, H*.48+math.sin(a)*H*.24+14), fill=P[2])
                d.ellipse((W*.38, H*.4, W*.62, H*.57), fill=P[2])
            elif t == 2:
                q = [(W*(.1+.8*k/60), H*(.48+.2*math.sin(k/60*12.6))) for k in range(61)]; d.line((W*.1, H*.48, W*.9, H*.48), fill=P[1], width=3); d.line(q, fill=P[2], width=6)
            else:
                for j in range(6):
                    for i in range(4): d.rectangle((W*(.1+i*.205), H*(.23+j*.09), W*(.285+i*.205), H*(.30+j*.09)), fill=P[1+(i+j) % 2] if j == 0 else '#ffffff', outline=P[1], width=2)
            for k in range(4): d.line((W*.1, H*(.83+k*.035), W*g.uniform(.6, .9), H*(.83+k*.035)), fill='#8a8a86', width=3)
        return self.daj(('plakat', nr), w, h, r)
    def mapa(self, nr=0, w=224, h=192):
        def r(d, W, H, im):
            d.rectangle((0, 0, W, H), fill='#bcd9e8' if nr == 0 else '#e9efe6'); q = polska(d, W*.12, H*.06, W*.76, '#cfe0a8', '#a03a2c', 6)
            msk = Image.new('L', im.size, 0); ImageDraw.Draw(msk).polygon(q, fill=255); w2 = Image.new('RGB', im.size, '#cfe0a8'); e = ImageDraw.Draw(w2); g = np.random.default_rng(nr+9)
            e.rectangle((0, H*.72, W, H), fill='#e7c98a'); e.rectangle((0, H*.84, W, H), fill='#d9a066'); 
            for _ in range(26): x, y = g.uniform(.1, .9)*W, g.uniform(.05, .7)*H; b = g.uniform(8, 34); e.ellipse((x-b, y-b*.6, x+b, y+b*.6), fill=['#c2d798', '#dbe6b4', '#e6e2ae'][g.integers(3)])
            e.line([(W*.52, H*.95), (W*.58, H*.74), (W*.68, H*.6), (W*.60, H*.46), (W*.45, H*.36), (W*.46, H*.2), (W*.49, H*.05)], fill='#4b86b4', width=6); e.line([(W*.35, H*.86), (W*.3, H*.66), (W*.17, H*.55), (W*.13, H*.3)], fill='#4b86b4', width=5)
            im.paste(w2, (0, 0), msk); d.line(q+[q[0]], fill='#a03a2c', width=6)
            for x, y in ((.43, .31), (.63, .44), (.47, .09), (.33, .4), (.35, .66), (.55, .83), (.53, .55)): d.ellipse((W*x-7, H*y-7, W*x+7, H*y+7), fill='#b3302a')
        return self.daj(('mapa', nr), w, h, r)
    def krajobraz(self, nr=0, w=72, h=48):
        def r(d, W, H, im):
            g = np.random.default_rng(nr % 6+40); a, b, c = [('#7fb2dd', '#e8eef2', '#4f7f4a'), ('#e58a5a', '#f6d79a', '#5a4a5e'), ('#4f8fcf', '#cfe4f4', '#8a7a5a'), ('#8f5f9a', '#f2b58a', '#2f3a52'), ('#6fa8d8', '#f4f4ee', '#3f7f8a'), ('#3f6fa8', '#bfd8ea', '#6f8f4a')][nr % 6]; k = [np.array(Image.new('RGB', (1, 1), q).getpixel((0, 0)), float) for q in (a, b)]
            for y in range(H): u = min(1, y/(H*.62)); d.line((0, y, W, y), fill=tuple(int(v) for v in k[0]*(1-u)+k[1]*u))
            for t in range(3): y0 = H*(.55+.12*t); q = [(0, H)]+[(W*i/10, y0+H*.12*g.uniform(-1, 1)) for i in range(11)]+[(W, H)]; d.polygon(q, fill=tuple(int(v*(1-.18*t)) for v in Image.new('RGB', (1, 1), c).getpixel((0, 0))))
            if nr % 2: [d.rectangle((W*(.1+.12*i), H*g.uniform(.3, .55), W*(.18+.12*i), H*.75), fill=c) for i in range(7)]
        return self.daj(('kraj', nr % 6), w, h, r)
    def zegar(self):
        def r(d, W, H, im):
            d.rectangle((0, 0, W, H), fill='#f4f3ef'); 
            for k in range(12): a = k*math.pi/6; r0 = .36 if k % 3 else .32; d.line((W*(.5+r0*math.sin(a)), H*(.5-r0*math.cos(a)), W*(.5+.42*math.sin(a)), H*(.5-.42*math.cos(a))), fill='#222', width=5)
            for a, l, b in ((math.radians(300+5), .22, 9), (math.radians(60), .34, 6)): d.line((W*.5, H*.5, W*(.5+l*math.sin(a)), H*(.5-l*math.cos(a))), fill='#181818', width=b)
        return self.daj('zegar', 64, 64, r)
    def wyjscie(self):
        def r(d, W, H, im):
            d.rectangle((0, 0, W, H), fill='#118a47'); d.rectangle((W*.62, H*.15, W*.8, H*.85), fill='white'); d.ellipse((W*.30, H*.16, W*.38, H*.34), fill='white'); d.line([(W*.34, H*.36), (W*.30, H*.58), (W*.38, H*.68), (W*.34, H*.86)], fill='white', width=12); d.line([(W*.30, H*.58), (W*.22, H*.74), (W*.14, H*.74)], fill='white', width=12); d.line([(W*.22, H*.52), (W*.34, H*.42), (W*.44, H*.52)], fill='white', width=9); d.polygon([(W*.46, H*.5), (W*.54, H*.38), (W*.54, H*.62)], fill='white')
        return self.daj('wyjscie', 96, 48, r)
    def wyjscie_dol(self):
        def r(d, W, H, im):
            d.rectangle((0, 0, W, H), fill='#0d6a3b'); x = W*.25; d.line([(x, H*.14), (x, H*.8)], fill='white', width=int(H*.13)); d.line([(x-H*.24, H*.52), (x, H*.82), (x+H*.24, H*.52)], fill='white', width=int(H*.13), joint='curve')
            d.rectangle((W*.5, H*.1, W*.95, H*.9), fill='white'); g = '#0d6a3b'; d.ellipse((W*.76, H*.16, W*.83, H*.31), fill=g); w = int(H*.09)      # biegnący w dół po stopniach
            d.line([(W*.77, H*.34), (W*.7, H*.56)], fill=g, width=int(H*.14)); d.line([(W*.77, H*.36), (W*.86, H*.48), (W*.91, H*.42)], fill=g, width=w); d.line([(W*.75, H*.37), (W*.65, H*.4), (W*.62, H*.52)], fill=g, width=w)
            d.line([(W*.7, H*.56), (W*.79, H*.62), (W*.77, H*.78)], fill=g, width=w); d.line([(W*.7, H*.56), (W*.64, H*.68), (W*.56, H*.66)], fill=g, width=w); d.line([(W*.53, H*.76), (W*.67, H*.76), (W*.67, H*.85), (W*.92, H*.85)], fill=g, width=max(2, w//2))
        return self.daj('wyjscie_dol', 96, 48, r)
    def hydrant(self):
        def r(d, W, H, im): d.rectangle((0, 0, W, H), fill='#b9251f'); d.rectangle((6, 6, W-7, H-7), outline='white', width=5); d.ellipse((W*.25, H*.18, W*.75, H*.62), outline='white', width=12); d.ellipse((W*.4, H*.31, W*.6, H*.49), fill='white'); napis(d, 'HYDRANT', (W*.1, H*.68, W*.9, H*.92))
        return self.daj('hydrant', 80, 96, r)
    def pulpit(self, nr=0):
        def r(d, W, H, im):
            t = nr % 4; k = ['#2c5b8f', '#1d6d73', '#24304a', '#0f7a52'][t]; d.rectangle((0, 0, W, H), fill=k)
            for j in range(12): d.ellipse((W*(.5-.05*j), H*(.7-.05*j), W*(.7+.05*j), H*(1.0+.05*j)), outline=tuple(min(255, int(c*1.12)+4) for c in Image.new('RGB', (1, 1), k).getpixel((0, 0))), width=3)
            for i in range(4): d.rectangle((W*.03, H*(.05+.14*i), W*.075, H*(.12+.14*i)), fill='#e9edf2')
            d.rectangle((0, H*.93, W, H), fill='#16202e')
            if t in (1, 2): d.rectangle((W*.2, H*.12, W*.85, H*.8), fill='#f4f5f6'); d.rectangle((W*.2, H*.12, W*.85, H*.18), fill='#3a4a62'); [d.line((W*.24, H*(.25+.05*m), W*(.4+.09*(m*7 % 5)), H*(.25+.05*m)), fill='#7a8592', width=4) for m in range(10)]
        return self.daj(('pulpit', nr % 4), 128, 74, r)
    def ekran_tekst(self, tekst, tlo='#e9edf0', kol='#26415f', w=224, h=132, font='sansb'):
        def r(d, W, H, im): d.rectangle((0, 0, W, H), fill=tlo); napis(d, tekst, (W*.08, H*.15, W*.92, H*.85), font, kol)
        return self.daj(('ekr', tekst, tlo, w, h), w, h, r)
    def tablica(self, tekst='', w=320, h=128, tlo='#2a4538'):
        def r(d, W, H, im):
            g = np.random.default_rng(zlib.crc32(tekst.encode())); b = np.array(Image.new('RGB', (1, 1), tlo).getpixel((0, 0)))[None, None]; n = g.normal(0, 1, (H//16+1, W//40+1)); n = np.asarray(Image.fromarray((n*30+128).clip(0, 255).astype(np.uint8)).resize((W, H), Image.BICUBIC)).astype(float)-128
            im.paste(Image.fromarray((b + n[..., None]*.05).clip(0, 255).astype(np.uint8))); d = ImageDraw.Draw(im)
            if tekst: napis(d, tekst, (W*.06, H*.1, W*.94, H*.8), 'sans', '#e9efe9', maks=H*.17)
        return self.daj(('tabl', tekst, w, h, tlo), w, h, r)
    def zapisz(self, plik=None):
        return self.im if plik is None else self.im.save(plik)
SZYLDY = Szyldy()
