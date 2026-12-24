// Zwiedzanie modelu ZSE w przeglądarce. Licencja: GPL-3.0-or-later.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { MeshBVH } from 'three-mesh-bvh';
import { Obraz, POZIOMY } from './obraz.src.js';

const WERSJA = '@WERSJA@', brak = {}, $ = i => document.getElementById(i) || (brak[i] ||= document.createElement('button')), dotyk = matchMedia('(pointer: coarse)').matches, PAR = new URLSearchParams(location.search);
const blad = (t, co = 'Nie udało się uruchomić') => { $('start').textContent = co; $('blad').textContent = t; };

// poziom obrazu: z adresu (?jakosc=min, max albo 0–3), z wyboru w panelu, a w przeciwnym razie według karty graficznej
const pamiec = (k, v) => { try { if (v === undefined) return localStorage[k]; if (v === '') delete localStorage[k]; else localStorage[k] = v; } catch { /* prywatne okno */ } };
function wedlugKarty() {
  let n = '', hdr = false; try { const g = document.createElement('canvas').getContext('webgl2'), e = g.getExtension('WEBGL_debug_renderer_info'); n = String(g.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : g.RENDERER)); hdr = !!g.getExtension('EXT_color_buffer_float'); g.getExtension('WEBGL_lose_context')?.loseContext(); } catch { /* sprawdzi to właściwy obraz */ }
  if (!hdr || /swiftshader|llvmpipe|softpipe|software|basic render/i.test(n)) return 0; if (dotyk) return /apple|adreno.*(7[3-9]|8)\d\d?|immortalis|mali-g(7[1-9]\d|[89]\d\d)/i.test(n) ? 1 : 0;
  return /rtx|rx (6[6-9]|7\d|9\d)\d\d|apple m\d+ (pro|max|ultra)|arc.* b?[ab]?[57]\d\d/i.test(n) ? 3 : /intel/i.test(n) && !/iris.*xe|arc/i.test(n) ? 1 : 2;
}
const zAdresu = { min: 0, max: 3, 0: 0, 1: 1, 2: 2, 3: 3 }[PAR.get('jakosc')], zPanelu = { 0: 0, 1: 1, 2: 2, 3: 3 }[pamiec('zseJakosc')]; let auto = zAdresu === undefined && zPanelu === undefined; const START = zAdresu ?? zPanelu ?? wedlugKarty();
let R; try { R = new THREE.WebGLRenderer({ canvas: $('widok'), antialias: START === 0 || dotyk, powerPreference: 'high-performance', stencil: false }); } catch (e) { blad('Ta przeglądarka nie włączyła grafiki 3D (WebGL). Włącz w jej ustawieniach przyspieszenie sprzętowe albo otwórz stronę w innej przeglądarce.'); throw e; }
R.domElement.addEventListener('webglcontextlost', () => { $('powitanie').hidden = false; $('hud').hidden = true; $('start').disabled = true; blad('Urządzeniu zabrakło pamięci na grafikę. Zamknij inne karty i odśwież stronę.', 'Obraz się zatrzymał'); });
let zlyShader = false; R.debug.onShaderError = (g, pr, vs, fs) => { zlyShader = true; for (const q of [vs, fs]) { const l = g.getShaderInfoLog(q); if (l?.trim()) console.error('shader', l.slice(0, 900), PAR.has('shader') ? g.getShaderSource(q).split('\n').map((w, i) => `${i + 1}: ${w}`).join('\n') : ''); } if (!g.getProgramParameter(pr, g.LINK_STATUS)) console.error('program', g.getProgramInfoLog(pr)?.slice(0, 900)); };

const kam = new THREE.PerspectiveCamera(72, 1, .06, 700); kam.rotation.order = 'YXZ'; let obraz = null, dane = null, adres = n => 'model/' + n;
const rozmiar = () => { kam.aspect = innerWidth / innerHeight; kam.updateProjectionMatrix(); obraz?.rozmiar(innerWidth, innerHeight, devicePixelRatio); }; addEventListener('resize', rozmiar);

let sale = [], bvh, gotowe = false, lot = false, lata = false, tu = null, w_srodku = null, ukryte = new Set();
const drzwi = [], ryby = [], gracz = { p: new THREE.Vector3(), vy: 0, yaw: 0, pitch: 0, ziemia: false }, WYS = 1.62, PROM = .24;
const pietro = g => ({ A0: 'Parter A', A1: 'I piętro A', A2: 'II piętro A', A3: 'III piętro A', Ak: 'Klatki schodowe', Bk: 'Klatki schodowe', B0: 'Piwnica B', B1: 'I półpiętro B', B2: 'II półpiętro B', B3: 'III półpiętro B', C0: 'TELE i łącznik (C)', D0: 'Dawna sala gimnastyczna i orkiestra (D)', G0: 'Hala sportowa – parter', G1: 'Hala sportowa – piętro', Gk: 'Hala sportowa – klatki schodowe', F0: 'Internat – niski parter', F1: 'Internat – stołówka', E0: 'Internat – dolny hol', E1: 'Internat – parter', Ek: 'Internat – schody' }[g] || g);
const WAR = { pomiar: 'zmierzone', zdjecia: 'odtworzone ze zdjęć', umowne: 'układ umowny, bez zdjęć' };
const opis = q => q.warstwa === 'umowne' && q.zrodla.some(z => z.startsWith('www:')) ? 'układ umowny, wyposażenie według zdjęć' : WAR[q.warstwa];

