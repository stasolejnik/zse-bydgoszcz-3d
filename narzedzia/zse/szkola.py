"""Elementy szkoły odtworzone z filmu: wejście, schody, sala 220, sala konferencyjna, pracownie TELE i 313."""
import math
import numpy as np
from .siatka import Siatka
from .elementy import element, balustrada, _szyba, _tiul
from .meble import _monitor, _klaw, stol
from .szyldy import SZYLDY, napis

BRAZ = '#5a3a31|0.5'

# ------------------------------------------------------------------ mapy i globusy: uproszczone kontury (długość, szerokość)
LADY = [
 [(-17,15),(-16,28),(-6,35),(10,37),(11,33),(20,31),(32,31),(34,28),(43,12),(51,12),(48,4),(40,-4),(40,-16),(35,-22),(32,-29),(26,-34),(18,-34),(12,-17),(13,-6),(9,1),(9,5),(-4,5),(-9,5),(-13,9)],
 [(-9,37),(-9,43),(-1,44),(-4,48),(3,51),(8,54),(10,58),(5,60),(14,67),(25,71),(40,67),(60,69),(75,72),(100,77),(115,74),(140,73),(170,69),(180,67),(178,62),(163,58),(157,51),(155,58),(142,59),(135,54),(141,47),(130,42),(127,35),(122,39),(118,38),(122,31),(117,23),(108,21),(107,11),(100,13),(103,2),(98,9),(95,17),(89,22),(80,14),(77,8),(73,18),(67,25),(57,26),(50,30),(56,24),(59,22),(52,16),(43,13),(35,28),(36,36),(27,37),(23,37),(20,41),(13,45),(18,40),(15,38),(9,44),(3,42),(-1,37),(-6,36)],
 [(114,-22),(114,-34),(124,-33),(132,-32),(138,-35),(147,-38),(153,-29),(146,-19),(142,-11),(137,-12),(130,-12),(122,-18)],
 [(-168,66),(-156,71),(-125,70),(-95,72),(-82,68),(-94,59),(-82,55),(-79,52),(-78,62),(-65,58),(-56,52),(-65,45),(-70,42),(-76,35),(-81,31),(-80,25),(-84,30),(-97,27),(-97,20),(-90,21),(-88,16),(-83,10),(-78,8),(-85,10),(-95,16),(-105,20),(-110,24),(-114,31),(-121,35),(-124,41),(-124,48),(-134,58),(-152,59),(-162,55),(-158,59),(-166,62)],
 [(-55,60),(-44,60),(-22,70),(-20,80),(-40,83),(-65,80),(-70,76),(-55,70)], [(-78,8),(-72,12),(-60,9),(-50,0),(-35,-6),(-39,-17),(-48,-27),(-57,-38),(-66,-46),(-69,-54),(-74,-50),(-72,-30),(-71,-18),(-81,-5),(-79,2)],
 [(-5,50),(1,51),(-2,56),(-4,58),(-6,56),(-3,54)], [(130,31),(136,34),(141,36),(142,41),(145,44),(141,45),(139,38),(132,35)], [(44,-25),(47,-25),(50,-15),(48,-14),(44,-19)], [(95,5),(104,-2),(106,-6),(101,-3)], [(109,1),(117,7),(118,1),(114,-4),(110,-2)], [(131,-1),(141,-3),(150,-10),(141,-9),(133,-4)]]
def _gestosc(P, k=6): return [(a[0]+(b[0]-a[0])*i/k, a[1]+(b[1]-a[1])*i/k) for a, b in zip(P, P[1:]+P[:1]) for i in range(k)]
def _rzut(lon0, lat0):
    def f(lo, la):
        a, b, c = math.radians(lo-lon0), math.radians(la), math.radians(lat0); return math.cos(b)*math.sin(a), math.cos(c)*math.sin(b)-math.sin(c)*math.cos(b)*math.cos(a), math.sin(c)*math.sin(b)+math.cos(c)*math.cos(b)*math.cos(a)
    return f
