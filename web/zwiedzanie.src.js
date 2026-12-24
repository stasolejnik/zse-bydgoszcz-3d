// Zwiedzanie modelu ZSE w przeglądarce. Licencja: GPL-3.0-or-later.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { MeshBVH } from 'three-mesh-bvh';

const WERSJA = '@WERSJA@', brak = {}, $ = i => document.getElementById(i) || (brak[i] ||= document.createElement('button')), dotyk = matchMedia('(pointer: coarse)').matches;
const blad = (t, co = 'Nie udało się uruchomić') => { $('start').textContent = co; $('blad').textContent = t; };
let R; try { R = new THREE.WebGLRenderer({ canvas: $('widok'), antialias: true }); } catch (e) { blad('Ta przeglądarka nie włączyła grafiki 3D (WebGL). Włącz w jej ustawieniach przyspieszenie sprzętowe albo otwórz stronę w innej przeglądarce.'); throw e; }
R.domElement.addEventListener('webglcontextlost', () => { $('powitanie').hidden = false; $('hud').hidden = true; $('start').disabled = true; blad('Urządzeniu zabrakło pamięci na grafikę. Zamknij inne karty i odśwież stronę.', 'Obraz się zatrzymał'); });

const scena = new THREE.Scene(); scena.fog = new THREE.Fog('#d3e0ec', 140, 460);
{ // niebo: gradient i lekkie chmury policzone raz przy starcie, przy ziemi w kolorze mgły
  const W = 1024, H = 512, c = Object.assign(document.createElement('canvas'), { width: W, height: H }), x = c.getContext('2d'), im = x.createImageData(W, H), siat = [], hex = q => [1, 3, 5].map(i => parseInt(q.slice(i, i + 2), 16)), A = hex('#d3e0ec'), B = hex('#6f9fd2');
  let z = 7; const los = () => (z = (z * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 4096; i++) siat.push(los());
  const sz = (u, v, n) => { const i = Math.floor(u * n), j = Math.floor(v * n), a = u * n - i, b = v * n - j, f = q => q * q * (3 - 2 * q), g = (p, q) => siat[(((p % n) + n) % n) * 61 + q * 157 & 4095]; return (g(i, j) * (1 - f(a)) + g(i + 1, j) * f(a)) * (1 - f(b)) + (g(i, j + 1) * (1 - f(a)) + g(i + 1, j + 1) * f(a)) * f(b); };
  for (let j = 0; j < H; j++) { const e = Math.max(0, 1 - j / H * 2), g = Math.pow(e, .55); for (let i = 0; i < W; i++) { let q = 0; if (e > .02) { const u = i / W, v = .4 / (e + .16); for (let k = 0, a = .52, n = 6; k < 5; k++, a *= .5, n *= 2) q += a * sz(u, v, n); } const ch = Math.min(1, Math.max(0, (q - .5) * 3.2)) * Math.min(1, e * 5) * .72, o = (j * W + i) * 4; for (let k = 0; k < 3; k++) im.data[o + k] = (A[k] + (B[k] - A[k]) * g) * (1 - ch) + 250 * ch; im.data[o + 3] = 255; } }
  x.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.mapping = THREE.EquirectangularReflectionMapping; scena.background = t;
}
const kam = new THREE.PerspectiveCamera(72, 1, .06, 700); kam.rotation.order = 'YXZ';
scena.add(new THREE.HemisphereLight('#ffffff', '#b5aa9c', 2.5)); const sl = new THREE.DirectionalLight('#fff4e2', .9); sl.position.set(-.4, 1, .7); scena.add(sl);
const ostrosc = () => Math.min(devicePixelRatio, JAKOSC === 'min' ? .8 : dotyk ? 1.5 : 2); let skalaObrazu = 1, kl_n = 0, kl_t = 0; const JAKOSC = new URLSearchParams(location.search).get('jakosc');      // ?jakosc=max: zawsze pełna ostrość i odbicia, ?jakosc=min: dla słabych urządzeń
const rozmiar = () => { R.setPixelRatio(ostrosc() * skalaObrazu); R.setSize(innerWidth, innerHeight, false); kam.aspect = innerWidth / innerHeight; kam.updateProjectionMatrix(); }; addEventListener('resize', rozmiar); rozmiar();

let sale = [], bvh, gotowe = false, lot = false, lata = false, tu = null, w_srodku = null, warstwy = {};
const drzwi = [], ryby = [], gracz = { p: new THREE.Vector3(), vy: 0, yaw: 0, pitch: 0, ziemia: false }, WYS = 1.62, PROM = .24;
const pietro = g => ({ A0: 'Parter A', A1: 'I piętro A', A2: 'II piętro A', A3: 'III piętro A', Ak: 'Klatki schodowe', Bk: 'Klatki schodowe', B0: 'Piwnica B', B1: 'I półpiętro B', B2: 'II półpiętro B', B3: 'III półpiętro B', C0: 'TELE i łącznik (C)', D0: 'Dawna sala gimnastyczna i orkiestra (D)', G0: 'Hala sportowa – parter', G1: 'Hala sportowa – piętro', Gk: 'Hala sportowa – klatki schodowe', F0: 'Internat – niski parter', F1: 'Internat – stołówka', E0: 'Internat – dolny hol', E1: 'Internat – parter', Ek: 'Internat – schody' }[g] || g);
const WAR = { pomiar: 'zmierzone', zdjecia: 'odtworzone ze zdjęć', umowne: 'układ umowny, bez zdjęć' };
const opis = q => q.warstwa === 'umowne' && q.zrodla.some(z => z.startsWith('www:')) ? 'układ umowny, wyposażenie według zdjęć' : WAR[q.warstwa];

// odbicia w gładkich posadzkach: po wejściu do sali rysuje się z jej środka sześć małych widoków, a posadzka czyta je z poprawką na wymiary sali
const ODB = { zKostka: { value: null }, zSrodek: { value: new THREE.Vector3() }, zObrot: { value: new THREE.Vector2(1, 0) }, zMin: { value: new THREE.Vector3() }, zMax: { value: new THREE.Vector3() }, zMoc: { value: 0 } };
function polysk(q) {
  Object.assign(q.uniforms, ODB); q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 zPoz;').replace('#include <begin_vertex>', '#include <begin_vertex>\nzPoz = position;');
  q.fragmentShader = q.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 zPoz; uniform samplerCube zKostka; uniform vec3 zSrodek, zMin, zMax; uniform vec2 zObrot; uniform float zMoc;').replace('#include <envmap_fragment>', `
    if (zMoc > .004) { mat2 o = mat2(zObrot.x, zObrot.y, -zObrot.y, zObrot.x); vec3 p = zPoz; p.xz = o * p.xz;
      if (all(greaterThan(p, zMin - .06)) && all(lessThan(p, zMax + .06))) { vec3 v = normalize(zPoz - cameraPosition), r = vec3(v.x, abs(v.y) + 1e-4, v.z); r.xz = o * r.xz; vec3 f = max((zMax - p) / r, (zMin - p) / r); float d = min(min(f.x, f.y), f.z); vec3 c = zSrodek; c.xz = o * c.xz; vec3 k = p + r * d - c; k.xz = k.xz * o;
        outgoingLight = mix(outgoingLight, textureLod(zKostka, k, clamp(.6 + log2(1. + d * .4), .6, 3.6)).rgb, zMoc * (.045 + .72 * pow(1. - abs(v.y), 3.2))); } }`);
}
const lustro = { sala: null, faza: 9, kam: null };
function odbicia() {
  const q = w_srodku; if ((dotyk && JAKOSC !== 'max') || JAKOSC === 'min' || !gotowe) return; if (lot || skalaObrazu < 1 || !q) { ODB.zMoc.value = 0; if (!q) lustro.sala = null; return; }
  if (!lustro.kam) { const rt = new THREE.WebGLCubeRenderTarget(192, { type: THREE.HalfFloatType, minFilter: THREE.LinearMipmapLinearFilter }); lustro.rt = rt; lustro.kam = new THREE.CubeCamera(.06, 200, rt); lustro.kam.coordinateSystem = R.coordinateSystem; lustro.kam.updateCoordinateSystem(); ODB.zKostka.value = rt.texture; }
  if (q !== lustro.sala) {
    lustro.sala = q; lustro.faza = 0; ODB.zMoc.value = 0; let m = 0, c = 1, s = 0; q.obrys.forEach(([x, z], i) => { const [u, v] = q.obrys[(i + 1) % q.obrys.length], l = Math.hypot(u - x, v - z); if (l > m) { m = l; c = (u - x) / l; s = (v - z) / l; } });
    const X = q.obrys.map(([x, z]) => x * c + z * s), Z = q.obrys.map(([x, z]) => -x * s + z * c); ODB.zObrot.value.set(c, -s); ODB.zMin.value.set(Math.min(...X), q.y, Math.min(...Z)); ODB.zMax.value.set(Math.max(...X), q.y1, Math.max(...Z)); lustro.kam.position.set(q.start[0], (q.ys ?? q.y) + Math.min(1.4, (q.y1 - q.y) / 2), q.start[1]); lustro.kam.updateMatrixWorld(true); ODB.zSrodek.value.copy(lustro.kam.position);
  }
  if (lustro.faza < 6) { const rt = lustro.rt; rt.texture.generateMipmaps = lustro.faza === 5; ODB.zKostka.value = null; R.setRenderTarget(rt, lustro.faza); R.render(scena, lustro.kam.children[lustro.faza++]); R.setRenderTarget(null); ODB.zKostka.value = rt.texture; }
  else ODB.zMoc.value += (1 - ODB.zMoc.value) * .09;
}

function wczytaj(gltf, lm) {
  const kosze = new Map(), mat = new Map(); gltf.scene.updateMatrixWorld(true);
  const material = (m, arch) => {
    const k = m.uuid + arch; if (mat.has(k)) return mat.get(k); let n;
    if (m.map) m.map.anisotropy = 8;
    if (m.name.startsWith('szklo') || m.name === 'woda') { n = new THREE.MeshPhongMaterial({ color: m.color, transparent: m.transparent, opacity: m.opacity, side: m.side, shininess: 120, specular: '#8899aa', depthWrite: !m.transparent }); }
    else if (m.name === 'liscie') { n = new THREE.MeshLambertMaterial({ map: m.map, alphaTest: .4, alphaToCoverage: true, side: THREE.DoubleSide }); m.map.anisotropy = 2; n.onBeforeCompile = q => { q.fragmentShader = q.fragmentShader.replace('#include <normal_fragment_begin>', 'float faceDirection = 1.; vec3 normal = normalize( vNormal ); vec3 nonPerturbedNormal = normal;'); }; }
    else if (m.name === 'siatka') n = new THREE.MeshBasicMaterial({ map: m.map, transparent: true, side: THREE.DoubleSide, depthWrite: false });
    else if (m.name.startsWith('teren')) n = new THREE.MeshBasicMaterial({ map: m.map, lightMap: m.aoMap, lightMapIntensity: 1.15 * Math.PI, vertexColors: m.vertexColors });
    else if (m.name === 'firana' || m.name === 'siatka_okno') n = new THREE.MeshLambertMaterial({ color: m.color, transparent: true, opacity: m.opacity, side: THREE.DoubleSide, depthWrite: false });
    else if (arch) { n = new THREE.MeshBasicMaterial({ map: m.map, lightMap: lm, lightMapIntensity: 1.8 * Math.PI }); if (m.roughness < .5 && (!dotyk || JAKOSC === 'max')) n.onBeforeCompile = polysk; }
    else n = new THREE.MeshLambertMaterial({ map: m.map, emissive: m.emissive, emissiveMap: m.emissiveMap, side: m.side });
    mat.set(k, n); return n;
  };
  gltf.scene.traverse(o => {
    if (o.name.startsWith('drzwi|') || o.name.startsWith('ryba|')) return (o.name[0] === 'd' ? drzwi : ryby).push(o);
    if (!o.isMesh) return; let q = o, w = '', G = ''; for (; q; q = q.parent) { if (q.name.startsWith('drzwi|') || q.name.startsWith('ryba|')) return; if (q.userData.warstwa) { w = q.userData.warstwa; G = q.name.slice(0, -w.length - 1); } }
    const arch = !!o.geometry.attributes.uv1, e = o.matrixWorld.elements; if (G.startsWith('otoczenie')) G = 'x' + Math.floor((e[12] + 120) / 80) + Math.floor((e[14] + 60) / 60);
    const k = [o.material.uuid, arch, w, arch ? '' : G].join(), g = o.geometry.clone().applyMatrix4(o.matrixWorld);
    if (!kosze.has(k)) kosze.set(k, { m: material(o.material, arch), w, G: arch ? '' : G, l: [] }); kosze.get(k).l.push(g);
  });
  const zwolnij = function () { this.array = null; };       // po wysłaniu do karty graficznej kopia w pamięci jest zbędna
  for (const q of kosze.values()) { const { m, w, l } = q, geo = mergeGeometries(l), o = new THREE.Mesh(geo, m); q.l = null; geo.computeBoundingSphere(); for (const at of [...Object.values(geo.attributes), geo.index]) at?.onUpload(zwolnij); o.matrixAutoUpdate = false; o.renderOrder = m.transparent ? 2 : 0; (warstwy[w] ||= new THREE.Group()).add(o); if (q.G) meble.push({ o, G: q.G, s: geo.boundingSphere, d: q.G[0] === 'x' ? 1e9 : 70 }); }
  Object.values(warstwy).forEach(g => scena.add(g));
  const wsp = new Map();      // te same kształty rysowane razem
  for (const o of [...drzwi, ...ryby]) { let w = 'zdjecia'; for (let q = o; q; q = q.parent) if (q.userData.warstwa) { w = q.userData.warstwa; o.G = q.name.slice(0, -w.length - 1); } o.removeFromParent(); o.updateMatrixWorld(true); o.cz = []; for (const c of o.isMesh ? [o] : o.children) { const m = material(c.material, false), k = c.geometry.uuid + m.uuid + w; if (!wsp.has(k)) wsp.set(k, { g: c.geometry, m, w, l: [] }); wsp.get(k).l.push([o, c]); } }
  for (const q of wsp.values()) { const im = new THREE.InstancedMesh(q.g, q.m, q.l.length); im.frustumCulled = false; im.renderOrder = q.m.transparent ? 2 : 0; q.l.forEach(([o, c], i) => { im.setMatrixAt(i, c.matrixWorld); o.cz.push([im, i, c]); }); if (q.l.length === 1) { im.computeBoundingSphere(); im.boundingSphere.radius += 1.2; im.frustumCulled = true; meble.push({ o: im, G: q.l[0][0].G || '', s: im.boundingSphere, d: 45 }); } (warstwy[q.w] ||= new THREE.Group()).add(im); }
  for (const o of drzwi) { o.k0 = o.rotation.y; o.p0 = o.position.clone(); o.s = 0; o.sr = new THREE.Box3().setFromObject(o).getCenter(new THREE.Vector3()); }
  for (const o of ryby) o.p0 = o.position.clone();
}

// wyposażenie, którego na pewno nie widać: daleko albo na innym piętrze tego samego budynku (poza sąsiedztwem schodów)
const meble = []; let schody = null;
function widoczne() {
  const P = gracz.p, G = !lot && !lata && w_srodku ? w_srodku.grupa : '', b = /^[AB]\d$/.test(G) ? G : ''; schody ||= sale.filter(q => /^[AB]k$/.test(q.grupa));
  const pietro = b && !schody.some(q => q.obrys.some(([x, z]) => Math.hypot(x - P.x, z - P.z) < 7));
  for (const m of meble) m.o.visible = kam.position.distanceTo(m.s.center) - m.s.radius < m.d && !(pietro && m.G[0] === b[0] && m.G !== b && /\d$/.test(m.G));
}
const przestaw = o => { o.updateMatrixWorld(true); for (const [im, i, c] of o.cz) { im.setMatrixAt(i, c.matrixWorld); im.instanceMatrix.needsUpdate = true; } };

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
addEventListener('keydown', e => { if (e.target.tagName === 'INPUT' || !$('powitanie').hidden) return; if (e.target.tagName === 'BUTTON' && RUCH[e.code]) e.target.blur(); if (e.code === 'Space' && !e.repeat && gotowe) skok(); if (RUCH[e.code]) { kl[RUCH[e.code]] = 1; e.preventDefault(); } if (e.code === 'KeyM') pokazListe(); if (e.code === 'KeyF') ustawLot(!lot); });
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
function ustawLot(w) { if (lata) ustawLatanie(false); info(''); lot = w; $('lot').textContent = w ? 'Wróć do chodzenia' : 'Widok z lotu'; if (w) { gracz.p.set(118, 34, 46); gracz.yaw = .95; gracz.pitch = -.45; } else idz(sale.find(q => q.id === tu?.id) || start()); }
const start = () => sale.find(q => /hol główny/i.test(q.nazwa)) || sale[0];
function idz(q) { if (lata) { ustawLatanie(false); info(''); } lot = wSkoku = false; $('lot').textContent = 'Widok z lotu'; gracz.p.set(q.start[0], (q.ys ?? q.y) + .05, q.start[1]); gracz.vy = 0; gracz.pitch = 0; let naj = -1; for (let k = 0; k < 16; k++) { const t = k * Math.PI / 8; promien.origin.set(q.start[0], (q.ys ?? q.y) + 1.5, q.start[1]); promien.direction.set(-Math.sin(t), 0, -Math.cos(t)); const h = bvh.raycastFirst(promien, THREE.DoubleSide), d = h ? h.distance : 30; if (d > naj) { naj = d; gracz.yaw = t; } } $('lista').hidden = true; }

// --- patrzenie: mysz (blokada wskaźnika lub przeciąganie), dotyk
const W = $('widok'); let pal = null, jp = null;
const obroc = (dx, dy, k) => { gracz.yaw -= dx * k; gracz.pitch = THREE.MathUtils.clamp(gracz.pitch - dy * k, -1.5, 1.5); };
W.addEventListener('pointerdown', e => { if (!gotowe) return; $('lista').hidden = true; if (e.pointerType === 'mouse') { if (document.pointerLockElement !== W) W.requestPointerLock?.()?.catch?.(() => {}); pal = { id: e.pointerId, x: e.clientX, y: e.clientY }; } else if (e.clientX < innerWidth * .42 && !jp) { jp = { id: e.pointerId, x: e.clientX, y: e.clientY }; const j = $('joy'); j.style.left = e.clientX + 'px'; j.style.top = e.clientY + 'px'; j.hidden = false; } else pal = { id: e.pointerId, x: e.clientX, y: e.clientY }; });
addEventListener('pointermove', e => { if (document.pointerLockElement === W) return obroc(e.movementX, e.movementY, .0022); if (jp?.id === e.pointerId) { const dx = (e.clientX - jp.x) / 50, dy = (e.clientY - jp.y) / 50, l = Math.max(1, Math.hypot(dx, dy)); joy.x = dx / l; joy.y = dy / l; $('galka').style.transform = `translate(${joy.x * 32}px,${joy.y * 32}px)`; } else if (pal?.id === e.pointerId) { obroc(e.clientX - pal.x, e.clientY - pal.y, .0042); pal.x = e.clientX; pal.y = e.clientY; } });
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { if (jp?.id === e.pointerId) { jp = null; joy.x = joy.y = 0; $('joy').hidden = true; } if (pal?.id === e.pointerId) pal = null; });

// --- lista sal, mapa, opis
function pokazListe() { const l = $('lista'); l.hidden = !l.hidden; if (!l.hidden) { document.exitPointerLock?.(); if (!dotyk) $('szukaj').focus(); } }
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

let t0 = 0, lk = 0, tp = 0;
function klatka(t) {
  const dt = Math.min(.05, (t - t0) / 1000); t0 = t; if (gotowe) {
    krok(dt); kam.position.set(gracz.p.x, gracz.p.y + (lot ? 0 : WYS), gracz.p.z); kam.rotation.set(gracz.pitch, gracz.yaw, 0);
    for (const o of drzwi) { const r = o.userData, bl = !lot && Math.abs(o.sr.y - gracz.p.y - 1) < 1.3 && Math.hypot(o.sr.x - gracz.p.x, o.sr.z - gracz.p.z) < 1.9 && (r.obrot || r.przesun); const c = bl ? 1 : 0; if (o.s === c) continue; o.s += Math.sign(c - o.s) * Math.min(Math.abs(c - o.s), dt * 2.2); const e = o.s * o.s * (3 - 2 * o.s); if (r.obrot) o.rotation.y = o.k0 + r.obrot * Math.PI / 180 * e; else o.position.set(o.p0.x + r.przesun * e * Math.cos(o.k0), o.p0.y, o.p0.z - r.przesun * e * Math.sin(o.k0)); przestaw(o); }
    if (ryby.length && Math.hypot(ryby[0].p0.x - gracz.p.x, ryby[0].p0.z - gracz.p.z) < 30) for (const o of ryby) { const r = o.userData.ruch, f = (t / 1000 / r.okres + r.faza) * 2 * Math.PI * r.zwrot; o.position.set(o.p0.x + r.a * Math.cos(f), o.p0.y, o.p0.z + r.b * Math.sin(f)); o.rotation.set(0, Math.atan2(-r.a * Math.sin(f) * r.zwrot, r.b * Math.cos(f) * r.zwrot) + Math.sin(t / 160 + r.faza * 9) * .12, 0); przestaw(o); }
    if (t - lk > 120) { lk = t; odswiez(); widoczne(); }
  }
  // za wolno? zmniejsz rozdzielczość obrazu, zamiast gubić klatki
  if (gotowe && !JAKOSC && $('powitanie').hidden && !document.hidden) { const d = t - tp; if (d < 400) { kl_t += d; if (++kl_n === 90) { if (kl_t / 90 > 31 && ostrosc() * skalaObrazu > .8) { skalaObrazu *= .82; rozmiar(); } kl_n = kl_t = 0; } } } tp = t;
  odbicia(); R.render(scena, kam); requestAnimationFrame(klatka);
}
// GitHub Pages każe przeglądarce trzymać pliki 10 minut. Gdy na serwerze jest nowsza wersja, strona odświeża się raz i nie łączy starych plików z nowymi.
async function nowsza() {
  if (location.protocol === 'file:' || window.ZSE_DANE) return false;
  const w = t => t.match(/zwiedzanie\.js\?v=(\w+)/)?.[1], n = w(await (await fetch(location.pathname, { cache: 'no-cache', signal: AbortSignal.timeout(5000) })).text());
  if (!n || (n === WERSJA && w([...document.scripts].map(q => q.src).join()) === n) || sessionStorage.zse === n) return false;
  sessionStorage.zse = n; location.reload(); return true;
}
async function laduj() {
  const D = window.ZSE_DANE || {}, V = window.ZSE_DANE ? {} : await fetch('model/wersja.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : {}).catch(() => ({})), u = n => D[n] || 'model/' + n + (V[n] ? '?v=' + V[n][0] : '');
  const L = new GLTFLoader(), pas = v => $('pasek').style.width = v + '%', mb = v => Math.round(v / 1e6), post = e => { const c = V['zse.glb']?.[1] || e.total; if (!c) return; pas(90 * Math.min(1, e.loaded / c)); $('start').textContent = e.loaded < c ? `Wczytuję model… ${mb(e.loaded)} z ${mb(c)} MB` : 'Składam szkołę…'; };
  const [m, k, s, lm] = await Promise.all([L.loadAsync(u('zse.glb'), post), L.loadAsync(u('kolizje.glb')), fetch(u('sale.json')).then(r => { if (!r.ok) throw Error('sale.json ' + r.status); return r.json(); }), new THREE.TextureLoader().loadAsync(u('swiatlo.png'))]);
  lm.flipY = false; lm.colorSpace = THREE.SRGBColorSpace; lm.channel = 1; sale = s; wczytaj(m, lm); k.scene.updateMatrixWorld(true); k.scene.traverse(o => { if (o.isMesh) bvh = new MeshBVH(o.geometry); });
  lista(); idz(sale.find(q => q.id === new URLSearchParams(location.search).get('sala')) || start()); gotowe = true; pas(100); $('start').disabled = false; $('start').textContent = 'Wejdź do szkoły'; window.ZSE = { odb: ODB, gracz, idz, sale, R, drzwi, ustawLot, krok, skok, stan: () => ({ lot, lata, ziemia: gracz.ziemia }) };
}
$('start').onclick = () => { $('powitanie').hidden = true; $('hud').hidden = false; }; $('menu').onclick = pokazListe; $('lot').onclick = () => ustawLot(!lot); for (const [i, k] of [['skok', 'g'], ['dol', 'd']]) { const o = $(i); o.onpointerdown = e => { e.preventDefault(); o.setPointerCapture?.(e.pointerId); if (k === 'g') skok(); kl[k] = 1; }; o.onpointerup = o.onpointercancel = () => { kl[k] = 0; }; }
$('telefon').hidden = !dotyk; $('szukaj').oninput = e => lista(e.target.value); $('zamknij').onclick = pokazListe;
$('umowne').onchange = e => warstwy.umowne && (warstwy.umowne.visible = e.target.checked);
mapa.onclick = () => { sk = sk === 5 ? 2.2 : 5; };
nowsza().catch(() => false).then(n => n || laduj()).catch(e => { console.error(e); blad(location.protocol === 'file:' ? 'Uruchom stronę przez serwer: python3 -m http.server, potem otwórz http://localhost:8000' : 'Odśwież stronę. Szczegóły: ' + e.message, 'Nie udało się wczytać modelu'); });
requestAnimationFrame(klatka);
