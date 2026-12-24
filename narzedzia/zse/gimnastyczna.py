"""Stara sala gimnastyczna (budynek D): wymiary odczytane ze zdjęć szkoły z 2023 i 2024 r. po kalibracji kamery."""
import math
import numpy as np
from .siatka import Siatka
from .elementy import element
from .meble import ramka
from .sport import _obrecz
from .szyldy import SZYLDY

STAL_SZ = '#5d655d|0.5|0.4'; BALUSTR = '#4d2023|0.5|0.1'; ZOLTY = '#dcc57c|0.5'

@element('wiazar')
def wiazar(L=11.88, spad=.045, a=1.3, b=10.92, pola=11, h=.88):
    """kratownica dachowa wzdłuż x; y=0 to wierzch górnego pasa na końcu x=L, początek jest wyżej o spad*L"""
    s = Siatka(); g = lambda x: spad*(L-x); d = lambda x: g(x)-h; X = np.linspace(a, b, pola+1)
    for dy in (.03, .19): s.walec((.02, g(.02)-dy, 0), (L-.02, g(L-.02)-dy, 0), .038, STAL_SZ, 4)
    for x in np.linspace(.3, L-.3, 2*pola+3): s.pudelko(x-.07, x+.07, g(x)-.19, g(x)-.03, -.006, .006, STAL_SZ, 'gd')
    s.walec((a, d(a), 0), (b, d(b), 0), .04, STAL_SZ, 4)
    for x in X:                                                        # słupki z dwóch kątowników rozchylonych ku górze
        for z in (-1, 1): s.walec((x, d(x), z*.008), (x, g(x)-.19, z*.045), .017, STAL_SZ, 4, denka=(False, False))
    for k in range(pola):                                              # krzyżulce opadają ku środkowi
        p, q = (X[k], X[k+1]) if k <= pola//2 else (X[k+1], X[k])
        for z in (-.022, .022): s.walec((p, g(p)-.19, z), (q, d(q), z), .013, STAL_SZ, 4, denka=(False, False))
    for x0, x1 in ((.06, a), (L-.06, b)): s.walec((x0, g(x0)-.19, 0), (x1, d(x1), 0), .036, STAL_SZ, 4)
    for x in (.05, L-.05): s.walec((x, g(x)-.1, 0), (x, g(x)-.6, 0), .03, STAL_SZ, 4)
    return s

@element('stezenie')
def stezenie(L=2.95, h=.72):
    """ukośny pręt od górnego pasa jednej kratownicy do dolnego pasa następnej (albo do ściany); y=0 u góry"""
    s = Siatka(); s.walec((0, 0, 0), (L, -h, 0), .024, STAL_SZ, 4); return s

@element('zebra_stropu')
def zebra_stropu(L=23.6, gl=11.88, spad=.045, n=20, h=.1):
    """żebra białych płyt dachowych wzdłuż x, co ok. 0,6 m; z=0 przy niższej krawędzi, dalej (−z) dach się wznosi"""
    s = Siatka()
    for k in range(n): z = (k+.5)*gl/n; y = spad*z; s.pudelko(-L/2, L/2, y-h, y+.02, z-.065, z+.065, '#e9e7e0|0.85', 'glp')
    return s

@element('balustrada_galerii')
def balustrada_galerii(L=5.6, h=.9, odstep=.12):
    s = Siatka(); n = round((L-.05)/odstep); s.pudelko(-L/2, L/2, h-.03, h, -.02, .02, BALUSTR); s.pudelko(-L/2, L/2, .04, .06, -.012, .012, BALUSTR)
    for x in np.linspace(-L/2+.02, L/2-.02, n+1): s.pudelko(x-.004, x+.004, -.08, h-.03, -.017, .017, BALUSTR, 'gd')
    for x in (-L/2+.015, L/2-.015): s.pudelko(x-.015, x+.015, -.1, h-.03, -.015, .015, BALUSTR, 'g')
    return s

@element('nagrzewnica')
def nagrzewnica(strona=-1, rura=1.85):
    """aparat grzewczo-wentylacyjny na ścianie; strona = z której strony jest wylot i rura; y=0 to spód obudowy"""
    s = Siatka(); w, h, d = .5, .93, .5; q = strona; s.pudelko(-w/2, w/2, 0, h, .06, d, ZOLTY)
    for y in (.72, .78, .84): s.pudelko(-w/2+.03, w/2-.03, y, y+.025, d, d+.004, '#2f2c22|0.8', 't')
    x0, x1 = sorted((q*(w/2), q*(w/2+.2))); s.pudelko(x0, x1, .12, .42, .14, .42, ZOLTY); x0, x1 = sorted((q*(w/2+.2), q*(w/2+.48))); s.pudelko(x0, x1, .08, .46, .1, .5, '#eee9da|0.5'); s.pudelko(x0+.03, x1-.03, .12, .42, .5, .503, '#c9b48b|0.8', 't')
    k = '#e3d8ab|0.5'; s.rura([(q*w/2, .36, .1), (q*rura, .36, .1)], .016, k, 6); s.rura([(q*rura, -1.6, .06), (q*rura, 2.0, .06), (q*(rura-.12), 2.14, .06), (-q*.75, 2.16, .06)], .018, k, 6)
    return s