def _mapa_scienna(nr):
    """0: półkula wschodnia, 1: Ameryka Północna; rysunek schematyczny"""
    def r(d, W, H, im):
        from PIL import Image, ImageDraw
        tyt = ['PÓŁKULA WSCHODNIA', 'AMERYKA PÓŁNOCNA'][nr]; d.rectangle((0, 0, W, H), fill='#e9e2cd'); d.rectangle((W*.03, H*.09, W*.97, H*.97), outline='#6f6a5a', width=3); napis(d, tyt, (W*.1, H*.02, W*.9, H*.08), 'serif', '#4a4338')
        f = _rzut(70, 12) if nr == 0 else _rzut(-95, 45); R = W*.45 if nr == 0 else W*.78; cx, cy = W/2, H*.53; morze = Image.new('RGB', im.size, '#a9cfdf'); e = ImageDraw.Draw(morze); g = np.random.default_rng(nr+3)
        for P in LADY:
            q = [f(*p) for p in _gestosc(P)]; q = [(cx+x*R, cy-y*R) for x, y, z in q if z > .02]
            if len(q) < 3: continue
            m = Image.new('L', im.size, 0); ImageDraw.Draw(m).polygon(q, fill=255); w = Image.new('RGB', im.size, '#cfdc9a'); u = ImageDraw.Draw(w); xs, ys = [a for a, _ in q], [b for _, b in q]; s = max(8, (max(xs)-min(xs))*.10)
            for _ in range(60): x, y = g.uniform(min(xs), max(xs)), g.uniform(min(ys), max(ys)); b = s*g.uniform(.4, 1.3); u.ellipse((x-b, y-b*.7, x+b, y+b*.7), fill=['#9cc27a', '#e8d38a', '#e0a35c', '#cf7a4a', '#b9d08a', '#ecdca0'][g.integers(6)])
            morze.paste(w, (0, 0), m); e.line(q+[q[0]], fill='#7a6a4a', width=2)
        for lo in range(-180, 180, 20):
            q = [f(lo, la) for la in range(-85, 86, 5)]; q = [(cx+x*R, cy-y*R) for x, y, z in q if z > 0]; len(q) > 1 and e.line(q, fill='#7fa9bb', width=1)
        m = Image.new('L', im.size, 0); u = ImageDraw.Draw(m); u.ellipse((cx-R, cy-R, cx+R, cy+R), fill=255) if nr == 0 else u.rectangle((W*.05, H*.11, W*.95, H*.95), fill=255); im.paste(morze, (0, 0), m)
        if nr == 0: d.ellipse((cx-R, cy-R, cx+R, cy+R), outline='#4f5a60', width=4)
    return SZYLDY.daj(('mapa_sc', nr), 200, 216, r)

@element('mapa_stojak')
def mapa_stojak(nr=0, w=1.5, h=1.6, y0=.45):
    """mapa ścienna zawieszona na stojaku"""
    s = Siatka(); H = y0+h; s.obraz(-w/2, w/2, y0, H, .012, _mapa_scienna(nr)); s.pudelko(-w/2, w/2, y0, H, -.004, .008, '#e9e2cd|0.85', 'f')
    for y in (y0, H): s.walec((-w/2-.05, y, .004), (w/2+.05, y, .004), .016, '#2f2a26|0.5', 8)
    s.walec((0, .04, -.05), (0, H+.12, -.05), .016, 'alu', 8); s.walec((-.22, H+.1, -.05), (.22, H+.1, -.05), .011, 'alu', 6); [s.walec((x, H+.1, -.05), (x, H, 0), .006, 'alu', 5) for x in (-.2, .2)]; [s.walec((0, .06, -.05), (.34*math.cos(a), .015, -.05+.34*math.sin(a)), .012, 'alu', 6) for a in (.5, 2.6, 4.7)]
    return s

