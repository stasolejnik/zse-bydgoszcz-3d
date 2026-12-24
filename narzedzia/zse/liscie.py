"""Listowie drzew, krzewów i żywopłotów: atlas gałązek z kanałem alfa i kory oraz karty rozkładane na końcach gałęzi."""
import math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from .tekstury import hexrgb

BOKI = 4; POLE = 384                                                        # atlas 4 x 4 pola
KEPY = ['zielen', 'zielen2', 'oliwka', 'oliwka2', 'jasna', 'jasna2', 'purpura', 'rude', 'zolty', 'swierk', 'swierk2', 'zywoplot', 'kora', 'kora_swierk', 'gestwa', 'purpura2']
BARWY = {'zielen': '#56733a', 'oliwka': '#6b7642', 'purpura': '#633a3e', 'rude': '#94643a', 'jasna': '#7a9044', 'swierk': '#47644c', 'zywoplot': '#4f6f38', 'zolty': '#a8953f', 'gestwa': '#4a6934'}
ODMIANY = {k: [i for i, n in enumerate(KEPY) if n.rstrip('2') == k] for k in ('zielen', 'oliwka', 'jasna', 'purpura', 'rude', 'zolty', 'swierk', 'zywoplot', 'gestwa')}
Q = 3; N = POLE*Q

class _Pole:
    """rysowanie jednego pola w potrójnej rozdzielczości, warstwami od najdalszej; bliższa warstwa rzuca miękki cień na dalsze"""
    def __init__(self, tlo=(0, 0, 0, 0)): self.im = Image.new('RGBA', (N, N), tlo); self.nowa()
    def nowa(self): self.w = Image.new('RGBA', (N, N), (0, 0, 0, 0)); self.d = ImageDraw.Draw(self.w)
    def zloz(self, cien=.55):
        a = np.asarray(self.w.getchannel('A').filter(ImageFilter.GaussianBlur(N*.012)), np.float32)/255; b = np.asarray(self.im, np.float32).copy(); b[..., :3] *= (1-cien*np.roll(a, (int(N*.008), int(N*.004)), (0, 1)))[..., None]
        self.im = Image.alpha_composite(Image.fromarray(b.clip(0, 255).astype(np.uint8), 'RGBA'), self.w); self.nowa()
    def lisc(self, x, y, f, L, sz, k, gg):
        """liść od ogonka (x, y) w kierunku f: dwie połówki o różnej jasności, nerw i lekkie wygięcie"""
        t = np.linspace(0, 1, 9); w = L*sz*.5*np.sin(np.pi*t**.80)**.85; w[-1] = 0; z = gg.uniform(-.28, .28)*L; c, s = math.cos(f), math.sin(f); O = np.stack([x+c*L*t-s*z*t*t, y+s*L*t+c*z*t*t], 1); m = np.array([-s, c]); j = .11*math.cos(f+.8)
        for zn in (-1, 1):
            P = O+m*(zn*w)[:, None]; self.d.polygon([tuple(p) for p in np.vstack([O, P[::-1]])], fill=self.kol(k, 1+zn*j+gg.normal(0, .02)))
        self.d.line([tuple(p) for p in O[:8]], fill=self.kol(k, 1.17), width=max(1, int(L*.028)))
        for u in (.3, .48, .66):
            i = int(u*8); p = O[i]
            for zn in (-1, 1): e = p+np.array([c, s])*L*.13+m*zn*w[i]*.72; self.d.line([tuple(p), tuple(e)], fill=self.kol(k, 1.07), width=1)
    @staticmethod
    def kol(k, j): return tuple(int(v) for v in np.clip(k*j, 0, 255))+(255,)
    def pole(self):
        """pomniejszenie; kolor pod przezroczystością to średnia barwa liści, żeby krawędzie nie ciemniały"""
        a = np.asarray(self.im).astype(np.float32); al = a[..., 3:]/255; m = (a[..., :3]*al).sum((0, 1))/max(al.sum(), 1); zm = lambda v: v.reshape(POLE, Q, POLE, Q, -1).mean((1, 3)); A = zm(al); C = np.where(A > .02, zm(a[..., :3]*al)/np.maximum(A, .02), m); return np.concatenate([C, A*255], -1)

