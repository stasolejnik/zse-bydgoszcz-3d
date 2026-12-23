"""Wyposażenie internatu: boksy pracowni PC3, stół z komputerami, krzesła stołówki, kraty, stojak z płynem."""
import math
import numpy as np
from .siatka import Siatka, PALETA
from .elementy import element
from .meble import _klaw, _pc, krzeslo, ramka, stol_pierscien

BOK = '#9a5f38|0.5'

def _plyta_zy(s, x, q, kol, gr=.024, kant=None):
    """pionowa płyta w płaszczyźnie z–y; q: wypukły obrys [(z, y)] od dołu ku przodowi"""
    n = len(q)
    for zn in (1, -1):
        T = [(0, i, i+1) for i in range(1, n-1)]; T = T if zn < 0 else [t[::-1] for t in T]
        s._d('paleta', np.array([(x+zn*gr/2, y, z) for z, y in q]), np.tile((zn, 0., 0.), (n, 1)), np.tile(PALETA.uv(kol), (n, 1)), T)
    for a, b in zip(q, q[1:]+q[:1]): s.czworokat([(x-gr/2, a[1], a[0]), (x+gr/2, a[1], a[0]), (x+gr/2, b[1], b[0]), (x-gr/2, b[1], b[0])], kant or kol)

def _ekran(s, x, y, z, w=.55):
    """zgaszony monitor na ramieniu przy ścianie"""
    h = w*.58; s.pudelko(x-w/2, x+w/2, y, y+h, z, z+.035, 'plastik_czarny'); s.czworokat([(x-w/2+.012, y+.015, z+.036), (x+w/2-.012, y+.015, z+.036), (x+w/2-.012, y+h-.012, z+.036), (x-w/2+.012, y+h-.012, z+.036)], 'ekran')
    s.rura([(x, y+h*.4, z), (x+.06, y+h*.3, z*.5), (x, y+h*.3, .01)], .014, 'plastik_czarny', 5)

def _polka_rack(s, x, y, w=.56, h=.56, d=.48):
    s.pudelko(x-w/2, x+w/2, y, y+h, .02, d, '#1b1c1e|0.5'); k = ['#8f979d|0.4', '#c3c8cb|0.4', '#4a5058|0.5']
    for i in range(5):
        a = y+.05+i*.1; s.pudelko(x-w/2+.04, x+w/2-.04, a, a+.07, d, d+.006, k[i % 3], 't')
        for j in range(8): u = x-w/2+.07+j*.052; s.pudelko(u, u+.034, a+.02, a+.045, d+.006, d+.008, '#14161a|0.4', 't')

@element('boksy')
def boksy(n=13, w=1.02, gl=.74, co=3, krzesla=True, przes=1):
    """rząd boksów z zaokrąglonymi przegrodami; plecami do ściany (z=0), co trzeci z szafką sieciową"""
    s = Siatka(); L = n*w; q = [(0, 0), (gl-.08, 0), (gl-.08, .74)]+[(round(gl*math.cos(a), 3), round(.76+.46*math.sin(a), 3)) for a in np.linspace(.08, math.pi/2, 9)]
    for i in range(n+1): _plyta_zy(s, -L/2+i*w, q, BOK, .026, '#6f4327|0.6')
    s.pudelko(-L/2, L/2, .72, .745, 0, gl-.1, BOK); s.pudelko(-L/2, L/2, .25, .72, .008, .026, BOK, 't')
    for i in range(n):
        x = -L/2+(i+.5)*w; _pc(s, x-w/2+.15, .27, .42, .745); _klaw(s, x+.1, .745, .47)
        if i % co == przes: _polka_rack(s, x, 1.22); s.pudelko(x-.3, x+.3, 1.19, 1.22, 0, .5, BOK); _ekran(s, x+.12, .84, .22, .48)
        else: _ekran(s, x+.05, 1.16+.05*(i % 2), .16)
        if krzesla: s.wstaw(krzeslo('czarne'), x, 0, gl+.2, 180+((i*37) % 13-6))
    return s

