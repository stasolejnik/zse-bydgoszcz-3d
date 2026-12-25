// Programy karty graficznej (GLSL ES 3.0). Jednostki: natężenie w tysiącach luksów, luminancja w tysiącach cd/m2.
// JAK = poziom jakości: 0 prosto na ekran, 1 obraz HDR bez efektów ekranowych, 2 wysoki, 3 najwyższy.

// balans bieli dobrany do wnętrza nie obejmuje miejsc dużo od niego jaśniejszych (niebo i dwór za oknem); uWBp: jasność wnętrza i udział
const EKSPOZYCJA = `uniform vec3 uEksp; uniform vec2 uWBp;
vec3 naEkran(vec3 k) { float d = log2(max(jasn(k), 1e-6)) - uWBp.x; return k * exp2(clamp(-d - 4., 0., 6.) * .35 * uWBp.y) * mix(uEksp, vec3(jasn(uEksp)), uWBp.y * smoothstep(1.2, 3.2, d)); }`;
export const WSPOLNE = /* glsl */`
precision highp float; precision highp int; precision highp sampler2D; precision highp sampler3D; precision highp samplerCube; precision highp sampler2DShadow;
const float PI = 3.14159265;
uniform vec3 uSl, uSlE; uniform float uCzas, uKlatka, uMaks; uniform vec2 uRoz;
float ign(vec2 p) { p += 5.588238 * uKlatka; return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
float los(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec2 los2(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
float szum(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(los(i), los(i + vec2(1, 0)), f.x), mix(los(i + vec2(0, 1)), los(i + vec2(1, 1)), f.x), f.y); }
float szum5(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a * szum(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.3; a *= .5; } return s; }
float jasn(vec3 c) { return dot(c, vec3(.2126, .7152, .0722)); }
float p5(float x) { x = clamp(x, 0., 1.); float q = x * x; return q * q * x; }
float azymut(vec3 d) { return abs(d.x) + abs(d.z) > 1e-6 ? atan(d.z, d.x) : 0.; }
vec3 jedn(vec3 v, vec3 z) { float l = dot(v, v); return l > 1e-26 ? v * inversesqrt(l) : z; }      // wektor jednostkowy; z: gdy v jest zerowy
vec3 pewny(vec3 k) { return any(equal(floatBitsToUint(k) & 0x7f800000u, uvec3(0x7f800000u))) ? vec3(0) : clamp(k, 0., uMaks); }      // bez NaN i nieskończoności: jedna taka wartość rozlałaby się po odbiciach i poświacie
vec2 okta(vec3 n) { n /= abs(n.x) + abs(n.y) + abs(n.z); vec2 e = n.z >= 0. ? n.xy : (1. - abs(n.yx)) * vec2(n.x >= 0. ? 1. : -1., n.y >= 0. ? 1. : -1.); return e * .5 + .5; }
vec3 zOkty(vec2 e) { e = e * 2. - 1.; vec3 n = vec3(e, 1. - abs(e.x) - abs(e.y)); float t = max(-n.z, 0.); n.xy += vec2(n.x >= 0. ? -t : t, n.y >= 0. ? -t : t); return normalize(n); }
`;

// ---------------------------------------------------------------- atmosfera (te same wzory co w narzedzia/zse/niebo.py)
export const ATMOSFERA = /* glsl */`
const float RZ = 6360., RA = 6460., MG = 1.6, BM = 3.996e-3 * MG, BME = 4.44e-3 * MG, E0 = 120.; const vec3 BR = vec3(5.802, 13.558, 33.1) * 1e-3, OZ = vec3(.650, 1.881, .085) * 1e-3;
void gestosc(float h, out vec3 sr, out float sm, out vec3 e) { float r = exp(-h / 8.), m = exp(-h / 1.2), o = max(0., 1. - abs(h - 25.) / 15.); sr = BR * r; sm = BM * m; e = sr + BME * m + OZ * o; }
float doGory(float r, float mu) { return -r * mu + sqrt(max(r * r * (mu * mu - 1.) + RA * RA, 0.)); }
bool wZiemie(float r, float mu) { return mu < 0. && r * r * (mu * mu - 1.) + RZ * RZ >= 0.; }
float doZiemi(float r, float mu) { return -r * mu - sqrt(max(r * r * (mu * mu - 1.) + RZ * RZ, 0.)); }
`;
export const PRZEPUSC_FS = /* glsl */`
in vec2 v; out vec4 wyj;
void main() { float q = v.x * 2. - 1., mu = sign(q) * q * q, r = RZ + v.y * v.y * 99.9; if (wZiemie(r, mu)) { wyj = vec4(0, 0, 0, 1); return; } float L = doGory(r, mu); vec3 s = vec3(0), a, e; float m; for (int i = 0; i < 40; i++) { float t = L * (float(i) + .5) / 40.; gestosc(max(sqrt(r * r + t * t + 2. * r * mu * t) - RZ, 0.), a, m, e); s += e * L / 40.; } wyj = vec4(exp(-s), 1); }
`;
export const PRZEPUSC = /* glsl */`
uniform sampler2D uPrz, uWiel;
vec3 przepusc(float r, float mu) { return textureLod(uPrz, vec2(.5 + .5 * sign(mu) * sqrt(abs(mu)), sqrt(clamp((r - RZ) / 99.9, 0., 1.))), 0.).rgb; }
vec3 wielokrotne(float h, float mu) { return textureLod(uWiel, vec2(clamp((mu + .35) / 1.35, 0., 1.) * (31. / 32.) + .5 / 32., sqrt(clamp(h / 99., 0., 1.)) * (31. / 32.) + .5 / 32.), 0.).rgb; }
`;
export const WIELOKROTNE_FS = /* glsl */`
in vec2 v; out vec4 wyj; uniform sampler2D uPrz;
vec3 przepusc(float r, float mu) { return textureLod(uPrz, vec2(.5 + .5 * sign(mu) * sqrt(abs(mu)), sqrt(clamp((r - RZ) / 99.9, 0., 1.))), 0.).rgb; }
void main() {
  vec2 q = clamp((v * 32. - .5) / 31., 0., 1.); float mus = q.x * 1.35 - .35, r = RZ + q.y * q.y * 99.; vec3 L2 = vec3(0), f = vec3(0), S = vec3(sqrt(max(1. - mus * mus, 0.)), mus, 0);
  for (int i = 0; i < 64; i++) {
    float ct = 1. - 2. * (float(i / 8) + .5) / 8., ph = 2. * PI * (float(i % 8) + .5) / 8., st = sqrt(1. - ct * ct); vec3 d = vec3(st * cos(ph), ct, st * sin(ph)), T = vec3(1), a, e; bool z = wZiemie(r, ct); float L = z ? doZiemi(r, ct) : doGory(r, ct), m, dt = L / 20.;
    for (int k = 0; k < 20; k++) { vec3 x = d * (L * (float(k) + .3) / 20.) + vec3(0, r, 0); float rr = length(x); gestosc(max(rr - RZ, 0.), a, m, e); vec3 s = a + m, w = (1. - exp(-e * dt)) / max(e, vec3(1e-9)); L2 += T * w * s * przepusc(rr, dot(x, S) / rr) / (4. * PI); f += T * w * s; T *= exp(-e * dt); }
    if (z) { float ms = dot(normalize(d * L + vec3(0, r, 0)), S); L2 += max(ms, 0.) * T * przepusc(RZ + .01, ms) * .3 / PI; }
  }
  wyj = vec4(L2 / 64. / (1. - f / 64.), 1);
}
`;
// kierunek <-> punkt mapy nieba; gęściej przy horyzoncie
export const NIEBO_UV = /* glsl */`
vec2 nieboUV(vec3 d) { float el = asin(clamp(d.y, -1., 1.)), t = sqrt(abs(el) / (PI * .5)); return vec2(azymut(d) / (2. * PI), el >= 0. ? .25 + .75 * t : .25 - .25 * t); }
vec3 zNieba(vec2 u) { float t = u.y >= .25 ? (u.y - .25) / .75 : (.25 - u.y) / .25, el = t * t * PI * .5 * (u.y >= .25 ? 1. : -1.), a = u.x * 2. * PI; return vec3(cos(el) * cos(a), sin(el), cos(el) * sin(a)); }
`;
export const SZUM3D_FS = /* glsl */`
in vec2 v; out vec4 wyj; uniform float uZ; const float N = 64.;
vec3 h3(vec3 p, float o) { p = mod(p, o); vec3 q = vec3(dot(p, vec3(127.1, 311.7, 74.7)), dot(p, vec3(269.5, 183.3, 246.1)), dot(p, vec3(113.5, 271.9, 124.6))); return fract(sin(q) * 43758.5453); }
float worley(vec3 p, float o) { p *= o; vec3 i = floor(p), f = p - i; float d = 9.; for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) { vec3 g = vec3(x, y, z), r = g + h3(i + g, o) - f; d = min(d, dot(r, r)); } return 1. - sqrt(min(d, 1.)); }
float perlin(vec3 p, float o) { p *= o; vec3 i = floor(p), f = p - i, u = f * f * f * (f * (f * 6. - 15.) + 10.); float s = 0.; for (int k = 0; k < 8; k++) { vec3 c = vec3(k & 1, (k >> 1) & 1, k >> 2), g = h3(i + c, o) * 2. - 1.; vec3 w = mix(1. - u, u, c); s += w.x * w.y * w.z * dot(g, f - c); } return s; }
void main() { vec3 p = vec3(v, uZ); float f = perlin(p, 4.) + .5 * perlin(p, 8.) + .25 * perlin(p, 16.); float w = worley(p, 4.) * .625 + worley(p, 8.) * .25 + worley(p, 16.) * .125; f = clamp(f * .8 + .5, 0., 1.); float pw = mix(1., f, .5) * .0 + clamp((f - (1. - w)) / max(w, .001) * .6 + w * .4, 0., 1.); wyj = vec4(pw, w, worley(p, 8.) * .625 + worley(p, 16.) * .25 + worley(p, 32.) * .125, f); }
`;
export const NIEBO_FS = /* glsl */`
in vec2 v; out vec4 wyj; uniform sampler3D uSz3; uniform float uChmury, uWiatr, uKroki; uniform vec3 uAmbN;
const float DOL = 1.5, GORA = 3.4;
float gestChm(vec3 p, float h, bool detal) {                             // h: 0 podstawa, 1 szczyt; p w km
  vec3 q = p + vec3(uWiatr, 0, uWiatr * .35); float zas = textureLod(uSz3, vec3(q.xz * .021, .37), 0.).a * .62 + textureLod(uSz3, vec3(q.xz * .058 + .4, .71), 0.).a * .38; zas = smoothstep(1. - uChmury, 1. - uChmury + .26, zas) * smoothstep(.992, .955, dot(normalize(p), uSl)); if (zas <= 0.) return 0.;
  float pr = smoothstep(0., .14, h) * smoothstep(1., .42 + .3 * zas, h), b = textureLod(uSz3, vec3(q.x, q.y * 1.15, q.z) * .19, 0.).r; float d = clamp((b * pr - (1. - zas * .92)) / max(zas * .92, .01), 0., 1.); if (d <= 0. || !detal) return d;
  float w = textureLod(uSz3, q.yxz * .83, 0.).b; return clamp((d - w * .34 * (1. - d)) / .8, 0., 1.);
}
float hg(float c, float g) { return (1. - g * g) / (4. * PI * pow(1. + g * g - 2. * g * c, 1.5)); }
void main() {
  vec3 D = zNieba(v), S = uSl; float r0 = RZ + .1; bool z = wZiemie(r0, D.y); float L = z ? doZiemi(r0, D.y) : doGory(r0, D.y), c = dot(D, S), pr = 3. / (16. * PI) * (1. + c * c), G = .8, pm = 3. / (8. * PI) * (1. - G * G) * (1. + c * c) / ((2. + G * G) * pow(1. + G * G - 2. * G * c, 1.5)); vec3 T = vec3(1), A = vec3(0), a, e; float m; const float n = 32.;
  if (z) L = min(L, 60.);
  for (float i = 0.; i < n; i++) { float t0 = i / n, t1 = (i + 1.) / n; t0 *= t0; t1 *= t1; float dt = L * (t1 - t0); vec3 x = D * (L * (t0 + t1) * .5) + vec3(0, r0, 0); float r = length(x), ms = dot(x, S) / r, h = clamp(r - RZ, 0., 99.9); gestosc(h, a, m, e); vec3 q = (a * pr + m * pm) * przepusc(r, ms) + (a + m) * wielokrotne(h, ms), w = (1. - exp(-e * dt)) / max(e, vec3(1e-9)); A += T * w * q; T *= exp(-e * dt); }
  A *= E0; vec3 kol = A; float prz = 1.;
  vec3 Eg = E0 * przepusc(RZ + 2., S.y), amb = uAmbN;                       // słońce na wysokości chmur i światło nieba
  if (D.y > .012) {
    float ta = (sqrt(r0 * D.y * r0 * D.y + 2. * r0 * DOL + DOL * DOL) - r0 * D.y), tb = (sqrt(r0 * D.y * r0 * D.y + 2. * r0 * GORA + GORA * GORA) - r0 * D.y);
    { // pierzaste, wysoko
      float tc = (sqrt(r0 * D.y * r0 * D.y + 2. * r0 * 8.5 + 72.) - r0 * D.y); vec2 q = (D * tc).xz * .035 + uWiatr * .012; float s = szum5(q * vec2(1.2, 3.4) + szum5(q * 1.7) * 1.6), k = smoothstep(.46, .86, s) * smoothstep(.02, .2, D.y) * .42 * smoothstep(.35, .62, szum(q * .8 + 3.)); vec3 W = Eg * (hg(c, .75) * 1.1 + .055) + amb * .30; kol = mix(kol, W * exp(-tc * .006) + A * (1. - exp(-tc * .006)), k);
      prz *= 1. - k * .6; }
    float kr = max(1., uKroki), dt = min(tb - ta, 9.) / kr, t = ta + dt * los(v * 917.3), Tc = 1.; vec3 C = vec3(0); float ph = mix(hg(c, .72), hg(c, -.18), .38);
    for (float i = 0.; i < kr; i++) {
      vec3 p = D * t; float h = (length(p + vec3(0, r0, 0)) - RZ - DOL) / (GORA - DOL), d = gestChm(p, h, true);
      if (d > .004) { float od = 0., k = .07; vec3 q = p; for (int j = 0; j < 5; j++) { q += S * k; float hh = (length(q + vec3(0, r0, 0)) - RZ - DOL) / (GORA - DOL); od += gestChm(q, hh, false) * k; k *= 1.75; } float sg = d * 26.; vec3 Ls = Eg * (exp(-od * 24.) * ph + exp(-od * 5.5) * .055 + exp(-od * 1.4) * .022) * (1. - .55 * exp(-sg * .3)) + amb * mix(.12, .30, clamp(h, 0., 1.)); float w = exp(-sg * dt); C += Tc * (1. - w) * Ls; Tc *= w; if (Tc < .01) break; }
      t += dt;
    }
    float wid = exp(-ta * .028) * smoothstep(.012, .07, D.y); kol = mix(kol, kol * Tc + C * wid + A * (1. - Tc) * (1. - wid), smoothstep(.012, .05, D.y)); prz *= mix(1., Tc, smoothstep(.012, .05, D.y));
  }
  if (D.y < 0.) { vec3 gr = vec3(.17, .185, .125) / PI * (amb * PI * .9 + Eg * .8 * max(S.y, 0.)); kol = mix(kol, gr, smoothstep(0., -.05, D.y) * .85); prz = 0.; }
  wyj = vec4(min(kol, vec3(900.)), prz);
}
`;

