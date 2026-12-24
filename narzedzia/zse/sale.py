"""Wyposażenie odtworzone ze zdjęć w ogłoszeniach szkoły (2023–2026): pokój nauczycielski, warsztat,
stołówka, pracownie i automat z rowerem. Przód elementu patrzy na +z, środek podstawy leży w zerze."""
import math
import numpy as np
from .elementy import element, _szyba
from .meble import nogi, ramka, stol
from .siatka import Siatka, PALETA
from .szyldy import SZYLDY, czcionka, napis

JASNA = '#cf9d5e|0.5'; MAHON = '#a9562f|0.32'; RAMA_MAHON = '#7b3522|0.42'

def plyta(s, pkt, z0, z1, kol, uvr=None, bb=None):
    """pionowa płyta o dowolnym obrysie w płaszczyźnie xy; uvr = rysunek z atlasu rozpięty na prostokącie bb"""
    from shapely.geometry import Polygon
    from shapely.geometry.polygon import orient
    from .rdzen import triangulacja
    w = orient(pkt if hasattr(pkt, 'exterior') else Polygon(pkt)); P, T = triangulacja(w); n = len(P)
    for z, zn in ((z1, 1), (z0, -1)):
        V = np.stack([P[:, 0], P[:, 1], np.full(n, z)], 1); N = np.tile((0, 0, zn), (n, 1))
        if zn > 0 and uvr:
            u0, v0, u1, v1 = uvr; x0, x1, y0, y1 = bb; s._d('szyldy', V, N, np.stack([u0+(u1-u0)*(P[:, 0]-x0)/(x1-x0), v1+(v0-v1)*(P[:, 1]-y0)/(y1-y0)], 1), T)
        else: s._d('paleta', V, N, np.tile(PALETA.uv(kol if not kol.startswith('d:') else '#a9743f|0.5'), (n, 1)), T if zn > 0 else T[:, ::-1])
    q = list(w.exterior.coords)[:-1]
    for a, b in zip(q, q[1:]+q[:1]): s.czworokat([(a[0], a[1], z1), (a[0], a[1], z0), (b[0], b[1], z0), (b[0], b[1], z1)], kol)

def _kolo(r, x=0, y=0, n=36): return [(x+r*math.cos(2*math.pi*i/n), y+r*math.sin(2*math.pi*i/n)) for i in range(n)]

# ------------------------------------------------------------------ ŚCIANY I ZEGARY
@element('emblemat')
def emblemat(d=1.0, gr=.035):
    """drewniana tarcza z holu: pierścień z napisem, atom, pas z nazwą miasta i romb z błyskawicą (rysunek własny według zdjęcia)"""
    from shapely.geometry import Polygon, box
    from shapely.ops import unary_union
    from PIL import Image, ImageDraw
    s = Siatka(); R = d/2; X0, X1, Y0, Y1 = -1.08, 1.08, -1.02, 1.24; dr, ci, cz = '#c08a4c', '#5d1a14', '#a5382a'
    def r(q, W, H, im):
        X = lambda x: (x-X0)/(X1-X0)*W; Y = lambda y: (Y1-y)/(Y1-Y0)*H; f = W/(X1-X0); o = lambda x, y, k, kol, ob=None, g=1: q.ellipse((X(x-k), Y(y+k), X(x+k), Y(y-k)), fill=kol, outline=ob, width=g)
        q.rectangle((0, 0, W, H), fill=dr); g = np.random.default_rng(4)
        for i in range(46): y = g.uniform(0, H); q.line((0, y, W, y+g.uniform(-9, 9)), fill=['#b57f43', '#c99556', '#ba8547'][i % 3], width=3)
        o(0, 0, .74, cz)
        for a in (40, -40):
            c, n = math.cos(math.radians(a)), math.sin(math.radians(a)); p = [(X(.66*math.cos(t)*c-.27*math.sin(t)*n), Y(.02+.66*math.cos(t)*n+.27*math.sin(t)*c)) for t in np.linspace(0, 2*math.pi, 80)]; q.line(p, fill='#cf9a58', width=max(2, int(.028*f)), joint='curve')
        for i, (x, y) in enumerate(((-.16, .42), (.42, .2), (-.48, -.05), (.44, -.24), (-.16, -.28))): o(x, y, .1, '#d9c79c', '#8a6231', 3); q.rectangle((X(x-.05), Y(y+.03), X(x+.05), Y(y-.03)), fill=['#5b5a4a', '#746c55', '#4c4a44', '#8b4a3c', '#6a6350'][i])
        o(0, .08, .13, '#efe9dc', '#8a6231', 4); [q.line([(X(.09*math.cos(t)*math.cos(a)-.035*math.sin(t)*math.sin(a)), Y(.08+.09*math.cos(t)*math.sin(a)+.035*math.sin(t)*math.cos(a))) for t in np.linspace(0, 2*math.pi, 30)], fill='#2b2523', width=3) for a in (.5, 1.55, 2.6)]
        q.rectangle((0, Y(-.4), W, Y(-.64)), fill='#c79252'); q.line((0, Y(-.4), W, Y(-.4)), fill='#7b532b', width=3); q.line((0, Y(-.64), W, Y(-.64)), fill='#7b532b', width=3); q.text((X(0), Y(-.52)), 'BYDGOSZCZ', font=czcionka('sansb', .2*f), fill=ci, anchor='mm')
        def luk(t, kat, rozp, px, rad, dol):                                # litery wzdłuż pierścienia, rozłożone na kąt rozp
            fo = czcionka('sansb', px*f); w = [fo.getlength(z)/(rad*f) for z in t]; o = (math.radians(rozp)-sum(w))/len(t); w = [q+o for q in w]; a = math.radians(kat)+(-1 if dol else 1)*sum(w)/2
            for z, b in zip(t, w):
                k = a-(b/2 if not dol else -b/2); a += -b if not dol else b; n = int(.42*f); L = Image.new('L', (n, n), 0); ImageDraw.Draw(L).text((n/2, n/2), z, font=fo, fill=255, anchor='mm'); L = L.rotate(math.degrees(k)-90 if not dol else math.degrees(k)+90, Image.BICUBIC); im.paste(Image.new('RGB', (n, n), ci), (int(X(rad*math.cos(k))-n/2), int(Y(rad*math.sin(k))-n/2)), L)
        luk('Zespół', 149, 74, .22, .865, False); luk('Szkół', 27, 66, .22, .865, False); luk('Elektronicznych', -90, 92, .165, .868, True)
        q.polygon([(X(x), Y(y)) for x, y in ((0, 1.24), (.17, .93), (0, .6), (-.17, .93))], fill='#d1a165', outline='#7b532b'); q.polygon([(X(x), Y(y)) for x, y in ((.02, 1.16), (-.1, .9), (.0, .93), (-.045, .74), (-.075, .755), (-.03, .65), (.055, .735), (.01, .735), (.1, 1.0), (.0, .985), (.08, 1.14))], fill='#8f1f19')
    u = SZYLDY.daj('emblemat', 216, 226, r); w = unary_union([Polygon(_kolo(1.0, n=48)), Polygon([(0, 1.24), (.17, .93), (0, .6), (-.17, .93)]), box(-1.06, -.64, 1.06, -.4)])
    plyta(s, Polygon([(x*R, R+y*R) for x, y in w.exterior.coords]), 0, gr, '#9a6b38|0.5', u, (X0*R, X1*R, R+Y0*R, R+Y1*R)); return s

