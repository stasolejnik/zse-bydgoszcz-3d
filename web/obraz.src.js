// Obraz: słońce i niebo o wybranej porze dnia, cienie, światło odbite, odbicia i efekty ekranowe. Licencja: GPL-3.0-or-later.
import * as THREE from 'three';
import * as G from './shadery.src.js';

const { sin, cos, sqrt, abs, min, max, floor, exp, PI, hypot } = Math, clamp = (x, a, b) => min(b, max(a, x)), krzywa = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }, V3 = THREE.Vector3, u = v => ({ value: v }), M4 = () => new THREE.Matrix4(), V4 = (...a) => new THREE.Vector4(...a), V2 = (x = 0, y = 0) => new THREE.Vector2(x, y);

// 0: telefony i komputery bez karty graficznej, 1: lekki, 2: wysoki, 3: najwyższy
export const POZIOMY = [
  { nazwa: 'Podstawowa', ostrosc: 1.25, cien: [1024, 2048], niebo: 512, kroki: 14, mapa: .5, trawa: 0, pyl: 0, poswiata: 0, kostka: 0, bok: 16 },
  { nazwa: 'Średnia', ostrosc: 1.5, cien: [2048, 2048], niebo: 1024, kroki: 24, mapa: .5, trawa: 0, pyl: 500, poswiata: 5, kostka: 128, bok: 18 },
  { nazwa: 'Wysoka', ostrosc: 1.5, cien: [3072, 4096], niebo: 2048, kroki: 36, mapa: 1, trawa: [.15, 11], pyl: 1500, poswiata: 6, kostka: 192, bok: 19 },
  { nazwa: 'Najwyższa', ostrosc: 2, cien: [4096, 4096], niebo: 4096, kroki: 56, mapa: 1, trawa: [.11, 16], pyl: 3000, poswiata: 6, kostka: 256, bok: 20 }];

// ---------------------------------------------------------------- słońce (jak w narzedzia/zse/niebo.py: 10 września, 53,12° N)
const RAD = PI / 180, FI = 53.12 * RAD, DE = 5 * RAD;
export function slonce(godz, c = new V3()) { const h = 15 * (godz - 12.749) * RAD; return c.set(-cos(DE) * sin(h), sin(FI) * sin(DE) + cos(FI) * cos(DE) * cos(h), -(cos(FI) * sin(DE) - sin(FI) * cos(DE) * cos(h))); }
function przepusc(mu) {
  const r = 6360.1, z = r * r * (mu * mu - 1); if (mu < 0 && z + 6360 * 6360 >= 0) return [0, 0, 0]; const L = -r * mu + sqrt(z + 6460 * 6460), s = [0, 0, 0], R = [5.802e-3, 13.558e-3, 33.1e-3], O = [.650e-3, 1.881e-3, .085e-3], n = 60;
  for (let i = 0; i < n; i++) { const t = L * (i + .5) / n, h = max(0, sqrt(r * r + t * t + 2 * r * mu * t) - 6360), a = exp(-h / 8), b = 4.44e-3 * 1.6 * exp(-h / 1.2), o = max(0, 1 - abs(h - 25) / 15); for (let k = 0; k < 3; k++) s[k] += (R[k] * a + b + O[k] * o) * L / n; } return s.map(q => exp(-q));
}
const KSIEZYC = new V3(-.52, .62, .58).normalize();

const CHROP = [      // nazwa materiału: chropowatość, relief (m), kałuże, moknięcie; połysk według panoram: korytarze i parkiet satynowe, reszta podłóg i ścian matowa
  [/^pcv_(roz|jasne|piasek|krem|biel|ceglane)$/, .52, 0], [/^(pcv|wykladzina|tarkett|guma)/, .85, 0], [/^lastryko/, .74, .0006], [/^plytki_wejscie/, .78, .004], [/^plytki_(krem|bez)/, .5, .0022], [/^plytki/, .7, .0022], [/^(pan|park|podloga)/, .54, .0012], [/^arena$/, .58, 0], [/^boisko_/, .8, .002, .7, .9], [/^blacha|^sasiad_blacha/, .66, .004], [/^w_winda/, .5, .004], [/boaz|mahon|wiatrolap/, .7, .0035], [/^drewno/, .7, .0015], [/^(parapet|nosek|rama|pasek|niebieski|pomaranczowy|zolto)/, .66, 0], [/^luksfery/, .2, .006],
  [/^teren_asfalt/, .86, .004, 1, 1], [/^teren_kostka/, .84, .007, .9, 1], [/^teren_plyty/, .84, .006, .9, 1], [/^teren_kraweznik/, .85, .002, .3, 1], [/^(teren_trawa|teren_teren_sucha|teren_sucha|teren_beton)/, .95, .014, 0, .35], [/^(kostka|plyty|asfalt|beton)/, .85, .006], [/klinkier|pustak/, .8, .007], [/^dachowka/, .75, .02], [/^(el_|elewacja|sasiad)/, .9, .005], [/^w_|^tynk|^sufit|^filar/, .86, .0012], [/^kaseton/, .88, .003]];
const NOC = .17;                                                           // ile światła zmierzchu zostaje w nocy
const wlasnosci = n => CHROP.find(q => q[0].test(n)) || [0, .85, 0];