// ---------------------------------------------------------------- światło w punktach (wspólne dla materiałów)
export const SWIATLO_VS = /* glsl */`
uniform sampler3D uS0, uS1; uniform sampler2D uPok, uWys; uniform vec3 uSW;
float odtw(vec3 R, vec3 n) { float l = length(R), q = .5 + .5 * dot(n, R) / max(l, 1e-5); l = min(l, .98); float p = 1. + 2. * l, a = (1. - l) / (1. + l); return a + (1. - a) * (p + 1.) * pow(max(q, 0.), p); }
float grunt(vec2 xz) { return textureLod(uWys, vec2((xz.x + 120.) / 240., (xz.y + 60.) / 120.), 0.).r; }
void sonda(vec3 P, vec3 N, float id, out vec3 barwa, out vec3 kier) {
  int i = int(id + .5); vec4 A = texelFetch(uPok, ivec2(0, i), 0), B = texelFetch(uPok, ivec2(1, i), 0), C = texelFetch(uPok, ivec2(2, i), 0), D = texelFetch(uPok, ivec2(3, i), 0); vec3 q = P + N * .14, l = vec3(q.x * A.w + q.z * B.w, q.y, -q.x * B.w + q.z * A.w), u = (l - A.xyz) * B.xyz * D.xyz;
  if (i == 0) { float h = q.y - grunt(q.xz); u.y = (h < 1.8 ? (h - .5) / 1.3 : h < 4. ? 1. + (h - 1.8) / 2.2 : h < 8. ? 2. + (h - 4.) / 4. : h < 13. ? 3. + (h - 8.) / 5. : 4. + (h - 13.) / 7.) + .5; }
  u = (clamp(u, vec3(.5), D.xyz - .5) + C.xyz) / uSW; barwa = textureLod(uS0, u, 0.).rgb; kier = textureLod(uS1, u, 0.).rgb;
}
vec3 wiatr(vec3 p) { float h = clamp((p.y - grunt(p.xz)) * .16, 0., 1.), a = uCzas * 1.3 + p.x * .23 + p.z * .17; return vec3(sin(a) + .5 * sin(a * 2.3 + p.y), .35 * sin(a * 3.1 + p.x * 2.), cos(a * .83) + .5 * sin(a * 2.9 + p.z)) * h * .035 + vec3(sin(uCzas * 5.1 + p.x * 9. + p.y * 5.), 0, cos(uCzas * 4.7 + p.z * 9.)) * .0045 * min(h * 4., 1.); }
`;
export const CIEN = /* glsl */`
uniform mat4 uCM0, uCM1; uniform vec4 uCR0, uCR1;                          // uCR: metry na całą mapę (x, y), zakres głębi w metrach, tekseli na bok
#if JAK >= 2
uniform sampler2D uC0, uC1;
float cien1(vec3 P) { vec3 s = (uCM0 * vec4(P, 1)).xyz; if (all(lessThan(abs(s.xy - .5), vec2(.495)))) return step(s.z - .0009, textureLod(uC0, s.xy, 0.).r); s = (uCM1 * vec4(P, 1)).xyz; if (any(greaterThan(abs(s.xy - .5), vec2(.499)))) return 1.; return step(s.z - .0012, textureLod(uC1, s.xy, 0.).r); }
// s: miejsce w mapie cieni, g: nachylenie powierzchni widziane od słońca (xy) i zapas głębi na metr odsunięcia (z)
float miekki(sampler2D M, vec3 s, vec4 R, float j, float maks, vec3 g) {
  const int NB = JAK >= 3 ? 16 : 12, NP = JAK >= 3 ? 30 : 18; float tx = R.x / R.w, a = j * 2. * PI, h = fract(j * 5.618 + .31), d = 0., n = 0., q = 0., zn = 1e3, bm = .012 + tx * .9; vec2 k = 1. / R.xy;
  for (int i = 0; i < NB; i++) {                                            // średnia odległość zasłony; liczy się ta, która leży w stożku tarczy słońca
    float f = (float(i) + h) / float(NB), b = a + float(i) * 2.39996, r = maks * f * f + .35 * tx; vec2 o = vec2(cos(b), sin(b)) * r; float z = (s.z - textureLod(M, s.xy + o * k, 0.).r) * R.z + dot(g.xy, o) - g.z * r - bm;
    if (z > 0.) { q++; if (z > .03) zn = min(zn, z); if (z * .0105 + 1.6 * tx > r) { d += z; n++; } }
  }
  if (n < .5) return 1.; if (q > float(NB) - .5) return 0.; float p = clamp(min(d / n * .0105, zn * .04), 1.1 * tx, maks), w = 0.;      // zn: tuż za cienką przeszkodą (drzwi) szeroki krąg próbek sięgałby na jej oświetloną stronę
  for (int i = 0; i < NP; i++) { float r = sqrt((float(i) + h) / float(NP)) * p, b = a + float(i) * 2.39996; vec2 o = vec2(cos(b), sin(b)) * r; w += step((s.z - textureLod(M, s.xy + o * k, 0.).r) * R.z + dot(g.xy, o) - g.z * r, bm); }
  return w / float(NP);
}
vec3 nachylenie(mat4 C, vec4 R, vec3 N, float nl) {
#ifdef LISCIE
  return vec3(0, 0, min(sqrt(1. - nl * nl) / max(nl, .05), 1.5));           // liście mają normalne całej kępy, nie własne
#else
  vec2 g = vec2(dot(N, vec3(C[0][0], C[1][0], C[2][0])) * R.x, dot(N, vec3(C[0][1], C[1][1], C[2][1])) * R.y) / max(nl, .08); return vec3(g * min(1., 6. / max(length(g), 1e-4)), .12);
#endif
}
float cien(vec3 P, vec3 N, float j) {
  float nl = clamp(dot(N, uSl), 0., 1.), sk = sqrt(1. - nl * nl); vec3 Q = P + N * (uCR0.x / uCR0.w) * (1.2 + 2.6 * sk); vec3 s = (uCM0 * vec4(Q, 1)).xyz; float b = max(abs(s.x - .5), abs(s.y - .5));
  if (b < .47 + .025 * j) return miekki(uC0, s, uCR0, j, .22, nachylenie(uCM0, uCR0, N, nl));
  Q = P + N * (uCR1.x / uCR1.w) * (1. + 2. * sk); s = (uCM1 * vec4(Q, 1)).xyz; if (any(greaterThan(abs(s.xy - .5), vec2(.498)))) return 1.; return miekki(uC1, s, uCR1, j, .45, nachylenie(uCM1, uCR1, N, nl));
}
#else
uniform sampler2DShadow uC0, uC1;
float cien1(vec3 P) { vec3 s = (uCM1 * vec4(P, 1)).xyz; if (any(greaterThan(abs(s.xy - .5), vec2(.499)))) return 1.; return textureLod(uC1, vec3(s.xy, s.z - .0012), 0.); }
float cien(vec3 P, vec3 N, float j) {
  float nl = clamp(dot(N, uSl), 0., 1.), sk = sqrt(1. - nl * nl); vec3 s = (uCM0 * vec4(P + N * (uCR0.x / uCR0.w) * (1.2 + 2.4 * sk), 1)).xyz; float w = 0.;
  if (max(abs(s.x - .5), abs(s.y - .5)) < .49) { vec2 k = .9 / vec2(uCR0.w); s.z -= .02 / uCR0.z; for (int i = 0; i < 4; i++) w += textureLod(uC0, vec3(s.xy + (vec2(i & 1, i >> 1) * 2. - 1.) * k, s.z), 0.); return w * .25; }
  s = (uCM1 * vec4(P + N * (uCR1.x / uCR1.w) * (1. + 2. * sk), 1)).xyz; if (any(greaterThan(abs(s.xy - .5), vec2(.498)))) return 1.; vec2 k = .8 / vec2(uCR1.w); s.z -= .05 / uCR1.z; for (int i = 0; i < 4; i++) w += textureLod(uC1, vec3(s.xy + (vec2(i & 1, i >> 1) * 2. - 1.) * k, s.z), 0.); return w * .25;
}
#endif
`;
// liście: krycie kępy w punkcie; z daleka i na skraju kępy krawędź rozprasza się w czasie, a karty oglądane od kantu znikają
export const LISTOWIE = /* glsl */`
bool kora(vec2 u) { return u.y > .75 && u.x < .75; }
float listek(sampler2D m, float al, vec2 u, vec2 ux, vec2 uy, vec3 P, vec3 Px, vec3 Py, float luz) {      // > 0: widać; ux, uy, Px, Py: pochodne u i P na ekranie
  if (kora(u)) return 1.; vec2 r = vec2(textureSize(m, 0)), a = ux * r, b = uy * r; float lod = max(0., .5 * log2(max(max(dot(a, a), dot(b, b)), 1e-8)) - (JAK >= 2 ? 1.1 : 0.)); vec3 n = cross(Px, Py), v = cameraPosition - P; float k = abs(dot(n, v)) / max(length(n) * length(v), 1e-12), e = smoothstep(.03, .36, k); al *= 1. + min(lod, 4.) * .24;
#if JAK >= 2
  return min(al, e * 1.6) - mix(.42, .10 + .72 * ign(gl_FragCoord.xy), clamp(max(lod * .34, 1.15 - e), 0., 1.)) + luz;
#else
  return min(al, e * 2.4) - .42 + luz;
#endif
}
`;
export const TON = /* glsl */`
vec3 agx(vec3 c) {
  const mat3 A = mat3(.842479062, .0423282422, .0423756549, .0784335999, .878468636, .0784336, .0792237451, .0791661274, .879142973), B = mat3(1.19687900512, -.0528968517574, -.0529716355144, -.0980208811401, 1.15190312990, -.0980434501171, -.0990297440797, -.0989611768448, 1.15107367264);
  c = clamp((log2(max(A * c, vec3(1e-10))) + 12.47393) / 16.5, 0., 1.); vec3 x = c * c, y = x * x; c = 15.5 * y * x - 40.14 * y * c + 31.96 * y - 6.868 * x * c + .4298 * x + .1191 * c - .00232;
  float l = dot(c, vec3(.2126, .7152, .0722)); c = pow(max(c, 0.), vec3(1.30)); l = pow(max(l, 0.), 1.30); c = l + (c - l) * 1.16; return pow(max(B * c, 0.), vec3(2.2));
}
vec3 srgb(vec3 c) { return mix(c * 12.92, 1.055 * pow(max(c, 1e-6), vec3(1. / 2.4)) - .055, step(.0031308, c)); }
`;