@element('globus')
def globus(r=.17):
    from shapely.geometry import Polygon, Point
    from shapely.ops import unary_union
    s = Siatka(); L = unary_union([Polygon(P).buffer(0) for P in LADY]); n, m = 28, 16; c = np.array([0, .16+r, 0]); s.toczone([(.11, 0), (.11, .015), (.02, .03), (.016, .15)], '#3a2f2a|0.4', 14)
    P = lambda i, j: c+r*np.array([math.sin(math.pi*j/m)*math.cos(2*math.pi*i/n), math.cos(math.pi*j/m), -math.sin(math.pi*j/m)*math.sin(2*math.pi*i/n)])
    for i in range(n):
        for j in range(m): lon, lat = -180+360*(i+.5)/n, 90-180*(j+.5)/m; k = '#eef0ec|0.35' if abs(lat) > 80 else (['#9db86a|0.35', '#c9b56a|0.35'][(i+j) % 2] if L.contains(Point(lon, lat)) else '#2f7f9f|0.3'); s.czworokat([P(i, j+1), P(i+1, j+1), P(i+1, j)+1e-6, P(i, j)-1e-6], k)
    q = [c+(r+.02)*np.array([math.sin(t), math.cos(t), 0]) for t in np.linspace(.35, math.pi+.35, 13)]; s.rura(q, .006, 'mosiadz', 5); return s

# ------------------------------------------------------------------ wejście główne
@element('daszek_wejscia')
def daszek_wejscia(w=6.0, d=9.55, h=2.12, gr=.38):
    """daszek nad wejściem: tył przy ścianie (z=0), y=0 to posadzka; kremowa fascja, słupki, siatka i tablice"""
    s = Siatka(); zo, sp, W = '#f4edc0|0.7', '#e3d3a5|0.7', w/2; H = h+gr
    s.pudelko(-W, W, h, H, 0, d, zo, 'dgt'); s.czworokat([(-W, h, 0), (W, h, 0), (W, h, d), (-W, h, d)], sp); s.czworokat([(-W, H, d), (W, H, d), (W, H, 0), (-W, H, 0)], '#8b8985|0.9')
    s.pudelko(-W-.05, W+.05, H-.02, H+.04, d-.02, d+.05, BRAZ); [s.pudelko(x, x+.07, H-.02, H+.04, 0, d, BRAZ) for x in (-W-.05, W-.02)]
    for x in (-2.28, 2.28):
        for z, r in ((d-.13, .07), (d*.67, .057), (d*.33, .057), (.32, .057)): s.walec((x, 0, z), (x, h, z), r, BRAZ, 10, denka=(False, False)); s.walec((x, 0, z), (x, .012, z), r+.035, BRAZ, 10)
    for x in (-1.3, 1.3):
        for z in (d*.12, d*.37, d*.62, d*.87): s.toczone([(.04, h-.11), (.13, h-.085), (.17, h-.03), (.17, h)], 'lampa', 14, c=(x, 0, z))
    zb, b = d-.06, 2.28                                                # siatkowa balustrada przy krawędzi daszku
    s.wstaw(balustrada(2*b, typ='daszek', h=.9), -b, H, zb); [s.wstaw(balustrada(zb-.1, typ='daszek', h=.9), x, H, zb, 90) for x in (-b, b)]
    for x, y, t in ((-1.17, .455, 'TECHNIKUM ELEKTRONICZNE\nw BYDGOSZCZY'), (-.03, .592, 'ZESPÓŁ SZKÓŁ ELEKTRONICZNYCH\nim. WOJSKA POLSKIEGO\nw BYDGOSZCZY'), (1.12, .464, 'BRANŻOWA SZKOŁA I stopnia nr 7\nELEKTRONICZNA\nw BYDGOSZCZY')):
        s.pudelko(x-.405, x+.405, H+y, H+y+.253, zb+.02, zb+.035, '#8f1c20|0.5', 'f'); s.obraz(x-.405, x+.405, H+y, H+y+.253, zb+.036, SZYLDY.czerwona(t))
    s.obraz(-W+.24, -W+.88, h+.11, h+.3, d+.004, SZYLDY.obiekt()); return s