@element('zegar_brazowy')
def zegar_brazowy(d=.36):
    """okrągły zegar z brązową tarczą i jasnymi cyframi"""
    s = Siatka(); R = d/2
    def r(q, W, H, im):
        q.rectangle((0, 0, W, H), fill='#4a1d17'); c = W/2; q.ellipse((c*.1, c*.1, c*1.9, c*1.9), fill='#54231b')
        for k in range(60): a = math.pi*k/30; q.line((c+c*.87*math.sin(a), c-c*.87*math.cos(a), c+c*(.8 if k % 5 == 0 else .84)*math.sin(a), c-c*(.8 if k % 5 == 0 else .84)*math.cos(a)), fill='#e9dcc4', width=4 if k % 5 == 0 else 2)
        for k in range(1, 13): a = math.pi*k/6; q.text((c+c*.64*math.sin(a), c-c*.64*math.cos(a)), str(k), font=czcionka('sansb', W*.115), fill='#efe4cf', anchor='mm')
        for a, l, g in ((math.radians(16), .42, 9), (math.radians(192), .64, 6)): q.line((c, c, c+c*l*math.sin(a), c-c*l*math.cos(a)), fill='#f1e8d6', width=g)
        q.ellipse((c-9, c-9, c+9, c+9), fill='#f1e8d6')
    plyta(s, _kolo(R*.94, 0, R), 0, .03, '#3c1611|0.4', SZYLDY.daj('zegar_brazowy', 96, 96, r), (-R*.94, R*.94, R*.06, R*1.94)); m = Siatka(); m.toczone([(R*.93, .0), (R, .0), (R, .035), (R*.97, .045), (R*.93, .038)], '#3c1611|0.35', 32); s.walec((0, R, 0), (0, R, .036), R, '#3c1611|0.35', 32, denka=(False, False)); s.wstaw(Siatka()); return s

SEG = {'0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg'}
@element('zegar_led')
def zegar_led(tekst='11:01', w=.5, h=.2, zwis=0.0):
    """zegar cyfrowy z czerwonymi cyframi; zwis > 0 = dwustronny, na prętach pod sufitem"""
    s = Siatka(); gl = .05 if not zwis else .035; s.pudelko(-w/2, w/2, 0, h, 0 if not zwis else -gl, gl, '#17100f|0.35', 't' if not zwis else ''); k = '#ff4030|0.4|0|0.95'
    def cyfry(m):
        b, H, g = w*.15, h*.62, h*.075; xs = [-w*.385, -w*.175, w*.055, w*.265]; y0 = h*.19
        for x, z in zip(xs, tekst.replace(':', '')):
            for q in SEG[z]:
                X0, X1, Y0, Y1 = {'a': (g, b-g, H-g, H), 'd': (g, b-g, 0, g), 'g': (g, b-g, H/2-g/2, H/2+g/2), 'f': (0, g, H/2+g/3, H-g/3), 'b': (b-g, b, H/2+g/3, H-g/3), 'e': (0, g, g/3, H/2-g/3), 'c': (b-g, b, g/3, H/2-g/3)}[q]
                m.czworokat([(x+X0, y0+Y0, gl+.002), (x+X1, y0+Y0, gl+.002), (x+X1, y0+Y1, gl+.002), (x+X0, y0+Y1, gl+.002)], k)
        for y in (.33, .66): m.czworokat([(-g/2, y0+H*y-g/2, gl+.002), (g/2, y0+H*y-g/2, gl+.002), (g/2, y0+H*y+g/2, gl+.002), (-g/2, y0+H*y+g/2, gl+.002)], k)
    m = Siatka(); cyfry(m); s.wstaw(m)
    if zwis: s.wstaw(m, kat=180); [s.walec((x, h, 0), (x, h+zwis, 0), .008, 'alu', 6) for x in (-w*.36, w*.36)]
    return s