// ---------------------------------------------------------------- materiały: jeden program z odmianami
export const MATERIAL_VS = /* glsl */`
#if defined(ARCH) || defined(TEREN)
in vec2 uv1; out vec2 vL;
#else
out vec3 vE; out vec3 vEt; flat out float vLa;      // vLa: rodzaj lampy, 8 = na zewnątrz
in vec4 aP;
#endif
#ifdef BARWA
in vec4 color; out vec3 vB;
#endif
#ifdef SLEPE
in vec4 aOk; flat out vec4 vOk;
#endif
invariant gl_Position; out vec3 vP, vN; out vec2 vU;
void main() {
  mat4 M = modelMatrix;
#ifdef USE_INSTANCING
  M = M * instanceMatrix;
#endif
  vec4 w = M * vec4(position, 1); vN = normalize(mat3(M) * normal); vU = uv;
#ifdef LISCIE
  w.xyz += wiatr(w.xyz);
#endif
  vP = w.xyz; gl_Position = projectionMatrix * (viewMatrix * w);
#if defined(ARCH) || defined(TEREN)
  vL = uv1;
#else
  float id = aP.x;
#ifdef USE_INSTANCING
  id = normal.z >= -.02 ? aP.x : aP.y;
#endif
  vec3 ba, ki; sonda(w.xyz, vN, id, ba, ki); vE = ba * odtw(ki, vN);
#if defined(OBUSTRONNE) || defined(MEBEL)
  vEt = ba * odtw(ki, -vN);
#else
  vEt = vec3(0);
#endif
#ifdef USE_INSTANCING
  vLa = id < .5 ? 8. : 0.;
#else
  vLa = aP.y < .5 && id < .5 ? 8. : aP.y;
#endif
#ifdef SZYBA
  // szyba: vE to światło po stronie patrzącego, vEt po drugiej, każde z siatki sali, która tam jest
#ifdef USE_INSTANCING
  float id2 = normal.z >= -.02 ? aP.y : aP.x;
#else
  float id2 = aP.y;
#endif
  bool tyl = dot(vN, cameraPosition - vP) < 0.; vec3 ns = tyl ? -vN : vN; float ia = tyl ? id2 : id, ib = tyl ? id : id2;
  sonda(vP, ns, ia, ba, ki); vE = ba * odtw(ki, ns); sonda(vP, -ns, ib, ba, ki); vEt = ba * odtw(ki, -ns); vLa = ia < .5 ? 8. : 0.;
#endif
#endif
#ifdef BARWA
  vB = color.rgb;
#endif
#ifdef SLEPE
  vOk = aOk;
#endif
}
`;
export const ODBICIA = /* glsl */`
uniform sampler2D uNiebo; uniform samplerCube uKostka; uniform vec3 uKS, uKA, uKB; uniform vec4 uKO; uniform float uNieboL;      // uKO: obrót sali (cos, sin), siła odbić sali, liczba poziomów kostki
vec3 tlo(vec3 d, float lod) {                                             // niebo z linią drzew i zabudowy, dla odbić
  vec3 n = textureLod(uNiebo, nieboUV(d), lod).rgb; float a = azymut(d), w = .09 + .07 * szum(vec2(a * 5., 1.)) + .05 * szum(vec2(a * 17., 4.)), k = smoothstep(w + .02 + lod * .02, w - .02 - lod * .02, d.y); vec3 las = textureLod(uNiebo, vec2(.5, .8), uNieboL).rgb * vec3(.10, .13, .07) + uSlE * vec3(.010, .012, .005) * (1. - dot(d.xz, uSl.xz)) * .5; return mix(n, las, k * step(-.4, d.y));
}
// odbicie z obrazu sali, z poprawką na jej wymiary; w = 1, gdy punkt leży w tej sali
vec4 zSali(vec3 P, vec3 R, float lod, float zapas) {
  if (uKO.z < .004) return vec4(0); mat2 o = mat2(uKO.x, -uKO.y, uKO.y, uKO.x); vec3 p = P, r = R; p.xz = o * p.xz; r.xz = o * r.xz; if (any(lessThan(p, uKA - zapas)) || any(greaterThan(p, uKB + zapas))) return vec4(0); p = clamp(p, uKA + .01, uKB - .01);
  r += vec3(1e-5); vec3 f = max((uKB - p) / r, (uKA - p) / r); float d = max(min(min(f.x, f.y), f.z), 0.); vec3 c = uKS; c.xz = o * c.xz; vec3 k = p + r * d - c; k.xz = k.xz * o; return vec4(textureLod(uKostka, k, lod).rgb, uKO.z);
}
`;
export const SSR = /* glsl */`
#if JAK >= 2
uniform sampler2D uGl, uPrzed; uniform mat4 uVPp; uniform mat4 uPr; uniform float uSSR;
// odbicie z obrazu poprzedniej klatki: marsz promienia po głębi ekranu
vec4 zEkranu(vec3 P, vec3 R, float r, float j, float zas) {
  if (uSSR < .5) return vec4(0); vec3 a = (viewMatrix * vec4(P, 1)).xyz, d = mat3(viewMatrix) * R; const int N = JAK >= 3 ? 34 : 20; float t0 = .02, t = 0., q = pow(zas / .06, 1. / float(N)), k = .06 * mix(1., q, j); vec2 uv = vec2(0); bool ok = false; float tr = 0.;
  if (d.z > 0.) zas = max(min(zas, (-a.z - .08) / d.z), .02);
  for (int i = 0; i < N; i++) {
    t = min(k, zas); vec3 p = a + d * t; vec4 c = uPr * vec4(p, 1); uv = c.xy / c.w * .5 + .5; if (any(lessThan(uv, vec2(0))) || any(greaterThan(uv, vec2(1)))) break; float z = textureLod(uGl, uv, 0.).r, dz = -p.z - z;
    if (dz > 0.) { if (dz < .12 + (t - tr) * 1.6) { float lo = tr, hi = t; for (int b = 0; b < 5; b++) { float m = (lo + hi) * .5; p = a + d * m; c = uPr * vec4(p, 1); uv = c.xy / c.w * .5 + .5; if (-p.z - textureLod(uGl, uv, 0.).r > 0.) hi = m; else lo = m; } t = hi; ok = true; } if (ok) break; }
    tr = t; if (t >= zas) break; k *= q;
  }
  if (!ok) return vec4(0); vec4 c = uVPp * vec4(P + R * t, 1); vec2 u = c.xy / c.w * .5 + .5; vec2 e = smoothstep(vec2(0), vec2(.08), u) * smoothstep(vec2(1), vec2(.92), u); float w = e.x * e.y * smoothstep(zas, zas * .6, t) * smoothstep(-.02, .1, -d.z + .12); return vec4(min(textureLod(uPrzed, u, clamp(log2(1. + r * r * t * 90.), 0., 6.)).rgb, vec3(200.)), w);
}
#endif
`;
export const TRAWNIK = /* glsl */`
vec3 trawnik(vec2 p, vec2 odc, float sucho) {                             // odc: odcień z ortofotomapy (czerwień, błękit)
  float a = szum(p * .11 + 3.), b = szum(p * .47 + 9.), c = szum(p * 2.1 + 5.), d = szum(p * 6.3); vec3 k = mix(vec3(.040, .070, .017), vec3(.082, .112, .031), clamp(a * .55 + b * .35 + c * .3 - .1, 0., 1.));
  k = mix(k, vec3(.165, .148, .070), clamp(smoothstep(.60, .92, b * .5 + c * .22 + a * .32 + d * .1) * .5 + sucho * (.35 + .5 * c), 0., .9)); k = mix(k, vec3(.034, .078, .022), smoothstep(.74, .80, szum(p * 1.1 + 40.)) * .55); return k * mix(vec3(1), vec3(odc.x, 1, odc.y), .7);
}
`;
export const MATERIAL_FS = /* glsl */`
layout(location = 0) out vec4 wyj; in vec3 vP, vN; in vec2 vU; uniform sampler2D map; uniform float uR, uRel, uMet, uWnetrze, uBar; uniform vec2 uLampy; uniform float uMokro; uniform vec4 uMat;
#if defined(ARCH) || defined(TEREN)
in vec2 vL; uniform sampler2D uLm; uniform vec2 uLmR;
#else
in vec3 vE, vEt; flat in float vLa;
#endif
#ifdef MEBEL
uniform sampler2D uMr, uEm;
#endif
#ifdef BARWA
in vec3 vB;
#endif
#if JAK >= 2
uniform sampler2D uAO;
#endif
#if JAK == 0
${EKSPOZYCJA}
#endif
#if defined(ARCH) || defined(TEREN)
vec3 zMapy(vec2 u) {
#if JAK >= 2
  vec2 p = u * uLmR - .5, i = floor(p), f = p - i, f2 = f * f, f3 = f2 * f, w0 = f2 - .5 * (f3 + f), w1 = 1.5 * f3 - 2.5 * f2 + 1., w3 = .5 * (f3 - f2), w2 = 1. - w0 - w1 - w3; // sklejki B: gładsze przejścia między tekselami
  w0 = (1. - f) * (1. - f) * (1. - f) / 6.; w1 = (4. - 6. * f2 + 3. * f3) / 6.; w3 = f3 / 6.; w2 = 1. - w0 - w1 - w3; vec2 g0 = w0 + w1, g1 = w2 + w3, h0 = (i - .5 + w1 / g0) / uLmR, h1 = (i + 1.5 + w3 / g1) / uLmR;
  return (textureLod(uLm, vec2(h0.x, h0.y), 0.).rgb * g0.x + textureLod(uLm, vec2(h1.x, h0.y), 0.).rgb * g1.x) * g0.y + (textureLod(uLm, vec2(h0.x, h1.y), 0.).rgb * g0.x + textureLod(uLm, vec2(h1.x, h1.y), 0.).rgb * g1.x) * g1.y;
#else
  return textureLod(uLm, u, 0.).rgb;
#endif
}
#endif
float ggx(float nh, float a) { a *= a; float d = nh * nh * (a - 1.) + 1.; return a / (PI * d * d); }
#if (defined(MEBEL) || defined(ARCH)) && JAK >= 1
uniform vec4 uStaw;                                                       // środek tafli oczka i jej zasięg
float zalamania(vec2 p, float t) { const mat3 m = mat3(-2, -1, 2, 3, -2, 1, 1, 2, 2); vec3 a = vec3(p, t) * m * .5, b = a * m * .4, c = b * m * .3; return pow(min(min(length(.5 - fract(a)), length(.5 - fract(b))), length(.5 - fract(c))), 7.) * 25.; }
#endif
vec2 polaczenie(float r, float nv) { vec4 q = r * vec4(-1., -.0275, -.572, .022) + vec4(1., .0425, 1.04, -.04); float a = min(q.x * q.x, exp2(-9.28 * nv)) * q.x + q.y; return vec2(-1.04, 1.04) * a + q.zw; }
void main() {
  vec2 dUx = dFdx(vU), dUy = dFdy(vU); vec3 dPx = dFdx(vP), dPy = dFdy(vP);      // pochodne tylko tutaj: po discard i w rozgałęzieniach są nieokreślone i na części kart dają NaN
  vec3 V = cameraPosition - vP; float od = max(length(V), 1e-4); V /= od; vec3 N = jedn(vN, V), Ng = N; float j = ign(gl_FragCoord.xy);
#if defined(LISCIE) && JAK >= 2
  vec4 T = texture(map, vU, -1.1);                                        // wygładzanie w czasie pozwala na ostrzejszy obraz liści
#else
  vec4 T = texture(map, vU);
#endif
#ifdef LISCIE
#if JAK == 1
  float kr = listek(map, T.a, vU, dUx, dUy, vP, dPx, dPy, 0.); kr = clamp(kr / max(fwidth(kr), .02) + .5, 0., 1.); if (kr < .06) discard;
#else
  if (listek(map, T.a, vU, dUx, dUy, vP, dPx, dPy, .01) <= 0.) discard;
#endif
#endif
  vec3 alb = T.rgb; float r = uR, met = uMet, kal = 0.; vec3 E;
#ifdef TRAWNIKT
  { vec3 sr = max(textureLod(map, vU, 12.).rgb, .01); alb = trawnik(vP.xz, vB.rb, uMat.z) * mix(vec3(1), pow(T.rgb / sr, vec3(1.5)), .85) * mix(.84, .70, uMat.w * smoothstep(12., 3., od)); }
#elif defined(BARWA)
  alb *= vB;
#endif
#ifdef MEBEL
  vec3 mr = texture(uMr, vU).rgb; r = clamp(mr.g, .06, 1.); met = mr.b; bool lak = vLa > 7. && abs(met - .2) < .03 && r < .4, tka = abs(met - .1) < .03 && r > .8; if (tka) met = 0.; if (met < .15 && r > .29 && !lak) r = max(r, .72);      // blaty i malowane meble są matowe
#if JAK >= 1
  if (vU.y < .75) {                                                       // drewno: słoje wzdłuż deski; w metrach, x wzdłuż, y w poprzek
    float ps = floor(vU.y * 10.6667); vec2 w = vec2(vU.x * 4., (vU.y * 10.6667 - ps) * .375); vec3 sr = textureLod(map, vec2(.5, (ps + .5) * .09375), 4.).rgb; w.y += .010 * szum(vec2(w.x * 1.3, w.y * 9. + ps)) + .003 * szum(vec2(w.x * 6., w.y * 30.)); float g = 1. / max(4. * length(abs(dUx) + abs(dUy)), 1e-5);
    w.y += .016 * szum(vec2(w.x * .45 + ps, w.y * 3.7)); float a = szum(vec2(w.x * .5, w.y * 21. + ps * 7.)) - .5, m = szum(vec2(w.x * .9 + 5., w.y * 74.)) - .5, b = szum(vec2(w.x * 2.2, w.y * 205.)) - .5, d = szum(vec2(w.x * 9., w.y * 620.)) - .5;      // od szerokich smug po pory
    float k = 1. + .13 * a + .24 * m * smoothstep(70., 170., g) + .24 * b * smoothstep(190., 420., g) + .20 * d * smoothstep(620., 1500., g); alb = pow(sr, vec3(mix(1.25, .8, clamp(k - .5, 0., 1.)))) * k; r = clamp(r - (k - 1.) * .12, .62, .9);
  } else
#endif
  if (vLa > 7. && abs(mr.g - .85) < .006 && alb.r > alb.b * 1.25) { vec2 h = vec2(dot(vP.xz, normalize(vec2(-vN.z, vN.x) + 1e-4)), vP.y); float k = .66 + .46 * szum(vec2(h.x * 95., h.y * 2.1)) + .24 * szum(vec2(h.x * 240., h.y * 7.)); k *= 1. - .45 * smoothstep(.80, .93, szum(vec2(h.x * 26., h.y * 9.))); alb *= mix(k, 1., smoothstep(7., 24., od)); }      // zwietrzałe deski płotu
  if (mr.g > .90 && vN.y > .9 && jasn(alb) < .05 && alb.b > alb.r) { vec2 q = vP.xz * mat2(.963, -.27, .27, .963); float k = mix(smoothstep(.2, .5, abs(fract(q.x * 45.) - .5) * 2.), .62, smoothstep(.18, .5, 45. * (abs(dot(dPx.xz, vec2(.963, -.27))) + abs(dot(dPy.xz, vec2(.963, -.27)))))); alb *= mix(.55, 1.5, k) * (.75 + .5 * szum(vP.xz * 260.)); }      // wycieraczki: rowki i włókna
#endif
#if JAK >= 2 && (defined(ARCH) || defined(TEREN))
  if (uRel > 0. && od < 22.) {                                            // drobny relief z jasności tekstury: fugi, deski, ziarno tynku
    float h0 = jasn(alb), hx = jasn(textureGrad(map, vU + dUx, dUx, dUy).rgb) - h0, hy = jasn(textureGrad(map, vU + dUy, dUx, dUy).rgb) - h0; vec3 a = cross(dPy, N), b = cross(N, dPx); float de = dot(dPx, a), k = uRel * smoothstep(22., 8., od); vec3 g = sign(de) * (hx * a + hy * b) * k; N = jedn(abs(de) * N - g, Ng);
    if (dot(N, V) < .02) N = Ng;
  }
#endif
#ifdef TEREN
  if (uMokro > .004) {                                                    // po deszczu: ciemniejsza nawierzchnia i kałuże w zagłębieniach
    float f = szum5(vP.xz * .33 + 11.), g = szum(vP.xz * 2.3); float wy = clamp(jasn(T.rgb) / max(jasn(textureLod(map, vU, 12.).rgb), .01) - 1., -.5, .5); kal = smoothstep(.602, .650, f + g * .045 - wy * .055) * uMat.x * uMokro * smoothstep(.93, .99, Ng.y); float m = uMokro * (.55 + .45 * smoothstep(.35, .55, f)) * uMat.y; alb *= mix(1., .52, max(m, kal)); r = mix(r, .64, m * uMat.x); r = mix(r, .025, kal);
    vec2 fa = vP.xz * 9.; N = normalize(mix(N, vec3((szum(fa + uCzas * .7) - .5) * .012, 1, (szum(fa.yx - uCzas * .6) - .5) * .012), kal));
  }
#endif
#if defined(ARCH) || defined(TEREN)
  E = zMapy(vL);
#ifdef ARCH
  E *= gl_FrontFacing ? 1. : .25;
#endif
#else
  E = vE;
#ifndef LISCIE
  if (!gl_FrontFacing) { N = -N; Ng = N;
#ifdef OBUSTRONNE
    E = vEt;
#endif
  }
#endif
#endif
#ifdef MEBEL
  E = mix(vec3(jasn(E)), E, vLa > 7. ? 1. : .66);                         // paleta pochodzi ze zdjęć, więc ma już w sobie barwę światła odbitego od ścian
  if (tka) E = E * .75 + vEt * mix(.18, .50, jasn(alb));                  // zasłony i żaluzje prześwitują
#else
  E = mix(vec3(jasn(E)), E, uBar);
#endif
  float ao = 1.;
#if JAK >= 2
  ao = textureLod(uAO, gl_FragCoord.xy / uRoz, 0.).r;
#endif
  vec3 aoK = max(vec3(ao), ((ao * (2.0404 * alb - .3324) - 4.7951 * alb + .6417) * ao + 2.7552 * alb + .6903) * ao); E *= aoK;
#if JAK >= 2 && defined(ARCH)
  if (r < .6 && Ng.y > .5) { float f = szum5(vP.xz * 2.6 + 7.); r *= .90 + .34 * f * f + .06 * szum(vP.xz * vec2(23., 5.)); }
#endif
#ifdef LISCIE
  bool ko = vU.y > .75 && vU.x < .5; alb = mix(vec3(jasn(alb)), alb, .88);
#if JAK >= 2
  if (!ko) { vec3 sr = textureLod(map, vU, 6.).rgb; alb = max(alb + (alb - sr * vB) * .45 * smoothstep(3., 12., od), alb * .35); vec2 ce = floor(vU * 46.); N = jedn(N + (vec3(los2(ce), los(ce.yx + 3.)) - .5) * 1.25 * smoothstep(4., 11., od) * smoothstep(75., 40., od), N); }      // z daleka każdy liść łapie światło trochę inaczej
  if (od < 45.) {
    vec2 dx = dUx * 1.6, dy = dUy * 1.6; float h0 = jasn(T.rgb), hx = jasn(textureGrad(map, vU + dx, dx, dy).rgb) - h0, hy = jasn(textureGrad(map, vU + dy, dx, dy).rgb) - h0; vec3 px = dPx * 1.6, py = dPy * 1.6, a = cross(py, N), b = cross(N, px); float de = dot(px, a), k = (ko ? .02 : .07) * smoothstep(45., 18., od); vec3 g = sign(de) * (hx * a + hy * b) * k; float lg = length(g), ld = abs(de) * 1.1; if (lg > ld) g *= ld / lg; N = jedn(abs(de) * N - g, N);
  }
#endif
#endif
  float nl = dot(N, uSl), ng = dot(Ng, uSl), c = 0.; vec3 kol, S = uSlE * mix(1., .62, uWnetrze);
#if defined(LISCIE)
  float pr = max(dot(-V, uSl), 0.); c = jasn(uSlE) > 0. ? cien(vP, Ng * sign(ng) * .6, j) : 0.;
  if (ko) kol = alb / PI * (E + S * c * max(nl, 0.));                      // kora
  else {                                                                  // liście stoją pod różnymi kątami: część światła odbijają, część przepuszczają
    float gle = mix(1., vB.g, .45); alb /= mix(1., max(vB.g, .2), .35); vec3 prz = alb * vec3(1.18, 1.10, .42) * (.75 + .5 * T.g); E = mix(E, (vE + vEt) * .5, .35) * gle;
    kol = alb / PI * E * 1.06 + S * c / PI * (alb * (.20 + .62 * max(nl, 0.)) + prz * (.17 + .42 * max(-nl, 0.) + 1.15 * pow(pr, 7.)) * gle);
    vec3 H = jedn(V + uSl, V), Nl = jedn(N + (vec3(los2(floor(vU * 190.)), los(floor(vU.yx * 190.))) - .5) * 1.1, N); float sk = max(1. - abs(dot(N, V)), 0.); kol += S * c * max(dot(Nl, uSl), 0.) * ggx(max(dot(Nl, H), 0.), .22) * .010 + E / PI * .035 * sk * sk * sk;
  }
#elif defined(TKANINA)
  float kry = clamp(T.a * uMat.a, 0., .97), skos = 1. / max(abs(dot(N, V)), .16); c = jasn(uSlE) > 0. ? cien(vP + uSl * .06, Ng * sign(ng), j) : 0.; alb = uMat.rgb;      // im bardziej z ukosa, tym więcej nitek po drodze
  kol = alb / PI * (E * .58 + (gl_FrontFacing ? vEt : vE) * .42) + S * c * alb / PI * (max(nl, 0.) * .52 + max(-nl, 0.) * mix(.46, .26, kry)) * (1. + pow(max(dot(-V, uSl), 0.), 8.) * 2.5); wyj.a = 1. - pow(1. - kry, skos);
#else
#ifdef MEBEL
  if (tka) c = jasn(uSlE) > 0. ? cien(vP + uSl * .1, vec3(0), j) : 0.; else   // zasłona: własne fałdy jej nie zacieniają
#endif
  if (ng > 0. && nl > 0. && jasn(uSlE) > 0.) c = cien(vP, Ng, j) * smoothstep(0., .05, ng);
  float nv = max(dot(N, V), .02); vec3 F0 = mix(vec3(.04), alb, met), dif = alb * (1. - met);
#ifdef TRAWNIKT
  { float pp = max(dot(-V, uSl), 0.); kol = dif / PI * E + S * c * dif / PI * (max(nl, 0.) * (.72 + .5 * (1. - nv) * (1. - nv)) + .10 + .75 * pow(pp, 4.)); }
#else
  kol = dif / PI * (E + S * max(nl, 0.) * c);
#ifdef MEBEL
  if (tka) kol += dif / PI * S * c * max(-nl, 0.) * mix(.20, .42, jasn(alb));  // słońce prześwitujące przez tkaninę
#endif
#endif
  if (c > 0. && nl > 0.) { vec3 H = jedn(V + uSl, N); float a = max(r * r, .012), nh = max(dot(N, H), 0.), vh = max(dot(V, H), 0.), k = a * .5, vis = .25 / ((nl * (1. - k) + k) * (nv * (1. - k) + k)); vec3 F = F0 + (1. - F0) * p5(1. - vh); kol += min(S * nl * c * ggx(nh, a) * vis * F, vec3(400.)); }
#ifdef MEBEL
  { vec3 em = texture(uEm, vU).rgb; float s = jasn(em); if (s > .002) kol = vLa > .5 && vLa < 7. ? kol * .3 + em * vec3(1., .94, .85) * (vLa < 1.5 ? uLampy.x : uLampy.y) * 5.5 : kol + em * .42; }
#endif
#if JAK >= 1
#ifdef MEBEL
  const float PR = .3;                                                    // meble: odbijają tylko szkło, lustra, emalia i metal
#else
  const float PR = .62;
#endif
  if (r < PR || met > .3) {                                              // odbicia: ekran, potem obraz sali, na końcu niebo albo średnie światło otoczenia
    vec2 ab = polaczenie(r, nv); vec3 sp = F0 * ab.x + ab.y; vec3 R = reflect(-V, N); if (dot(R, Ng) < 0.) R = jedn(R - 1.02 * dot(R, Ng) * Ng, Ng);
    vec3 od0 = E / PI; vec4 q = zSali(vP, R, clamp(r * uKO.w * 1.25, 0., uKO.w), .3);
#ifdef MEBEL
    if (vLa > 7.) { od0 = tlo(R, r * uNieboL) * clamp(jasn(E) / max(jasn(textureLod(uNiebo, vec2(.5, .9), uNieboL).rgb) * PI * .55, 1e-4), 0., 1.); q.a = 0.; }
#endif
#ifdef TEREN
    od0 = tlo(R, r * uNieboL) * smoothstep(0., .5, jasn(E) / max(jasn(textureLod(uNiebo, vec2(.5, .9), uNieboL).rgb) * PI * .8, 1e-4)); q.a = 0.;
#endif
    od0 = mix(od0, q.rgb, q.a);
#if JAK >= 2
    if (r < .34) { vec4 e = zEkranu(vP + Ng * .004, R, r, j, uWnetrze > .5 ? 16. : 45.); od0 = mix(od0, e.rgb, e.a * smoothstep(.34, .24, r)); }
#endif
    kol += od0 * sp * mix(1., ao, .7);
  }
#ifdef MEBEL
  if (lak) {
    vec3 R = reflect(-V, N), o1 = tlo(R, 0.) * smoothstep(0., .4, jasn(E) / max(jasn(textureLod(uNiebo, vec2(.5, .9), uNieboL).rgb) * PI * .6, 1e-4)); float F = .045 + .955 * p5(1. - nv); if (R.y < 0.) o1 = mix(o1, E / PI * .25, smoothstep(0., -.15, R.y));
#if JAK >= 2
    { vec4 e = zEkranu(vP + Ng * .01, R, .04, j, 40.); o1 = mix(o1, e.rgb, e.a); }
#endif
    kol = kol * (1. - F) + o1 * F; vec3 H = jedn(V + uSl, N); kol += min(S * max(nl, 0.) * c * ggx(max(dot(N, H), 0.), .05) * F * .25, vec3(300.));
  }
#endif
#endif
#endif
#if (defined(MEBEL) || defined(ARCH)) && JAK >= 1
  if (uStaw.w > 0.) {                                                     // światło załamane na falach: wyraźne na dnie, ledwie widoczne na ścianach i suficie nad wodą
    vec3 q = vP - uStaw.xyz; float l = length(q.xz); if (l < 3.2) { float k = zalamania(vP.xz * 1.7 + q.y * vec2(.4, .7), uCzas * .35); if (q.y < 0. && l < uStaw.w) kol = kol * mix(vec3(1), vec3(.70, .86, .74), smoothstep(0., -.35, q.y)) * (.75 + 1.9 * k); else if (q.y > .1) kol += dif / PI * E * k * .22 * smoothstep(3.2, .8, l + max(q.y - 1., 0.) * .25); }
  }
#endif
#if JAK == 0
  kol = srgb(agx(naEkran(kol)));
#endif
#ifdef TKANINA
  wyj = vec4(pewny(kol) * wyj.a, wyj.a);
#elif defined(LISCIE) && JAK == 1
  wyj = vec4(pewny(kol), kr);
#else
  wyj = vec4(pewny(kol), 1);
#endif
}
`;
// okna, za którymi nie ma wnętrza w modelu: pozorny pokój z firanką, zasłonami i lampą, a na wierzchu odbicie w szybie
export const OKNO_FS = /* glsl */`
layout(location = 0) out vec4 wyj; in vec3 vP, vN; in vec2 vU; in vec3 vE, vEt; flat in float vLa; flat in vec4 vOk; uniform float uOkna; uniform vec2 uLampy;      // vU: metry od środka i od dołu szyby, vOk: pół szerokości, wysokość, dwie liczby losowe; uOkna: ile okien świeci
#if JAK == 0
${EKSPOZYCJA}
#endif
float ggx(float nh, float a) { a *= a; float d = nh * nh * (a - 1.) + 1.; return a / (PI * d * d); }
void main() {
  vec3 V = normalize(cameraPosition - vP), N = normalize(vN); float j = ign(gl_FragCoord.xy); if (dot(N, V) < 0.) { wyj = vec4(vEt * .1, 1); return; }
  vec3 T = normalize(cross(vec3(0, 1, 0), N)), D = -vec3(dot(V, T), V.y, -dot(V, N)), P = vec3(vU, 0), E = vE, S = uSlE; D.z = max(D.z, 1e-4); float W = vOk.x, H = vOk.y, c = jasn(uSlE) > 0. && dot(N, uSl) > 0. ? cien(vP + N * .06, N, j) : 0.; vec4 q = fract(vOk.zwzw * vec4(7.31, 5.17, 13.7, 11.9) + vec4(0, .37, .61, .13));
  vec3 a = vec3(-W - .35 - 1.1 * q.x, -.95, 0), b = vec3(W + .35 + 1.1 * q.y, H + .30, 3.6 + 1.6 * q.z), t3 = max((a - P) / D, (b - P) / D); float t = min(t3.x, min(t3.y, t3.z)); vec3 h = P + D * t, n = t == t3.z ? vec3(0, 0, -1) : t == t3.y ? vec3(0, -sign(D.y), 0) : vec3(-sign(D.x), 0, 0);
  vec3 sc = mix(mix(vec3(.72, .66, .50), vec3(.62, .68, .60), step(.4, q.w)), vec3(.70, .60, .55), step(.75, q.w)), k = n.y < -.5 ? vec3(.80) : n.y > .5 ? vec3(.30, .20, .12) : mix(sc, vec3(.80), smoothstep(H - .25, H - .2, h.y));       // pokój: ściany, sufit, podłoga
  if (n.z < -.5) { float x = h.x - mix(a.x + .8, b.x - .8, q.x); if (abs(x) < .45 && h.y < 1.12) k = vec3(.42, .25, .14) * (abs(x) > .40 ? 1.3 : 1.); else if (abs(x + (q.x > .5 ? 1.7 : -1.7)) < .8 && h.y < .95) k = vec3(.46, .32, .19); }
  else if (abs(n.x) > .5 && h.z > 1.1 + q.y && h.z < 3. + q.y && h.y < .9 + .3 * q.w) k = vec3(.50, .35, .20) * (.8 + .2 * step(.03, abs(fract(h.z * 1.6) - .5)));
  float pali = step(vOk.w, uOkna) * uLampy.y, oj = .030 + .17 * exp(-h.z * .62) * (n.y < -.5 ? .55 : n.y > .5 ? 1.5 : 1.); vec3 lz = vec3(0, b.y - .12, b.z * .5) - h; float l2 = dot(lz, lz), cl = max(dot(n, lz) / sqrt(l2), 0.); vec3 bl = mix(vec3(1., .70, .42), vec3(1., .90, .78), step(.45, q.y)); vec3 w = k / PI * (E * oj + bl * pali * (.16 * cl * 3. / (l2 + .5) + .055));
  if (c > 0.) { vec3 L = vec3(dot(uSl, T), uSl.y, dot(uSl, N)); vec2 o = (h + L * (h.z / L.z)).xy; float sl = max(dot(n, vec3(L.xy, -L.z)), 0.) * step(abs(o.x), W) * step(0., o.y) * step(o.y, H) * smoothstep(.02, .05, abs(o.x)); w += k / PI * S * c * sl * .62; }
  if (n.y < -.5) { float r = length(h.xz - vec2(0, b.z * .5)); w += bl * pali * 1.5 * smoothstep(.24, .20, r); }
  vec3 f = P + D * (.13 / D.z); float ro = q.z < .16 ? H * (.35 + .5 * q.w) : 0.;                                                            // rolety, firanki, zasłony
  { float zw = W * (.26 + .26 * q.y), fal = f.x * (24. + 10. * q.x) + 2.5 * szum(vec2(f.x * 6., vOk.z * 50.)), g = .5 + .5 * sin(fal); vec3 E2 = E * .34 + S * c * .30 * max(dot(N, uSl), 0.), L2 = bl * pali * .11;
    if (ro > 0. && f.y > H - ro) { w = vec3(.74, .69, .56) / PI * (E2 + L2 * .8); }
    else { if (q.w < .72 && abs(f.x) < W + .3) { float kr = clamp((.50 + .24 * g) * (.8 + .4 * szum(f.xy * vec2(60., 60.))), 0., .92); w = mix(w, vec3(.86, .86, .83) / PI * (E2 * (.75 + .4 * g) + L2 * 1.5), kr); }
      if (q.x > .42 && abs(f.x) > W - zw) { float g2 = .5 + .5 * sin(f.x * 46. + vOk.w * 40.); vec3 kz = q.z < .4 ? vec3(.50, .40, .26) : q.z < .6 ? vec3(.36, .12, .12) : q.z < .8 ? vec3(.20, .28, .40) : vec3(.28, .36, .20); w = kz / PI * (E2 * (.55 + .6 * g2) + L2 * (.5 + .5 * g2)); } } }
  vec3 Ng = N; N = normalize(N + T * (vOk.z - .5) * .016 + vec3(0, (vOk.w - .5) * .012, 0) + (vec3(szum(vP.xy * 2.3), szum(vP.yz * 2.3), szum(vP.zx * 2.3)) - .5) * .010);
  float nv = max(dot(N, V), 1e-3), F = min(1., (.02 + .98 * p5(1. - nv)) * 1.9 + .045); vec3 R = reflect(-V, N), od = tlo(R, .6);
#if JAK >= 2
  { vec4 e = zEkranu(vP + Ng * .03, R, .06, j, 40.); od = mix(od, e.rgb, e.a); }
#endif
  vec3 Hh = jedn(V + uSl, N), kol = w * .80 * (1. - F) + od * F + min(S * c * max(dot(N, uSl), 0.) * ggx(max(dot(N, Hh), 0.), .035) * .08, vec3(260.));
#if JAK == 0
  kol = srgb(agx(naEkran(kol)));
#endif
  wyj = vec4(pewny(kol), 1);
}
`;
// szyby, woda i siatka ogrodzeń: przezroczyste, kolor już pomnożony przez krycie
export const SZKLO_FS = /* glsl */`
layout(location = 0) out vec4 wyj; in vec3 vP, vN; in vec2 vU; in vec3 vE, vEt; flat in float vLa; uniform float uWnetrze; uniform vec4 uMat;
#ifdef SIATKA
uniform sampler2D map;
#endif
#if JAK == 0
${EKSPOZYCJA}
#endif
float ggx(float nh, float a) { a *= a; float d = nh * nh * (a - 1.) + 1.; return a / (PI * d * d); }
void main() {
  vec3 V = normalize(cameraPosition - vP), N = normalize(vN); float j = ign(gl_FragCoord.xy); if (dot(N, V) < 0.) N = -N; vec3 kol = vec3(0); float a = 0.;
#ifdef SIATKA
  vec4 T = texture(map, vU); a = T.a; kol = T.rgb * (vE / PI + uSlE / PI * .35 * cien(vP, vec3(0, 1, 0), j)) * a;
#else
  float nv = max(dot(N, V), 1e-3);
#ifdef WODA
  { vec2 p = vP.xz * 7.; float t = uCzas * .55; vec2 g = vec2(szum(p + t) - szum(p + vec2(.35, 0) + t), szum(p.yx - t * 1.2) - szum(p.yx + vec2(.35, 0) - t * 1.2)) + .5 * vec2(szum(p * 2.7 - t) - szum(p * 2.7 + vec2(.35, 0) - t), szum(p.yx * 2.9 + t) - szum(p.yx * 2.9 + vec2(.35, 0) + t)); N = normalize(N + vec3(g.x, 0, g.y) * .11); nv = max(dot(N, V), 1e-3); }
#endif
  float F = .02 + .98 * p5(1. - nv); vec3 R = reflect(-V, N);
#ifndef WODA
  F = min(1., F * 1.9 + .035); N = normalize(N + (vec3(szum(vP.xy * 3.), szum(vP.yz * 3.), szum(vP.zx * 3.)) - .5) * .006); R = reflect(-V, N);
#endif
  float c = jasn(uSlE) > 0. && dot(N, uSl) > 0. ? cien(vP + N * .05, N, j) : 0.; vec4 q = zSali(vP + R * .08, R, 1., .75); vec3 H = jedn(V + uSl, N);
#ifdef WODA
  vec3 od = mix(vE / PI, q.rgb, q.a);                                     // oczko leży pod dachem: odbija salę, nie niebo
#else
  vec3 od = vLa > 7. ? tlo(R, 1.2) : mix(vE / PI, q.rgb, q.a * uWnetrze);      // od środka odbija salę, z zewnątrz niebo
#endif
#if JAK >= 2
  { vec4 e = zEkranu(vP + N * .02, R, .06, j, 40.); od = mix(od, e.rgb, e.a); }
#endif
  kol = od * F + min(uSlE * c * max(dot(N, uSl), 0.) * ggx(max(dot(N, H), 0.), .035) * .08, vec3(260.)); a = F;
#ifdef WODA
  float glb = .10 + .30 * (1. - nv); kol += vec3(.020, .040, .026) * (vE + uSlE * c * .4) / PI * glb; a = clamp(F + glb, 0., 1.);
#else
  float brud = .012 + .03 * smoothstep(.45, .8, szum5(vP.xy * 1.7 + vP.zz * 1.3)); kol += brud * (vE * .5 + vEt * .5 + uSlE * .4 * c) / PI; a = clamp(F + brud + uMat.a, 0., 1.);
#endif
#endif
#if JAK == 0
  kol = srgb(agx(naEkran(kol / max(a, .001)))) * a;
#endif
  wyj = vec4(pewny(kol), a);
}
`;
// głębia i normalne przed właściwym obrazem; ten sam program rysuje mapy cieni
export const GLEBIA_VS = /* glsl */`
invariant gl_Position; out vec2 vU; out vec3 vN; out vec3 vP;
void main() {
  mat4 M = modelMatrix;
#ifdef USE_INSTANCING
  M = M * instanceMatrix;
#endif
  vec4 w = M * vec4(position, 1); vN = normalize(mat3(M) * normal); vU = uv;
#if defined(LISCIE) && !defined(CIENIE)
  w.xyz += wiatr(w.xyz);
#endif
  vP = w.xyz; gl_Position = projectionMatrix * (viewMatrix * w);
}
`;
export const GLEBIA_FS = /* glsl */`
in vec2 vU; in vec3 vN, vP; layout(location = 0) out vec4 wyj; uniform sampler2D map;
void main() {
#ifdef LISCIE
#ifdef CIENIE
  if (texture(map, vU).a < .40) discard;
#else
  float al = texture(map, vU, -1.1).a;
  if (listek(map, al, vU, dFdx(vU), dFdy(vU), vP, dFdx(vP), dFdy(vP), 0.) <= 0.) discard;
#endif
#endif
#ifdef TKANINA
  if (los(floor(gl_FragCoord.xy)) > texture(map, vU).a * 1.15) discard;
#endif
#ifdef SIATKA
  if (texture(map, vU).a < .35) discard;
#endif
#ifndef CIENIE
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; wyj = vec4(okta(n), 0, 1);
#else
  wyj = vec4(1);
#endif
}
`;