def _galazka(k, g, dl=.098, ile=11, drobne=1.0, zwis=0.):
    """liściasta gałązka wychodząca ze środka dolnej krawędzi pola"""
    P = _Pole(); b = hexrgb(BARWY[k])*255; kora = np.array([92., 74, 56])
    for w, (j0, j1, sk) in enumerate(((.50, .66, .94), (.70, .88, .98), (.90, 1.10, 1.))):
        x, y, f = N*(.5+g.uniform(-.02, .02)), N*.995, -math.pi/2+g.uniform(-.10, .10); n = 26; dl0 = N*.86*sk/n; O = [(x, y, f)]
        for i in range(n): f += g.normal(0, .035)-(f+math.pi/2)*.05; x += math.cos(f)*dl0; y += math.sin(f)*dl0; O.append((x, y, f))
        if w == 2: P.d.line([(a, c) for a, c, _ in O], fill=P.kol(kora, .8), width=int(N*.009), joint='curve')
        L = N*dl*drobne; liscie = [(O[-1][0], O[-1][1], O[-1][2], L)]
        for q in range(ile):
            u = .07+.86*(q+g.uniform(-.25, .25))/ile; i = int(np.clip(u, 0, .97)*n); x, y, f = O[i]; zn = 1 if (q+w) % 2 else -1; a = f+zn*math.radians(g.uniform(36, 66)); dt = N*(.47*math.sin(math.pi*(.18+.74*u))**.8)*g.uniform(.78, 1.05); m = max(4, int(dt/(L*.47))); T = [(x, y)]
            for r in range(m):
                a += g.normal(0, .06)-zn*.035+zwis*math.cos(a)*.05; x += math.cos(a)*dt/m; y += math.sin(a)*dt/m; T.append((x, y)); s = 1 if r % 2 else -1; ll = L*g.uniform(.74, 1.1)*(1 if r else .7); liscie.append((x, y, a+s*math.radians(g.uniform(28, 64)), ll))
                if g.random() < .55: liscie.append((x, y, a-s*math.radians(g.uniform(30, 75)), ll*.85))
            liscie.append((x, y, a, L))
            if w > 0: P.d.line(T, fill=P.kol(kora, .85), width=int(N*.0045), joint='curve')
        g.shuffle(liscie)
        for q, (x, y, f, l) in enumerate(liscie):
            z = b*(1+g.normal(0, .035, 3)); s = g.random(); z = z*[1.32, 1.12, .75] if s > .965 else z*[1.08, 1.03, .9] if s > .85 else z; e = N*.012; x1, y1 = x+math.cos(f)*l, y+math.sin(f)*l
            if min(x1, y1) > e and max(x1, y1) < N-e: P.lisc(x, y, f, l, g.uniform(.50, .66), z*g.uniform(j0, j1), g)
            if q == len(liscie)//2: P.zloz(.30)
        P.zloz(.55)
    return P.pole()

def _swierkowa(g, wis=False):
    """gałąź świerka: oś od dołu pola, boczne pędy z igłami"""
    P = _Pole(); b = hexrgb(BARWY['swierk'])*255
    def ped(x, y, f, L, w, j, ig):
        n = max(5, int(L/(N*.0052))); T = []; kz = 0
        for i in range(n+1): T.append((x, y, f)); f += g.normal(0, .008)+kz; x += math.cos(f)*L/n; y += math.sin(f)*L/n
        P.d.line([(a, c) for a, c, _ in T], fill=P.kol(np.array([96., 76, 54]), j), width=max(2, int(N*w)))
        for i, (a, c, h) in enumerate(T):
            u = i/n; l = ig*N*(1-.35*u**3)*g.uniform(.82, 1.1); z = P.kol(b*(1+g.normal(0, .05, 3))*(1.14 if u > .86 else 1), j*g.uniform(.86, 1.14))
            for zn in (-1, 1): e = h+zn*g.uniform(.55, 1.05); P.d.line((a, c, a+math.cos(e)*l, c+math.sin(e)*l), fill=z, width=max(2, int(N*.0036)))
            if i % 2: e = h+g.uniform(-.35, .35); P.d.line((a, c, a+math.cos(e)*l*.8, c+math.sin(e)*l*.8), fill=P.kol(b, j*1.12), width=max(2, int(N*.0032)))
    for w, (j, sk) in enumerate(((.55, .95), (.78, .98), (1., 1.))):
        ile = 13
        for q in range(ile):
            u = .05+.88*(q+g.uniform(-.2, .2))/ile; zn = 1 if (q+w) % 2 else -1; f = -math.pi/2+zn*math.radians(g.uniform(42, 60)); L = N*sk*(.50*(1-u)**.75+.06)*g.uniform(.85, 1.05); x, y = N*(.5+g.uniform(-.01, .01)), N*(.985-u*.93); ped(x, y, f, L, .005, j, .030)
            for v in np.arange(.25, .86, .15):
                x1, y1 = x+math.cos(f)*L*v, y+math.sin(f)*L*v; s = 1 if int(v*20) % 2 else -1; ped(x1, y1, f+s*math.radians(g.uniform(35, 55)), L*(1-v)*.55+N*.02, .003, j*g.uniform(.9, 1.05), .026)
        if w == 2: ped(N*.5, N*.99, -math.pi/2, N*.95, .011, 1., .032)
        P.zloz(.5)
    return P.pole()