@element('stol_komputerowy')
def stol_komputerowy(w=8.6, d=1.9, szer=.6, n=4, krzesla=True):
    """owalny stół z otworem i komputerami dookoła"""
    s = Siatka(); s.wstaw(stol_pierscien(w, d, szer, .75, '#b9774b|0.42'))
    for i in range(n):
        x = -w/2+d/2+(w-d)*(i+.5)/n
        for zn in (1, -1):
            m = Siatka(); m.pudelko(-.26, .26, .1, .4, -.02, .02, 'plastik_czarny'); m.czworokat([(-.248, .112, .0215), (.248, .112, .0215), (.248, .388, .0215), (-.248, .388, .0215)], 'ekran'); m.pudelko(-.03, .03, .01, .16, -.05, -.02, 'plastik_czarny'); m.pudelko(-.11, .11, 0, .012, -.1, .08, 'plastik_czarny')
            _pc(m, .45, -.02, .4, 0); _klaw(m, 0, 0, .24); s.wstaw(m, x, .75, zn*(d/2-szer+.2), 0 if zn > 0 else 180)
            if krzesla: s.wstaw(krzeslo('czarne'), x, 0, zn*(d/2+.25), 180 if zn > 0 else 0)
    return s

@element('krzeslo_giete')
def krzeslo_giete(kol='#6b3d2c|0.5'):
    """metalowe krzesło stołówki: okrągłe siedzisko i dwa pałąki oparcia"""
    s = Siatka(); s.walec((0, .44, 0), (0, .47, 0), .2, kol, 18); s.walec((0, .425, 0), (0, .445, 0), .205, 'chrom', 18)
    for x, z in ((-.14, .14), (.14, .14)): s.rura([(x, .43, z), (x*1.35, 0, z*1.35)], .011, 'chrom', 6)
    for r, h in ((.18, .88), (.11, .78)):
        P = [(-r*1.15, 0, -.2)] if r > .15 else [(-r, .44, -.17)]
        P += [(-r, .5, -.19)]+[(-r*math.cos(a), h-r+r*math.sin(a), -.22) for a in np.linspace(0, math.pi, 7)]+[(r, .5, -.19)]+([(r*1.15, 0, -.2)] if r > .15 else [(r, .44, -.17)]); s.rura(P, .011, 'chrom', 6)
    return s

@element('krata_okienna')
def krata_okienna(w=1.9, h=1.1, oczko=.2, kol='bialy'):
    """krata z prętów przed oknem"""
    s = Siatka(); ramka(s, -w/2, w/2, 0, h, .03, .02, .02, kol)
    for x in np.linspace(-w/2, w/2, max(3, round(w/oczko)+1))[1:-1]: s.pudelko(x-.006, x+.006, 0, h, .034, .046, kol, 'dg')
    for y in np.linspace(0, h, max(3, round(h/(oczko*1.25))+1))[1:-1]: s.pudelko(-w/2, w/2, y-.006, y+.006, .034, .046, kol, 'lp')
    return s

@element('krata_kuta')
def krata_kuta(w=1.4, h=2.45, prety=.95, ziarno=0, kol='#171719|0.55'):
    """ozdobna krata z holu internatu: na dole pręty, wyżej kute gałązki z liśćmi"""
    s = Siatka(); g = np.random.default_rng(ziarno+11); ramka(s, -w/2, w/2, 0, h, -.012, .022, .024, kol)
    if prety: s.pudelko(-w/2, w/2, prety-.012, prety+.012, -.012, .012, kol, 'lp'); [s.pudelko(x-.006, x+.006, 0, prety, -.006, .006, kol, 'dg') for x in np.linspace(-w/2, w/2, max(3, round(w/.12)+1))[1:-1]]
    y0 = prety or .05; n = max(1, round(w/.7))
    for i in range(n):
        xc = -w/2+(i+.5)*w/n; A = w/n*.32; f = g.uniform(0, 6); W = [(xc+A*math.sin(f+(y-y0)*3.1), y, 0) for y in np.linspace(y0, h-.03, 14)]; s.rura(W, .008, kol, 5)
        for j in range(1, 13, 2):
            x, y, _ = W[j]; zn = 1 if j % 4 == 1 else -1; r = g.uniform(.09, .15); a0 = math.pi if zn > 0 else 0
            s.rura([(x+zn*r+r*(1-t/15)*math.cos(a0-zn*t*.55), min(y+r*(1-t/15)*math.sin(a0-zn*t*.55), h-.02), .004) for t in range(12)], .006, kol, 4)
            if j % 4 == 1: s.czworokat([(x, y, .01), (x-zn*.03, y+.05, .02), (x-zn*.1, y+.09, .01), (x-zn*.07, y+.02, .02)], kol, dwustronny=True)
    return s

@element('stojak_dozownik')
def stojak_dozownik(h=1.3): s = Siatka(); s.walec((0, 0, 0), (0, .02, 0), .16, 'plastik_czarny', 14); s.walec((0, .02, 0), (0, h, 0), .016, 'plastik_czarny', 8); s.pudelko(-.05, .05, h-.26, h, .01, .1, 'bialy'); s.pudelko(-.03, .03, h-.3, h-.26, .03, .08, 'ciemnoszary'); return s
