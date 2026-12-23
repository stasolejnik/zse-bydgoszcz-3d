"""Elementy na zewnątrz budynków: daszki, rury spustowe, oprawy, barierki."""
import math
import numpy as np
from .siatka import Siatka
from .elementy import element, _szyba

@element('daszek_szklany')
def daszek_szklany(w=12.2, d=1.1, h=1.15, kol='#7a3b30|0.5'):
    """szklany daszek nad wejściem: tył w z=0, y=0 to spód szkła przy ścianie; cięgna do wysokości h"""
    s = Siatka(); n = max(2, round(w/1.17)); sp = -.1
    P = [(-w/2, 0, 0), (w/2, 0, 0), (w/2, sp, d), (-w/2, sp, d)]; s.czworokat(P[::-1], 'szary', 'szklo', uv=[(0, 0), (1, 0), (1, 1), (0, 1)]); s.czworokat([(-w/2, .02, 0), (-w/2, sp+.02, d), (w/2, sp+.02, d), (w/2, .02, 0)], 'szary', 'szklo', uv=[(0, 0), (1, 0), (1, 1), (0, 1)])
    s.pudelko(-w/2, w/2, sp-.1, sp+.03, d-.05, d, kol); s.pudelko(-w/2, w/2, -.08, .03, 0, .05, kol, 't')
    for i in range(n+1):
        x = -w/2+.05+(w-.1)*i/n; s.walec((x, -.03, .04), (x, sp-.03, d-.04), .02, kol, 6); s.walec((x, sp+.02, d-.12), (x, h, .02), .009, 'alu', 5)
    return s

@element('oprawa_elewacyjna')
def oprawa_elewacyjna(): s = Siatka(); s.pudelko(-.05, .05, 0, .06, 0, .22, '#e9eaea|0.4', 't'); s.pudelko(-.04, .04, -.003, 0, .03, .2, 'lampa', 'g'); return s

@element('rura_spustowa')
def rura_spustowa(L=7.5, r=.055, kol='#c9cbcc|0.45', wys=.5):
    """rura od okapu (przesunięta o wys przed ścianę) do ziemi; y=0 na dole"""
    s = Siatka(); s.walec((0, 0, .08), (0, L-.55, .08), r, kol, 9)
    if wys: s.rura([(0, L-.55, .08), (0, L-.4, .12), (0, L-.08, .08+wys*.8), (0, L, .08+wys)], r, kol, 9)
    for y in np.arange(.8, L-.6, 1.9): s.pudelko(-.02, .02, y, y+.05, 0, .05, 'alu')
    return s

@element('barierka')
def barierka(L=2.0, dh=0.0, h=.95):
    """nierdzewna poręcz schodów terenowych wzdłuż x"""
    s = Siatka(); g = lambda x: dh*x/L
    for y in (h, h*.55): s.walec((0, y, 0), (L, y+dh, 0), .021, 'stal', 8)
    for x in np.linspace(.04, L-.04, max(2, round(L/1.3)+1)): s.walec((x, g(x), 0), (x, g(x)+h, 0), .021, 'stal', 8)
    return s