export class Obraz {
  constructor(R, kam, poziom, adres) {
    this.R = R; this.kam = kam; this.poziom = this.J = poziom; const P = this.P = POZIOMY[poziom], J = poziom; this.adres = adres; R.autoClear = false; R.outputColorSpace = THREE.LinearSRGBColorSpace; R.toneMapping = THREE.NoToneMapping; R.shadowMap.enabled = false; R.info.autoReset = false; this.smieci = [];
    this.scena = new THREE.Scene(); this.sG = new THREE.Scene(); this.sC = new THREE.Scene(); for (const s of [this.scena, this.sG, this.sC]) s.matrixWorldAutoUpdate = false; this.czasM = 0; this.klatkaN = 0; this.nowa = 3; this.skala = 1; this.godz = 8; this.zestawy = new Map(); this.mokro = 1; this.wnetrze = 0; this.pamM = new Map(); this.wiatr = 0; this.lustro = { sala: null, faza: 9 };
    const piksel = (...c) => { const t = this.r(new THREE.DataTexture(new Uint8Array(c), 1, 1)); t.needsUpdate = true; return t; }; this.biel = piksel(255, 255, 255, 255); this.czern = piksel(0, 0, 0, 255); this.pustaK = this.r(new THREE.WebGLCubeRenderTarget(1)).texture;
    this.U = { uSl: u(new V3(0, 1, 0)), uSlE: u(new V3()), uCzas: u(0), uKlatka: u(0), uMaks: u(6000), uRoz: u(V2(1, 1)), uCM0: u(M4()), uCM1: u(M4()), uCR0: u(V4(1, 1, 1, 1)), uCR1: u(V4(1, 1, 1, 1)), uC0: u(null), uC1: u(null), uLm: u(this.czern), uS0: u(null), uS1: u(null), uPok: u(null), uWys: u(null), uSW: u(new V3(1, 1, 1)), uLampy: u(V2(1, 0)), uOkna: u(0),
      uAO: u(this.biel), uGl: u(null), uPrzed: u(this.czern), uVPp: u(M4()), uVPo: u(M4()), uPr: u(M4()), uSSR: u(0), uKostka: u(this.pustaK), uKS: u(new V3()), uKA: u(new V3()), uKB: u(new V3()), uKO: u(V4(1, 0, 0, 6)), uNiebo: u(this.czern), uNieboL: u(5), uMokro: u(0), uWnetrze: u(0), uEksp: u(new V3(1, 1, 1)), uWBp: u(V2(0, 0)), uNoc: u(0), uKsiezyc: u(KSIEZYC), uTarcza: u(new V3()), uBD: u(V2(kam.near, kam.far)), uPylu: u(1), uPrz: u(null), uWiel: u(null), uStaw: u(V4()) };
    this.VPnj = M4(); this.VPnjO = M4(); const g = this.gE = this.r(new THREE.BufferGeometry()); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)); this.ekran = new THREE.Mesh(g); this.ekran.frustumCulled = false; this.sE = new THREE.Scene(); this.sE.add(this.ekran); const m = this.m = {}, E = (fs, uni, lista) => this.ekr(fs, uni, lista);

    // tablice atmosfery, szum chmur, mapa nieba (dwie: jedna widoczna, druga dorysowywana po kawałku)
    this.rPrz = this.cel2(256, 64); this.rWiel = this.cel2(32, 32); this.pas(E(G.PRZEPUSC_FS, {}, G.ATMOSFERA), this.rPrz); this.U.uPrz.value = this.rPrz.texture; this.pas(E(G.WIELOKROTNE_FS, {}, G.ATMOSFERA), this.rWiel); this.U.uWiel.value = this.rWiel.texture;
    const n = J ? 64 : 32, s = this.r(new THREE.WebGL3DRenderTarget(n, n, n, { depthBuffer: false })); Object.assign(s.texture, { format: THREE.RGBAFormat, type: THREE.UnsignedByteType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, wrapR: THREE.RepeatWrapping }); const sz = E(G.SZUM3D_FS, { uZ: u(0) }); for (let i = 0; i < n; i++) { sz.uniforms.uZ.value = (i + .5) / n; this.pas(sz, s, i); }
    this.rN = [0, 1].map(() => this.cel2(P.niebo, P.niebo / 2, { minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: true, wrapS: THREE.RepeatWrapping })); this.uN = { uSz3: u(s.texture), uChmury: u(.47), uWiatr: u(0), uKroki: u(12), uAmbN: u(new V3(1, 1, 1)) }; m.niebo = E(G.NIEBO_FS, this.uN, G.ATMOSFERA + G.PRZEPUSC + G.NIEBO_UV); this.U.uNieboL.value = Math.log2(P.niebo) - 5; this.kaf = -1;
    { const uni = { ...this.U, uVPo: u(M4()) }, t = this.r(new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, defines: { JAK: J }, uniforms: uni, vertexShader: G.EKRAN_VS, fragmentShader: G.WSPOLNE + G.NIEBO_UV + G.TON + 'uniform sampler2D uNiebo; uniform float uNieboL;' + G.OKOLICA + G.TLO_FS.replace('uniform sampler2D uNiebo;', ''), depthWrite: false, depthFunc: THREE.LessEqualDepth, blending: THREE.NoBlending })), o = new THREE.Mesh(g, t); o.frustumCulled = false; o.renderOrder = 50; o.onBeforeRender = (r, q, k) => { uni.uVPo.value.multiplyMatrices(k.matrixWorld, k.projectionMatrixInverse); t.uniformsNeedUpdate = true; }; this.scena.add(o); }

    // mapy cieni: bliska (wokół gracza) i daleka (cała szkoła)
    this.C = P.cien.map((n, i) => { const d = new THREE.DepthTexture(n, n, THREE.UnsignedIntType); d.minFilter = d.magFilter = J >= 2 ? THREE.NearestFilter : THREE.LinearFilter; if (J < 2) d.compareFunction = THREE.LessEqualCompare; const r = this.r(new THREE.WebGLRenderTarget(n, n, { depthTexture: d, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, format: THREE.RedFormat, type: THREE.UnsignedByteType })), k = new THREE.OrthographicCamera(); k.matrixAutoUpdate = k.matrixWorldAutoUpdate = false; this.U['uC' + i].value = d; return { r, k, n, p: new V3(1e9, 0, 0) }; });
    this.uSuma = { uZ0: u(null), uZ1: u(null), uZ2: u(null), uZ3: u(null), uWg: u(V4()), uGr0: u(V4()), uGr1: u(V4()), uTlo: u(0) }; m.suma = E(G.SUMA_FS, this.uSuma); m.wygladz = E(G.WYGLADZ_FS, { uA: u(null) });
    if (J >= 1) {
      m.jasnosc = E(G.JASNOSC_FS, { uA: u(null) }); m.srednia = E(G.SREDNIA_FS, { uA: u(null), uKr: u(V2()), uAB: u(0) }); m.wdol = E(G.WDOL_FS, { uA: u(null), uPierw: u(0) }); m.wgore = E(G.WGORE_FS, { uA: u(null), uB: u(null), uW: u(.5) }); m.oko = E(G.OKO_FS, { uA: u(null), uPop: u(null), uDt: u(.016), uNowa: u(1), uZakr: u(V2(-7.5, 3.6)), uPada: u(V2()) });
      m.koniec = E(G.KONIEC_FS, { uKol: u(null), uBl: u(null), uBl2: u(null), uOko: u(null), uLok: u(null), uLokK: u(V4(.48, .26, 0, 1)), uEf: u(V4(J >= 2 ? .55 : .25, .035, .022, 1)), uKor: u(-1.05), uWB: u(new V3(1, 1, 1)), uWBp: this.U.uWBp, uFl: u(new V3()), uTon: u(V2(.32, 1)) }, G.TON); this.rOko = [0, 1].map(() => this.cel2(1, 1, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }));
    }
    if (J >= 2) {
      m.liniowa = E(G.LINIOWA_FS, { uD: u(null) }); m.ao = E(G.ZACIEN_FS, { uNo: u(null), uWid: u(M4()), uRzut: u(V4(1, 1, 1.1, 1.35)) }); m.rozmyj = E(G.ROZMYJ_FS, { uA: u(null), uKr: u(V2()) }); m.rozmyj4 = E(G.ROZMYJ4_FS, { uA: u(null), uKr: u(V2()) }); m.snopy = E(G.SNOPY_FS.replace('uGl, uNiebo; uniform float uNieboL;', 'uGl;'), { uMg: u(V4(.004, .004, 6, 60)), uMgK: u(new V3()), uMgW: u(new V3()), uMgP: u(V2()), uMgZ: u(1), uMgA: u(1), uLat: u(Array.from({ length: 16 }, () => V4())), uLatK: u(new V3()), uLatN: u(0) }, G.CIEN + G.NIEBO_UV + 'uniform sampler2D uNiebo; uniform float uNieboL;' + G.OKOLICA); m.zloz = E(G.ZLOZ_FS, { uKol: u(null), uSn: u(null), uD: u(null) }); m.taa = E(G.TAA_FS, { uKol: u(null), uHist: u(null), uD: u(null), uJit: u(V2()), uNowa: u(1), uVPo: u(M4()) });
    }
    R.setRenderTarget(null);
  }
  r(x) { this.smieci.push(x); return x; }
  zwolnij() { for (const x of this.smieci) x.dispose(); for (const x of this.cele || []) x.dispose(); for (const z of this.zestawy.values()) z.then(t => t.zw(), () => {}); this.smieci = []; this.zestawy.clear(); }
  // program na cały ekran
  ekr(fs, uni = {}, lista = '') { return this.r(new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, defines: { JAK: this.J }, uniforms: { ...this.U, ...uni }, vertexShader: G.EKRAN_VS, fragmentShader: G.WSPOLNE + lista + fs, depthTest: false, depthWrite: false, blending: THREE.NoBlending })); }
  pas(m, cel, w = 0) { this.ekran.material = m; this.R.setRenderTarget(cel, w); this.R.render(this.sE, this.kam); }
  nowyCel(w, h, o = {}) { return new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, format: THREE.RGBAFormat, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false, ...o }); }
  cel2(w, h, o) { return this.r(this.nowyCel(w, h, o)); }

  // ---------------------------------------------------------------- niebo
  // rysuje kawałek nr kaf z n zapasowej mapy nieba; po ostatnim zamienia mapy
  rysujNiebo(kroki, kaf = 0, n = 1) {
    const r = this.rN[1], H = r.height, s = this.U.uSl.value, sl = s.clone(); if (!kaf) this.slonceK = this.slonceN.clone(); s.copy(this.slonceK); this.uN.uKroki.value = kroki; r.scissorTest = n > 1; r.scissor.set(0, floor(H * kaf / n), r.width, Math.ceil(H / n)); r.texture.generateMipmaps = kaf === n - 1; const p = this.U.uNiebo.value; this.U.uNiebo.value = this.czern; this.pas(this.m.niebo, r); s.copy(sl); r.scissorTest = false;
    if (kaf === n - 1) { this.rN.reverse(); this.U.uNiebo.value = r.texture; } else this.U.uNiebo.value = p; this.R.setRenderTarget(null);
  }

  // ---------------------------------------------------------------- pora dnia
  // które zapisane pory składają się na podaną godzinę: [nr, waga, nr, waga]
  wagi(h) {
    const P = this.D.pory, n = P.length; if (h < 5.3 || h > 20.7) return [n - 1, NOC, n - 1, 0]; if (h < P[0]) { const t = (h - 5.3) / (P[0] - 5.3); return [0, t ** 3.2, n - 1, NOC * (1 - t)]; } if (h > P[n - 1]) return [n - 1, 1 - (1 - NOC) * (h - P[n - 1]) / (20.7 - P[n - 1]), n - 1, 0];
    let i = 0; while (i < n - 2 && h > P[i + 1]) i++; const t = (h - P[i]) / (P[i + 1] - P[i]); return i === n - 2 ? [i, (1 - t) ** 3, i + 1, t] : [i, 1 - t, i + 1, t];
  }
  // jedna mapa światła: pobranie, wygładzenie skoków zapisu, pamięć karty
  zestaw(k) {
    if (this.zestawy.has(k)) { const z = this.zestawy.get(k); this.zestawy.delete(k); this.zestawy.set(k, z); return z; }
    const z = (async () => {
      const o = await fetch(this.adres(`swiatlo_${k}${this.P.mapa < 1 ? 'm' : ''}.webp`)); if (!o.ok) throw Error('światło ' + k + ': ' + o.status); const bm = await createImageBitmap(await o.blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }), t = new THREE.Texture(bm); Object.assign(t, { flipY: false, generateMipmaps: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, colorSpace: THREE.NoColorSpace, needsUpdate: true });
      if (this.J < 2) { this.R.initTexture(t); t.onUpdate = null; t.zw = () => { t.dispose(); bm.close(); }; return t; }
      const r = this.nowyCel(bm.width, bm.height, { type: 'UNSIGNED_INT_2_10_10_10_REV', internalFormat: 'RGB10_A2' }); this.m.wygladz.uniforms.uA.value = t; this.pas(this.m.wygladz, r); this.R.setRenderTarget(null); t.dispose(); bm.close(); r.texture.zw = () => r.dispose(); return r.texture;
    })(); this.zestawy.set(k, z); z.catch(() => this.zestawy.delete(k));
    const limit = 5; for (const [q, y] of this.zestawy) { if (this.zestawy.size <= limit) break; if (q === k || String(q)[0] === 'l' || this.uzywane?.includes(q)) continue; this.zestawy.delete(q); y.then(t => t.zw(), () => {}); } return z;
  }
  // szybko = true podczas płynącego czasu: prostsze niebo od razu, dokładne dopiero później
  async ustawGodzine(h, szybko = false) {
    h = ((h % 24) + 24) % 24; const nr = this.nrG = (this.nrG || 0) + 1, w = this.wagi(h), U = this.U, s = slonce(h), lw = krzywa(.17, .03, s.y); this.uzywane = [w[0], w[2]]; const [a, b, c, d] = await Promise.all([this.zestaw(w[0]), w[3] ? this.zestaw(w[2]) : null, this.zestaw('l0'), lw > .002 ? this.zestaw('l1') : null]); if (nr !== this.nrG) return false; { const r = abs(this.godz - h); if (!szybko && min(r, 24 - r) > .7) this.nowa = max(this.nowa, 2); } this.godz = h;
    const T = przepusc(s.y), noc = krzywa(-.015, -.13, s.y), dz = krzywa(-.012, .012, s.y); U.uNoc.value = krzywa(.02, -.09, s.y); U.uLampy.value.set(1, lw); { const O = [[0, .10], [4, .03], [5.5, .22], [6.6, .5], [8, .25], [16, .15], [18.5, .45], [20, .62], [21.5, .55], [23, .26], [24, .10]], i = O.findIndex(o => o[0] > h) - 1, [x, a] = O[max(0, i)], [y, b] = O[max(0, i) + 1]; U.uOkna.value = a + (b - a) * (h - x) / (y - x); } this.slonceN = s; this.swiec = s.y > -.012 || noc > 0; if (s.y > -.012) { U.uSl.value.copy(s); U.uSlE.value.set(T[0], T[1], T[2]).multiplyScalar(120 * dz); } else { U.uSl.value.copy(KSIEZYC); U.uSlE.value.set(.55, .72, 1).multiplyScalar(.0055 * noc); } U.uTarcza.value.set(T[0], T[1], T[2]).multiplyScalar(5200);
    const Z = this.uSuma, p = this.D.progi, g = q => [q[0], Math.log2(q[1] / q[0] + 1), 0, 0]; Z.uZ0.value = a; Z.uZ1.value = b || a; Z.uZ2.value = c; Z.uZ3.value = d || c; Z.uWg.value.set(w[1], w[3], 1, lw); Z.uGr0.value.set(...g(p[0])); Z.uGr1.value.set(...g(p[1])); this.pas(this.m.suma, this.rLm); U.uLm.value = this.rLm.texture; this.sondy(w, lw);
    const n = this.D.niebo; this.amb = [0, 1, 2].map(i => (n[w[0]][i] * w[1] + n[w[2]][i] * w[3]) / PI); this.uN.uAmbN.value.set(...this.amb).addScalar(2e-5); if (szybko) { if (this.kaf < 0) { this.kaf = 0; this.kafN = 8; this.kafK = min(16, this.P.kroki); } } else { this.rysujNiebo(this.P.kroki > 30 ? 12 : this.P.kroki); this.kaf = this.P.kroki > 30 ? 0 : -1; this.kafN = 24; this.kafK = this.P.kroki; }
    U.uMokro.value = this.mokro * max(krzywa(7.7, 6.8, h) * krzywa(4, 5.5, h), krzywa(19.1, 20.2, h), h < 5.5 ? 1 : 0); this.zmianaC = true; this.lustro.sala = null; this.R.setRenderTarget(null); return true;
  }

  // ---------------------------------------------------------------- dane światła
  static async dane(adres) {
    const [D, b] = await Promise.all([fetch(adres('swiatlo.json')).then(o => { if (!o.ok) throw Error('swiatlo.json ' + o.status); return o.json(); }), fetch(adres('sondy.webp')).then(o => { if (!o.ok) throw Error('sondy.webp ' + o.status); return o.blob(); })]), bm = await createImageBitmap(b, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }), k = Object.assign(document.createElement('canvas'), { width: bm.width, height: bm.height }), x = k.getContext('2d', { willReadFrequently: true }); x.drawImage(bm, 0, 0); D.surowe = x.getImageData(0, 0, bm.width, bm.height).data; D.szerS = bm.width; bm.close(); k.width = 0;
    { const d = D.surowe, n = D.W[0] * D.W[1] * D.W[2], K = D.pory.length + 2, W = D.wiersze * D.szerS * 4, l = []; for (let i = 0; i < n; i++) for (let k = 0; k < K; k++) { const o = k * W + i * 4; if (d[o] | d[o + 1] | d[o + 2]) { l.push(i); break; } } D.uzyte = Int32Array.from(l); }
    D.dek = D.progi.map(([a, z]) => Float32Array.from({ length: 256 }, (_, i) => (2 ** (i / 255 * Math.log2(z / a + 1)) - 1) * a)); return D;
  }
  ustawDane(D) {
    this.D = D; const T = () => { const t = this.r(new THREE.Data3DTexture(new Uint16Array(D.W[0] * D.W[1] * D.W[2] * 4), ...D.W)); Object.assign(t, { type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, unpackAlignment: 1 }); return t; }; this.U.uS0.value = T(); this.U.uS1.value = T(); this.U.uSW.value.set(...D.W);
    const p = new Float32Array(D.sale.length * 16); D.sale.forEach((q, i) => p.set([...q.o, q.c, ...q.l.map(l => 1 / l), q.s, ...q.a, 0, ...q.n, 0], i * 16)); const t = this.U.uPok.value = this.r(new THREE.DataTexture(p, 4, D.sale.length, THREE.RGBAFormat, THREE.FloatType)); t.needsUpdate = true; this.rLm = this.cel2(2048 * this.P.mapa, (D.wys + D.teren) * this.P.mapa);
  }
  sondy(w, lw) {
    const D = this.D, L = D.uzyte, n = L.length, d = D.surowe, W = D.wiersze * D.szerS * 4, K = D.pory.length + 2, q = [[w[0], w[1], 0], [w[2], w[3], 0], [K - 2, 1, 1], [K - 1, lw, 1]].filter(z => z[1] > 0), A = this.SA ||= new Float32Array(D.W[0] * D.W[1] * D.W[2] * 6), a = this.U.uS0.value.image.data, b = this.U.uS1.value.image.data, H = THREE.DataUtils.toHalfFloat; A.fill(0);
    for (const [k, g, r] of q) { const T = D.dek[r], o = k * W, o2 = (K + k) * W; for (let i = 0; i < n; i++) { const j = L[i] * 6, e = L[i] * 4, R = T[d[o + e]] * g, G2 = T[d[o + e + 1]] * g, B = T[d[o + e + 2]] * g, l = .2126 * R + .7152 * G2 + .0722 * B; if (l <= 0) continue; A[j] += R; A[j + 1] += G2; A[j + 2] += B; A[j + 3] += (d[o2 + e] / 127.5 - 1) * l; A[j + 4] += (d[o2 + e + 1] / 127.5 - 1) * l; A[j + 5] += (d[o2 + e + 2] / 127.5 - 1) * l; } }
    for (let i = 0; i < n; i++) { const j = L[i] * 6, e = L[i] * 4, l = .2126 * A[j] + .7152 * A[j + 1] + .0722 * A[j + 2]; if (l < 1e-7) { a[e] = a[e + 1] = a[e + 2] = b[e] = b[e + 1] = b[e + 2] = 0; continue; } a[e] = H(A[j]); a[e + 1] = H(A[j + 1]); a[e + 2] = H(A[j + 2]); b[e] = H(A[j + 3] / l); b[e + 1] = H(A[j + 4] / l); b[e + 2] = H(A[j + 5] / l); } this.U.uS0.value.needsUpdate = this.U.uS1.value.needsUpdate = true;
  }
  // średnie natężenie światła w punkcie (sala nr i albo 0 = na zewnątrz)
  natezenie(p, i) { const q = this.D.sale[i], A = this.SA; if (!A) return [1, 1, 1]; const x = p.x * q.c + p.z * q.s, z = -p.x * q.s + p.z * q.c, k = [(x - q.o[0]) / q.l[0], i ? (p.y - q.o[1]) / q.l[1] : .3, (z - q.o[2]) / q.l[2]].map((t, k) => q.a[k] + clamp(floor(t * q.n[k]), 0, q.n[k] - 1)), W = this.D.W, j = (k[0] + W[0] * (k[1] + W[1] * k[2])) * 6; return [A[j], A[j + 1], A[j + 2]]; }

  // ---------------------------------------------------------------- materiały: m = obraz, g = głębia i normalne, c = mapa cieni
  material(m, rodzaj, inst = false) {
    const k = m.uuid + rodzaj + inst; if (this.pamM.has(k)) return this.pamM.get(k);
    const n = m.name, J = this.J, W = wlasnosci(n), def = { JAK: J }, uni = { ...this.U, map: u(m.map || this.jednolita(m.color)), uR: u(W[1]), uRel: u(J >= 2 ? W[2] || 0 : 0), uMet: u(0), uBar: u(/^(w_|pcv|wykl|tark|guma|lastr|plytki_(?!wej|schody)|pan|park|podl|arena|tynk|sufit|filar|kaset|drewno|parapet_w|nosek|rama|pasek|luksf)/.test(n) ? .66 : 1), uMat: u(V4(W[3] || 0, W[4] || 0, 0, 0)) }; let fs = G.MATERIAL_FS, przezr = false, str = m.side, gl = {};
    if (m.map) m.map.anisotropy = J >= 2 ? 8 : 4;
    if (n === 'woda') { fs = G.SZKLO_FS; def.WODA = 1; przezr = true; } else if (n === 'szklo') { fs = G.SZKLO_FS; def.OBUSTRONNE = def.SZYBA = 1; przezr = true; str = THREE.DoubleSide; }
    else if (n === 'siatka') { fs = G.SZKLO_FS; def.SIATKA = 1; przezr = true; str = THREE.DoubleSide; gl.SIATKA = 1; } else if (n === 'firana' || n === 'siatka_okno') { def.TKANINA = def.OBUSTRONNE = 1; przezr = true; str = THREE.DoubleSide; uni.uMat.value.set(...(n === 'firana' ? [.88, .88, .85, 1] : [.9, .9, .87, .24])); if (n === 'firana') gl.TKANINA = 1; else gl.brak = 1; }
    else if (n === 'liscie') { def.LISCIE = def.OBUSTRONNE = def.BARWA = 1; gl.LISCIE = 1; str = THREE.FrontSide; m.map.anisotropy = 2; } else if (rodzaj === 'teren') { def.TEREN = 1; if (m.vertexColors) def.BARWA = 1; if (/trawa|sucha/.test(n) && def.BARWA) { def.TRAWNIKT = 1; uni.uMat.value.z = /sucha/.test(n) ? 1 : 0; uni.uMat.value.w = this.P.trawa ? 1 : 0; } } else if (rodzaj === 'arch') def.ARCH = 1; else if (n === 'paleta') { def.MEBEL = 1; uni.uMr = u(m.roughnessMap); uni.uEm = u(m.emissiveMap); } else if (n === 'szklo_slepe') { fs = G.OKNO_FS; def.SLEPE = def.OBUSTRONNE = 1; } else uni.uR.value = .85;      // tablice, plakaty i szyldy są matowe
    if (def.ARCH || def.TEREN) uni.uLmR = u(V2(this.rLm.width, this.rLm.height)); const wsp = G.WSPOLNE + G.CIEN + G.NIEBO_UV + (J || przezr || def.SLEPE ? G.ODBICIA : '') + (J ? G.SSR : G.TON) + (def.TRAWNIKT ? G.TRAWNIK : '') + (def.LISCIE ? G.LISTOWIE : '');
    const M = this.r(new THREE.ShaderMaterial({ name: n, glslVersion: THREE.GLSL3, defines: def, uniforms: uni, vertexShader: G.WSPOLNE + G.SWIATLO_VS + G.MATERIAL_VS, fragmentShader: wsp + fs, transparent: przezr, depthWrite: !przezr, side: str, alphaToCoverage: !!def.LISCIE && J === 1, ...(przezr ? { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor } : { blending: THREE.NoBlending }) }));
    const D = (ex, s) => this.r(new THREE.ShaderMaterial({ name: 'g_' + n, glslVersion: THREE.GLSL3, defines: { JAK: J, ...gl, ...ex }, uniforms: { ...this.U, map: uni.map }, vertexShader: G.WSPOLNE + G.SWIATLO_VS + G.GLEBIA_VS, fragmentShader: G.WSPOLNE + (gl.LISCIE ? G.LISTOWIE : '') + G.GLEBIA_FS, side: s, blending: THREE.NoBlending })), alfa = !!Object.keys(gl).length;
    const w = { m: M, g: przezr || J < 2 ? null : D({}, str), c: (przezr && !alfa) || gl.brak ? null : D({ CIENIE: 1 }, rodzaj === 'arch' || (alfa && !gl.LISCIE) ? THREE.DoubleSide : THREE.FrontSide), przezr, alfa }; this.pamM.set(k, w); return w;
  }
  jednolita(c) { const t = this.r(new THREE.DataTexture(new Uint8Array([c.r * 255, c.g * 255, c.b * 255, 255]), 1, 1)); t.needsUpdate = true; return t; }
  // dodaje bryłę; rodz: które przebiegi (m, g, c); wew: wyposażenie wnętrz, niepotrzebne w dalekiej mapie cieni
  dodaj(geo, mat, { inst, kula, rodz = 'mgc', kolej = 0, wew = false, lod = 0 } = {}) {
    const w = {}, sc = { m: this.scena, g: this.sG, c: this.sC }; for (const r of rodz) { if (!mat[r]) continue; let q; if (inst) { q = new THREE.InstancedMesh(geo, mat[r], 0); q.instanceMatrix = inst; q.count = inst.count; } else q = new THREE.Mesh(geo, mat[r]); q.matrixAutoUpdate = q.matrixWorldAutoUpdate = false; if (kula) { if (inst) q.boundingSphere = kula; else geo.boundingSphere = kula; } else q.frustumCulled = false; q.renderOrder = r === 'm' ? mat.przezr ? 60 : kolej : 0; q.userData.wew = wew; sc[r].add(q); w[r] = q; } if (w.c) w.c.userData.lod = lod; return w;
  }

  // wysokość terenu, trawa i barwa widziane z góry; potem trawa i pył, które z tego korzystają
  rzut(tereny) {
    const s = new THREE.Scene(), r = this.cel2(2048, 1024, { type: this.J >= 2 ? THREE.FloatType : THREE.HalfFloatType, depthBuffer: true, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }), R = this.R; for (const { geo, nazwa } of tereny) { const o = new THREE.Mesh(geo, this.r(new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, defines: geo.attributes.color ? { BARWA: 1 } : {}, uniforms: { uTr: u(/trawa|sucha/.test(nazwa) ? 1 : 0) }, vertexShader: G.RZUT_VS, fragmentShader: G.RZUT_FS, side: THREE.DoubleSide, blending: THREE.NoBlending }))); o.frustumCulled = false; s.add(o); }
    R.setRenderTarget(r); R.setClearColor(0, 0); R.clear(); R.render(s, this.kam); R.setRenderTarget(null); this.U.uWys.value = r.texture; if (this.P.trawa) this.trawa(...this.P.trawa); if (this.P.pyl) this.pyl(this.P.pyl);
  }
  trawa(pole, bok) {
    const v = [], ix = []; for (let b = 0; b < 11; b++) { const o = v.length / 3; v.push(-1, 0, b, 1, 0, b, -1, .55, b, 1, .55, b, 0, 1, b); ix.push(o, o + 1, o + 2, o + 1, o + 3, o + 2, o + 2, o + 3, o + 4); }      // kępka źdźbeł
    const g = this.r(new THREE.InstancedBufferGeometry()); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(v), 3)); g.setIndex(ix); const n = Math.ceil(bok / pole), a = []; for (let i = -n; i < n; i++) for (let j = -n; j < n; j++) if (hypot(i, j) < n) a.push(i, j); g.setAttribute('aZ', new THREE.InstancedBufferAttribute(new Float32Array(a), 2)); g.instanceCount = a.length / 2; const D = this.D, W = D.wys + D.teren;
    const m = this.r(new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, defines: { JAK: this.J }, uniforms: { ...this.U, uPole: u(pole), uBok: u(bok), uTer: u(V2(D.wys / W, D.teren / W)) }, vertexShader: G.WSPOLNE + G.SWIATLO_VS + G.CIEN + G.TRAWNIK + G.TRAWA_VS, fragmentShader: G.WSPOLNE + (this.J ? '' : G.TON) + G.TRAWA_FS, side: THREE.DoubleSide, blending: THREE.NoBlending })), o = this.trawaO = new THREE.Mesh(g, m); o.frustumCulled = false; o.matrixAutoUpdate = false; o.renderOrder = 5; this.scena.add(o);
  }
  pyl(n) { const g = this.r(new THREE.BufferGeometry()), a = new Float32Array(n * 3).map(() => Math.random()); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); g.setAttribute('aZ', new THREE.BufferAttribute(a, 3)); const m = this.r(new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, defines: { JAK: this.J }, uniforms: { ...this.U }, vertexShader: G.WSPOLNE + G.CIEN + G.PYL_VS, fragmentShader: G.WSPOLNE + G.PYL_FS, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor })), o = this.pylO = new THREE.Points(g, m); o.frustumCulled = false; o.renderOrder = 70; o.matrixAutoUpdate = false; this.scena.add(o); }

  // ---------------------------------------------------------------- cienie: rysowane tylko po zmianie
  rysujCien(i, sr, bok) {
    const c = this.C[i], k = c.k, s = this.U.uSl.value, R = this.R, X = new V3(s.z, 0, -s.x).normalize(), Y = new V3().crossVectors(s, X).normalize(); let a = [-bok, -bok, -90], b = [bok, bok, 60];
    if (!bok) { a = [1e9, 1e9, 1e9]; b = [-1e9, -1e9, -1e9]; for (const x of [-124, 124]) for (const y of [-3, 24]) for (const z of [-64, 64]) [X, Y, s].forEach((o, j) => { const t = o.x * x + o.y * y + o.z * z; a[j] = min(a[j], t); b[j] = max(b[j], t); }); sr = new V3(); a[2] -= 5; b[2] += 20; } else { const m = 2 * bok / c.n, p = floor(sr.dot(X) / m) * m, q = floor(sr.dot(Y) / m) * m, w = sr.dot(s); sr = new V3().addScaledVector(X, p).addScaledVector(Y, q).addScaledVector(s, w); }
    k.left = a[0]; k.right = b[0]; k.bottom = a[1]; k.top = b[1]; k.near = 0; k.far = b[2] - a[2]; k.updateProjectionMatrix(); k.matrixWorld.makeBasis(X, Y, s).setPosition(sr.clone().addScaledVector(s, b[2])); k.matrixWorldInverse.copy(k.matrixWorld).invert();
    this.U['uCR' + i].value.set(b[0] - a[0], b[1] - a[1], k.far, c.n); this.U['uCM' + i].value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(k.projectionMatrix).multiply(k.matrixWorldInverse); for (const o of this.sC.children) o.visible = !o.userData.ukryta && !(i ? o.userData.wew || o.userData.lod === 1 : o.userData.niewidac); R.setRenderTarget(c.r); R.clear(); R.render(this.sC, k); R.setRenderTarget(null);
  }
  odswiezCienie() {
    if (!this.swiec) return; const p = this.kam.position, c = this.C, d = new V3(0, 0, -1).applyQuaternion(this.kam.quaternion); d.y = 0; const bok = this.P.bok, sr = p.clone().addScaledVector(d, 7); if (this.zmianaC) { this.rysujCien(1, null, 0); this.zmianaD = true; this.zmianaC = false; } if (this.zmianaD || c[0].p.distanceTo(sr) > 4.5) { this.rysujCien(0, sr, bok); c[0].p.copy(sr); } this.zmianaD = false;
  }

  // ---------------------------------------------------------------- odbicia sali: sześć widoków z jej środka
  odbicia(q) {
    const N = this.P.kostka, L = this.lustro, U = this.U, R = this.R; if (!N) return; if (!q) { U.uKO.value.z = 0; L.sala = null; return; }
    if (!L.rt) { L.rt = this.r(new THREE.WebGLCubeRenderTarget(N, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter })); L.kam = new THREE.CubeCamera(.05, 300, L.rt); L.kam.coordinateSystem = R.coordinateSystem; L.kam.updateCoordinateSystem(); U.uKO.value.w = Math.log2(N) - 1; }
    if (q !== L.sala) {
      L.sala = q; L.faza = 0; U.uKO.value.z = 0; let m = 0, c = 1, s = 0; q.obrys.forEach(([x, z], i) => { const [x1, z1] = q.obrys[(i + 1) % q.obrys.length], l = hypot(x1 - x, z1 - z); if (l > m) { m = l; c = (x1 - x) / l; s = (z1 - z) / l; } }); const X = q.obrys.map(([x, z]) => x * c + z * s), Z = q.obrys.map(([x, z]) => -x * s + z * c);
      U.uKO.value.x = c; U.uKO.value.y = s; U.uKA.value.set(min(...X), q.y, min(...Z)); U.uKB.value.set(max(...X), q.y1, max(...Z)); L.kam.position.set(q.start[0], (q.ys ?? q.y) + min(1.5, (q.y1 - q.y) / 2), q.start[1]); L.kam.updateMatrixWorld(true); U.uKS.value.copy(L.kam.position);
    }
    if (L.faza < 6) {
      const z = [U.uAO.value, U.uSSR.value, U.uPrzed.value], ro = U.uRoz.value.clone(), dod = [this.trawaO, this.pylO].filter(Boolean); U.uAO.value = this.biel; U.uSSR.value = 0; U.uKostka.value = this.pustaK; U.uPrzed.value = this.czern; U.uRoz.value.set(N, N); U.uMaks.value = 60; for (const o of dod) o.visible = false; L.rt.texture.generateMipmaps = L.faza === 5; R.setRenderTarget(L.rt, L.faza); R.clear(); R.render(this.scena, L.kam.children[L.faza++]); R.setRenderTarget(null); [U.uAO.value, U.uSSR.value, U.uPrzed.value] = z; U.uRoz.value.copy(ro); U.uMaks.value = 6000; for (const o of dod) o.visible = true; U.uKostka.value = L.rt.texture;
    } else U.uKO.value.z += (1 - U.uKO.value.z) * .12;
  }

  // ---------------------------------------------------------------- rozmiar i klatka
  rozmiar(w, h, dpr) {
    const R = this.R, J = this.J, o = min(dpr, this.P.ostrosc), k = this.skala, z = x => max(2, Math.round(x)); R.setPixelRatio(1); const rw = z(w * o * k), rh = z(h * o * k), W = J >= 2 ? z(w * o) : rw, H = J >= 2 ? z(h * o) : rh; if (this.rw === rw && this.rh === rh && this.W === W && this.H === H) return; R.setSize(W, H, false); this.W = W; this.H = H; this.rw = rw; this.rh = rh; for (const r of this.cele || []) r.dispose(); this.cele = []; this.U.uRoz.value.set(rw, rh); this.nowa = 3; if (J < 1) return;
    const c = (...a) => { const r = this.nowyCel(...a); this.cele.push(r); return r; }, N = { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter };
    if (J === 1) this.rK = c(rw, rh, { depthBuffer: true, samples: 4 });
    else {
      const d = this.D2 = new THREE.DepthTexture(rw, rh, THREE.UnsignedIntType); d.minFilter = d.magFilter = THREE.NearestFilter; this.rG = c(rw, rh, { type: THREE.UnsignedByteType, depthBuffer: true, depthTexture: d, ...N }); this.rK = c(rw, rh, { depthBuffer: true, depthTexture: d, ...N }); const a = max(1, rw >> 1), b = max(1, rh >> 1); this.rGl = c(a, b, { type: THREE.FloatType, format: THREE.RedFormat, ...N }); this.rAO = [0, 1].map(() => c(a, b, { type: THREE.UnsignedByteType, format: THREE.RedFormat })); this.rSn = [c(a, b), c(a, b)]; this.rZ = c(rw, rh, N); this.rH = [0, 1].map(() => c(W, H, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter })); this.U.uGl.value = this.rGl.texture;
    }
    this.rL = [0, 1].map(() => c(max(2, W >> 3), max(2, H >> 3))); let a = W, b = H; this.rB = []; for (let i = 0; i < this.P.poswiata; i++) { a = max(2, a >> 1); b = max(2, b >> 1); this.rB.push([c(a, b), c(a, b)]); }
  }
  // st: sala, w której jest kamera (albo nic), jej numer, czy to widok z lotu
  klatka(dt, st) {
    const { R, U, kam, m, J } = this, n = this.klatkaN++, nowa = this.nowa > 0; this.czasM += dt; U.uCzas.value = this.czasM; U.uKlatka.value = J >= 2 ? n % 64 : 0; R.info.reset(); kam.updateMatrixWorld(true); const we = st.sala ? 1 : 0; this.wnetrze += (we - this.wnetrze) * min(1, dt * 2.5); if (nowa) this.wnetrze = we; U.uWnetrze.value = we; const lustroPrzed = U.uAO.value; U.uAO.value = this.biel;
    if (this.kaf >= 0) { this.rysujNiebo(this.kafK, this.kaf, this.kafN); if (++this.kaf >= this.kafN) this.kaf = -1; }
    this.odswiezCienie(); this.odbicia(st.lot ? null : st.sala); U.uAO.value = lustroPrzed; const E = this.natezenie(kam.position, st.sala ? st.nr : 0); if (this.trawaO) this.trawaO.visible = kam.position.y < 14 && !st.bezTrawy; if (this.pylO) U.uPylu.value = this.wnetrze * .9 + .12; R.setClearColor(0, J ? 0 : 1); const wbI = .22 + .38 * this.wnetrze, lE = max(1e-5, .2126 * E[0] + .7152 * E[1] + .0722 * E[2]), wb = E.map(e => clamp((lE / max(e, 1e-5)) ** wbI, .6, 1.7)), sE = U.uSlE.value, lS = (.2126 * sE.x + .7152 * sE.y + .0722 * sE.z) * (.25 + .4 * max(0, U.uSl.value.y)), pada = Math.log2((lE * (.42 * this.wnetrze + .22 * (1 - this.wnetrze)) + lS * .22 * (1 - this.wnetrze)) / PI), wl = .2126 * wb[0] + .7152 * wb[1] + .0722 * wb[2], kr = nowa ? 1 : 1 - exp(-dt * 1.6); this.wb ||= new V3(1, 1, 1); this.wb.lerp(new V3(...wb).multiplyScalar(1 / wl), kr); U.uWBp.value.set(nowa ? pada : U.uWBp.value.x + (pada - U.uWBp.value.x) * kr, .9 * this.wnetrze);
    if (J === 0) { const c = clamp(pada, -7.5, 3.6); this.eks = this.eks === undefined || nowa ? c : this.eks + (c - this.eks) * (1 - exp(-dt * 1.8)); U.uEksp.value.copy(this.wb).multiplyScalar(2 ** (-this.eks * .92 - 1.05) * (1 + .35 * U.uNoc.value * (1 - this.wnetrze))); R.setRenderTarget(null); R.clear(); R.render(this.scena, kam); this.nowa = max(0, this.nowa - 1); return; }
    if (J === 1) { R.setRenderTarget(this.rK); R.clear(); R.render(this.scena, kam); }
    else {
      const pr = kam.projectionMatrix, e = pr.elements, a8 = e[8], a9 = e[9]; this.VPnj.multiplyMatrices(pr, kam.matrixWorldInverse); if (nowa) this.VPnjO.copy(this.VPnj); m.taa.uniforms.uVPo.value.copy(this.VPnj).invert(); const hal = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = floor(i / b); } return r - .5; }, jx = hal(n % 16 + 1, 2), jy = hal(n % 16 + 1, 3); e[8] += 2 * jx / this.rw; e[9] += 2 * jy / this.rh; kam.projectionMatrixInverse.copy(pr).invert(); m.taa.uniforms.uJit.value.set(-jx / this.rw, -jy / this.rh); U.uPr.value.copy(pr); U.uVPo.value.multiplyMatrices(kam.matrixWorld, kam.projectionMatrixInverse); U.uVPp.value.copy(this.VPnjO);
      const H0 = this.rH[n & 1], H1 = this.rH[1 - (n & 1)]; U.uPrzed.value = H1.texture; R.setRenderTarget(this.rG); R.clear(); R.render(this.sG, kam); m.liniowa.uniforms.uD.value = this.D2; this.pas(m.liniowa, this.rGl);
      const A = m.ao.uniforms, t = Math.tan(kam.fov * RAD / 2); A.uNo.value = this.rG.texture; A.uWid.value.copy(kam.matrixWorldInverse); A.uRzut.value.x = t * kam.aspect; A.uRzut.value.y = t; this.pas(m.ao, this.rAO[0]); const B = m.rozmyj.uniforms; B.uA.value = this.rAO[0].texture; B.uKr.value.set(1 / this.rGl.width, 0); this.pas(m.rozmyj, this.rAO[1]); B.uA.value = this.rAO[1].texture; B.uKr.value.set(0, 1 / this.rGl.height); this.pas(m.rozmyj, this.rAO[0]); U.uAO.value = this.rAO[0].texture;
      U.uSSR.value = nowa ? 0 : 1; R.setRenderTarget(this.rK); R.clear(true, false, false); R.render(this.scena, kam); U.uSSR.value = 0;
      const S = m.snopy.uniforms, w = this.wnetrze, am = this.amb; S.uMg.value.set(.0011, .0024 * (.4 + 1.5 * krzywa(10.5, 6.8, this.godz) * krzywa(4, 6, this.godz)), 3.2, w > .5 ? 45 : 95); S.uMgP.value.set(.0065 * w, w); S.uMgZ.value = 1.2; { const L = this.D.latarnie || [], l = U.uLampy.value.y, p = kam.position; S.uLatN.value = 0; if (l > .01 && L.length) { const q = L.map(a => [hypot(a[0] - p.x, a[1] - p.y, a[2] - p.z), a]).sort((a, b) => a[0] - b[0]).slice(0, 16); q.forEach(([, a], i) => S.uLat.value[i].set(...a)); S.uLatN.value = q.length; S.uLatK.value.set(1, .74, .45).multiplyScalar(l * .0009 * (1 - .85 * w)); } } S.uMgA.value = 1 - w; S.uMgK.value.set(...am.map(v => v * .55)); S.uMgW.value.set(...E.map(v => v / PI * .16)); this.pas(m.snopy, this.rSn[0]); { const q = m.rozmyj4.uniforms, [a, b] = this.rSn; q.uA.value = a.texture; q.uKr.value.set(1 / a.width, 0); this.pas(m.rozmyj4, b); q.uA.value = b.texture; q.uKr.value.set(0, 1 / a.height); this.pas(m.rozmyj4, a); } const Z = m.zloz.uniforms; Z.uKol.value = this.rK.texture; Z.uSn.value = this.rSn[0].texture; Z.uD.value = this.D2; this.pas(m.zloz, this.rZ);
      const T = m.taa.uniforms; T.uKol.value = this.rZ.texture; T.uHist.value = H1.texture; T.uD.value = this.D2; T.uNowa.value = nowa ? 1 : 0; U.uPrzed.value = this.czern; this.pas(m.taa, H0); this.VPnjO.copy(this.VPnj); e[8] = a8; e[9] = a9; kam.projectionMatrixInverse.copy(pr).invert(); this.wynik = H0;
    }
    const W = J === 1 ? this.rK : this.wynik, D = m.wdol.uniforms, B = this.rB; let z = W; B.forEach(([a], i) => { D.uA.value = z.texture; D.uPierw.value = i ? 0 : 1; this.pas(m.wdol, a); z = a; }); const O = m.oko.uniforms; O.uA.value = B[min(4, B.length - 1)][0].texture; O.uPop.value = this.rOko[n & 1].texture; O.uDt.value = dt; O.uPada.value.set(pada, .62 - .12 * this.wnetrze); O.uNowa.value = nowa ? 1 : 0; this.pas(m.oko, this.rOko[1 - (n & 1)]);
    { const [a, b] = this.rL, S = m.srednia.uniforms, k = 1.35, s = (z, c, x, y, ab) => { S.uA.value = z.texture; S.uKr.value.set(x * k / a.width, y * k / a.height); S.uAB.value = ab; this.pas(m.srednia, c); }; m.jasnosc.uniforms.uA.value = B[1][0].texture; this.pas(m.jasnosc, a); s(a, b, 1, 0, 0); s(b, a, 0, 1, 1); s(a, b, 1, 0, 0); s(b, a, 0, 1, 0); }
    const Q = m.wgore.uniforms; let g = B[B.length - 1][0]; for (let i = B.length - 2; i >= 0; i--) { Q.uA.value = g.texture; Q.uB.value = B[i][0].texture; Q.uW.value = .62; this.pas(m.wgore, B[i][1]); g = B[i][1]; }
    const K = m.koniec.uniforms; K.uKol.value = W.texture; K.uBl.value = g.texture; K.uBl2.value = B[2][0].texture; K.uOko.value = this.rOko[1 - (n & 1)].texture; K.uLok.value = this.rL[0].texture; K.uWB.value.copy(this.wb); K.uLokK.value.z = .35 * this.wnetrze; K.uLokK.value.w = max(1 - this.wnetrze, U.uNoc.value); K.uEf.value.y = .035 + .027 * this.wnetrze; const s = new V3().copy(kam.position).addScaledVector(U.uSl.value, 500).project(kam), wid = s.z < 1 && U.uNoc.value < .5 && abs(s.x) < 1.15 && abs(s.y) < 1.15; K.uFl.value.set(s.x * .5 + .5, s.y * .5 + .5, wid && J >= 2 ? .8 * krzywa(1.15, .8, max(abs(s.x), abs(s.y))) : 0); this.pas(m.koniec, null); this.nowa = max(0, this.nowa - 1);
  }
  // jasność, do której przyzwyczaiło się oko; liczba spoza zakresu oznacza, że karta źle liczy obraz
  sprawdz() { if (!this.J) return true; const a = new Uint16Array(4); this.R.readRenderTargetPixels(this.rOko[this.klatkaN & 1], 0, 0, 1, 1, a); const v = THREE.DataUtils.fromHalfFloat(a[0]); return v > -20 && v < 20 && v !== 0; }
}