// ---------------------------------------------------------------- model: części rysowane razem (materiał, warstwa, sala)
const czesci = [], tereny = [], wzory = new Map(), staw = [0, 0, 0, 0];
// drzewo na dalszy plan: mniej gałęzi i co n-ta karta z liśćmi, odpowiednio większa
function uprosc(g, n, sk, kora) {
  const ix = g.index.array, at = g.attributes, U = at.uv, P = at.position, naj = i => Math.min(ix[i], ix[i + 1], ix[i + 2]), nw = i => Math.max(ix[i], ix[i + 1], ix[i + 2]), bierz = new Map(), I = []; let i = 0, nr = 0; const wez = (v, c) => { if (!bierz.has(v)) bierz.set(v, [bierz.size, c]); return bierz.get(v)[0]; };
  while (i < ix.length) {
    if (U.getY(ix[i]) > .75 && U.getX(ix[i]) < .5) { if (i < kora * 3) I.push(wez(ix[i]), wez(ix[i + 1]), wez(ix[i + 2])); i += 3; continue; }
    const a = i, od = naj(i); let mx = nw(i); i += 3; while (i < ix.length && naj(i) <= mx && naj(i) >= od) { mx = Math.max(mx, nw(i)); i += 3; } if (nr++ % n) continue;
    const c = [0, 0, 0]; for (let v = od; v <= mx; v++) { c[0] += P.getX(v); c[1] += P.getY(v); c[2] += P.getZ(v); } for (let k = 0; k < 3; k++) c[k] /= mx - od + 1; for (let k = a; k < i; k++) I.push(wez(ix[k], c));
  }
  const o = new THREE.BufferGeometry(); for (const [k, b] of Object.entries(at)) { const t = new b.array.constructor(bierz.size * b.itemSize), w = new THREE.BufferAttribute(t, b.itemSize, b.normalized); for (const [v, [j, c]] of bierz) for (let q = 0; q < b.itemSize; q++) t[j * b.itemSize + q] = k === 'position' && c ? c[q] + (b.getComponent(v, q) - c[q]) * sk : b.array[v * (b.isInterleavedBufferAttribute ? b.data.stride : b.itemSize) + (b.offset || 0) + q]; o.setAttribute(k, w); } o.setIndex(I); return o;
}
function wczytaj(gltf, D) {
  const kosze = new Map(), As = gltf.parser.associations, nr = new Map(), kw = D.wys / (D.wys + D.teren), kt = 1 - kw; for (let i = 0; i < D.wezly.length; i += 4) nr.set(D.wezly[i], i); gltf.scene.updateMatrixWorld(true);
  const sale2 = o => { for (let q = o; q; q = q.parent) { const n = As.get(q)?.nodes; if (nr.has(n)) return D.wezly.slice(nr.get(n) + 1, nr.get(n) + 4); } return [0, 0, 0]; };      // sala od przodu, sala od tyłu, rodzaj lampy
  const q0 = o => { for (let q = o; q; q = q.parent) if (As.get(q)?.nodes !== undefined) return q.name; return ''; };      // nazwa elementu
  gltf.scene.traverse(o => {
    if (o.name.startsWith('drzwi|') || o.name.startsWith('ryba|')) return (o.name[0] === 'd' ? drzwi : ryby).push(o);
    if (!o.isMesh) return; let q = o, w = '', G = ''; for (; q; q = q.parent) { if (q.name.startsWith('drzwi|') || q.name.startsWith('ryba|')) return; if (q.userData.warstwa) { w = q.userData.warstwa; G = q.name.slice(0, -w.length - 1); } }
    const m = o.material, teren = m.name.startsWith('teren'), arch = !teren && !!o.geometry.attributes.uv1, e = o.matrixWorld.elements, g = o.geometry.clone(), N = g.attributes.position.count, rodzaj = teren ? 'teren' : arch ? 'arch' : 'mebel'; let sala = 0, zew = false, pole = -1;
    if (m.name === 'szklo_slepe') {      // szyba bez wnętrza: położenie w oknie w metrach i liczby losowe, z których shader składa pozorny pokój
      g.computeBoundingBox(); const b = g.boundingBox, s = Math.hypot(e[0], e[1], e[2]), W = (b.max.x - b.min.x) / 2 * s, H = b.max.y - b.min.y, x0 = (b.max.x + b.min.x) / 2, p = g.attributes.position, t = new Float32Array(N * 2), k = new Float32Array(N * 4), l = i => { const v = Math.sin(e[12] * 12.9 + e[13] * 78.2 + e[14] * 37.7 + i * 51.3) * 43758.5; return v - Math.floor(v); };
      for (let i = 0; i < N; i++) { t[i * 2] = (p.getX(i) - x0) * s; t[i * 2 + 1] = p.getY(i) - b.min.y; k.set([W, H, l(1), l(2)], i * 4); } g.setAttribute('uv', new THREE.BufferAttribute(t, 2)); g.setAttribute('aOk', new THREE.BufferAttribute(k, 4));
    }
    if (rodzaj === 'mebel') {                                              // aP: sala po stronie wierzchołka i rodzaj lampy, a dla szyby sala za nią
      const [p, t, l] = sale2(o), n = g.attributes.normal, P = new Uint16Array(N * 2); for (let i = 0; i < N; i++) { const pr = p === t || n.getZ(i) >= -.02; P[i * 2] = pr ? p : t; P[i * 2 + 1] = m.name === 'szklo' ? pr ? t : p : l; } g.setAttribute('aP', new THREE.BufferAttribute(P, 2)); sala = p || t; zew = !p || !t; if (!sala) pole = Math.min(2, Math.max(0, Math.floor((e[12] + 120) / 80))) + 3 * (e[14] >= 0 ? 1 : 0);
    } else { const t = g.attributes.uv1, U = new Float32Array(N * 2); for (let i = 0; i < N; i++) { U[i * 2] = t.getX(i); U[i * 2 + 1] = teren ? kw + t.getY(i) * kt : t.getY(i) * kw; } g.setAttribute('uv1', new THREE.BufferAttribute(U, 2)); }
    if (q0(o).startsWith('oczko')) staw.splice(0, 4, e[12], e[13] - .115, e[14], 1);
    const drz = q0(o).startsWith('drzewo'), kom = drz ? [Math.min(5, Math.max(0, Math.floor((e[12] + 120) / 40))), Math.min(3, Math.max(0, Math.floor((e[14] + 60) / 30)))] : null, wersje = drz ? [[g, 1], [uprosc(g, 4, 1.95, 160), 2]] : [[g, 0]];
    if (drz && !wzory.has(o.geometry.uuid)) wzory.set(o.geometry.uuid, { g: uprosc(g, 12, 3, 40), m });
    for (const [g, lod] of wersje) { g.applyMatrix4(o.matrixWorld); const k = [m.uuid, rodzaj, w, sala, sala ? zew : pole, sala || pole < 0 ? '' : G, lod, kom].join(); if (!kosze.has(k)) kosze.set(k, { m, rodzaj, warstwa: w, sala, zew, pole, lod, kom, l: [] }); kosze.get(k).l.push(g); }
  });
  const zwolnij = function () { this.array = null; }, pakuj = geo => {       // normalne i współrzędne tekstur w mniejszej dokładności: mniej pamięci karty
    const n = geo.attributes.normal, N = n.count, a = new Int8Array(N * 4), t = geo.attributes.uv, b = new Uint16Array(N * 2); let wzakresie = true; for (let i = 0; i < N; i++) { a[i * 4] = Math.round(n.getX(i) * 127); a[i * 4 + 1] = Math.round(n.getY(i) * 127); a[i * 4 + 2] = Math.round(n.getZ(i) * 127); const x = t.getX(i), y = t.getY(i); if (x < 0 || y < 0 || x > 1 || y > 1) wzakresie = false; b[i * 2] = x * 65535 + .5; b[i * 2 + 1] = y * 65535 + .5; } geo.setAttribute('normal', new THREE.BufferAttribute(a, 4, true)); if (wzakresie) geo.setAttribute('uv', new THREE.BufferAttribute(b, 2, true));
  }, zapisz = (geo, q) => { geo.computeBoundingSphere(); for (const at of [...Object.values(geo.attributes), geo.index]) at?.onUpload(zwolnij); q.geo = geo; q.kula = geo.boundingSphere; q.l = undefined; czesci.push(q); };
  const bryly = {};      // głębia i cienie ścian nie zależą od materiału, więc rysują się razem
  for (const q of kosze.values()) {
    const geo = mergeGeometries(q.l); if (q.rodzaj !== 'mebel') { const g = new THREE.BufferGeometry(); for (const k of ['position', 'normal']) g.setAttribute(k, geo.attributes[k].clone()); g.setIndex(geo.index.clone()); (bryly[q.warstwa] ||= []).push(g); q.rodz = 'm'; q.m0 = q.m; } else pakuj(geo);
    q.kolej = { teren: 2, arch: 0, mebel: 1 }[q.rodzaj]; if (q.rodzaj === 'teren') tereny.push({ geo, nazwa: q.m.name }); q.wew = !!q.sala; zapisz(geo, q);
  }
  for (const [w, l] of Object.entries(bryly)) zapisz(mergeGeometries(l), { m: czesci.find(q => q.rodzaj === 'arch').m, rodzaj: 'arch', warstwa: w, sala: 0, pole: -1, rodz: 'gc' });
  const wsp = new Map();      // te same kształty rysowane razem
  for (const o of [...drzwi, ...ryby]) { let w = 'zdjecia'; for (let q = o; q; q = q.parent) if (q.userData.warstwa) w = q.userData.warstwa; const s2 = sale2(o); o.removeFromParent(); o.updateMatrixWorld(true); o.cz = []; for (const c of o.isMesh ? [o] : o.children) { const k = c.geometry.uuid + c.material.uuid + w; if (!wsp.has(k)) wsp.set(k, { g: c.geometry, m: c.material, w, l: [], ryba: ryby.includes(o) }); wsp.get(k).l.push([o, c, s2]); } }
  for (const q of wsp.values()) {
    const n = q.l.length, inst = new THREE.InstancedBufferAttribute(new Float32Array(n * 16), 16), P = new Uint16Array(n * 2), geo = new THREE.BufferGeometry(); for (const [k, v] of Object.entries(q.g.attributes)) geo.setAttribute(k, v); geo.setIndex(q.g.index); q.l.forEach(([o, c, [a, b]], i) => { c.matrixWorld.toArray(inst.array, i * 16); P[i * 2] = a; P[i * 2 + 1] = b; o.cz.push([inst, i, c]); }); geo.setAttribute('aP', new THREE.InstancedBufferAttribute(P, 2));
    let kula = null; if (n === 1) { geo.computeBoundingSphere(); kula = geo.boundingSphere.clone().applyMatrix4(q.l[0][1].matrixWorld); kula.radius += 1.2; } czesci.push({ geo, m: q.m, rodzaj: 'mebel', warstwa: q.w, inst, kula, sala: n === 1 ? q.l[0][2][0] || q.l[0][2][1] : 0, zew: true, pole: -1, rodz: q.ryba ? 'mg' : 'mgc', kolej: 1 });
  }
  dalekie();
  for (const o of drzwi) { o.k0 = o.rotation.y; o.p0 = o.position.clone(); o.s = 0; o.sr = new THREE.Box3().setFromObject(o).getCenter(new THREE.Vector3()); }
  for (const o of ryby) o.p0 = o.position.clone();
}
// tło za zmierzonym terenem: drzewa rozrzucone kępami, tylko dla widoku z góry i zza ogrodzenia
function dalekie() {
  let z = 7; const los = () => { z = (z * 16807) % 2147483647; return z / 2147483647; }, S = 9, wz = [...wzory.values()], W = wz.filter((_, i) => i % Math.ceil(wz.length / 10) === 0); if (!W.length) return;      // kilka wzorów, po dziewięć wycinków dookoła: karta pomija te, których nie widać
  const kepy = Array.from({ length: 74 }, () => { const a = los() * 6.283, r = 1 + los() ** .8; return [Math.cos(a) * (112 + 170 * (r - .55)), Math.sin(a) * (62 + 168 * (r - .55)), 14 + los() * 34]; });
  const L = W.map(() => Array.from({ length: S }, () => [])), M = new THREE.Matrix4(), q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0); for (let i = 0, n = 0; i < 20000 && n < 1500; i++) { const k = kepy[Math.floor(los() * kepy.length)], a = los() * 6.283, r = Math.sqrt(los()) * k[2], x = k[0] + Math.cos(a) * r, y = k[1] + Math.sin(a) * r; if ((Math.abs(x) < 132 && Math.abs(y) < 72) || Math.abs(x) > 392 || Math.abs(y) > 330) continue; n++; const s = .7 + los() * .75; M.compose(new THREE.Vector3(x, -1.35, y), q.setFromAxisAngle(Y, los() * 6.283), new THREE.Vector3(s, s * (.8 + los() * .35), s)); L[Math.floor(los() ** 1.3 * W.length)][Math.floor((Math.atan2(y, x) / 6.2832 + .5) * S) % S].push(M.toArray()); }
  W.forEach((w, i) => { const maks = Math.max(...L[i].map(l => l.length)); if (!maks) return; w.g.setAttribute('aP', new THREE.InstancedBufferAttribute(new Uint16Array(maks * 2), 2)); for (const l of L[i]) { if (!l.length) continue; const kula = new THREE.Box3().setFromPoints(l.map(t => new THREE.Vector3(t[12], 5, t[14]))).getBoundingSphere(new THREE.Sphere()); kula.radius += 14; czesci.push({ geo: w.g, m: w.m, rodzaj: 'mebel', warstwa: 'umowne', inst: new THREE.InstancedBufferAttribute(new Float32Array(l.flat()), 16), kula, sala: 0, zew: true, pole: -1, rodz: 'mg', kolej: 1, tlo: true }); } });
}
// obraz o wybranej jakości; części modelu zostają na karcie, więc zmiana trwa chwilę
async function ustawJakosc(n) {
  const h = pora.h, byl = obraz; obraz = null; byl?.zwolnij(); zlyShader = false; const O = new Obraz(R, kam, n, x => adres(x)); O.mokro = pora.mokro; O.U.uStaw.value.set(...staw); O.ustawDane(dane); for (const q of czesci) q.w = O.dodaj(q.geo, O.material(q.m, q.rodzaj, !!q.inst), q); O.rzut(tereny); await O.ustawGodzine(h);
  widok = null; kl_n = kl_t = 0; kl_od = performance.now() + 2500; try { for (const s of [O.scena, O.sG, O.sC]) await R.compileAsync(s, kam); } catch (e) { console.warn(e); } if (zlyShader && n > 0) { O.zwolnij(); console.warn('jakość', n, 'nie działa na tej karcie'); return ustawJakosc(n - 1); }
  obraz = O; kl_n = kl_t = 0; kl_od = performance.now() + 2500; O.rozmiar(innerWidth, innerHeight, devicePixelRatio); $('jakosc').value = auto ? 'auto' : n; $('jakosc').title = 'Teraz: ' + POZIOMY[n].nazwa; widoczne();
}