@element('maszty')
def maszty(n=3, odstep=.85, h=4.0, hp=2.65, strona=1):
    """rząd stalowych masztów flagowych wzdłuż x·strona, z dwiema poprzeczkami i zastrzałami do tyłu; x=0 to pierwszy maszt"""
    s = Siatka(); X = [strona*i*odstep for i in range(n)]
    for x in X: s.walec((x, -.3, 0), (x, h, 0), .027, BRAZ, 8); s.walec((x, 1.55, 0), (x, -.1, -.72), .017, BRAZ, 6, denka=(False, False))
    [s.walec((min(X), y, 0), (max(X), y, 0), .02, BRAZ, 6) for y in (.42, hp)]; return s

@element('stojak_rowerowy')
def stojak_rowerowy(n=5, odstep=.95):
    """rząd ciemnych odwróconych U wzdłuż x"""
    s = Siatka()
    for i in range(n): x = (i-(n-1)/2)*odstep; q = [(x, 0, -.3), (x, .55, -.3)]+[(x, .55+.25*math.sin(t), -.05-.25*math.cos(t)) for t in np.linspace(0, math.pi/2, 5)[1:]]+[(x, .8-.25*(1-math.cos(t)), .05+.25*math.sin(t)) for t in np.linspace(0, math.pi/2, 5)]+[(x, 0, .3)]; s.rura(q, .024, '#2c2f33|0.5', 7)
    return s

# ------------------------------------------------------------------ schody
@element('porecz_scienna')
def porecz_scienna(L=3.0, dh=0.0, h=.9, kol='#4a2a24|0.45'):
    s = Siatka(); s.walec((0, h, .07), (L, h+dh, .07), .02, kol, 8); [s.rura([(x, h+dh*x/L-.02, .07), (x, h+dh*x/L-.09, .05), (x, h+dh*x/L-.09, 0)], .007, kol, 5) for x in np.linspace(.15, L-.15, max(2, round(L/1.2)+1))]; return s

# ------------------------------------------------------------------ drzwi przesuwne i firany
@element('skrzydlo_przesuwne')
def skrzydlo_przesuwne(w=1.0, h=2.1, szyna=2.1, kol='d:mahon', otwor=-1):
    """odsunięte skrzydło na ścianie obok przejścia i szyna z listwą; x=0 to krawędź przejścia, skrzydło po stronie +x"""
    s = Siatka(); q = -otwor; a, b = sorted((0, q*w)); s.pudelko(a, b, .015, h, .03, .07, kol); a, b = sorted((q*w, q*(w-szyna))); s.pudelko(a, b, h, h+.13, 0, .09, kol); x = q*.09; s.pudelko(x-.015, x+.015, .95, 1.2, .07, .085, 'alu'); return s
@element('tiul')
def tiul(L=15.0, h=2.2, wzor='kwiaty'):
    """długa przejrzysta firana na szynie; y=0 to dolna krawędź"""
    s = Siatka(); s.pudelko(-L/2, L/2, h, h+.03, .0, .08, 'bialy'); _tiul(s, -L/2, L/2, 0, h, .055, wzor, ziarno=int(L*10)); return s

# ------------------------------------------------------------------ pracownie
def _slupek(s, x, z, y0, y1, b=.045, kol='#d3d6d5|0.5'):
    """perforowany słupek profilu 19-calowego"""
    s.pudelko(x-b/2, x+b/2, y0, y1, z-b/2, z+b/2, kol, 'd'); s.pudelko(x-.005, x+.005, y0+.04, y1-.04, z+b/2, z+b/2+.001, '#6f7577|0.6', 'tdglp'); s.pudelko(x-.005, x+.005, y0+.04, y1-.04, z-b/2-.001, z-b/2, '#6f7577|0.6', 'fdglp')

