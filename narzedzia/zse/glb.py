"""Minimalny zapis glTF 2.0 (GLB) z tablic numpy."""
import json, struct, hashlib
import numpy as np

class GLB:
    def __init__(self, generator='zse'):
        self.j = dict(asset=dict(version='2.0', generator=generator), scene=0, scenes=[dict(nodes=[])], nodes=[], meshes=[], materials=[], accessors=[], bufferViews=[], buffers=[], textures=[], images=[], samplers=[])
        self.b = bytearray(); self.mat = {}; self._img = {}; self._tab = {}; self._smp = {}; self.j['extensionsUsed'] = []
    def _view(self, dane, cel=None):
        while len(self.b) % 4: self.b.append(0)
        v = dict(buffer=0, byteOffset=len(self.b), byteLength=len(dane)); 
        if cel: v['target'] = cel
        self.b += dane; self.j['bufferViews'].append(v); return len(self.j['bufferViews'])-1
    def tablica(self, a, typ, cel=34962, minmax=False, norm=False):
        a = np.ascontiguousarray(a); k = (hashlib.sha1(a.tobytes()).digest(), a.dtype.name, typ, cel, minmax, norm)      # powtarzające się tablice zapisujemy raz
        if k in self._tab: return self._tab[k]
        ct = {'float32': 5126, 'uint32': 5125, 'uint16': 5123, 'uint8': 5121, 'int16': 5122, 'int8': 5120}[a.dtype.name]
        d = dict(bufferView=self._view(a.tobytes(), cel), componentType=ct, count=len(a), type=typ)
        if norm: d['normalized'] = True
        if minmax: d['min'] = [float(x) for x in np.atleast_1d(a.min(0))]; d['max'] = [float(x) for x in np.atleast_1d(a.max(0))]
        self.j['accessors'].append(d); self._tab[k] = len(self.j['accessors'])-1; return self._tab[k]
    def obraz(self, klucz, dane, mime): 
        if klucz not in self._img: self.j['images'].append(dict(name=klucz, bufferView=self._view(dane), mimeType=mime)); self._img[klucz] = len(self.j['images'])-1
        return self._img[klucz]
    def tekstura(self, klucz, dane, mime, powtarzaj=True):
        k = (klucz, powtarzaj)
        if k in self._smp: return self._smp[k]
        w = 10497 if powtarzaj else 33071; s = dict(magFilter=9729, minFilter=9987, wrapS=w, wrapT=w)
        if s not in self.j['samplers']: self.j['samplers'].append(s)
        self.j['textures'].append(dict(source=self.obraz(klucz, dane, mime), sampler=self.j['samplers'].index(s))); self._smp[k] = len(self.j['textures'])-1; return self._smp[k]
    def material(self, nazwa, **k):
        if nazwa not in self.mat: self.j['materials'].append(dict(name=nazwa, **k)); self.mat[nazwa] = len(self.j['materials'])-1
        return self.mat[nazwa]
    def siatka(self, nazwa, czesci):
        """czesci: lista dict(p,n,uv,t,mat[,uv2][,c])"""
        pr = []
        for c in czesci:
            p = np.asarray(c['p'], np.float32); at = dict(POSITION=self.tablica(p, 'VEC3', minmax=True), NORMAL=self.tablica(np.asarray(c['n'], np.float32), 'VEC3'), TEXCOORD_0=self.tablica(np.asarray(c['uv'], np.float32), 'VEC2'))
            if c.get('uv2') is not None: at['TEXCOORD_1'] = self.tablica(np.asarray(c['uv2'], np.float32), 'VEC2')
            if c.get('c') is not None: at['COLOR_0'] = self.tablica(np.asarray(c['c'], np.uint8), 'VEC4', norm=True)
            t = np.asarray(c['t']).ravel(); t = t.astype(np.uint16 if len(p) < 65535 else np.uint32); pr.append(dict(attributes=at, indices=self.tablica(t, 'SCALAR', 34963), material=c['mat']))
        self.j['meshes'].append(dict(name=nazwa, primitives=pr)); return len(self.j['meshes'])-1
    def animacja(self, nazwa, wezel, t, przesuniecie, kwaternion):
        """zapętlona animacja węzła: czasy, położenia i obroty"""
        i = self.tablica(np.asarray(t, np.float32), 'SCALAR', None, minmax=True); s = [dict(input=i, output=self.tablica(np.asarray(a, np.float32), k, None), interpolation='LINEAR') for a, k in ((przesuniecie, 'VEC3'), (kwaternion, 'VEC4'))]
        self.j.setdefault('animations', []).append(dict(name=nazwa, samplers=s, channels=[dict(sampler=n, target=dict(node=wezel, path=p)) for n, p in enumerate(('translation', 'rotation'))]))
    def wezel(self, nazwa, rodzic=None, siatka=None, poz=None, kat=None, extras=None, skala=None):
        n = dict(name=nazwa)
        if siatka is not None: n['mesh'] = siatka
        if poz is not None: n['translation'] = [round(float(x), 4) for x in poz]
        if kat is not None and abs(kat) > 1e-6: n['rotation'] = [0, round(float(np.sin(kat/2)), 6), 0, round(float(np.cos(kat/2)), 6)]
        if skala is not None: n['scale'] = [round(float(x), 4) for x in skala]
        if extras: n['extras'] = extras
        self.j['nodes'].append(n); i = len(self.j['nodes'])-1
        if rodzic is None: self.j['scenes'][0]['nodes'].append(i)
        else: self.j['nodes'][rodzic].setdefault('children', []).append(i)
        return i
    def zapisz(self, plik):
        while len(self.b) % 4: self.b.append(0)
        j = {k: v for k, v in self.j.items() if v or k == 'scene'}; j['buffers'] = [dict(byteLength=len(self.b))]
        t = json.dumps(j, ensure_ascii=False, separators=(',', ':')).encode(); t += b' '*(-len(t) % 4)
        with open(plik, 'wb') as f:
            f.write(struct.pack('<4sII', b'glTF', 2, 12 + 8 + len(t) + 8 + len(self.b))); f.write(struct.pack('<I4s', len(t), b'JSON')); f.write(t); f.write(struct.pack('<I4s', len(self.b), b'BIN\0')); f.write(self.b)
        return 28 + len(t) + len(self.b)