// co rysować: z wnętrza tylko sale, które stąd widać; z zewnątrz to, co widać z tego miejsca; w locie wszystko w pobliżu
let widok = null;
const bit = (h, i) => parseInt(h[(i >> 3) * 2 + (i & 7 ? ((i & 7) > 3 ? 0 : 1) : 1)], 16) >> (i & 3) & 1;
function widoczne() {
  if (!obraz) return; const P = kam.position, W = dane.widok, n = sale.length, wolny = lot || lata || (film && !w_srodku), w = wolny ? null : w_srodku ? W[sale.indexOf(w_srodku)] : W[n + Math.min(23, Math.max(0, Math.floor((P.x + 120) / 10))) + 24 * Math.min(11, Math.max(0, Math.floor((P.z + 60) / 10)))], naZewnatrz = !wolny && w_srodku ? [0, 1, 2, 3, 4, 5].some(i => bit(w, n + i)) : true; let zmiana = w !== widok; widok = w;
  for (const q of czesci) {
    let v = true; if (q.sala) { if (w) v = !!bit(w, q.sala - 1) || (q.zew && naZewnatrz); if (v && !(w_srodku && !wolny) && q.kula) v = P.distanceTo(q.kula.center) - q.kula.radius < (q.zew ? 160 : 60); } else if (q.pole >= 0 && w && w_srodku) v = !!bit(w, n + q.pole); else if (q.tlo) v = !w_srodku && obraz.J > 0; if (q.lod) { const dx = Math.max(0, Math.abs(P.x + 100 - 40 * q.kom[0]) - 20), dz = Math.max(0, Math.abs(P.z + 45 - 30 * q.kom[1]) - 15); v &&= (Math.hypot(dx, dz, Math.max(0, P.y - 14)) < [0, 14, 26, 60][obraz.J]) === (q.lod === 1); } const u = ukryte.has(q.warstwa);
    for (const r of ['m', 'g']) if (q.w[r]) q.w[r].visible = v && !u; if (q.w.c) { if (!!q.w.c.userData.niewidac !== !v || !!q.w.c.userData.ukryta !== u) zmiana = true; q.w.c.userData.niewidac = !v; q.w.c.userData.ukryta = u; }
  }
  if (zmiana) obraz.zmianaD = true;
}
const przestaw = o => { o.updateMatrixWorld(true); for (const [inst, i, c] of o.cz) { c.matrixWorld.toArray(inst.array, i * 16); inst.needsUpdate = true; } };