// ---------------------------------------------------------------- przebiegi na cały ekran
export const EKRAN_VS = /* glsl */`out vec2 v; void main() { v = position.xy * .5 + .5; gl_Position = vec4(position.xy, 1, 1); }`;
export const TLO_FS = /* glsl */`
in vec2 v; layout(location = 0) out vec4 wyj; uniform mat4 uVPo; uniform sampler2D uNiebo; uniform vec3 uTarcza, uKsiezyc; uniform float uNoc;
#if JAK == 0
${EKSPOZYCJA}
#endif
void main() {
  vec4 q = uVPo * vec4(v * 2. - 1., 1, 1); vec3 d = normalize(q.xyz / q.w - cameraPosition); vec4 n = textureLod(uNiebo, nieboUV(d), 0.); vec3 k = n.rgb; float zas = 0.;
  float a = acos(clamp(dot(d, uSl), -1., 1.)); if (uNoc < .5) k += uTarcza * n.a * (smoothstep(.0060, .0048, a) * smoothstep(.12, .5, n.a) + .0016 * exp(-a * 34.) + .0004 * exp(-a * 8.));
  k = okolica(d, k, cameraPosition.y + 1.2, zas);
#if JAK < 2
  k += vec3(.62, .52, .92) * .0011 * uNoc;                                // poświata nieba; na wyższych poziomach daje ją mgła
#endif
  if (uNoc > .001) {                                                      // gwiazdy i księżyc
    vec2 g = nieboUV(d) * vec2(900., 420.), i = floor(g), f = fract(g) - .5; vec2 h = los2(i); float s = step(.985, h.x) * smoothstep(.32, .0, length(f - (los2(i + 7.) - .5) * .5)) * (.4 + 1.6 * h.y * h.y) * (.8 + .2 * sin(uCzas * (2. + 5. * h.y) + h.x * 90.)); k += vec3(.8, .9, 1.) * s * .0032 * n.a * uNoc * smoothstep(0., .25, d.y) * (1. - zas); k += vec3(1., .62, .34) * .0011 * exp(-max(d.y, 0.) * 5.5) * uNoc * (1. - .6 * zas);      // łuna miasta
   
    float m = acos(clamp(dot(d, uKsiezyc), -1., 1.)); vec3 x = normalize(cross(uKsiezyc, vec3(0, 1, 0))), y = cross(x, uKsiezyc); vec2 u = vec2(dot(d, x), dot(d, y)) / .0125; float t = smoothstep(1.02, .97, length(u)), mo = .62 + .38 * szum5(u * 2.1 + 5.); k = mix(k, vec3(1., .96, .88) * .16 * mo, t * n.a * uNoc * (1. - zas)) + vec3(.55, .65, .85) * .0035 * exp(-m * 22.) * uNoc * n.a;
  }
#if JAK == 0
  k = srgb(agx(naEkran(k)));
#endif
  wyj = vec4(pewny(k), 1);
}
`;
export const OKOLICA = /* glsl */`
vec3 mgielka(vec3 d) { return textureLod(uNiebo, nieboUV(normalize(vec3(d.x, max(d.y, 0.) * .5 + .045, d.z))), max(uNieboL - 2., 0.)).rgb; }
const float ZANIK = .00034;                                                // ile światła gubi się na metr drogi
vec3 okolica(vec3 d, vec3 k, float wys, out float zas) {
  zas = 0.; float dl = max(length(d.xz), 1e-4), t = d.y / dl; if (t > .06) return k; vec3 h = mgielka(d), amb = textureLod(uNiebo, vec2(.5, .82), uNieboL).rgb * PI, sl = uSlE * (.35 + .4 * max(-dot(d.xz / dl, uSl.xz), 0.)); float a = atan(d.z, d.x);
  for (int i = 0; i < 5; i++) {
    float D = i == 0 ? 3600. : i == 1 ? 2100. : i == 2 ? 1250. : i == 3 ? 760. : 480., q = a * D, f = float(i) * 13.7, s = szum(vec2(q / 95., f)) * .5 + szum(vec2(q / 21., f + 4.)) * .32 + szum(vec2(q / 6.5, f + 8.)) * .18, e = (4. + 22. * s - wys) / D, m = smoothstep(e + .0009, e - .0009, t); if (m <= 0.) continue;
    float gl = clamp((e - t) * D / 16., 0., 1.), u = szum(vec2(q / 5., t * D / 3.5 + f)); vec3 al = mix(vec3(.050, .078, .026), vec3(.105, .125, .045), u * u + .25 * s); vec3 las = al / PI * (amb * (.75 - .45 * gl) + sl * (1. - .8 * gl) * (.55 + .9 * u)); k = mix(k, mix(h, las, exp(-D * ZANIK)), m); zas = max(zas, m);
  }
  if (t < -.0005) { float D = -wys / t; if (D < 3600.) { vec2 p = (cameraPosition.xz + d.xz / dl * D); float n = szum(p / 38.), u = szum(p / 9.); vec3 al = mix(vec3(.060, .085, .030), vec3(.125, .130, .062), smoothstep(.3, .7, n)) * (.6 + .8 * u); vec3 g = al / PI * (amb + sl * 1.4); float w = smoothstep(480., 380., D); k = mix(k, mix(h, g, exp(-D * ZANIK)), w); zas = max(zas, w); } }
  return k;
}
`;
export const LINIOWA_FS = /* glsl */`in vec2 v; out vec4 wyj; uniform sampler2D uD; uniform vec2 uBD; void main() { ivec2 s = textureSize(uD, 0), p = min(ivec2(gl_FragCoord.xy) * 2 + int(uKlatka) % 2, s - 1); float d = texelFetch(uD, p, 0).r * 2. - 1.; wyj = vec4(2. * uBD.x * uBD.y / (uBD.y + uBD.x - d * (uBD.y - uBD.x)), 0, 0, 1); }`;
export const ZACIEN_FS = /* glsl */`
in vec2 v; out vec4 wyj; uniform sampler2D uGl, uNo; uniform mat4 uWid; uniform vec4 uRzut;      // uRzut: tan(kąta/2) w x i y, promień w m, siła
vec3 poz(vec2 u) { float z = textureLod(uGl, u, 0.).r; return vec3((u * 2. - 1.) * uRzut.xy * z, -z); }
void main() {
  vec3 P = poz(v); float z = -P.z; if (z > 60.) { wyj = vec4(1); return; } vec3 V = normalize(-P), N = normalize(mat3(uWid) * zOkty(textureLod(uNo, v, 0.).xy)); P += N * (.004 + z * .0012); const int S = JAK >= 3 ? 3 : 2, K = JAK >= 3 ? 6 : 4; float ra = uRzut.z * mix(1., 2.2, smoothstep(6., 30., z)), rs = clamp(ra / (z * uRzut.y * 2.), .006, .28), j = ign(gl_FragCoord.xy), j2 = fract(ign(gl_FragCoord.yx + 31.) + .5), w = 0.; vec2 as = vec2(uRzut.y / uRzut.x, 1);
  for (int s = 0; s < S; s++) {
    float f = (float(s) + j) * PI / float(S); vec2 o = vec2(cos(f), sin(f)); vec3 d = vec3(o, 0), dV = d - V * dot(d, V), ax = normalize(cross(d, V)), pn = N - ax * dot(N, ax); float ln = max(length(pn), 1e-4), n = sign(dot(dV, pn)) * acos(clamp(dot(pn, V) / ln, -1., 1.)); vec2 h = vec2(-1);
    for (int e = 0; e < 2; e++) { float zn = e == 0 ? 1. : -1.; for (int k = 0; k < K; k++) { float t = (float(k) + j2) / float(K); t = t * t + .012; vec2 u = v + o * as * zn * t * rs; if (any(lessThan(u, vec2(0))) || any(greaterThan(u, vec2(1)))) break; vec3 q = poz(u) - P; float l = length(q), c = dot(q, V) / max(l, 1e-5); c = mix(c, -1., clamp((l / ra - .55) / .45, 0., 1.)); if (e == 0) h.x = max(h.x, c); else h.y = max(h.y, c); } }
    h = clamp(h, -1., 1.); float a1 = n + min(acos(h.x) - n, PI * .5), a2 = n + max(-acos(h.y) - n, -PI * .5); w += ln * .25 * (-cos(2. * a1 - n) + cos(n) + 2. * a1 * sin(n) - cos(2. * a2 - n) + cos(n) + 2. * a2 * sin(n));
  }
  w = clamp(w / float(S), 0., 1.); w = pow(w, uRzut.w); wyj = vec4(mix(w, 1., smoothstep(35., 60., z)));
}
`;
export const ROZMYJ_FS = /* glsl */`
in vec2 v; out vec4 wyj; uniform sampler2D uA, uGl; uniform vec2 uKr;
void main() { float z = textureLod(uGl, v, 0.).r, s = 0., w = 0.; for (int i = -3; i <= 3; i++) { vec2 u = v + uKr * float(i); float d = textureLod(uGl, u, 0.).r, g = exp(-float(i * i) * .14 - abs(d - z) / (z * .02 + .01)); s += textureLod(uA, u, 0.).r * g; w += g; } wyj = vec4(s / w); }
`;
export const ROZMYJ4_FS = /* glsl */`
in vec2 v; out vec4 wyj; uniform sampler2D uA, uGl; uniform vec2 uKr;
void main() { float z = textureLod(uGl, v, 0.).r, w = 0.; vec4 s = vec4(0); for (int i = -4; i <= 4; i++) { vec2 u = v + uKr * float(i); float d = textureLod(uGl, u, 0.).r, g = exp(-float(i * i) * .09 - abs(d - z) / (z * .05 + .03)); s += textureLod(uA, u, 0.) * g; w += g; } wyj = s / w; }
`;
export const SNOPY_FS = /* glsl */`
#define LATARNI 16
uniform vec4 uLat[LATARNI]; uniform vec3 uLatK; uniform int uLatN;
in vec2 v; out vec4 wyj; uniform sampler2D uGl, uNiebo; uniform float uNieboL; uniform mat4 uVPo; uniform vec4 uMg, uKO; uniform vec3 uMgK, uMgW, uKA, uKB; uniform vec2 uMgP; uniform float uMgZ, uMgA;      // uMg: gęstość pyłu, gęstość mgły przy ziemi, jej wysokość, zasięg; uMgP: gęstość pyłu w sali i udział wnętrza; uMgK, uMgW: światło otoczenia na dworze i w sali
float hg(float c, float g) { return (1. - g * g) / (4. * PI * pow(1. + g * g - 2. * g * c, 1.5)); }
void main() {
  vec4 q = uVPo * vec4(v * 2. - 1., 1, 1); vec3 D = q.xyz / q.w - cameraPosition; D = normalize(D); float zl = textureLod(uGl, v, 0.).r; vec3 F = -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]); float L = min(zl / max(dot(D, F), .1), 420.), Lw = 0., j = ign(gl_FragCoord.xy + 17.), c = dot(D, uSl); const int N = JAK >= 3 ? 40 : 22; float ph = hg(c, .68) * .75 + hg(c, .1) * .25, T = 1.; vec3 S = vec3(0);
  if (uMgP.y > 0.) { mat2 o = mat2(uKO.x, -uKO.y, uKO.y, uKO.x); vec3 a = cameraPosition, d = D; a.xz = o * a.xz; d.xz = o * d.xz; d += vec3(1e-5); if (all(greaterThan(a, uKA - .4)) && all(lessThan(a, uKB + .4))) { vec3 f = max((uKB - a) / d, (uKA - a) / d); Lw = max(min(min(f.x, f.y), f.z), .2) + .3; } }      // droga do ściany albo okna sali
  bool we = Lw > 0.; float Lm = min(L, we ? min(Lw, 45.) : uMg.w), na = we ? smoothstep(20., 60., L - Lw) : 1. - step(.5, uMgP.y); vec3 K = we ? uMgW : mix(uMgK, uMgW, uMgP.y);      // na: czy promień wychodzi z sali daleko na dwór
  for (int i = 0; i < N; i++) { float a = float(i) / float(N), b = (float(i) + 1.) / float(N), t0 = Lm * a * a, t1 = Lm * b * b, t = mix(t0, t1, j); vec3 p = cameraPosition + D * t; float g = (we ? uMgP.x : uMg.x + uMgP.x) * (.75 + .5 * szum(p.xz * .7 + p.y * .9 + uCzas * .07)) + (we ? 0. : uMg.y * (1. - uMgP.y) * exp(-max(p.y - uMgZ, 0.) / uMg.z) * (.5 + szum(p.xz * .11 + uCzas * .03))); float w = exp(-g * (t1 - t0)); vec3 s = uSlE * ph * cien1(p) + K; S += T * (1. - w) * s; T *= w; }
  if (we) { float w = exp(-max(L - Lw - 20., 0.) * ZANIK); S += T * (1. - w) * mgielka(D); T *= w; } else if (uMgA > 0.) { float w = exp(-max(L - 6., 0.) * ZANIK * uMgA); S = mix(mgielka(D), S, w); T *= w; }
  for (int i = 0; i < uLatN; i++) { vec3 a = uLat[i].xyz - cameraPosition; float t = dot(a, D), h2 = max(dot(a, a) - t * t, .012), h = sqrt(h2), I = (atan((L - t) / h) + atan(t / h)) / h; S += uLatK * uLat[i].w * max(I, 0.) * exp(-h * .16) * (.75 + .25 * smoothstep(1.5, -.5, D.y * t - a.y)); }      // poświata latarni: całka po promieniu
  if (L > Lm) { float g = uMg.x * .8 + uMg.y * .3 * exp(-max(cameraPosition.y + D.y * L * .5 - uMgZ, 0.) / uMg.z), w = exp(-g * (L - Lm)); S += T * (1. - w) * (uSlE * ph + uMgK) * na; T *= mix(1., w, na); }
  wyj = vec4(S, T);
}
`;
export const ZLOZ_FS = /* glsl */`
in vec2 v; layout(location = 0) out vec4 wyj; uniform sampler2D uKol, uSn, uGl, uD; uniform vec2 uBD;
float lin(float d) { d = d * 2. - 1.; return 2. * uBD.x * uBD.y / (uBD.y + uBD.x - d * (uBD.y - uBD.x)); }
void main() { ivec2 p = ivec2(gl_FragCoord.xy); vec4 k = texelFetch(uKol, p, 0); float z = lin(texelFetch(uD, p, 0).r); vec2 r = vec2(textureSize(uSn, 0)), u = v * r - .5, i = floor(u), f = u - i; vec4 s = vec4(0); float w = 0.; for (int a = 0; a < 4; a++) { vec2 o = vec2(a & 1, a >> 1), q = (i + o + .5) / r; float b = (a & 1) == 0 ? 1. - f.x : f.x, c = (a >> 1) == 0 ? 1. - f.y : f.y, g = b * c * exp(-abs(textureLod(uGl, q, 0.).r - z) / (z * .06 + .05)) + 1e-5; s += textureLod(uSn, q, 0.) * g; w += g; } s /= w; wyj = vec4(min(k.rgb * s.a + s.rgb, vec3(3000.)), 1); }
`;
export const TAA_FS = /* glsl */`
in vec2 v; layout(location = 0) out vec4 wyj; uniform sampler2D uKol, uHist, uD; uniform mat4 uVPo, uVPp; uniform vec2 uJit; uniform float uNowa;
vec3 yc(vec3 c) { return vec3(dot(c, vec3(.25, .5, .25)), dot(c, vec3(.5, 0, -.5)), dot(c, vec3(-.25, .5, -.25))); } vec3 rg(vec3 c) { float t = c.x - c.z; return vec3(t + c.y, c.x + c.z, t - c.y); }
vec3 sc(vec3 c) { return c / (1. + max(c.r, max(c.g, c.b)) * .25); } vec3 ro(vec3 c) { return c / max(1. - max(c.r, max(c.g, c.b)) * .25, .0012); }
vec3 hist(vec2 u) { vec2 r = vec2(textureSize(uHist, 0)), p = u * r, t = floor(p - .5) + .5, f = p - t, w0 = f * (-.5 + f * (1. - .5 * f)), w1 = 1. + f * f * (-2.5 + 1.5 * f), w2 = f * (.5 + f * (2. - 1.5 * f)), w3 = f * f * (-.5 + .5 * f), w12 = w1 + w2, a = (t - 1.) / r, c = (t + 2.) / r, b = (t + w2 / w12) / r; vec4 s = vec4(textureLod(uHist, vec2(b.x, a.y), 0.).rgb, 1) * w12.x * w0.y + vec4(textureLod(uHist, vec2(a.x, b.y), 0.).rgb, 1) * w0.x * w12.y + vec4(textureLod(uHist, b, 0.).rgb, 1) * w12.x * w12.y + vec4(textureLod(uHist, vec2(c.x, b.y), 0.).rgb, 1) * w3.x * w12.y + vec4(textureLod(uHist, vec2(b.x, c.y), 0.).rgb, 1) * w12.x * w3.y; return max(s.rgb / s.a, 0.); }
void main() {
  vec2 re = vec2(textureSize(uKol, 0)), px = v * re - .5 + uJit * re; ivec2 p = clamp(ivec2(floor(px + .5)), ivec2(0), ivec2(re) - 1); vec2 od = (vec2(p) - px); vec3 m = vec3(0), m2 = vec3(0), s = vec3(0), mi = vec3(1e9), ma = vec3(-1e9); float ws = 0., wn = 0., zb = 1.; ivec2 pz = p;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { ivec2 q = clamp(p + ivec2(x, y), ivec2(0), ivec2(re) - 1); vec3 c = yc(sc(texelFetch(uKol, q, 0).rgb)); float d = texelFetch(uD, q, 0).r; if (d < zb) { zb = d; pz = q; } vec2 e = od + vec2(x, y); float w = exp(-2.29 * dot(e, e)); s += c * w; ws += w; m += c; m2 += c * c; mi = min(mi, c); ma = max(ma, c); }
  vec3 n = s / ws; m /= 9.; vec3 sg = sqrt(max(m2 / 9. - m * m, 0.)); vec4 q = uVPo * vec4(v * 2. - 1., zb * 2. - 1., 1); vec4 c = uVPp * vec4(q.xyz / q.w, 1); vec2 u = c.xy / c.w * .5 + .5; float ru = length((u - v) * re);
  if (uNowa > .5 || any(lessThan(u, vec2(0))) || any(greaterThan(u, vec2(1)))) { wyj = vec4(ro(rg(n)), 1); return; }      // w kanale alfa: z ilu klatek złożony jest już obraz w tym miejscu
  sg *= mix(2.1, 1.3, clamp(ru * .6, 0., 1.)); vec3 h = yc(sc(hist(u))), k = (max(m - sg, mi) + min(m + sg, ma)) * .5, e = max((min(m + sg, ma) - max(m - sg, mi)) * .5, vec3(1e-5)), dd = h - k, a = abs(dd / e); float mx = max(a.x, max(a.y, a.z)), il = clamp(textureLod(uHist, u, 0.).a, 1., 40.); if (mx > 1.) { h = k + dd / mx; il = max(1., il / mix(1., mx, .5)); } float al = mix(.038, .13, clamp(ru * .25, 0., 1.)) * clamp(ws, .35, 1.); al = max(al, 1. / (il + 1.)); wyj = vec4(max(ro(rg(mix(h, n, al))), 0.), il + 1.);
}
`;
export const WDOL_FS = /* glsl */`
in vec2 v; out vec4 wyj; uniform sampler2D uA; uniform float uPierw; vec3 t(vec2 o) { return min(textureLod(uA, v + o / vec2(textureSize(uA, 0)), 0.).rgb, vec3(1500.)); } float k(vec3 c) { return 1. / (1. + jasn(c) * .12 * uPierw); }
void main() { vec3 a = t(vec2(-2, 2)), b = t(vec2(0, 2)), c = t(vec2(2, 2)), d = t(vec2(-2, 0)), e = t(vec2(0)), f = t(vec2(2, 0)), g = t(vec2(-2, -2)), h = t(vec2(0, -2)), i = t(vec2(2, -2)), j = t(vec2(-1, 1)), l = t(vec2(1, 1)), m = t(vec2(-1, -1)), n = t(vec2(1, -1)), s0 = (j + l + m + n) * .25, s1 = (a + b + d + e) * .25, s2 = (b + c + e + f) * .25, s3 = (d + e + g + h) * .25, s4 = (e + f + h + i) * .25; float w0 = .5 * k(s0), w1 = .125 * k(s1), w2 = .125 * k(s2), w3 = .125 * k(s3), w4 = .125 * k(s4); wyj = vec4((s0 * w0 + s1 * w1 + s2 * w2 + s3 * w3 + s4 * w4) / (w0 + w1 + w2 + w3 + w4), 1); }
`;
export const WGORE_FS = /* glsl */`
in vec2 v; out vec4 wyj; uniform sampler2D uA, uB; uniform float uW;
void main() { vec2 e = 1. / vec2(textureSize(uA, 0)); vec3 s = textureLod(uA, v, 0.).rgb * 4.; s += (textureLod(uA, v + vec2(e.x, 0), 0.).rgb + textureLod(uA, v - vec2(e.x, 0), 0.).rgb + textureLod(uA, v + vec2(0, e.y), 0.).rgb + textureLod(uA, v - vec2(0, e.y), 0.).rgb) * 2.; s += textureLod(uA, v + e, 0.).rgb + textureLod(uA, v - e, 0.).rgb + textureLod(uA, v + vec2(e.x, -e.y), 0.).rgb + textureLod(uA, v + vec2(-e.x, e.y), 0.).rgb; wyj = vec4(mix(textureLod(uB, v, 0.).rgb, s / 16., uW), 1); }
`;
// jasność obrazu i przyzwyczajanie się oka: jeden piksel, wartość = luminancja, do której dopasowana jest ekspozycja
export const OKO_FS = /* glsl */`
in vec2 v; out vec4 wyj; uniform sampler2D uA, uPop; uniform float uDt, uNowa; uniform vec2 uZakr, uPada;      // uPada: jasność z pomiaru światła padającego i jej udział
void main() { float s = 0., w = 0.; for (int y = 0; y < 9; y++) for (int x = 0; x < 16; x++) { vec2 u = (vec2(x, y) + .5) / vec2(16, 9), c = (u - vec2(.5, .47)) * vec2(1.25, 1.5); float g = exp(-dot(c, c) * 2.6) + .10, l = log2(max(jasn(textureLod(uA, u, 0.).rgb), 1e-5)); s += clamp(l, uZakr.x - 2., uZakr.y + 2.5) * g; w += g; } float c = clamp(mix(s / w, uPada.x, uPada.y), uZakr.x, uZakr.y), p = texelFetch(uPop, ivec2(0), 0).r; if (uNowa > .5) p = c; float k = c > p ? 2.6 : 1.25; wyj = vec4(p + (c - p) * (1. - exp(-uDt * k)), 0, 0, 1); }
`;
export const JASNOSC_FS = /* glsl */`in vec2 v; out vec4 wyj; uniform sampler2D uA; void main() { float l = clamp(log2(max(jasn(textureLod(uA, v, 0.).rgb), 1e-6)), -16., 9.); wyj = vec4(l, l * l, 0, 1); }`;
export const SREDNIA_FS = /* glsl */`in vec2 v; out vec4 wyj; uniform sampler2D uA; uniform vec2 uKr; uniform float uAB; void main() { vec2 s = vec2(0); float w = 0.; for (int i = -7; i <= 7; i++) { float g = exp(-float(i * i) * .045); s += textureLod(uA, v + uKr * float(i), 0.).rg * g; w += g; } s /= w; if (uAB > .5) { float d = max(s.y - s.x * s.x, 0.), a = d / (d + .9); s = vec2(a, s.x * (1. - a)); } wyj = vec4(s, 0, 1); }`;
export const KONIEC_FS = /* glsl */`
in vec2 v; layout(location = 0) out vec4 wyj; uniform sampler2D uKol, uBl, uBl2, uOko, uLok; uniform vec4 uLokK; uniform vec3 uWB; uniform vec2 uWBp; uniform vec4 uEf; uniform vec2 uSlE2; uniform float uKor, uWid; uniform vec3 uFl; uniform vec2 uTon;      // uEf: ostrość, poświata, ziarno, winieta; uFl: położenie słońca na ekranie i siła rozbłysku
void main() {
  vec2 r = vec2(textureSize(uKol, 0)), e = 1. / r, d = v - .5; float r2 = dot(d, d); vec2 ab = d * r2 * .0042 * uEf.w; vec3 k = vec3(textureLod(uKol, v - ab, 0.).r, textureLod(uKol, v, 0.).g, textureLod(uKol, v + ab, 0.).b);
  if (uEf.x > 0.) { vec3 a = textureLod(uKol, v + vec2(e.x, 0), 0.).rgb, b = textureLod(uKol, v - vec2(e.x, 0), 0.).rgb, c = textureLod(uKol, v + vec2(0, e.y), 0.).rgb, g = textureLod(uKol, v - vec2(0, e.y), 0.).rgb, mi = min(k, min(min(a, b), min(c, g))), ma = max(k, max(max(a, b), max(c, g))); float w = uEf.x * sqrt(clamp(min(jasn(mi), 4. - min(jasn(ma), 4.)) / max(jasn(ma), 1e-4), 0., 1.)); k = clamp((k - (a + b + c + g) * w * .2) / (1. - .8 * w), mi * .7, ma * 1.3); }
  float oko = texelFetch(uOko, ivec2(0), 0).r, eksp = exp2(-oko * .92 + uKor); vec3 wb = uWB; vec3 b = textureLod(uBl, v, 0.).rgb; k = mix(k, b, uEf.y);
  { vec2 q = textureLod(uLok, v, 0.).rg; float o = q.x * clamp(log2(max(jasn(k), 1e-6)), -16., 9.) + q.y, d = clamp(o - oko, -10., 7.); eksp *= exp2(d > 0. ? -d * uLokK.x : (max(-d - 4., 0.) * uLokK.z - d * uLokK.y) * mix(1., smoothstep(-7., -3.5, d), uLokK.w)); wb = mix(uWB, vec3(1), uWBp.y * smoothstep(1.2, 3.2, o - uWBp.x)); }      // jasne miejsca kadru trochę ciemniej, ciemne trochę jaśniej; bardzo ciemne tylko w budynku za dnia
  if (uFl.z > .001) {                                                     // odblaski w obiektywie, gdy słońce jest w kadrze
    vec2 s = uFl.xy - .5, asp = vec2(r.x / r.y, 1); vec3 o = vec3(0); vec2 sp = clamp(uFl.xy, .02, .98); float jk = jasn(min(textureLod(uBl2, sp, 0.).rgb, vec3(300.))), ob = 0.; for (int i = 0; i < 4; i++) ob += .25 * jasn(min(textureLod(uBl2, clamp(sp + (vec2(i & 1, i >> 1) * 2. - 1.) * .07 / asp, .01, .99), 0.).rgb, vec3(300.))); jk = max(jk - ob * 1.15, 0.);      // tylko gdy tarcza wyraźnie odcina się od nieba
    for (int i = 0; i < 6; i++) { float t = -.35 - float(i) * .33, ro = .025 + .035 * float((i * 5) % 4); vec2 q = (d - s * t) * asp; float l = length(q); float m = smoothstep(ro, ro * .82, l) * (.35 + .65 * smoothstep(ro * .3, ro, l)); o += m * (.5 + .5 * cos(vec3(0, 2.1, 4.2) + float(i) * 1.7)) * .007; }
    vec2 q = (d - s) * asp; float l = length(q); o += vec3(1., .72, .45) * .035 * exp(-abs(q.y) * 90.) * exp(-abs(q.x) * 2.6) + vec3(1., .8, .55) * .016 / (l * 22. + .4); float h = abs(l - .34); o += (.5 + .5 * cos(vec3(0, 2.1, 4.2) + l * 60.)) * .006 * exp(-h * h * 2600.); k += o * uFl.z * jk; }
  k *= eksp * wb; k *= 1. - uEf.w * .42 * smoothstep(.16, .95, r2 * 1.75); k = srgb(agx(k)); { float l = jasn(k); k *= mix(1., l * (3. - 2. * l), uTon.x); k += (vec3(-.012, .002, .020) * (1. - smoothstep(0., .55, l)) * smoothstep(0., .12, l) + vec3(.014, .004, -.016) * smoothstep(.45, .95, l)) * uTon.y; k = max(k, 0.); } float zi = los(gl_FragCoord.xy + fract(uCzas) * 517.) + los(gl_FragCoord.xy * 1.37 + fract(uCzas * 1.3) * 391.) - 1.; k += zi * uEf.z * (1. - .6 * jasn(k)); wyj = vec4(k, 1);
}
`;