@element('boazeria')
def boazeria(L=3.0, h=2.2, kol='d:sosna', deska=.1, listwa=True):
    """płat pionowych desek na ścianie"""
    s = Siatka(); n = max(2, round(L/deska)); b = L/n
    for i in range(n): x = -L/2+i*b; s.pudelko(x+.003, x+b-.003, 0, h, 0, .016+.003*(i % 2), kol, 'td')
    s.pudelko(-L/2, L/2, 0, h, 0, .008, '#7d5530|0.7', 'tdgp')
    if listwa: s.pudelko(-L/2-.01, L/2+.01, h, h+.035, 0, .035, kol, 't')
    return s

@element('ekran_zwiniety')
def ekran_zwiniety(w=2.6, wys=.16):
    """zwinięty ekran projekcyjny: biała kaseta i czarna listwa obciążająca"""
    s = Siatka(); s.walec((-w/2, 0, .07), (w/2, 0, .07), .045, 'bialy', 10); s.czworokat([(-w/2+.05, -wys, .07), (w/2-.05, -wys, .07), (w/2-.05, 0, .07), (-w/2+.05, 0, .07)], '#f4f5f4|0.7', dwustronny=True); s.pudelko(-w/2+.04, w/2-.04, -wys-.03, -wys, .06, .085, 'plastik_czarny'); [s.pudelko(x-.02, x+.02, -.03, .06, 0, .05, 'szary') for x in (-w/2+.1, w/2-.1)]; return s