@element('tablica_kosz')
def tablica_kosz(w=1.8, h=1.05, kol='#a52730|0.5', wys=.37, siatka=False):
    """biała tablica do koszykówki z kolorową ramką; y=0 to dół tablicy"""
    s = Siatka(); s.pudelko(-w/2, w/2, 0, h, wys-.03, wys, '#f1f0ea|0.45'); ramka(s, -w/2, w/2, 0, h, wys, .04, .008, kol); ramka(s, -.3, .3, .16, .61, wys, .045, .005, kol); _obrecz(s, .16, wys+.38, '#a93a33|0.5', siatka)
    for x in (-w*.3, w*.3):
        for y in (.12, h-.15): s.pudelko(x-.025, x+.025, y-.025, y+.025, 0, wys-.03, '#8d8f8c|0.5', 'tp')
    return s

@element('kolka_gim')
def kolka_gim(L=1.25, r=.1):
    """para kółek na taśmach; y=0 w miejscu zawieszenia"""
    s = Siatka()
    for x in (-.27, .27): s.pudelko(x-.02, x+.02, -L, 0, -.003, .003, '#b59a6d|0.8'); c = [(x+r*math.sin(t), -L-r+r*math.cos(t), 0) for t in np.linspace(0, 2*math.pi, 17)]; s.rura(c, .015, 'd:sosna', 6)
    return s

@element('tasma_ostrzegawcza')
def tasma_ostrzegawcza(w=1.5, h=.07):
    """żółto-czarna taśma na nadprożu"""
    def r(d, W, H, im):
        d.rectangle((0, 0, W, H), fill='#e8bf2c'); n = 14
        for k in range(-1, n+1): x = W*k/n; d.polygon([(x, H), (x+W/n*.5, H), (x+W/n, 0), (x+W/n*.5, 0)], fill='#1d1d1b')
    s = Siatka(); s.obraz(-w/2, w/2, 0, h, .006, SZYLDY.daj('tasma', 192, 10, r)); return s

@element('oslona_grzejnika')
def oslona_grzejnika(w=2.5, h=1.18):
    """bordowy grzejnik żeberkowy z drewnianą półką nad nim (pod oknami sali)"""
    s = Siatka(); s.pudelko(-w/2, w/2, h, h+.03, .02, .34, 'd:sosna'); s.pudelko(-w/2+.05, w/2-.05, .3, .92, .1, .2, '#5c2023|0.55', 'd')
    for x in np.arange(-w/2+.08, w/2-.05, .075): s.pudelko(x, x+.045, .28, .95, .2, .235, '#762c2f|0.5', 't')
    for x in (-w/2+.04, w/2-.04): s.pudelko(x-.02, x+.02, 0, h, .06, .28, 'd:sosna', 'gd')
    return s

@element('siatka_okienna')
def siatka_okienna(L=23.4, h=4.0):
    """drobna biała siatka przed oknami sali, zawieszona na lince; y=0 to dolny brzeg"""
    s = Siatka(); s.czworokat([(-L/2, 0, 0), (L/2, 0, 0), (L/2, h, 0), (-L/2, h, 0)], '#ffffff|0.9', 'siatka_okno'); s.pudelko(-L/2, L/2, h-.03, h+.02, -.02, .02, '#6a625c|0.9')
    for x in np.linspace(-L/2, L/2, round(L/1.33)+1): s.walec((x, 0, .004), (x, h, .004), .005, '#8d8a83|0.9', 3, denka=(False, False))
    return s

@element('naswietlacz_para')
def naswietlacz_para():
    """dwa małe białe naświetlacze na wsporniku nad drabinkami"""
    s = Siatka(); s.pudelko(-.03, .03, -.03, .03, 0, .16, '#d9d7cf|0.6')
    for z in (-1, 1): s.pudelko(z*.13-.1, z*.13+.1, -.13, .09, .14, .24, '#ecebe5|0.45'); s.pudelko(z*.13-.085, z*.13+.085, -.11, .07, .24, .243, '#c9ccc9|0.25', 't')
    return s