// ---------------------------------------------------------------- mapy światła
// wygładzenie skoków 8-bitowego zapisu: uśrednia tylko prawie równe teksele
export const WYGLADZ_FS = /* glsl */`
in vec2 v; out vec4 wyj; uniform sampler2D uA; void main() { ivec2 p = ivec2(gl_FragCoord.xy), s = textureSize(uA, 0) - 1; vec3 c = texelFetch(uA, clamp(p, ivec2(0), s), 0).rgb, a = vec3(0); float w = 0.; for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) { vec3 q = texelFetch(uA, clamp(p + ivec2(x, y), ivec2(0), s), 0).rgb, d = (q - c) * 255.; float g = exp(-dot(d, d) * .055 - float(x * x + y * y) * .12); a += q * g; w += g; } wyj = vec4(a / w, 1); }
`;
export const SUMA_FS = /* glsl */`
in vec2 v; out vec4 wyj; uniform sampler2D uZ0, uZ1, uZ2, uZ3; uniform vec4 uWg, uGr0, uGr1; uniform float uTlo;      // wagi czterech map; uGr: dolny próg i zakres zapisu
vec3 od(sampler2D m, vec2 g) { return (exp2(textureLod(m, v, 0.).rgb * g.y) - 1.) * g.x; }
void main() { vec3 s = vec3(0); if (uWg.x > 0.) s += od(uZ0, uGr0.xy) * uWg.x; if (uWg.y > 0.) s += od(uZ1, uGr0.xy) * uWg.y; if (uWg.z > 0.) s += od(uZ2, uGr1.xy) * uWg.z; if (uWg.w > 0.) s += od(uZ3, uGr1.xy) * uWg.w; wyj = vec4(s + uTlo, 1); }
`;
// rzut terenu z góry: wysokość, czy trawa, barwa
export const RZUT_VS = /* glsl */`
#ifdef BARWA
in vec4 color;
#endif
out vec3 vP, vB; void main() { vP = position; vB = vec3(1);
#ifdef BARWA
  vB = color.rgb;
#endif
  gl_Position = vec4(position.x / 120., position.z / 60., -position.y / 90., 1); }`;