@element('plansza_nauka')
def plansza_nauka(w=.9, h=1.2, typ='anatomia', nr=0, ramka_kol=None):
    """duża plansza dydaktyczna: anatomia, narzedzia, wzory albo projekt (treść umowna)"""
    s = Siatka()
    def r(q, W, H, im):
        g = np.random.default_rng(nr+17); q.rectangle((0, 0, W, H), fill={'anatomia': '#f3f1ea', 'narzedzia': '#e9dfc4', 'wzory': '#23382f', 'okresowy': 'white', 'trygonometria': 'white', 'projekt': ['#f4f5f5', '#eef2f6', '#f6f3ec'][nr % 3]}[typ]); T = lambda t, x0, y0, x1, y1, k, f='sansb': napis(q, t, (W*x0, H*y0, W*x1, H*y1), f, k)
        if typ == 'anatomia':
            T(['UKŁAD MIĘŚNIOWY', 'UKŁAD KRWIONOŚNY', 'BUDOWA CZŁOWIEKA'][nr % 3], .08, .02, .92, .08, '#3a3432'); k, z = [('#c05a4c', '#8f3a31'), ('#e7b9a4', '#b5342c'), ('#d9a488', '#7a5a4a')][nr % 3]
            for cx, sk in (((.3, 1), (.72, 1)) if W > H*.7 else ((.45, 1),)):
                q.ellipse((W*cx-H*.045, H*.12, W*cx+H*.045, H*.22), fill=k); q.polygon([(W*cx-H*.1, H*.25), (W*cx+H*.1, H*.25), (W*cx+H*.065, H*.52), (W*cx-H*.065, H*.52)], fill=k)
                for zn in (-1, 1): q.line((W*cx+zn*H*.1, H*.26, W*cx+zn*H*.16, H*.52), fill=k, width=int(H*.035)); q.line((W*cx+zn*H*.035, H*.52, W*cx+zn*H*.05, H*.92), fill=k, width=int(H*.055)); q.line((W*cx+zn*H*.02, H*.27, W*cx+zn*H*.045, H*.9), fill=z, width=max(2, int(H*.008)))
                [q.line((W*cx-H*.06, H*(.29+.035*i), W*cx+H*.06, H*(.29+.035*i)), fill=z, width=max(1, int(H*.005))) for i in range(5)]
            for i in range(5): y = .2+.14*i; q.ellipse((W*.86-H*.035, H*y, W*.86+H*.035, H*y+H*.07), fill=['#c66a55', '#d9a94f', '#7f94a8', '#b5483c', '#9a6f9c'][i], outline='#6b5a50'); q.line((W*.76, H*(y+.09), W*.96, H*(y+.09)), fill='#8a857c', width=2)
        elif typ == 'narzedzia':
            q.rectangle((W*.03, H*.03, W*.97, H*.97), outline='#6b5a3c', width=3); T('NARZĘDZIA', .2, .05, .8, .13, '#40382a')
            for i in range(9):
                x, y = .2+.3*(i % 3), .28+.25*(i//3); a = g.uniform(-.5, .5); p = lambda u, v: (W*x+(u*math.cos(a)-v*math.sin(a))*W, H*y+(u*math.sin(a)+v*math.cos(a))*W); q.line((*p(-.1, 0), *p(.03, 0)), fill='#7a4d2a', width=int(W*.03)); q.polygon([p(.03, -.03), p(.11, -.015), p(.11, .015), p(.03, .03)], fill=['#5b6064', '#74797c', '#4a4f53'][i % 3])
        elif typ == 'trygonometria':
            q.rectangle((0, 0, W, H), fill='#f7f7f5'); T('TABLICA FUNKCJI TRYGONOMETRYCZNYCH', .12, .04, .88, .13, '#2b2d30'); X = lambda x: W*(.3+.64*x); Y = lambda y: H*(.56-.3*y); q.line((X(0), Y(0), X(1), Y(0)), fill='#2b2d30', width=2); q.line((X(0), Y(1.2), X(0), Y(-1.2)), fill='#2b2d30', width=2); q.ellipse((W*.07, H*.36, W*.07+H*.34, H*.7), outline='#2b2d30', width=2)
            for fk, k in ((math.sin, '#b3302a'), (math.cos, '#2f5078'), (math.tan, '#4c4f53'), (lambda v: 1/math.tan(v), '#7d8f9c')):
                o = None
                for i in range(1, 400):
                    v = i/400*4*math.pi; y = fk(v+1e-4); pt = (X(i/400), Y(y)) if abs(y) < 1.25 else None
                    if o and pt: q.line((*o, *pt), fill=k, width=2)
                    o = pt
        elif typ == 'okresowy':
            q.rectangle((0, 0, W, H), fill='#f2f3ee'); T('UKŁAD OKRESOWY PIERWIASTKÓW', .15, .02, .85, .09, '#2b2d30'); g2 = ['#e3b04b', '#d98a52', '#7fae8b', '#7d9cc0', '#c98bb0', '#d9d27a']
            for w in range(9):
                for k in range(18):
                    if w == 0 and 0 < k < 17 or w in (1, 2) and 1 < k < 12 or w >= 7 and k < 3: continue
                    x, y = W*(.03+.0525*k), H*(.12+.094*w+(.03 if w >= 7 else 0)); q.rectangle((x, y, x+W*.047, y+H*.082), fill=g2[0 if k < 1 else 1 if k < 2 else 2 if w >= 7 else 3 if k < 12 else 4 if k < 17 else 5]); q.line((x+W*.012, y+H*.04, x+W*.033, y+H*.04), fill='#33363a', width=2)
        elif typ == 'wzory':
            for i, t in enumerate(['H₂O   NaCl   CO₂', 'pH 0–14', 'C₂H₅OH', 'U = I · R', 'sin²x + cos²x = 1', 'a² + b² = c²'][nr % 3::3]*3): T(t, .08, .06+.15*i, .9, .16+.15*i, '#e6eadf', 'sans')
        else:
            q.rectangle((0, 0, W, H*.2), fill=['#2c5a86', '#4d7f4a', '#a5562c', '#5b4a86'][nr % 4]); T(['PROJEKT\nUCZNIOWSKI', 'NASZE\nSTAŻE', 'WYMIANA\nMIĘDZYNARODOWA', 'KONKURS\nTECHNICZNY'][nr % 4], .08, .03, .92, .17, 'white'); q.rectangle((W*.08, H*.24, W*.92, H*.5), fill=['#b9cbd9', '#c9d8bd', '#e2cbb4', '#cdc6de'][nr % 4]); q.polygon([(W*.08, H*.5), (W*.35, H*.33), (W*.55, H*.44), (W*.75, H*.3), (W*.92, H*.5)], fill=['#7f9db5', '#93b07f', '#c79b74', '#9d92bd'][nr % 4])
            for i in range(9): y = .55+.042*i; q.line((W*.08, H*y, W*(.92 if i % 4 != 3 else .6), H*y), fill='#7a7f85', width=max(2, int(H*.008)))
    f = 150; s.obraz(-w/2, w/2, 0, h, .012, SZYLDY.daj(('nauka', typ, nr, round(w/h, 2)), max(48, min(220, w*f)), max(48, min(190, h*f)), r)); s.pudelko(-w/2, w/2, 0, h, 0, .011, 'jasnoszary', 'ft')
    if ramka_kol: ramka(s, -w/2-.03, w/2+.03, -.03, h+.03, 0, .035, .03, ramka_kol)
    return s

# ------------------------------------------------------------------ POKÓJ NAUCZYCIELSKI
@element('skrytki')
def skrytki(L=4.25, h=1.85, d=.45, kol='d:sosna', uklad='DPDPDPd'):
    """ciąg szafek nauczycielskich: D = dwie kolumny drzwiczek, d = jedna, P = przegródki na dzienniki u góry i drzwiczki niżej"""
    s = Siatka(); m = {'D': 1.0, 'd': .5, 'P': 1.05}; b = L/sum(m[c] for c in uklad); x = -L/2; t = .02; g = np.random.default_rng(3); s.pudelko(-L/2, L/2, 0, .08, -d/2+.03, d/2-.04, '#4a3423|0.7', 'dg')
    def drzwi(x0, x1, y0, y1, ile, rz):
        a, c = (x1-x0)/ile, (y1-y0)/rz
        for i in range(ile):
            for j in range(rz): s.pudelko(x0+i*a+.004, x0+(i+1)*a-.004, y0+j*c+.004, y0+(j+1)*c-.004, d/2-.02, d/2, kol, 't'); s.kula((x0+i*a+(.05 if i % 2 else a-.05), y0+(j+.55)*c, d/2+.008), .011, '#4d3a28|0.4', 6, 4)
    for c in uklad:
        w = m[c]*b; s.pudelko(x, x+w, .08, h, -d/2, d/2-.02, kol, 'd' if c != 'P' else 'df')
        if c != 'P': drzwi(x, x+w, .08, h, 2 if c == 'D' else 1, 4)
        else:
            y0 = h-.62; s.pudelko(x, x+w, .08, y0, -d/2+.01, d/2-.02, kol, 'dt'); drzwi(x, x+w, .08, y0, 2, 2); s.czworokat([(x+t, y0, -d/2+.04), (x+w-t, y0, -d/2+.04), (x+w-t, h-t, -d/2+.04), (x+t, h-t, -d/2+.04)], '#3a2a1f|0.8')
            for q in ((x, x+t, y0, h), (x+w-t, x+w, y0, h), (x+t, x+w-t, h-t, h), (x+t, x+w-t, y0, y0+t)): s.pudelko(*q, -d/2+.03, d/2-.004, kol, 't')
            n = 14
            for i in range(1, n): X = x+t+(w-2*t)*i/n; s.pudelko(X-.003, X+.003, y0+t, h-t, -d/2+.04, d/2-.03, '#6b4a2f|0.6', 'dgt')
            for i in range(n):
                if g.random() < .8: X = x+t+(w-2*t)*i/n; s.pudelko(X+.008, X+(w-2*t)/n-.008, y0+t, y0+t+g.uniform(.3, .5), -d/2+.05, d/2-g.uniform(.05, .16), ['#4a1f1d|0.7', '#5c3a26|0.7', '#2c2a2b|0.7', '#6d2a24|0.7'][g.integers(4)], 'dt')
        x += w
    s.pudelko(-L/2-.01, L/2+.01, h, h+.02, -d/2, d/2+.01, kol, 't'); return s

@element('stol_jadalny')
def stol_jadalny(w=1.5, d=.8, h=.75, kol=MAHON, nogi_kol='chrom', r=.1):
    """stół z zaokrąglonymi rogami na okrągłych chromowanych nogach"""
    from shapely.geometry import box
    s = Siatka(); q = box(-w/2, -d/2, w/2, d/2).buffer(-r).buffer(r, 4); s.wielokat(list(q.exterior.coords)[:-1], h-.036, h, kol); nogi(s, w, d, h-.036, nogi_kol, .03, .11, 12); [s.walec((x, h-.05, z), (x, h-.036, z), .05, 'szary', 10) for x in (-w/2+.11, w/2-.11) for z in (-d/2+.11, d/2-.11)]; return s

@element('doniczka')
def doniczka(kwiat='#8a5aa8|0.7', r=.055):
    """mały kwiat w białej doniczce na stół"""
    s = Siatka(); s.toczone([(r*.75, 0), (r, r*1.7), (r*.9, r*1.7), (r*.85, r*1.5), (.001, r*1.5)], 'bialy', 12); g = np.random.default_rng(int(r*1000)+len(kwiat))
    for i in range(6): a = i*1.05; s.kula((r*.9*math.cos(a), r*2+g.uniform(0, r), r*.9*math.sin(a)), r*.66, ['lisc', 'lisc2'][i % 2], 5, 3)
    for i in range(6 if kwiat else 0): a = i*1.05+.5; s.kula((r*.8*math.cos(a), r*3.1+g.uniform(0, r*.6), r*.8*math.sin(a)), r*.34, kwiat, 5, 3)
    return s

# ------------------------------------------------------------------ WARSZTAT W PIWNICY
@element('stol_slusarski')
def stol_slusarski(w=2.4, d=1.2, h=.85, blat='#23262a|0.45', rama='#2f5b46|0.5'):
    """ciężki stół warsztatowy z blatem krytym czarną gumą"""
    s = Siatka(); s.pudelko(-w/2, w/2, h-.05, h, -d/2, d/2, blat); s.pudelko(-w/2+.03, w/2-.03, h-.11, h-.05, -d/2+.03, d/2-.03, rama, 'g')
    for x in (-w/2+.08, w/2-.08):
        for z in (-d/2+.08, d/2-.08): s.pudelko(x-.03, x+.03, 0, h-.11, z-.03, z+.03, rama, 'dg')
    s.pudelko(-w/2+.08, w/2-.08, .2, .225, -d/2+.08, d/2-.08, '#6d5538|0.8'); return s

@element('wiertarka_stolowa')
def wiertarka_stolowa(gora='#d8c62c|0.45', dol='#355a34|0.5'):
    """mała wiertarka stołowa: podstawa, chromowana kolumna, dwubarwny korpus i pokrętło"""
    s = Siatka(); s.pudelko(-.1, .1, 0, .028, -.12, .13, '#aeb2b2|0.4|0.5', 'd'); s.pudelko(-.085, .085, .028, .04, -.01, .12, '#8f9494|0.4|0.5', 'd'); s.walec((0, .02, -.085), (0, .39, -.085), .017, 'chrom', 10); s.pudelko(-.035, .035, .16, .25, -.12, -.05, dol)
    s.pudelko(-.055, .055, .2, .285, -.1, .115, dol); s.wielokat([(-.058, .12), (-.058, -.13), (.058, -.13), (.058, .12), (.03, .15), (-.03, .15)], .285, .355, gora); s.walec((0, .355, .02), (0, .385, .02), .016, 'czarny', 8); s.walec((0, .13, .08), (0, .2, .08), .014, 'chrom', 8); s.walec((0, .085, .08), (0, .13, .08), .0035, 'stal', 5)
    s.rura([(.055, .24, .06), (.12, .22, .08)], .006, 'chrom', 5); s.kula((.125, .22, .082), .014, 'czarny', 6, 4); s.rura([(-.05, .22, -.09), (-.09, .1, -.14), (-.14, .012, -.1), (-.18, .01, .06)], .005, 'czarny', 5); return s

@element('imadlo')
def imadlo(kol='#3f474d|0.45|0.4'):
    s = Siatka(); s.walec((0, 0, 0), (0, .05, 0), .085, kol, 14); s.pudelko(-.05, .05, .05, .12, -.09, .06, kol, 'd'); s.pudelko(-.075, .075, .12, .19, -.03, .015, kol); s.pudelko(-.075, .075, .12, .19, .07, .115, kol); s.pudelko(-.03, .03, .07, .12, .06, .2, kol); s.walec((0, .095, .2), (0, .095, .26), .014, 'stal', 8); s.walec((-.1, .095, .245), (.1, .095, .245), .007, 'stal', 6); return s

@element('oslona_siatkowa')
def oslona_siatkowa(w=2.4, h=.62, kol='#2c6a4b|0.5'):
    """niska osłona z siatki w zielonej ramie, stawiana na stole"""
    s = Siatka(); ramka(s, -w/2, w/2, 0, h, -.012, .025, .024, kol); s.pudelko(-.012, .012, 0, h, -.01, .01, kol)
    for zn in (1, -1):
        for x in np.arange(-w/2-h, w/2, .07):
            a, b = max(x, -w/2+.02), min(x+h, w/2-.02)
            if b-a > .03: y0, y1 = (a-x, b-x) if zn > 0 else (h-(a-x), h-(b-x)); s.walec((a, y0, 0), (b, y1, 0), .0022, '#a9b3ad|0.5|0.4', 3, denka=(False, False))
    return s

@element('kuweta')
def kuweta(kol='#2f6fb5|0.5', w=.3, d=.2, h=.09):
    """plastikowy pojemnik z drobnymi częściami"""
    s = Siatka(); s.pudelko(-w/2, w/2, 0, .01, -d/2, d/2, kol, 'd'); [s.pudelko(*q, kol, 'd') for q in ((-w/2, w/2, 0, h, -d/2, -d/2+.008), (-w/2, w/2, 0, h, d/2-.008, d/2), (-w/2, -w/2+.008, 0, h, -d/2, d/2), (w/2-.008, w/2, 0, h, -d/2, d/2))]; g = np.random.default_rng(5)
    for i in range(5): x, z = g.uniform(-w/2+.05, w/2-.05), g.uniform(-d/2+.04, d/2-.04); s.pudelko(x-.045, x+.045, .01, .03+.015*i, z-.018, z+.018, ['#c98b43|0.7', '#8d9296|0.5', '#b98f45|0.6'][i % 3], 'd')
    return s

@element('kaseta_przycisk')
def kaseta_przycisk():
    """szara kaseta ćwiczeniowa z czerwonym przyciskiem na żółtym polu"""
    s = Siatka(); s.pudelko(-.045, .045, 0, .055, -.045, .045, '#c9ccca|0.5', 'd'); s.walec((0, .055, 0), (0, .058, 0), .034, '#e4b92a|0.5', 14); s.walec((0, .058, 0), (0, .074, 0), .012, 'szary', 8); s.walec((0, .074, 0), (0, .09, 0), .026, 'czerwony', 14); return s

# ------------------------------------------------------------------ PRACOWNIE
@element('szklo_lab')
def szklo_lab():
    """szkło laboratoryjne na stole: czerwony statyw z probówkami, zlewki, kolba i białe pojemniki"""
    s = Siatka(); cz = '#b3201c|0.4'; W = .13
    for y in (.0, .055, .115): s.pudelko(-W, W, y, y+.006, -.045, .045, cz)
    for x in (-W, W): s.pudelko(x-.004, x+.004, 0, .15, -.045, .045, cz)
    for i in range(6):
        for z in (-.02, .02):
            if (i*2+(z > 0)) % 5 != 2: x = -.1+.04*i; s.walec((x, .012, z), (x, .165, z), .007, '#cfdfe0|0.1', 7); s.walec((x, .012, z), (x, .05+.012*(i % 3), z), .0073, ['#7fb34a|0.3', '#d9c34a|0.3', '#c7d8dc|0.2'][i % 3], 7)
    for x, z, r, h, k in ((.26, .06, .035, .09, '#cfdfe0|0.1'), (.34, -.05, .028, .13, '#cfdfe0|0.1'), (-.25, .08, .032, .07, '#dfe9ea|0.1')): s.walec((x, 0, z), (x, h, z), r, k, 14, denka=(True, False)); s.walec((x, .004, z), (x, h*.35, z), r*.93, '#a9c98a|0.3' if r > .03 else '#b9d4dd|0.2', 14)
    s.toczone([(.045, 0), (.045, .01), (.014, .09), (.014, .12), (.018, .125)], '#a8d36a|0.2', 14, c=(.2, 0, -.09)); s.toczone([(.042, 0), (.012, .085), (.012, .115)], '#d5e2e3|0.1', 14, c=(-.24, 0, -.08))
    for x, z in ((.44, .05), (.43, -.09), (.52, .0)): s.walec((x, 0, z), (x, .085, z), .03, 'bialy', 14); s.walec((x, .085, z), (x, .1, z), .031, ['#e07a2a|0.5', 'bialy', '#e6d53a|0.5'][int(x*100) % 3], 14)
    s.pudelko(-.52, -.32, 0, .022, -.02, .26, '#2f8fae|0.5', 'd'); s.pudelko(-.515, -.33, .003, .019, .0, .262, 'bialy', 'dg'); return s

@element('komputer_blat')
def komputer_blat(kol='#d8d2bf|0.55', strona=1, nr=0, wl=False):
    """starszy komputer stojący na blacie: monitor, wieża obok i klawiatura; użytkownik siedzi od strony +z"""
    s = Siatka(); s.pudelko(-.19, .19, .1, .4, -.03, .02, kol); s.pudelko(-.12, .12, .16, .34, -.075, -.03, kol); s.obraz(-.165, .165, .125, .375, .0205, SZYLDY.pulpit(nr)) if wl else s.pudelko(-.165, .165, .125, .375, .02, .0215, '#22262b|0.25', 't'); s.pudelko(-.035, .035, .012, .12, -.05, -.02, kol); s.pudelko(-.11, .11, 0, .014, -.11, .07, kol, 'd')
    x = strona*.34; s.pudelko(x-.09, x+.09, 0, .4, -.26, .14, kol, 'd'); s.pudelko(x-.075, x+.075, .33, .37, .14, .144, '#bdb8a8|0.5', 't'); s.pudelko(x-.075, x+.075, .28, .32, .14, .144, '#bdb8a8|0.5', 't'); s.pudelko(x-.02, x+.02, .19, .23, .14, .146, '#8d8b82|0.5', 't')
    s.pudelko(-.21, .21, 0, .022, .17, .31, '#e3dfd2|0.6', 'd'); s.pudelko(-.195, .195, .022, .026, .18, .3, '#cfcabb|0.6', 'd'); return s

@element('choragiewka')
def choragiewka(typ='uk'):
    """mała chorągiewka na biurko"""
    s = Siatka(); s.walec((0, 0, 0), (0, .02, 0), .035, 'czarny', 12); s.walec((0, .02, 0), (0, .34, 0), .004, 'mosiadz', 5)
    def r(q, W, H, im):
        q.rectangle((0, 0, W, H), fill='#1f2f6b'); [q.line(p, fill='white', width=int(H*.2)) for p in ((0, 0, W, H), (0, H, W, 0))]; [q.line(p, fill='#b8232f', width=int(H*.07)) for p in ((0, 0, W, H), (0, H, W, 0))]
        q.rectangle((W*.42, 0, W*.58, H), fill='white'); q.rectangle((0, H*.34, W, H*.66), fill='white'); q.rectangle((W*.45, 0, W*.55, H), fill='#b8232f'); q.rectangle((0, H*.4, W, H*.6), fill='#b8232f')
    u = SZYLDY.daj(('flaga', typ), 48, 30, r); s.obraz(.004, .204, .2, .33, .001, u); m = Siatka(); m.obraz(-.204, -.004, .2, .33, .001, u); s.wstaw(m, kat=180); return s

# ------------------------------------------------------------------ AUTOMAT Z ROWEREM (HOL I PÓŁPIĘTRA B)
@element('automat_rower')
def automat_rower():
    """automat do gry zasilany rowerem stacjonarnym, praca uczniów z holu B; gracz siedzi od strony +z"""
    s = Siatka(); s.pudelko(-.56, .56, 0, .04, -1.05, 1.05, '#c3c6c6|0.6', 'd'); y0 = .04; W = .31; zs = -.42                # deska, na niej szafa automatu i rower
    p = [(-.42, 0), (.36, 0), (.36, .96), (-.1, 1.2), (.08, 1.47), (-.03, 1.7), (-.42, 1.5)]; bb = (-.42, .36, 0, 1.7); tu, ce = '#2f9aa6', '#c8362f'
    def bok(lustro):
        def r(q, w, h, im):
            f = w/.78; X = lambda z: (z+.42)*f if not lustro else w-(z+.42)*f; Y = lambda y: h-y*h/1.7; q.rectangle((0, 0, w, h), fill='#121314'); c = [(X(a), Y(b)) for a, b in p]; c.append(c[0]); q.line(c, fill=ce, width=int(.105*f), joint='curve'); q.line(c, fill=tu, width=int(.05*f), joint='curve'); g = np.random.default_rng(8)
            def stwor(x, y, b, kol, ziarno):                                # symetryczny stworek z kwadracików
                k = np.random.default_rng(ziarno).random((6, 4)) < .62; k[2, 1:] = True; k[2, 2] = False; k[1, 3] = True
                for i in range(6):
                    for j in range(4):
                        if k[i, j]: [q.rectangle((X(x)+(zn*(3.5-j)-.5)*b, Y(y)+i*b, X(x)+(zn*(3.5-j)+.5)*b, Y(y)+(i+1)*b), fill=kol) for zn in (1, -1)]
            b = .026*f; stwor(-.2, 1.47, b, '#4b4668', 3); stwor(-.24, 1.2, b, ce, 11); stwor(-.02, 1.02, b*.8, '#3f8a5a', 21); stwor(-.12, .3, b*.8, tu, 5); stwor(.2, .22, b*.85, '#e08a2a', 29)
            for i, t in enumerate(('NIE', 'KRĘCISZ,', 'NIE', 'GRASZ!')): fo = czcionka('monob' if False else 'sansb', .125*f if i % 2 == 0 else .108*f); x, y = (X(-.29) if not lustro else X(.24)), Y(.86-.125*i); q.text((x+3, y+2), t, font=fo, fill=ce, anchor='lm'); q.text((x, y), t, font=fo, fill=tu, anchor='lm')
            for i in range(16): x, y = g.uniform(-.32, .26), g.choice([1.36, 1.1, .95, .38, .3, .12])+g.uniform(-.03, .03); q.rectangle((X(x)-b*.55, Y(y)-b*.2, X(x)+b*.55, Y(y)+b*.2), fill='#d9dbd8'); i % 3 == 0 and q.rectangle((X(x)-b*.2, Y(y)-b*.55, X(x)+b*.2, Y(y)+b*.55), fill='#d9dbd8')
        return SZYLDY.daj(('automat_bok', lustro), 112, 244, r)
    for zn, l in ((-1, False), (1, True)):
        m = Siatka(); q = p if not l else [(-a, b) for a, b in p][::-1]; plyta(m, q, 0, .02, '#b23a30|0.5', bok(l), bb if not l else (-.36, .42, 0, 1.7)); s.wstaw(m, zn*(W-.02), y0, zs, -90 if zn < 0 else 90)
    k = '#17181a|0.5'; w = W-.02
    for (z0, a), (z1, b), kol in ((p[1], p[2], k), (p[2], p[3], k), (p[4], p[5], '#eceeed|0.5'), (p[5], p[6], k), (p[6], p[0], k)): s.czworokat([(-w, y0+a, zs+z0), (w, y0+a, zs+z0), (w, y0+b, zs+z1), (-w, y0+b, zs+z1)], kol, dwustronny=True)
    s.czworokat([(-w, y0+1.2, zs-.1), (w, y0+1.2, zs-.1), (w, y0+1.47, zs+.08), (-w, y0+1.47, zs+.08)], '#101113|0.5', dwustronny=True)                                  # wnęka, ekran i pulpit
    s.czworokat([(-w+.05, y0+1.0, zs+.31), (w-.05, y0+1.0, zs+.31), (w-.05, y0+1.185, zs-.055), (-w+.05, y0+1.185, zs-.055)], '#1d3a55|0.2|0|0.35')
    s.czworokat([(-.17, y0+1.515, zs+.066), (.17, y0+1.515, zs+.066), (.17, y0+1.66, zs-.006), (-.17, y0+1.66, zs-.006)], '#2f62a8|0.4|0|0.2')
    cz = 'plastik_czarny'; Z = .55; m = Siatka()                                                                     # rower: koło w obudowie, siodło, kierownica
    m.walec((-.07, .36, .0), (.07, .36, .0), .25, cz, 26); m.walec((-.075, .36, 0), (.075, .36, 0), .11, '#3a3c40|0.4', 18)
    for zn in (-1, 1): m.rura([(zn*.078, .36+.17*math.sin(a), .17*math.cos(a)) for a in np.linspace(3.5, 5.9, 9)], .008, '#c9a23a|0.35|0.6', 5); m.walec((zn*.08, .36, 0), (zn*.1, .36, 0), .02, 'chrom', 8); m.rura([(zn*.1, .36, 0), (zn*.1, .36-zn*.13, zn*.05)], .012, 'szary', 6); m.pudelko(zn*.15-.045, zn*.15+.045, .345-zn*.13, .37-zn*.13, zn*.05-.045, zn*.05+.045, cz)
    m.rura([(0, .1, -.42), (0, .12, .5)], .025, cz, 8); [(m.walec((-.23, .06, z), (.23, .06, z), .028, cz, 8), [m.walec((x-.02, .055, z), (x+.02, .055, z), .035, 'ciemnoszary', 8) for x in (-.23, .23)]) for z in (-.42, .5)]
    m.rura([(0, .3, -.2), (0, .8, -.3), (0, 1.06, -.36)], .025, cz, 8); m.rura([(-.22, 1.1, -.22), (-.2, 1.13, -.36), (0, 1.06, -.38), (.2, 1.13, -.36), (.22, 1.1, -.22)], .014, cz, 6); m.pudelko(-.08, .08, 1.1, 1.17, -.4, -.36, 'ciemnoszary')
    m.rura([(0, .2, .26), (0, .5, .34), (0, .86, .44)], .024, cz, 8); m.walec((0, .5, .34), (.07, .5, .34), .012, 'szary', 6); m.toczone([(.001, .86), (.1, .87), (.12, .91), (.09, .935), (.001, .94)], cz, 14, c=(0, 0, .47)); m.pudelko(-.03, .03, .88, .925, .28, .42, cz)
    s.wstaw(m, .03, y0, Z); s.rura([(.05, y0+.02, -.1), (.06, y0+.05, .15)], .012, cz, 5); return s

@element('gablota_wiszaca')
def gablota_wiszaca(w=1.7, h=.85, d=.24, kol='#eef0ef|0.4', ziarno=0):
    """biała gablota ścienna: puchary na szklanej półce, za nimi dyplomy"""
    s = Siatka(); t = .03; s.pudelko(-w/2, w/2, 0, h, 0, .012, '#f3f4f2|0.6', 't'); [s.pudelko(*q, 0, d, kol, 't') for q in ((-w/2, w/2, 0, t), (-w/2, w/2, h-t, h), (-w/2, -w/2+t, t, h-t), (w/2-t, w/2, t, h-t))]; s.pudelko(-.012, .012, t, h-t, d-.02, d, kol, 't'); _szyba(s, -w/2+t, w/2-t, t, h-t, d-.012); g = np.random.default_rng(ziarno+2); s.pudelko(-w/2+t, w/2-t, h*.52, h*.52+.008, .012, d-.03, '#bfe0d8|0.15', 't')
    for j, y in enumerate((t, h*.52+.008)):
        n = int(w/.2)
        for i in range(n):
            x = -w/2+.12+(w-.24)*i/(n-1); H = min(.27, h*.44-.05)
            if (i+j) % 2 == 0: s.obraz(x-.075, x+.075, y+.01, y+.01+H*.85, .02+.01*(i % 3), SZYLDY.plakat((i+j*2) % 5))
            else: q = g.uniform(.75, 1.0)*H/.28; k = ['mosiadz', 'mosiadz', 'chrom'][g.integers(3)]; s.toczone([(.045*q, 0), (.045*q, .04*q), (.012*q, .06*q), (.012*q, .12*q), (.05*q, .17*q), (.06*q, .28*q)], k, 10, c=(x, y, .13))
    return s