def _gesta(k, g, ile, dl):
    """pole wypełnione liśćmi po brzegi: nieprzejrzyste wnętrze żywopłotu"""
    b = hexrgb(BARWY[k])*255; P = _Pole(tuple(int(v*.42) for v in b)+(255,))
    for w, (j0, j1) in enumerate(((.5, .66), (.70, .9), (.92, 1.12))):
        for _ in range(ile): l = N*dl*g.uniform(.75, 1.15); f = g.uniform(0, 2*math.pi); x, y = g.random(2)*N; P.lisc(x-math.cos(f)*l/2, y-math.sin(f)*l/2, f, l, g.uniform(.5, .7), b*(1+g.normal(0, .04, 3))*g.uniform(j0, j1), g)
        P.zloz(.55)
    return P.pole()

def _kora(g, ciemna, jasna, wzdluz, waski, plamy):
    """kora: szum rozciągnięty wzdłuż pnia, bez szwów w obu kierunkach"""
    n = POLE; fy, fx = np.meshgrid(np.fft.fftfreq(n)*n, np.fft.fftfreq(n)*n, indexing='ij')
    def szum(sx, sy, p): F = np.fft.fft2(g.normal(0, 1, (n, n)))*np.exp(-((fx/sx)**2+(fy/sy)**2)/2)*((fx/sx)**2+(fy/sy)**2+.02)**p; a = np.fft.ifft2(F).real; return (a-a.mean())/a.std()
    x = np.abs(szum(waski, wzdluz, .1)); r = np.clip(x/.62, 0, 1)**.55; d = szum(70, 26, 0)*.09+szum(18, 5, 0)*.07; a = np.clip(r*.80+d+.10, 0, 1)[..., None]; k = hexrgb(ciemna)*(1-a)+hexrgb(jasna)*a      # ciemne bruzdy między jaśniejszymi płatami
    z = np.clip(szum(4, 3, 0)*.5+.05, 0, 1)[..., None]*plamy; k = k*(1-z)+hexrgb('#74805a')*z*(.45+.55*a); return np.concatenate([np.clip(k*(1+szum(90, 90, 0)[..., None]*.03), 0, 1)*255, np.full((n, n, 1), 255.)], -1)