export const RZUT_FS = /* glsl */`in vec3 vP, vB; out vec4 wyj; uniform float uTr; void main() { wyj = vec4(vP.y, uTr, vB.r, vB.b); }`;

// ---------------------------------------------------------------- trawa i pył w słońcu
export const TRAWA_VS = /* glsl */`
in vec2 aZ; out vec3 vK, vP, vN; out float vW; uniform float uPole, uBok; uniform vec2 uTer; uniform sampler2D uLm;      // aZ: kratka (x, z); position: bok, wysokość i numer źdźbła; uTer: położenie terenu w mapie światła
invariant gl_Position;
void main() {
  vec2 k = floor(cameraPosition.xz / uPole) + aZ, h = los2(k), h2 = los2(k + 91.7), p = (k + h) * uPole; float d = distance(p, cameraPosition.xz), zas = smoothstep(uBok, uBok * .72, d + h2.x * uBok * .12); vec2 u = vec2((p.x + 120.) / 240., (p.y + 60.) / 120.); vec4 g = textureLod(uWys, u, 0.);
  float ok = step(.9, g.g) * step(.9, textureLod(uWys, u + vec2(.0006, 0), 0.).g) * step(.9, textureLod(uWys, u - vec2(0, .0012), 0.).g) * step(abs(p.x), 119.5) * step(abs(p.y), 59.5), wys = mix(.045, .085, h2.y) * mix(.7, 1.3, szum(p * .8)) * zas * ok; if (wys < .004) { gl_Position = vec4(0, 0, -9, 1); vK = vP = vN = vec3(0); vW = 0.; return; }
  float nr = position.z, t = position.y, t2 = t * t; vec2 q = los2(k + nr * 3.17 + 5.), q2 = los2(k + nr * 7.31 + 31.); float a = q.x * 6.283; vec2 o = vec2(cos(a), sin(a)), m = p + (q2 - .5) * uPole * 1.5; wys *= mix(.55, 1.25, q.y); float sze = position.x * mix(.0052, .0008, t2) * (1. + d * .2), wi = (szum(m * .35 + uCzas * .9) - .35) * .8 + .22 * sin(uCzas * 3.1 + m.x * 3.); vec2 wyg = (o.yx * vec2(-1, 1) * (q2.x * 1.3 + .15) + vec2(.75, .45) * wi) * t2 * wys;
  vec3 w = vec3(m.x + o.x * sze + wyg.x, g.r + t * wys * (1. - .25 * q2.x * t), m.y + o.y * sze + wyg.y), n = normalize(vec3(-o.y * .55 + wyg.x * 4., 1., o.x * .55 + wyg.y * 4.));
  vec3 E = textureLod(uLm, vec2(u.x, uTer.x + u.y * uTer.y), 0.).rgb * mix(.45, 1.05, t), alb = trawnik(p, g.ba, 0.) * mix(vec3(.95, 1., .9), vec3(1.9, 1.75, 1.5), t) * mix(.8, 1.25, q.y) * mix(vec3(1), vec3(1.7, 1.25, .95), step(.9, q2.y)); vec3 V = normalize(cameraPosition - w); float c = jasn(uSlE) > 0. ? cien1(vec3(m.x, g.r + .04, m.y) + uSl * .07) : 0., nl = dot(n, uSl);
  vK = alb / PI * (E + uSlE * c * (max(nl, 0.) * .72 + .14 + 1.7 * pow(max(dot(-V, uSl), 0.), 4.) * t) * mix(.5, 1., t)) + uSlE * c * t * .0009 * pow(max(dot(reflect(-V, n), uSl), 0.), 12.);
  vP = w; vN = n; vW = 1.; gl_Position = projectionMatrix * (viewMatrix * vec4(w, 1));
}
`;
export const TRAWA_FS = /* glsl */`
in vec3 vK, vP, vN; in float vW; layout(location = 0) out vec4 wyj;
#if JAK == 0
${EKSPOZYCJA}
#endif
void main() { if (vW < .5) discard; vec3 k = vK;
#if JAK == 0
  k = srgb(agx(naEkran(k)));
#endif
  wyj = vec4(pewny(k), 1); }
`;
export const PYL_VS = /* glsl */`
in vec3 aZ; out float vA; uniform float uPylu; const vec3 B = vec3(9., 4.2, 9.);
void main() { vec3 p = aZ * B + vec3(sin(uCzas * .11 + aZ.y * 40.), uCzas * -.02 + .4 * sin(uCzas * .07 + aZ.x * 50.), cos(uCzas * .09 + aZ.z * 45.)) * .55; vec3 w = cameraPosition + mod(p - cameraPosition, B) - B * .5; float c = jasn(uSlE) > 0. ? cien1(w) : 0.; vec3 V = w - cameraPosition; float d = length(V), f = pow(max(dot(V / d, uSl), 0.), 3.); vA = c * uPylu * (.25 + 2.4 * f) * smoothstep(.25, .8, d) * smoothstep(4.5, 3., d) * (.4 + .6 * sin(uCzas * (1. + aZ.x * 3.) + aZ.z * 60.)); gl_Position = projectionMatrix * (viewMatrix * vec4(w, 1)); gl_PointSize = clamp((1.1 + aZ.y * 1.6) * uRoz.y / 900. * 2.2 / max(d, .4), 1., 7.); if (vA < .01) gl_Position = vec4(0, 0, -9, 1); }
`;
export const PYL_FS = /* glsl */`in float vA; layout(location = 0) out vec4 wyj; void main() { vec2 q = gl_PointCoord * 2. - 1.; float a = max(0., 1. - dot(q, q)); wyj = vec4(uSlE * .045 * vA * a * a, 0); }`;