@element('stojak_rack')
def stojak_rack(h=2.05, w=.56, d=.62, ziarno=0, karta=None):
    """otwarty stojak 19 cali z czterech jasnych perforowanych słupków, z daszkiem, urządzeniami i kablami"""
    s = Siatka(); g = np.random.default_rng(ziarno+5); D = d/2-.03
    for x in (-w/2+.022, w/2-.022):
        for z in (-D, D): _slupek(s, x, z, .05, h)
        s.pudelko(x-.025, x+.025, 0, .05, -d/2-.06, d/2+.06, '#c4c8c8|0.5')
    s.pudelko(-w/2-.01, w/2+.01, h, h+.045, -d/2, d/2, '#3a3d41|0.5'); y = .32; [s.pudelko(-w/2+.045, w/2-.045, q, q+.02, -D, D, '#4a4d51|0.5') for q in (.22, .95)]
    while y < h-.18:
        b = float(g.choice([.044, .044, .088])); q = ['plastik_czarny', '#2b2e33|0.45', '#c9ccca|0.45', '#3f454c|0.45', '#25476b|0.4'][g.integers(5)]
        if not .9 < y < .99: s.pudelko(-w/2+.047, w/2-.047, y, y+b-.004, -D+.05, D+.026, q); [s.pudelko(-w/2+.08+i*.045, -w/2+.11+i*.045, y+.012, y+.03, D+.026, D+.028, ['#14161a|0.4', '#58d06a|0.4|0|0.6'][int(i % 5 == 1)], 't') for i in range(8)]
        if g.random() < .55: x = g.uniform(-w/4, w/4); k = ['#b8342c|0.6', '#2f62b8|0.6', '#d9d9d4|0.6', 'zolty'][g.integers(4)]; s.rura([(x, y+.02, D+.03), (x+g.uniform(-.06, .06), y-.08, D+.10), (w/2-.07, max(.12, y-.25), D+.05)], .005, k, 4)
        y += b+float(g.choice([0, 0, .05, .1]))
    s.pudelko(w/2, w/2+.05, 1.15, 1.27, D-.05, D+.03, '#e0b02c|0.5'); s.walec((w/2+.025, 1.21, D+.03), (w/2+.025, 1.21, D+.06), .022, 'czerwony', 10)
    if karta: s.obraz(-.14, .14, h-.30, h-.03, D+.04, SZYLDY.tabliczka(karta, '#f7f7f4', '#26282b', 112, 80)); s.pudelko(-.14, .14, h-.30, h-.03, D+.03, D+.039, 'bialy', 'f')
    return s

def _pasek():
    def r(d, W, H, im): d.rectangle((0, 0, W, H), fill='#eef0ef'); d.rectangle((W*.42, H*.16, W*.58, H*.84), fill='#c22a2a')
    return SZYLDY.daj('pasek_stanowiska', 40, 128, r)