def atlas():
    """obraz RGBA: gałązki, igły, liście żywopłotu, dwa rodzaje kory i nieprzejrzysta gęstwa"""
    out = np.zeros((BOKI*POLE, BOKI*POLE, 4), np.float32)
    for i, k in enumerate(KEPY):
        g = np.random.default_rng(i+5); r = k.rstrip('2')
        if r == 'swierk': a = _swierkowa(g)
        elif r == 'kora': a = _kora(g, '#2e251d', '#85745f', 4, 13, .28)
        elif r == 'kora_swierk': a = _kora(g, '#33241b', '#7c5d47', 9, 13, .12)
        elif r == 'gestwa': a = _gesta(r, g, 420, .075)
        elif r == 'zywoplot': a = _galazka(r, g, dl=.074, ile=14)
        else: a = _galazka(r, g, drobne={'jasna': .86, 'rude': .92}.get(r, 1.), ile=11+(i % 2))
        out[i//BOKI*POLE:(i//BOKI+1)*POLE, i % BOKI*POLE:(i % BOKI+1)*POLE] = a
    return Image.fromarray(np.clip(out, 0, 255).round().astype(np.uint8), 'RGBA')

def _uv(i, a, b, e=2.5/POLE):
    """punkt (a, b) pola i; b rośnie w górę"""
    return ((i % BOKI+e+(1-2*e)*a)/BOKI, (i//BOKI+e+(1-2*e)*(1-b))/BOKI)

def karta(s, p, v, n, dl, sz, kol, g, srodek, jasn=1., gladko=.68, zwis=0., pole=None):
    """karta z gałązką: wychodzi z punktu p w kierunku v, przodem ku n. Normalne w większości od środka korony, żeby drzewo cieniowało się jak bryła; jasn ciemnieje ku wnętrzu"""
    v = np.asarray(v, float); v = v/max(np.linalg.norm(v), 1e-9); n = np.asarray(n, float); n = n-(n @ v)*v; n /= max(np.linalg.norm(n), 1e-9); u = np.cross(v, n)*sz/2; p = np.asarray(p, float); i = pole if pole is not None else int(g.choice(ODMIANY[kol])); k = 2 if zwis else 1; P = []; U = []; NN = []
    for j in range(k+1):
        t = j/k; o = p+v*dl*t-np.array([0, 1., 0])*zwis*dl*t*t
        for z in (-1, 1): P.append(o+z*u); U.append(_uv(i, (z+1)/2, t))
    P = np.array(P); r = P-srodek; r /= np.maximum(np.linalg.norm(r, axis=1), 1e-6)[:, None]; odw = n @ r.mean(0) < 0; n = -n if odw else n; NN = gladko*r+(1-gladko)*n+[0, .12, 0]; NN /= np.linalg.norm(NN, axis=1)[:, None]
    b = np.clip(jasn*g.uniform(.9, 1.0)*np.array([1+g.uniform(-.05, .03), 1, 1+g.uniform(-.08, .02)]), 0, 1); T = [t for j in range(k) for t in ((2*j, 2*j+1, 2*j+3), (2*j, 2*j+3, 2*j+2))]; T = [t[::-1] for t in T]+T if odw else T+[t[::-1] for t in T]      # obie strony z tą samą normalną, żeby spody liści nie czerniały
    if g.random() < .5: U = [(2*_uv(i, .5, 0)[0]-a, c) for a, c in U]             # odbicie lustrzane: mniej powtórzeń
    s._d('liscie', P, NN, U, T, np.tile([*b, 1.], (len(P), 1)))

def rura(s, P, R, pole='kora', n=6, jasn=(1., 1.)):
    """gałąź: zwężająca się rura przez punkty P o promieniach R, z korą"""
    P = np.asarray(P, float); m = len(P); i = KEPY.index(pole); d = np.gradient(P, axis=0); d /= np.maximum(np.linalg.norm(d, axis=1), 1e-9)[:, None]; e = np.array([1., 0, 0]) if abs(d[0][0]) < .8 else np.array([0, 0, 1.]); a = np.arange(n+1)*2*math.pi/n; V = []; NN = []; U = []; T = []
    for j in range(m):
        e = e-(e @ d[j])*d[j]; e /= np.linalg.norm(e); f = np.cross(d[j], e); K = np.cos(a)[:, None]*e+np.sin(a)[:, None]*f; V.append(P[j]+K*R[j]); NN.append(K); U += [_uv(i, q/n, j % 2) for q in range(n+1)]
        if j: T += [t for q in range(n) for t in (((j-1)*(n+1)+q, (j-1)*(n+1)+q+1, j*(n+1)+q+1), ((j-1)*(n+1)+q, j*(n+1)+q+1, j*(n+1)+q))]
    b = np.repeat(np.linspace(*jasn, m), n+1)[:, None]*[1, 1, 1, 0]+[0, 0, 0, 1]; s._d('liscie', np.vstack(V), np.vstack(NN), U, T, b)

def kula_kierunkow(n, faza=0.):
    i = np.arange(n)+.5; y = 1-2*i/n; r = np.sqrt(1-y*y); a = i*2.39996+faza; return np.stack([r*np.cos(a), y, r*np.sin(a)], 1)