// ---------------------------------------------------------------- pora dnia
const pora = { h: 8.25, mokro: 1, plynie: false, trwa: false, t: 0 }, zegar = h => { const m = Math.round(h * 60) % 1440; return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`; };
async function ustawPore(h, szybko = false) {
  pora.h = ((h % 24) + 24) % 24; $('zegar').textContent = zegar(pora.h); if (document.activeElement !== $('godz') || szybko) $('godz').value = pora.h; for (const b of [...$('pory').children, ...$('poryT').children]) b.setAttribute('aria-pressed', Math.abs(b.dataset.h - pora.h) < .03); if (!obraz || pora.trwa) { pora.czeka = true; return; }
  pora.trwa = true; try { await obraz.ustawGodzine(pora.h, szybko); } catch (e) { console.warn(e); info('Nie udało się wczytać tej pory dnia. Sprawdź połączenie z internetem.'); } pora.trwa = false; if (pora.czeka) { pora.czeka = false; if (Math.abs(obraz.godz - pora.h) > .001) ustawPore(pora.h, szybko); }
}

// --- ruch i kolizje: kapsuła z trzech kul
const ray = new THREE.Raycaster(), wd = new THREE.Vector3(0, -1, 0), a = new THREE.Vector3(), b = new THREE.Vector3(), sf = new THREE.Sphere(), promien = new THREE.Ray();
function pod(p, od, na) { promien.origin.set(p.x, p.y + od, p.z); promien.direction.copy(wd); const h = bvh.raycastFirst(promien, THREE.DoubleSide); return h && h.distance < na ? h.point.y : null; }
function wypchnij(p) {
  for (let i = 0; i < 3; i++) for (const h of [.52, .95, 1.5]) {
    sf.center.set(p.x, p.y + h, p.z); sf.radius = PROM;
    bvh.shapecast({ intersectsBounds: x => x.intersectsSphere(sf), intersectsTriangle: t => { t.closestPointToPoint(sf.center, a); const d = a.distanceTo(sf.center); if (d < PROM && d > 1e-5) { b.subVectors(sf.center, a); b.y = 0; const l = b.length(); if (l > 1e-4) { b.multiplyScalar(Math.min(PROM - d, .1) / l); p.add(b); sf.center.add(b); } } } });
  }
}
const kl = {}, joy = { x: 0, y: 0 }, RUCH = { KeyW: 'p', ArrowUp: 'p', KeyS: 't', ArrowDown: 't', KeyA: 'l', ArrowLeft: 'l', KeyD: 'r', ArrowRight: 'r', ShiftLeft: 'b', ShiftRight: 'b', KeyE: 'g', KeyQ: 'd', KeyC: 'd', Space: 'g' };
addEventListener('keydown', e => { if (e.target.tagName === 'INPUT' || !$('powitanie').hidden) return; if (film && !e.metaKey && !e.ctrlKey && !e.altKey) return koniecFilmu(); if (e.target.tagName === 'BUTTON' && RUCH[e.code]) e.target.blur(); if (e.code === 'Space' && !e.repeat && gotowe) skok(); if (RUCH[e.code]) { kl[RUCH[e.code]] = 1; e.preventDefault(); } if (e.code === 'KeyM') pokazListe(); if (e.code === 'KeyF') ustawLot(!lot); if (e.code === 'KeyT') pokazPore(); });
addEventListener('keyup', e => { if (RUCH[e.code]) kl[RUCH[e.code]] = 0; }); addEventListener('blur', () => { for (const k in kl) kl[k] = 0; });
// spacja: skok, drugi skok w powietrzu włącza latanie, dwa szybkie naciśnięcia w locie je wyłączają
let ts = -1e9, wSkoku = false, zegarInfo = 0;
function info(t) { $('info').textContent = t; $('info').hidden = !t; clearTimeout(zegarInfo); if (t) zegarInfo = setTimeout(() => info(''), 5000); }
function ustawLatanie(w) {
  if (lot) { lot = false; gracz.p.y -= WYS; $('lot').textContent = 'Widok z lotu'; } lata = w; wSkoku = false; ts = -1e9; gracz.vy = 0; gracz.ziemia = false; $('dol').hidden = !w; $('skok').textContent = w ? 'W górę' : 'Skok'; if (!w) wyladuj();
  info(!w ? 'Latanie wyłączone' : dotyk ? 'Latasz, także przez ściany. Dwa szybkie dotknięcia „W górę” wyłączają latanie.' : 'Latasz, także przez ściany: spacja w górę, Q w dół, Shift szybciej. Dwa razy spacja wyłącza latanie.');
}
// koniec lotu: latanie nie zna przeszkód, więc postać mogła zostać w murze albo pod ziemią; trafia wtedy w najbliższe wolne miejsce
function wolne(x, y, z) {
  for (const h of [.52, .95, 1.5]) { let k = false; sf.center.set(x, y + h, z); sf.radius = PROM; bvh.shapecast({ intersectsBounds: q => q.intersectsSphere(sf), intersectsTriangle: t => { t.closestPointToPoint(sf.center, a); return k ||= a.distanceTo(sf.center) < PROM - .02; } }); if (k) return false; }
  return true;
}
function wyladuj() {
  const P = gracz.p, q = { x: 0, y: 0, z: 0 }; P.x = THREE.MathUtils.clamp(P.x, -118.5, 118.5); P.z = THREE.MathUtils.clamp(P.z, -58.5, 58.5);
  for (let r = 0; r < 4; r += .15) for (let k = 0, n = r ? 16 : 1; k < n; k++) {
    q.x = P.x + r * Math.cos(k * Math.PI / 8); q.z = P.z + r * Math.sin(k * Math.PI / 8); q.y = P.y; let g = pod(q, .5, 200), nowe = false; if (g === null) { g = nad(q, 0, 200); nowe = true; }
    if (g === null || !wolne(q.x, g, q.z) || nad({ x: q.x, y: g, z: q.z }, .3, 1.5) !== null) continue; P.x = q.x; P.z = q.z; P.y = nowe ? g : Math.max(P.y, g); return;
  }
  idz(sale.find(w => w.id === tu?.id) || start());
}
function skok() {
  if (film) return;
  const t = performance.now(), dwa = t - ts < 380; ts = t;
  if (lata || lot) { if (dwa) ustawLatanie(false); } else if (gracz.ziemia) { gracz.vy = 4; gracz.ziemia = false; wSkoku = true; } else if (wSkoku || dwa) ustawLatanie(true);
}
function nad(p, od, na) { promien.origin.set(p.x, p.y + od, p.z); promien.direction.set(0, 1, 0); const h = bvh.raycastFirst(promien, THREE.DoubleSide); return h && h.distance < na ? h.point.y : null; }
function krok(dt) {
  let x = (kl.r || 0) - (kl.l || 0) + joy.x, z = (kl.p || 0) - (kl.t || 0) - joy.y; const n = Math.hypot(x, z); if (n > 1) { x /= n; z /= n; }
  const v = (kl.b ? 5.2 : 2.7) * (lot ? 4 : lata ? 2 : 1), s = Math.sin(gracz.yaw), c = Math.cos(gracz.yaw), P = gracz.p;
  if (lot || lata) {       // w locie nic nie zatrzymuje: ani ściany, ani stropy, ani teren
    const cp = Math.cos(gracz.pitch); P.x += (x * c - z * s * cp) * v * dt; P.z += (-x * s - z * c * cp) * v * dt; P.y += (z * Math.sin(gracz.pitch) + (kl.g || 0) - (kl.d || 0)) * v * dt;
    P.x = THREE.MathUtils.clamp(P.x, -190, 190); P.z = THREE.MathUtils.clamp(P.z, -130, 130); P.y = THREE.MathUtils.clamp(P.y, -3, 90); return;
  }
  const il = Math.max(1, Math.ceil(v * dt / .08)), d = dt / il;
  for (let i = 0; i < il; i++) {
    P.x += (x * c - z * s) * v * d; P.z += (-x * s - z * c) * v * d; wypchnij(P);
    if (gracz.ziemia) { const y = pod(P, .5, 1.05); if (y !== null && y > P.y - .45) { P.y += (y - P.y) * Math.min(1, 14 * d + .04); if (Math.abs(y - P.y) < .004) P.y = y; gracz.vy = 0; continue; } gracz.ziemia = false; }
    gracz.vy = Math.max(gracz.vy - 9.8 * d, -30); const dy = gracz.vy * d;       // w powietrzu: sufit, potem podłoga na całej drodze spadania
    if (dy > 0) { if (nad(P, 1.4, .36 + dy) !== null) gracz.vy = 0; else P.y += dy; } else { const y = pod(P, .5, .52 - dy); if (y !== null) { P.y = y; gracz.vy = 0; gracz.ziemia = true; wSkoku = false; } else P.y += dy; }
  }
  P.x = THREE.MathUtils.clamp(P.x, -119, 119); P.z = THREE.MathUtils.clamp(P.z, -59, 59); if (P.y < -6) idz(sale.find(q => q.id === tu?.id) || sale[0]);
}
// ---------------------------------------------------------------- ekran startowy: powolny przejazd przed wejściem, a po kliknięciu droga do holu
const spokoj = matchMedia('(prefers-reduced-motion: reduce)').matches, zawin = x => Math.atan2(Math.sin(x), Math.cos(x)), DRZWI = [97.5, -14.6]; let film = null;
function tytul() { film = { t: 0, p: new THREE.Vector3(), yaw: 0, pitch: 0 }; w_srodku = null; if (obraz) obraz.nowa = 3; }
function wejscie(q) {
  idz(q); gracz.yaw = 1.5; const k = { x: gracz.p.x, y: gracz.p.y + WYS, z: gracz.p.z }, V = (...a) => new THREE.Vector3(...a); film = { t: 0, p: kam.position.clone(), yaw: kam.rotation.y, pitch: kam.rotation.x, cel: gracz.yaw, q, droga: new THREE.CatmullRomCurve3([kam.position.clone(), ...(kam.position.z > -6 ? [V(112, 2.6, -7.2), V(109.2, 2.6, -11.1)] : [V(111, 2.8, -10.5)]), V(104, 2.55, -12.8), V(97.5, k.y, -14.6), V(93, k.y, -16.65), V(91.5, k.y, -18.9), V(k.x, k.y, k.z)], false, 'centripetal') }; film.dl = film.droga.getLength() / 5.2; w_srodku = null; if (obraz) obraz.nowa = 0; info(dotyk ? 'Dotknij ekranu, żeby od razu znaleźć się w holu' : 'Dowolny klawisz przenosi od razu do holu');
}
function koniecFilmu(sam = false) { const f = film; film = null; if (f?.q && !sam) { idz(f.q); gracz.yaw = f.cel; } else if (f?.q) { gracz.yaw = f.cel; gracz.pitch = 0; gracz.p.set(f.q.start[0], (f.q.ys ?? f.q.y) + .05, f.q.start[1]); } info(''); $('hud').hidden = false; kl_od = performance.now() + 2500; }
function filmuj(dt) {
  const f = film; f.t += dt;
  if (!f.droga) {
    const a = spokoj ? 0 : Math.sin(f.t * .1), b = spokoj ? 0 : Math.sin(f.t * .063), pion = innerWidth < innerHeight * 1.1, C = pion ? [99, 5.5, -14.3] : [97, 5, -11.4]; if (pion) f.p.set(119.3 + b * .3, 5 + b * .3, -3.5 - a); else f.p.set(112.5 - a * .3, 2.45 + b * .3, -2.5 - a * 1.5);
    const x = C[0] - f.p.x, y = C[1] - f.p.y, z = C[2] - f.p.z; f.yaw = Math.atan2(-x, -z); f.pitch = Math.atan2(y, Math.hypot(x, z)) - (pion ? .37 : 0);
  } else {
    const c = Math.min(1, f.t / f.dl), u = c * c * (3 - 2 * c), d = f.droga.getPointAt(Math.min(1, u + .07)), k = 1 - Math.exp(-dt * 3.4); f.droga.getPointAt(u, f.p); const dal = Math.hypot(d.x - f.p.x, d.z - f.p.z), wd = f.p.x > 101 ? DRZWI : [d.x, d.z]; f.yaw += zawin((c > .86 || dal < .5 ? f.cel : Math.atan2(f.p.x - wd[0], f.p.z - wd[1])) - f.yaw) * k; f.pitch += ((c > .8 ? 0 : Math.atan2(d.y - f.p.y, Math.max(dal, .5)) * .6) - f.pitch) * k; if (c >= 1 && Math.abs(zawin(f.cel - f.yaw)) < .004) return koniecFilmu(true);
  }
  gracz.p.copy(f.p); gracz.p.y -= WYS; gracz.yaw = f.yaw; gracz.pitch = f.pitch; gracz.vy = 0;
}
function ustawLot(w) { film = null; if (lata) ustawLatanie(false); info(''); lot = w; $('lot').textContent = w ? 'Wróć do chodzenia' : 'Widok z lotu'; if (w) { gracz.p.set(118, 34, 46); gracz.yaw = .95; gracz.pitch = -.45; } else idz(sale.find(q => q.id === tu?.id) || start()); if (obraz) obraz.nowa = 2; }
const start = () => sale.find(q => /hol główny/i.test(q.nazwa)) || sale[0];
function idz(q) { film = null; if (lata) { ustawLatanie(false); info(''); } lot = wSkoku = false; $('lot').textContent = 'Widok z lotu'; gracz.p.set(q.start[0], (q.ys ?? q.y) + .05, q.start[1]); gracz.vy = 0; gracz.pitch = 0; let naj = -1; for (let k = 0; k < 16; k++) { const t = k * Math.PI / 8; promien.origin.set(q.start[0], (q.ys ?? q.y) + 1.5, q.start[1]); promien.direction.set(-Math.sin(t), 0, -Math.cos(t)); const h = bvh.raycastFirst(promien, THREE.DoubleSide), d = h ? h.distance : 30; if (d > naj) { naj = d; gracz.yaw = t; } } $('lista').hidden = true; if (gotowe) { odswiez(); if (obraz) obraz.nowa = 2; } }

// --- patrzenie: mysz (blokada wskaźnika lub przeciąganie), dotyk
const W = $('widok'); let pal = null, jp = null;
const obroc = (dx, dy, k) => { gracz.yaw -= dx * k; gracz.pitch = THREE.MathUtils.clamp(gracz.pitch - dy * k, -1.5, 1.5); };
W.addEventListener('pointerdown', e => { if (!gotowe) return; if (film) koniecFilmu(); $('lista').hidden = $('pora').hidden = true; if (e.pointerType === 'mouse') { if (document.pointerLockElement !== W) W.requestPointerLock?.()?.catch?.(() => {}); pal = { id: e.pointerId, x: e.clientX, y: e.clientY }; } else if (e.clientX < innerWidth * .42 && !jp) { jp = { id: e.pointerId, x: e.clientX, y: e.clientY }; const j = $('joy'); j.style.left = e.clientX + 'px'; j.style.top = e.clientY + 'px'; j.hidden = false; } else pal = { id: e.pointerId, x: e.clientX, y: e.clientY }; });
addEventListener('pointermove', e => { if (document.pointerLockElement === W) return obroc(e.movementX, e.movementY, .0022); if (jp?.id === e.pointerId) { const dx = (e.clientX - jp.x) / 50, dy = (e.clientY - jp.y) / 50, l = Math.max(1, Math.hypot(dx, dy)); joy.x = dx / l; joy.y = dy / l; $('galka').style.transform = `translate(${joy.x * 32}px,${joy.y * 32}px)`; } else if (pal?.id === e.pointerId) { obroc(e.clientX - pal.x, e.clientY - pal.y, .0042); pal.x = e.clientX; pal.y = e.clientY; } });
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { if (jp?.id === e.pointerId) { jp = null; joy.x = joy.y = 0; $('joy').hidden = true; } if (pal?.id === e.pointerId) pal = null; });

// --- lista sal, mapa, opis
function pokazPore() { const l = $('pora'); l.hidden = !l.hidden; $('swiatlo').setAttribute('aria-expanded', !l.hidden); if (!l.hidden) { $('lista').hidden = true; document.exitPointerLock?.(); } }
function pokazListe() { const l = $('lista'); l.hidden = !l.hidden; $('pora').hidden = true; if (!l.hidden) { document.exitPointerLock?.(); if (!dotyk) $('szukaj').focus(); } }
function lista(f = '') { const c = $('sale'); c.textContent = ''; let p = ''; f = f.toLowerCase(); for (const q of [...sale].sort((x, y) => pietro(x.grupa).localeCompare(pietro(y.grupa)) || x.nazwa.localeCompare(y.nazwa, 'pl', { numeric: true }))) { if (f && !q.nazwa.toLowerCase().includes(f)) continue; const g = pietro(q.grupa); if (g !== p) { const h = document.createElement('h3'); h.textContent = p = g; c.append(h); } const b = document.createElement('button'); b.textContent = q.nazwa + (q.warstwa === 'umowne' ? ' *' : ''); b.onclick = () => idz(q); c.append(b); } if (!c.children.length) c.textContent = 'Nie ma takiej sali. Spróbuj numeru, np. 221.'; }
const wsr = (o, x, z) => { let w = false; for (let i = 0, j = o.length - 1; i < o.length; j = i++) if ((o[i][1] > z) !== (o[j][1] > z) && x < (o[j][0] - o[i][0]) * (z - o[i][1]) / (o[j][1] - o[i][1]) + o[i][0]) w = !w; return w; };
const mapa = $('mapa'), mc = mapa.getContext('2d'); let sk = 5;
function odswiez() {
  const P = gracz.p, y = lot ? 1e9 : P.y, n = sale.filter(q => y > q.y - .7 && y < q.y1 && wsr(q.obrys, P.x, P.z)).sort((u, v) => v.y - u.y)[0]; w_srodku = n; if (n) tu = n;
  $('gdzie').textContent = n ? n.nazwa : lot ? 'Widok z lotu' : 'Na zewnątrz'; $('skad').textContent = n ? `${pietro(n.grupa)} · ${opis(n)}` : 'bryła zmierzona, otoczenie uproszczone';
  const w = mapa.width, h = mapa.height; mc.setTransform(1, 0, 0, 1, 0, 0); mc.clearRect(0, 0, w, h); const r = tu ? tu.y : 0; mc.translate(w / 2, h / 2); mc.scale(sk, sk); mc.translate(-P.x, -P.z); mc.lineWidth = .25;
  for (const q of sale) if (Math.abs(q.y - (lot ? r : P.y)) < 1) { mc.beginPath(); q.obrys.forEach(([x, z], i) => i ? mc.lineTo(x, z) : mc.moveTo(x, z)); mc.closePath(); mc.fillStyle = q === n ? '#f0c869' : q.warstwa === 'umowne' ? '#dfe3e6' : '#fff'; mc.fill(); mc.strokeStyle = '#54606b'; mc.stroke(); }
  mc.translate(P.x, P.z); mc.rotate(-gracz.yaw); mc.beginPath(); mc.moveTo(0, -2.2); mc.lineTo(1.3, 1.4); mc.lineTo(-1.3, 1.4); mc.closePath(); mc.fillStyle = '#a8242a'; mc.fill();
}

let t0 = 0, lk = 0, tp = 0, kl_n = 0, kl_t = 0, kl_od = 0, proba = null, sprawdzone = 0;
function ruszaj(dt, t) {
  if (film) filmuj(dt); else krok(dt); kam.position.set(gracz.p.x, gracz.p.y + (lot ? 0 : WYS), gracz.p.z); kam.rotation.set(gracz.pitch, gracz.yaw, 0);
  for (const o of drzwi) { const r = o.userData, bl = !lot && Math.abs(o.sr.y - gracz.p.y - 1) < 1.3 && Math.hypot(o.sr.x - gracz.p.x, o.sr.z - gracz.p.z) < (film ? 5.5 : 1.9) && (r.obrot || r.przesun); const c = bl ? 1 : 0; if (o.s === c) continue; o.s += Math.sign(c - o.s) * Math.min(Math.abs(c - o.s), dt * 2.2); const e = o.s * o.s * (3 - 2 * o.s); if (r.obrot) o.rotation.y = o.k0 + r.obrot * Math.PI / 180 * e; else o.position.set(o.p0.x + r.przesun * e * Math.cos(o.k0), o.p0.y, o.p0.z - r.przesun * e * Math.sin(o.k0)); przestaw(o); if (obraz) obraz.zmianaD = true; }
  if (ryby.length && Math.hypot(ryby[0].p0.x - gracz.p.x, ryby[0].p0.z - gracz.p.z) < 30) for (const o of ryby) { const r = o.userData.ruch, f = (t / 1000 / r.okres + r.faza) * 2 * Math.PI * r.zwrot; o.position.set(o.p0.x + r.a * Math.cos(f), o.p0.y, o.p0.z + r.b * Math.sin(f)); o.rotation.set(0, Math.atan2(-r.a * Math.sin(f) * r.zwrot, r.b * Math.cos(f) * r.zwrot) + Math.sin(t / 160 + r.faza * 9) * .12, 0); przestaw(o); }
  if (t - lk > 120 || t < lk) { lk = t; odswiez(); widoczne(); }
}
const rysuj = dt => obraz?.klatka(dt, { sala: w_srodku, nr: w_srodku ? sale.indexOf(w_srodku) + 1 : 0, lot });
// za wolno? najpierw mniejsza rozdzielczość, potem niższy poziom. Gdy to nic nie daje, ekran sam ma 30 klatek na sekundę i jakość wraca.
function tempo(d, t) {
  if (!auto || t < kl_od || film?.droga || document.hidden || d > 1500) return; kl_t += d; if (++kl_n < 80 && kl_t < 4000) return; const sr = kl_t / kl_n; kl_n = kl_t = 0;
  if (proba && sr > 30 && sr < 36 && proba.sr < 36 && proba.sr - sr < 2) { obraz.skala = proba.skala; rozmiar(); auto = false; return; } if (sr < 23) { proba = null; return; }
  if (sr > 80 && obraz.J > 1) { proba = null; ustawJakosc(obraz.J - 1); } else if (obraz.skala > (obraz.J ? .62 : .7)) { proba = { sr, skala: obraz.skala }; obraz.skala *= .84; rozmiar(); } else if (obraz.J) { proba = null; ustawJakosc(obraz.J - 1); }
}
function klatka(t) {
  requestAnimationFrame(klatka); const dt = Math.max(0, Math.min(film?.droga ? .16 : .05, (t - t0) / 1000)), d = t - tp; t0 = tp = t; if (!gotowe) return; ruszaj(dt, t); if (!obraz) return; if (ZSE.stoj) return;
  if (pora.plynie && !pora.trwa) { pora.h += dt * .12; if (t - pora.t > 220) { pora.t = t; ustawPore(pora.h, true); } }
  rysuj(dt); tempo(d, t); if (sprawdzone < 3 && obraz.klatkaN === [12, 60, 240][sprawdzone]) { sprawdzone++; if (!obraz.sprawdz()) { console.warn('zły obraz na poziomie', obraz.J); auto = false; ustawJakosc(0); } }
}
// GitHub Pages każe przeglądarce trzymać pliki 10 minut. Gdy na serwerze jest nowsza wersja, strona odświeża się raz i nie łączy starych plików z nowymi.
async function nowsza() {
  if (location.protocol === 'file:' || window.ZSE_DANE) return false;
  const w = t => t.match(/zwiedzanie\.js\?v=(\w+)/)?.[1], n = w(await (await fetch(location.pathname, { cache: 'no-cache', signal: AbortSignal.timeout(5000) })).text());
  if (!n || (n === WERSJA && w([...document.scripts].map(q => q.src).join()) === n) || sessionStorage.zse === n) return false;
  sessionStorage.zse = n; location.reload(); return true;
}
async function laduj() {
  const D = window.ZSE_DANE || {}, V = window.ZSE_DANE ? {} : await fetch('model/wersja.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : {}).catch(() => ({})); adres = n => D[n] || 'model/' + n + (V[n] ? '?v=' + V[n][0] : '');
  const L = new GLTFLoader(), pas = v => $('pasek').style.width = v + '%', mb = v => Math.round(v / 1e6), post = e => { const c = V['zse.glb']?.[1] || e.total; if (!c) return; pas(80 * Math.min(1, e.loaded / c)); $('start').textContent = e.loaded < c ? `Wczytuję model… ${mb(e.loaded)} z ${mb(c)} MB` : 'Składam szkołę…'; };
  const [m, k, s, d] = await Promise.all([L.loadAsync(adres('zse.glb'), post), L.loadAsync(adres('kolizje.glb')), fetch(adres('sale.json')).then(r => { if (!r.ok) throw Error('sale.json ' + r.status); return r.json(); }), Obraz.dane(adres)]);
  sale = s; dane = d; wczytaj(m, d); k.scene.updateMatrixWorld(true); k.scene.traverse(o => { if (o.isMesh) bvh = new MeshBVH(o.geometry); }); lista(); idz(sale.find(q => q.id === PAR.get('sala')) || start()); odswiez(); kam.position.set(gracz.p.x, gracz.p.y + WYS, gracz.p.z); kam.rotation.set(0, gracz.yaw, 0); rozmiar();
  $('start').textContent = 'Zapalam światło…'; pas(88); if (PAR.has('godz')) pora.h = Math.min(24, Math.max(0, +PAR.get('godz') || 0)); await ustawJakosc(START); if (!PAR.has('sala')) tytul(); ustawPore(pora.h); gotowe = true; pas(100); $('start').disabled = false; $('start').textContent = PAR.has('sala') ? 'Wejdź' : 'Wejdź do szkoły'; for (const b of $('poryT').children) b.disabled = false; requestAnimationFrame(() => requestAnimationFrame(() => $('powitanie').classList.add('zywy')));
  window.ZSE = { gracz, idz, sale, R, kam, drzwi, ustawLot, krok, skok, stan: () => ({ lot, lata, ziemia: gracz.ziemia, film: film ? film.droga ? 'wejście' : 'tytuł' : '', czas: film?.t }), get obraz() { return obraz; }, odb: { zMoc: { get value() { return obraz?.U.uKO.value.z || 0; } } }, ustawPore, ustawJakosc, renderuj(n = 1, dt = 1 / 60) { for (let i = 0; i < n; i++) { t0 += dt * 1000; ruszaj(dt, t0); rysuj(dt); } } };
}
$('start').onclick = () => { $('powitanie').hidden = true; if (film && !spokoj) return wejscie(start()); if (film) { idz(start()); gracz.yaw = 1.5; } koniecFilmu(); if (obraz) obraz.nowa = 2; }; $('menu').onclick = pokazListe; $('lot').onclick = () => ustawLot(!lot); $('swiatlo').onclick = pokazPore; for (const [i, k] of [['skok', 'g'], ['dol', 'd']]) { const o = $(i); o.onpointerdown = e => { e.preventDefault(); o.setPointerCapture?.(e.pointerId); if (k === 'g') skok(); kl[k] = 1; }; o.onpointerup = o.onpointercancel = () => { kl[k] = 0; }; }
$('telefon').hidden = !dotyk; $('szukaj').oninput = e => lista(e.target.value); $('zamknij').onclick = pokazListe;
$('umowne').onchange = e => { ukryte[e.target.checked ? 'delete' : 'add']('umowne'); widoczne(); if (obraz) obraz.zmianaC = true; };
$('godz').oninput = e => { pora.plynie = $('plynie').checked = false; ustawPore(+e.target.value, true); }; $('godz').onchange = e => ustawPore(+e.target.value); for (const b of [...$('pory').children, ...$('poryT').children]) b.onclick = () => { pora.plynie = $('plynie').checked = false; ustawPore(+b.dataset.h); }; $('plynie').onchange = e => { pora.plynie = e.target.checked; if (!pora.plynie) ustawPore(pora.h); };
$('mokro').onchange = e => { pora.mokro = +e.target.checked; if (obraz) { obraz.mokro = pora.mokro; ustawPore(pora.h); } };
$('jakosc').onchange = e => { const v = e.target.value; auto = v === 'auto'; pamiec('zseJakosc', auto ? '' : v); ustawJakosc(auto ? wedlugKarty() : +v); };
mapa.onclick = () => { sk = sk === 5 ? 2.2 : 5; };
nowsza().catch(() => false).then(n => n || laduj()).catch(e => { console.error(e); blad(location.protocol === 'file:' ? 'Uruchom stronę przez serwer: python3 -m http.server, potem otwórz http://localhost:8000' : 'Odśwież stronę. Szczegóły: ' + e.message, 'Nie udało się wczytać modelu'); });
requestAnimationFrame(klatka);