@element('stelaz_pomiarowy')
def stelaz_pomiarowy(w=1.8, d=.8, h=.75, nr=0, H=2.2):
    """stanowisko: biały blat i boki, wysokie perforowane słupki z belką, półką, listwą LED i dwoma monitorami na ramionach"""
    s = Siatka(); s.wstaw(stol(w, d, h, '#f0f1ef|0.35', 'plastik_czarny', 'T', .03)); X = w/2-.06; Z = -d/2+.05
    for x in (-X, X): _slupek(s, x, Z, 0, H, .05)
    s.pudelko(-X, X, H-.05, H, Z-.02, Z+.02, '#d3d6d5|0.5'); s.pudelko(-X, X, 1.32, 1.345, Z-.03, Z+.3, '#d3d6d5|0.5'); s.pudelko(-X+.05, X-.05, 1.78, 1.83, Z+.12, Z+.2, '#26282c|0.5'); s.czworokat([(-X+.08, 1.779, Z+.13), (X-.08, 1.779, Z+.13), (X-.08, 1.779, Z+.19), (-X+.08, 1.779, Z+.19)], 'lampa'); [s.pudelko(x-.012, x+.012, 1.80, 1.83, Z, Z+.13, '#26282c|0.5') for x in (-X, X)]
    for x, z in ((-w/2, 1), (w/2, -1)): s.pudelko(x, x+z*.022, .1, h-.03, Z+.0, Z+.36, '#eef0ef|0.4'); y0 = .24; q = _pasek(); p = [(x-z*.001, y0, Z+(.10 if z > 0 else .24)), (x-z*.001, y0, Z+(.24 if z > 0 else .10)), (x-z*.001, y0+.42, Z+(.24 if z > 0 else .10)), (x-z*.001, y0+.42, Z+(.10 if z > 0 else .24))]; s.czworokat(p, None, 'szyldy', uv=np.array([(q[0], q[3]), (q[2], q[3]), (q[2], q[1]), (q[0], q[1])]))
    k = '#1c1e21|0.4'; x = w*.2
    for y, wl in ((h+.10, True), (h+.47 if False else h+.46, False)): s.pudelko(x-.27, x+.27, y, y+.33, Z+.24, Z+.27, k); s.czworokat([(x-.255, y+.02, Z+.271), (x+.255, y+.02, Z+.271), (x+.255, y+.315, Z+.271), (x-.255, y+.315, Z+.271)], 'ekran') if not wl else s.obraz(x-.255, x+.255, y+.02, y+.315, Z+.271, SZYLDY.pulpit(nr)); s.pudelko(x-.03, x+.03, y+.12, y+.2, Z+.02, Z+.24, k)
    _monitor(s, -w*.22, h, -.02, 0, nr+1); _klaw(s, -w*.24, h, d*.25); _klaw(s, x-.02, h, d*.25)
    s.pudelko(-X+.08, -X+.55, 1.345, 1.43, Z+.0, Z+.26, '#2b2e33|0.5'); s.pudelko(-X+.62, -X+1.05, 1.345, 1.41, Z+.0, Z+.26, '#8d9499|0.5'); [s.pudelko(-X+.1+j*.035, -X+.112+j*.035, 1.37, 1.385, Z+.26, Z+.263, '#58d06a|0.4|0|0.7', 't') for j in range(6)]
    if nr % 2: s.pudelko(X-.22, X-.02, h+.0, h+.42, Z+.05, Z+.45, '#212327|0.5')
    return s

@element('tablica_kolka')
def tablica_kolka(typ='czujki', w=.95, h=1.75):
    """tablica instalacyjna na kółkach: czujki i ręczne ostrzegacze pożaru albo domofony"""
    s = Siatka(); k = '#c2c6c7|0.5'; t = '#8f8b80|0.6'; s.pudelko(-w/2, w/2, .32, .32+h, -.012, .012, t); [s.pudelko(x-.015, x+.015, .06, .34+h, -.02, .02, k) for x in (-w/2, w/2)]; s.pudelko(-w/2, w/2, .32+h, .35+h, -.02, .02, k)
    for x in (-w/2, w/2): s.pudelko(x-.018, x+.018, .05, .085, -.3, .3, k); [s.kula((x, .032, z), .032, 'czarny', 7, 4) for z in (-.28, .28)]
    if typ == 'czujki':
        for i, x in enumerate((-.27, .03, .32)):
            if i < 2: s.pudelko(x-.004, x+.004, .5, 1.92, .012, .016, '#b3302a|0.6', 't')
            for j, y in enumerate((.55, .82, 1.32, 1.56, 1.8)):
                if (i, j) in ((0, 4),): s.walec((x, y, .012), (x, y, .07), .06, 'czerwony', 14); continue
                if i == 2 and j < 2: continue
                s.walec((x, y, .012), (x, y, .035), .062, '#ecebe4|0.5', 16); s.walec((x, y, .035), (x, y, .06), .042, '#f4f3ee|0.5', 14)
        for x in (-.27, .03, .3): s.pudelko(x-.05, x+.05, 1.02, 1.12, .012, .06, 'czerwony', 't'); s.pudelko(x-.028, x+.028, 1.05, 1.09, .06, .062, 'bialy', 't')
        s.pudelko(.17, .4, 1.62, 1.98, .012, .07, '#a9c3cf|0.4', 't')
    else:
        s.pudelko(-.12, .14, 1.62, 1.86, .012, .07, 'plastik_czarny', 't'); s.pudelko(.14, .40, 1.72, 2.02, .012, .05, 'd:sosna', 't'); s.pudelko(-.38, -.2, 1.78, 1.98, .012, .06, 'bialy', 't')
        for j, y in enumerate((.6, .98, 1.32)):
            for x in (-.36, -.17, .02, .22, .38)[:5 if j else 4]: s.pudelko(x-.05, x+.05, y, y+.24, .012, .045, '#e6e4d8|0.5', 't'); s.pudelko(x-.045, x-.012, y+.01, y+.23, .045, .085, '#f1f0e8|0.45', 't'); s.rura([(x-.03, y, .06), (x+.0, y-.07, .06), (x+.03, y, .04)], .005, 'bialy', 4)
    return s

@element('kinkiet')
def kinkiet(r=.13, typ='kula', w=.3, h=.29, d=.12):
    s = Siatka()
    if typ == 'plafon':                                               # płaska okrągła oprawa ścienna
        m = 24; K = [(math.cos(2*math.pi*i/m), math.sin(2*math.pi*i/m)) for i in range(m)]; F = [(1.0, 0), (1.0, .02), (.93, .03), (.93, .045), (.78, .068), (.45, .082), (0, .086)]
        for j, ((a, za), (b, zb_)) in enumerate(zip(F, F[1:])):
            for (c, q), (c1, q1) in zip(K, K[1:]+K[:1]): s.czworokat([(r*a*c, r*a*q, za), (r*a*c1, r*a*q1, za), (r*b*c1, r*b*q1, zb_), (r*b*c+1e-6, r*b*q, zb_)], '#e8e4d8|0.5' if j < 2 else '#ffeeb0|0.5|0|0.9')
        return s
    if typ == 'kula': s.walec((0, 0, 0), (0, 0, .03), r*1.05, 'bialy', 16); s.kula((0, 0, .05), r, '#ffeeb0|0.5|0|0.9', 14, 8, .95); return s
    n = 12; T = [(math.cos(math.pi*i/n), math.sin(math.pi*i/n)) for i in range(n+1)]; F = [(0, .34), (.05, .56), (.16, .78), (.32, .92), (.55, 1), (1, 1)]      # muszla: prosta góra, zaokrąglony dół
    for (t0, f0), (t1, f1) in zip(F, F[1:]):
        for (a, b), (c, e) in zip(T, T[1:]): s.czworokat([(-a*w/2*f0, h*t0, .008+b*d*f0), (-c*w/2*f0, h*t0, .008+e*d*f0), (-c*w/2*f1, h*t1, .008+e*d*f1), (-a*w/2*f1, h*t1, .008+b*d*f1)], '#f7f1e3|0.5|0|0.85')
    for t, f in ((0, F[0][1]), (1, 1)):                                # denka
        for i in range(0, n, 2): q = [(0, h*t, .008)] + [(-a*w/2*f, h*t, .008+b*d*f) for a, b in T[i:i+3]]; s.czworokat(q[::-1] if t else q, '#f7f1e3|0.5|0|0.85')
    s.pudelko(-w*.42, w*.42, h*.1, h*.97, 0, .008, 'bialy', 't'); return s
