// Światło w modelu: śledzenie ścieżek po trójkątach (Embree 4). Uruchamiane przez swiatlo.py.
// Budowanie: g++ -O3 -march=native -ffast-math -std=c++17 sciezki.cpp -lembree4 -lpthread -o sciezki
// Wynik dla każdego punktu: natężenie światła rozproszonego (bez bezpośredniego słońca) o każdej porze dnia i od lamp.
// Przebieg 1 śledzi całe ścieżki. Przebieg 2 kończy je na pierwszej ścianie, z której odczytuje odszumiony wynik przebiegu 1,
// a plamy słońca we wnętrzach próbkuje wprost, więc daje gładki obraz przy tej samej liczbie prób.
#include <embree4/rtcore.h>
#include <immintrin.h>
#include <algorithm>
#include <atomic>
#include <chrono>
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <string>
#include <thread>
#include <vector>
using std::vector;
struct V { float x, y, z; };
static inline V operator+(V a, V b) { return {a.x+b.x, a.y+b.y, a.z+b.z}; }
static inline V operator-(V a, V b) { return {a.x-b.x, a.y-b.y, a.z-b.z}; }
static inline V operator*(V a, float s) { return {a.x*s, a.y*s, a.z*s}; }
static inline float dot(V a, V b) { return a.x*b.x+a.y*b.y+a.z*b.z; }
static inline V cross(V a, V b) { return {a.y*b.z-a.z*b.y, a.z*b.x-a.x*b.z, a.x*b.y-a.y*b.x}; }
static inline V norm(V a) { return a*(1/std::sqrt(std::max(dot(a, a), 1e-20f))); }
struct Los { uint64_t s; explicit Los(uint64_t z) : s(z*6364136223846793005ull+1442695040888963407ull) { n(); n(); } uint32_t n() { uint64_t o = s; s = o*6364136223846793005ull+1442695040888963407ull; uint32_t x = ((o>>18)^o)>>27, r = o>>59; return (x>>r)|(x<<((-r)&31)); } float f() { return (n()>>8)*(1.f/16777216.f); } };
static inline uint32_t miesz(uint32_t a) { a ^= a>>16; a *= 0x7feb352du; a ^= a>>15; a *= 0x846ca68bu; return a^(a>>16); }

static std::string kat;
template <class T> static vector<T> czytaj(const char* n) { FILE* f = fopen((kat+"/"+n).c_str(), "rb"); if (!f) { fprintf(stderr, "brak pliku %s\n", n); exit(2); } fseek(f, 0, SEEK_END); size_t s = ftell(f); rewind(f); vector<T> v(s/sizeof(T)); if (s && fread(v.data(), 1, s, f) != s) exit(2); fclose(f); return v; }
static void pisz(const char* n, const vector<float>& v) { FILE* f = fopen((kat+"/"+n).c_str(), "wb"); fwrite(v.data(), 4, v.size(), f); fclose(f); }

struct Mat { int typ, w, h, kan; long poz; float alfa; int odwr; float prz; };      // typ: 0 pełny, 1 wycinany kanałem alfa, 2 półprzezroczysty (alfa stała); prz: część światła rozpraszana na drugą stronę (typy 1 i 2)
static vector<Mat> M; static vector<uint8_t> TX; static vector<float> TR, UV; static vector<int> MT; static vector<V> NG; static float LIN[256];
static int K, W, H, N0, GR = 2, PRZ = 1, MW = 0, MH = 0; static vector<float> LU; static vector<int> PO; static vector<uint16_t> MP;      // LU: położenie trójkąta w mapie światła, PO: sala trójkąta, MP: mapa z pierwszego przebiegu
static vector<float> NB, SL; static RTCScene sc;
static inline const uint8_t* piksel(int t, float u, float v, const Mat& m) { const float* q = &UV[t*6]; float w = 1-u-v, a = q[0]*w+q[2]*u+q[4]*v, b = q[1]*w+q[3]*u+q[5]*v; a -= std::floor(a); b -= std::floor(b); if (m.odwr) b = 1-b; int x = std::min(int(a*m.w), m.w-1), y = std::min(int(b*m.h), m.h-1); return &TX[m.poz+(long(y)*m.w+x)*m.kan]; }
static void przesiew(const RTCFilterFunctionNArguments* a) {
  for (unsigned i = 0; i < a->N; i++) if (a->valid[i] == -1) { int t = N0+RTCHitN_primID(a->hit, a->N, i); const Mat& m = M[MT[t]]; float al = m.typ == 1 ? piksel(t, RTCHitN_u(a->hit, a->N, i), RTCHitN_v(a->hit, a->N, i), m)[3]/255.f*m.alfa : m.alfa; uint32_t r = miesz(RTCRayN_id(a->ray, a->N, i)^miesz(t*2654435761u)); if ((r>>8)*(1.f/16777216.f) >= al) a->valid[i] = 0; }
}
static inline bool traf(V o, V d, Los& g, int& t, float& dl, float& u, float& v) { RTCRayHit r; r.ray.org_x = o.x; r.ray.org_y = o.y; r.ray.org_z = o.z; r.ray.dir_x = d.x; r.ray.dir_y = d.y; r.ray.dir_z = d.z; r.ray.tnear = 0; r.ray.tfar = 2000; r.ray.time = 0; r.ray.mask = -1; r.ray.id = g.n(); r.ray.flags = 0; r.hit.geomID = RTC_INVALID_GEOMETRY_ID; r.hit.instID[0] = RTC_INVALID_GEOMETRY_ID; rtcIntersect1(sc, &r); if (r.hit.geomID == RTC_INVALID_GEOMETRY_ID) return false; t = r.hit.primID+(r.hit.geomID ? N0 : 0); dl = r.ray.tfar; u = r.hit.u; v = r.hit.v; return true; }
static inline bool zaslon(V o, V d, float na, Los& g) { RTCRay r; r.org_x = o.x; r.org_y = o.y; r.org_z = o.z; r.dir_x = d.x; r.dir_y = d.y; r.dir_z = d.z; r.tnear = 0; r.tfar = na; r.time = 0; r.mask = -1; r.id = g.n(); r.flags = 0; rtcOccluded1(sc, &r); return r.tfar < 0; }

// punkt pod podłogą podestu: pierwszą rzeczą nad nim jest wierzch podłogi widziany od spodu
static bool podPodloga(V o, Los& g) { int t; float dl, u, v; return traf(o, {0, 1, 0}, g, t, dl, u, v) && dl < 3 && !M[MT[t]].typ && LU[t*6] >= 0 && NG[t].y > .7f; }
// punkt ściany, pod którym nie ma podłogi żadnej sali, na przykład pod biegiem schodów
static bool bezPodlogi(V o, V n, Los& g) { for (float d : {.03f, .12f, .3f}) { int t; float dl, u, v; if (traf(o+n*d, {0, -1, 0}, g, t, dl, u, v) && (M[MT[t]].typ || LU[t*6] < 0 || (NG[t].y > .05f && PO[t] > 0))) return false; } return true; }

struct Lampa { V c, n; float pole, moc; float L[3]; int gr, od, ile; bool kula; };
static vector<Lampa> LA; static vector<float> LT, LP;                 // trójkąty świecące (9 liczb) i narastające pola
static const float BOK = 2.5f; static V k0; static int kx, ky, kz; static vector<vector<int>> KOM[2];
static void komorki(V a, V b) {
  k0 = a; kx = int((b.x-a.x)/BOK)+1; ky = int((b.y-a.y)/BOK)+1; kz = int((b.z-a.z)/BOK)+1; for (int g = 0; g < 2; g++) KOM[g].resize(size_t(kx)*ky*kz);
  std::atomic<int> nr(0); vector<std::thread> w; for (unsigned q = 0; q < std::thread::hardware_concurrency(); q++) w.emplace_back([&] { for (int z; (z = nr++) < kz;) for (int y = 0; y < ky; y++) for (int x = 0; x < kx; x++) { V c = k0+V{(x+.5f)*BOK, (y+.5f)*BOK, (z+.5f)*BOK}; vector<std::pair<float, int>> l[2]; for (size_t i = 0; i < LA.size(); i++) { V d = LA[i].c-c; float p = d.x*d.x+d.z*d.z; if (p > 26*26 || d.y < -6 || d.y > 12) continue; l[LA[i].gr].push_back({-LA[i].moc/(p+d.y*d.y+1.5f), int(i)}); } for (int g = 0; g < 2; g++) { std::sort(l[g].begin(), l[g].end()); auto& k = KOM[g][(size_t(z)*ky+y)*kx+x]; for (size_t i = 0; i < l[g].size() && i < 30; i++) k.push_back(l[g][i].second); } } }); for (auto& t : w) t.join();
}
// natężenie w punkcie od jednej losowo wybranej lampy grupy gr; n == nullptr: prostopadle do promienia (sondy)
static bool odLampy(int gr, V x, const V* n, Los& g, float* E, V& l) {
  int a = int((x.x-k0.x)/BOK), b = int((x.y-k0.y)/BOK), c = int((x.z-k0.z)/BOK); if (a < 0 || b < 0 || c < 0 || a >= kx || b >= ky || c >= kz) return false; const auto& k = KOM[gr][(size_t(c)*ky+b)*kx+a]; if (k.empty()) return false;
  float w[32], s = 0; for (size_t i = 0; i < k.size(); i++) { const Lampa& q = LA[k[i]]; V d = q.c-x; float d2 = std::max(dot(d, d), .05f), r = 1/std::sqrt(d2), cx = n ? std::max(dot(*n, d)*r+.05f, 0.f) : 1.f, cl = q.kula ? .5f : std::max(-dot(q.n, d)*r, 0.f)+.02f; s += w[i] = q.moc*cx*cl/d2; }
  if (s <= 0) return false; float r = g.f()*s; size_t i = 0; while (i+1 < k.size() && r >= w[i]) r -= w[i++]; if (w[i] <= 0) return false; const Lampa& q = LA[k[i]]; float pr = w[i]/s, p = g.f()*q.pole; int t = q.od; while (t+1 < q.od+q.ile && p >= LP[t]) p -= LP[t++];
  float u = std::sqrt(g.f()), v = g.f(), A = 1-u, B = u*(1-v), C = u*v; const float* T = &LT[t*9]; V P{T[0]*A+T[3]*B+T[6]*C, T[1]*A+T[4]*B+T[7]*C, T[2]*A+T[5]*B+T[8]*C}, m = norm(cross(V{T[3]-T[0], T[4]-T[1], T[5]-T[2]}, V{T[6]-T[0], T[7]-T[1], T[8]-T[2]})), d = P-x; float d2 = std::max(dot(d, d), 1e-4f), dl = std::sqrt(d2); l = d*(1/dl); float cl = -dot(m, l), cx = n ? dot(*n, l) : 1.f; if (cl <= 0 || cx <= 0) return false;
  float e = std::min(cx*cl*q.pole/std::max(d2, .02f), 3.f)/pr; if (zaslon(x, l, dl*.999f-.01f, g)) return false; for (int j = 0; j < 3; j++) E[j] = q.L[j]*e; return true;
}
static inline void slonca(V x, V n, float prz, const float* T, float* S, Los& g) {      // światło słońca odbite od trafionej powierzchni, naraz dla wszystkich pór
  alignas(32) int va[8]; alignas(32) RTCRay8 r; float c[8]; bool ktos = false; for (int k = 0; k < 8; k++) { va[k] = 0; c[k] = 0; if (k < K && SL[k*6+3] > 0) { V s{SL[k*6], SL[k*6+1], SL[k*6+2]}; float d = dot(n, s); c[k] = prz > 0 ? (d > 0 ? d*(1-prz) : -d*prz) : d; if (c[k] > 0) { va[k] = -1; ktos = true; V o = x+n*(d < 0 ? -.004f : .004f); r.org_x[k] = o.x; r.org_y[k] = o.y; r.org_z[k] = o.z; r.dir_x[k] = s.x+.004f*(g.f()-.5f); r.dir_y[k] = s.y+.004f*(g.f()-.5f); r.dir_z[k] = s.z+.004f*(g.f()-.5f); r.tnear[k] = 0; r.tfar[k] = 600; r.time[k] = 0; r.mask[k] = -1; r.id[k] = g.n(); r.flags[k] = 0; } } }
  if (!ktos) return; rtcOccluded8(va, sc, &r); for (int k = 0; k < K; k++) if (va[k] && !(r.tfar[k] < 0)) for (int j = 0; j < 3; j++) S[k*3+j] += T[j]*c[k]*SL[k*6+3+j];
}
// oświetlone słońcem miejsca we wnętrzach, pogrupowane w kępki; osobno dla każdej pory i sali
struct Plama { V x, n; float B[3]; }; struct Kepka { V c, n; float moc; int od, ile; }; static const float ROZ = .1f; static vector<Plama> PL[8]; static vector<vector<Kepka>> KE[8];
static void plamy(int sal) {
  size_t n = MT.size(); unsigned nw = std::thread::hardware_concurrency(); vector<vector<std::pair<int, Plama>>> L(nw*8); std::atomic<size_t> nr(0); vector<std::thread> w;
  for (unsigned q = 0; q < nw; q++) w.emplace_back([&, q] { for (size_t b; (b = nr.fetch_add(4096)) < n;) for (size_t t = b; t < std::min(b+4096, n); t++) { if (PO[t] <= 0 || M[MT[t]].typ) continue; const float* T = &TR[t*9]; V a{T[0], T[1], T[2]}, e{T[3]-T[0], T[4]-T[1], T[5]-T[2]}, f{T[6]-T[0], T[7]-T[1], T[8]-T[2]}, m = cross(e, f); float pole = std::sqrt(dot(m, m))*.5f; Los g(t*2654435761ull+5); int ile = int(pole/(ROZ*ROZ)+g.f());
    for (int i = 0; i < ile; i++) { float u = g.f(), v = g.f(); if (u+v > 1) { u = 1-u; v = 1-v; } V x = a+e*u+f*v; const uint8_t* p = nullptr; for (int k = 0; k < K; k++) { if (SL[k*6+3] <= 0) continue; V s{SL[k*6], SL[k*6+1], SL[k*6+2]}; float c = dot(NG[t], s); if (std::fabs(c) < .02f) continue; V N = NG[t]*(c < 0 ? -1.f : 1.f); if (zaslon(x+N*.004f, s, 600, g)) continue; if (!p) p = piksel(t, u, v, M[MT[t]]); Plama y; y.x = x+N*.004f; y.n = N; for (int j = 0; j < 3; j++) y.B[j] = LIN[p[j]]*.96f*.31830989f*std::fabs(c)*SL[k*6+3+j]*ROZ*ROZ; L[q*8+k].push_back({PO[t], y}); } } } }); for (auto& t : w) t.join();
  for (int k = 0; k < K; k++) { KE[k].resize(sal+1); vector<std::pair<uint64_t, Plama>> v; for (unsigned q = 0; q < nw; q++) { for (auto& p : L[q*8+k]) { const Plama& y = p.second; V m = y.n; int os = std::fabs(m.y) > .6f ? (m.y > 0 ? 0 : 1) : std::fabs(m.x) > std::fabs(m.z) ? (m.x > 0 ? 2 : 3) : (m.z > 0 ? 4 : 5); auto z = [](float f) { return uint64_t(int(std::floor(f/.7f))+512)&1023; }; v.push_back({uint64_t(p.first)<<36|z(y.x.x)<<26|z(y.x.y)<<16|z(y.x.z)<<6|uint64_t(os), y}); } vector<std::pair<int, Plama>>().swap(L[q*8+k]); }
    std::sort(v.begin(), v.end(), [](auto& a, auto& b) { return a.first < b.first; }); for (size_t i = 0; i < v.size();) { size_t j = i; Kepka q{{0, 0, 0}, {0, 0, 0}, 0, int(i), 0}; for (; j < v.size() && v[j].first == v[i].first; j++) { const Plama& y = v[j].second; float l = y.B[0]*.2126f+y.B[1]*.7152f+y.B[2]*.0722f; q.c = q.c+y.x; q.n = q.n+y.n; q.moc += l; PL[k].push_back(y); } q.ile = int(j-i); q.c = q.c*(1.f/q.ile); q.n = norm(q.n); KE[k][v[i].first>>36].push_back(q); i = j; } fprintf(stderr, "    pora %d: %zu punktów w słońcu\n", k, PL[k].size()); }
}
// średnie natężenie od plam słońca w sali p; f(k, E, kierunek) zbiera próby
template <class F> static void odPlam(int p, V x, const V* n, int ns, Los& g, const F& f) {
  static thread_local vector<float> w; for (int k = 0; k < K; k++) { if (KE[k].empty()) continue; const auto& L = KE[k][p]; if (L.empty()) continue; w.resize(L.size()); float s = 0; for (size_t i = 0; i < L.size(); i++) { V d = L[i].c-x; float d2 = dot(d, d)+.12f, r = 1/std::sqrt(d2), a = n ? std::max(dot(*n, d)*r+.25f, .0f) : 1.f, b = std::max(-dot(L[i].n, d)*r+.25f, 0.f); s += L[i].moc*a*b/d2; w[i] = s; } if (s <= 0) continue; float u0 = g.f();
    for (int q = 0; q < ns; q++) { float r = (q+u0)/ns*s; size_t i = std::upper_bound(w.begin(), w.end(), r)-w.begin(); if (i >= L.size()) i = L.size()-1; float pr = (w[i]-(i ? w[i-1] : 0))/s; const Kepka& c = L[i]; const Plama& y = PL[k][c.od+std::min(int(g.f()*c.ile), c.ile-1)]; V d = y.x-x; float d2 = dot(d, d), dl = std::sqrt(std::max(d2, 1e-8f)); V l = d*(1/dl); float a = n ? dot(*n, l) : 1.f, b = -dot(y.n, l); if (a <= 0 || b <= 0 || pr <= 0) continue; if (zaslon(x, l, dl*.999f-.004f, g)) continue; float e = a*b/std::max(d2, .012f)*c.ile/pr/ns, E[3] = {y.B[0]*e, y.B[1]*e, y.B[2]*e}; f(k, E, l); } }
}
static inline V polkula(V n, float a, float b) { float r = std::sqrt(a), f = 6.2831853f*b; V t = std::fabs(n.y) < .9f ? norm(cross(V{0, 1, 0}, n)) : norm(cross(V{1, 0, 0}, n)), s = cross(n, t); return norm(t*(r*std::cos(f))+s*(r*std::sin(f))+n*std::sqrt(std::max(1-a, 0.f))); }
// luminancja wpadająca z kierunku d do punktu o: S[(K+GR)*3]
static bool sciezka(V o, V d, float* S, Los& g, int odbic, int sala = 0) {
  float T[3] = {1, 1, 1}; bool tyl = false; memset(S, 0, sizeof(float)*(K+GR)*3);
  for (int b = 0; ; b++) {
    int t; float dl, u, v; if (!traf(o, d, g, t, dl, u, v)) { float a = std::atan2(d.z, d.x)*(.5f/3.14159265f); if (a < 0) a += 1; int x = std::min(int(a*W), W-1), y = std::min(int(std::acos(std::clamp(d.y, -1.f, 1.f))/3.14159265f*H), H-1); const float* q = &NB[(size_t(y)*W+x)*K*3]; for (int k = 0; k < K; k++) for (int j = 0; j < 3; j++) S[k*3+j] += T[j]*q[k*3+j]; break; }
    const Mat& m = M[MT[t]]; V n = NG[t]; bool prze = m.typ != 0; if (dot(n, d) > 0) { if (b == 0 && !prze && dl < .6f) tyl = true; n = n*-1.f; }
    const uint8_t* p = piksel(t, u, v, m); for (int j = 0; j < 3; j++) T[j] *= LIN[p[j]]*(prze ? 1.f : .96f); V x = o+d*dl; float Q[3] = {T[0]*.31830989f, T[1]*.31830989f, T[2]*.31830989f}; if (!(PRZ == 2 && b == 0 && sala > 0 && !prze && PO[t] == sala)) slonca(x, n, prze ? m.prz : 0.f, Q, S, g); V xn = x+n*.004f;
    if (PRZ == 2 && LU[t*6] >= 0) { const float* q = &LU[t*6]; float w = 1-u-v; int a = std::clamp(int(q[0]*w+q[2]*u+q[4]*v), 0, MW-1), c = std::clamp(int(q[1]*w+q[3]*u+q[5]*v), 0, MH-1); const uint16_t* z = &MP[(size_t(c)*MW+a)*32]; alignas(32) float E[32]; for (int i = 0; i < 4; i++) _mm256_store_ps(E+i*8, _mm256_cvtph_ps(_mm_loadu_si128((const __m128i*)(z+i*8)))); for (int k = 0; k < K+GR; k++) for (int j = 0; j < 3; j++) S[k*3+j] += Q[j]*E[k*3+j]; break; }
    for (int q = 0; q < GR; q++) { float E[3]; V l; if (odLampy(q, xn, &n, g, E, l)) for (int j = 0; j < 3; j++) S[(K+q)*3+j] += Q[j]*E[j]; }
    if (b+1 >= odbic) break; float mx = std::max(T[0], std::max(T[1], T[2])); if (b >= 2) { float q = std::min(.95f, mx*1.2f); if (g.f() > q) break; for (float& j : T) j /= q; } if (prze && g.f() < m.prz) n = n*-1.f; d = polkula(n, g.f(), g.f()); o = x+n*.004f;
  }
  return tyl;
}
int main(int argc, char** argv) {
  kat = argv[1]; int prob = atoi(argv[2]), probS = atoi(argv[3]), odbic = atoi(argv[4]); PRZ = argc > 5 ? atoi(argv[5]) : 1; int probP = std::max(40, prob/5); for (int i = 0; i < 256; i++) { float c = i/255.f; LIN[i] = c <= .04045f ? c/12.92f : std::pow((c+.055f)/1.055f, 2.4f); }
  { auto q = czytaj<float>("maty.f32"); for (size_t i = 0; i < q.size(); i += 8) M.push_back({int(q[i]), int(q[i+1]), int(q[i+2]), int(q[i+3]), long(q[i+4])*64, q[i+5], int(q[i+6]), q[i+7]}); } TX = czytaj<uint8_t>("tex.u8"); TR = czytaj<float>("tri.f32"); UV = czytaj<float>("uv.f32"); MT = czytaj<int>("mat.i32"); { auto q = czytaj<float>("nor.f32"); NG.resize(q.size()/3); memcpy(NG.data(), q.data(), q.size()*4); } LU = czytaj<float>("lm.f32");
  { auto q = czytaj<int>("wymiary.i32"); N0 = q[0]; K = q[1]; H = q[2]; W = q[3]; } NB = czytaj<float>("niebo.f32"); SL = czytaj<float>("slonca.f32"); int n = MT.size();
  LT = czytaj<float>("lampy_tri.f32"); { auto q = czytaj<float>("lampy.f32"); for (size_t i = 0; i < q.size(); i += 14) LA.push_back({{q[i], q[i+1], q[i+2]}, {q[i+3], q[i+4], q[i+5]}, q[i+6], (q[i+7]+q[i+8]+q[i+9])*q[i+6], {q[i+7], q[i+8], q[i+9]}, int(q[i+10]), int(q[i+11]), int(q[i+12]), q[i+13] > 0}); } for (size_t t = 0; t < LT.size()/9; t++) { const float* T = &LT[t*9]; V c = cross(V{T[3]-T[0], T[4]-T[1], T[5]-T[2]}, V{T[6]-T[0], T[7]-T[1], T[8]-T[2]}); LP.push_back(std::sqrt(dot(c, c))/2); }
  RTCDevice dev = rtcNewDevice(nullptr); sc = rtcNewScene(dev); rtcSetSceneBuildQuality(sc, RTC_BUILD_QUALITY_HIGH);
  for (int q = 0; q < 2; q++) { int a = q ? N0 : 0, l = q ? n-N0 : N0; RTCGeometry g = rtcNewGeometry(dev, RTC_GEOMETRY_TYPE_TRIANGLE); if (l) { float* v = (float*)rtcSetNewGeometryBuffer(g, RTC_BUFFER_TYPE_VERTEX, 0, RTC_FORMAT_FLOAT3, 12, size_t(l)*3); memcpy(v, &TR[size_t(a)*9], size_t(l)*36); unsigned* i = (unsigned*)rtcSetNewGeometryBuffer(g, RTC_BUFFER_TYPE_INDEX, 0, RTC_FORMAT_UINT3, 12, l); for (int j = 0; j < l*3; j++) i[j] = j; } if (q) { rtcSetGeometryIntersectFilterFunction(g, przesiew); rtcSetGeometryOccludedFilterFunction(g, przesiew); } rtcCommitGeometry(g); rtcAttachGeometryByID(sc, g, q); rtcReleaseGeometry(g); }
  rtcCommitScene(sc); V a{1e9, 1e9, 1e9}, z{-1e9, -1e9, -1e9}; for (auto& l : LA) { a = {std::min(a.x, l.c.x), std::min(a.y, l.c.y), std::min(a.z, l.c.z)}; z = {std::max(z.x, l.c.x), std::max(z.y, l.c.y), std::max(z.z, l.c.z)}; } if (LA.empty()) a = z = {0, 0, 0}; komorki(a-V{26, 12, 26}, z+V{26, 6, 26});
  PO = czytaj<int>("pok.i32"); vector<float> Z1; vector<int> pokP = czytaj<int>("punkty_pok.i32"), pokS = czytaj<int>("sondy_pok.i32"); if (PRZ == 2) { auto q = czytaj<int>("mapa_wym.i32"); MW = q[0]; MH = q[1]; MP = czytaj<uint16_t>("mapa1.f16"); Z1 = czytaj<float>("zle1.f32"); plamy(q[2]); }
  auto t0 = std::chrono::steady_clock::now(); auto czas = [&] { return std::chrono::duration<float>(std::chrono::steady_clock::now()-t0).count(); }; const int C = (K+GR)*3; unsigned nw = std::max(1u, std::thread::hardware_concurrency());
  { auto P = czytaj<float>("punkty.f32"); size_t m = P.size()/12; vector<float> R(m*C), Z(m); std::atomic<size_t> nr(0); vector<std::thread> w;
    for (unsigned q = 0; q < nw; q++) w.emplace_back([&] { float S[64]; for (size_t b; (b = nr.fetch_add(512)) < m;) { if (nw && b/512 % 512 == 0) fprintf(stderr, "    %d%% %.0f s\n", int(100*b/m), czas()); for (size_t i = b; i < std::min(b+512, m); i++) { const float* p = &P[i*12]; Los g(i*2654435761ull+17); V o{p[0], p[1], p[2]}, n{p[3], p[4], p[5]}, s{p[6], p[7], p[8]}, t{p[9], p[10], p[11]}; float r1 = g.f(), r2 = g.f(), A[64] = {0}; int zle = 0, pk = pokP[i], ile = prob; if (pk < 0) { pk = 0; ile = std::max(32, prob/3); } if (PRZ == 2 && Z1[i] > .3f) { Z[i] = Z1[i]; continue; } if (pokP[i] == -2 || pk > 0 && std::fabs(n.y) < .5f && (podPodloga(o+n*.03f, g) || bezPodlogi(o, n, g))) { Z[i] = 1; continue; }
      V c0 = o+n*.02f; auto wolne = [&](V d) { float l = std::sqrt(dot(d, d)); return l < 1e-4f || !zaslon(c0, d*(1/l), l, g); }; bool brzeg = false; if (pokP[i] >= 0) for (int q = 0; q < 4; q++) brzeg |= !wolne(s*(q&1 ? .5f : -.5f)+t*(q&2 ? .5f : -.5f));      // próbki nie przechodzą na drugą stronę podłogi ani ściany
      auto punkt = [&] { V d = s*(g.f()-.5f)+t*(g.f()-.5f); if (brzeg && !wolne(d)) d = {0, 0, 0}; return o+d+n*.01f; };
      for (int k = 0; k < ile; k++) { float u1 = k*.7548776662f+r1, u2 = k*.5698402910f+r2; u1 -= std::floor(u1); u2 -= std::floor(u2); V x = punkt(); zle += sciezka(x, polkula(n, u1, u2), S, g, odbic, pk); for (int j = 0; j < C; j++) A[j] += S[j]*3.14159265f; for (int q = 0; q < GR; q++) { float E[3]; V l; if (odLampy(q, x, &n, g, E, l)) for (int j = 0; j < 3; j++) A[(K+q)*3+j] += E[j]; } }
      if (PRZ == 2 && pk > 0) for (int q = 0; q < 4; q++) odPlam(pk, punkt(), &n, probP/4, g, [&](int k, const float* E, V) { for (int j = 0; j < 3; j++) A[k*3+j] += E[j]*ile*.25f; });
      for (int j = 0; j < C; j++) R[i*C+j] = A[j]/ile; Z[i] = float(zle)/ile; } } }); for (auto& t : w) t.join(); pisz("wynik.f32", R); pisz("zle.f32", Z); fprintf(stderr, "    punkty: %zu, %.0f s\n", m, czas()); }
  { auto P = czytaj<float>("sondy.f32"); size_t m = P.size()/3; vector<float> R(m*C*4), Z(m); std::atomic<size_t> nr(0); vector<std::thread> w;
    for (unsigned q = 0; q < nw; q++) w.emplace_back([&] { float S[64]; for (size_t i; (i = nr++) < m;) { Los g(i*2654435761ull+99); V o{P[i*3], P[i*3+1], P[i*3+2]}; float r1 = g.f(), r2 = g.f(); float* A = &R[i*C*4]; int zle = 0, pk = pokS[i]; if (pk > 0 && podPodloga(o, g)) { Z[i] = 1; continue; }
      for (int k = 0; k < probS; k++) { float u1 = k*.7548776662f+r1, u2 = k*.5698402910f+r2; u1 -= std::floor(u1); u2 -= std::floor(u2); float y = 1-2*u1, r = std::sqrt(std::max(0.f, 1-y*y)), f = 6.2831853f*u2; V d{r*std::cos(f), y, r*std::sin(f)}; zle += sciezka(o, d, S, g, odbic, pk); const float D[3] = {d.x, d.y, d.z}; for (int j = 0; j < C; j++) { A[j*4] += S[j]*3.14159265f; for (int e = 0; e < 3; e++) A[j*4+1+e] += S[j]*6.2831853f*D[e]; }
        for (int q = 0; q < GR; q++) { float E[3]; V l; if (odLampy(q, o, nullptr, g, E, l)) { const float D2[3] = {l.x, l.y, l.z}; for (int j = 0; j < 3; j++) { float* B = &A[((K+q)*3+j)*4]; B[0] += E[j]*.25f; for (int e = 0; e < 3; e++) B[1+e] += E[j]*.5f*D2[e]; } } } }
      if (PRZ == 2 && pk > 0) odPlam(pk, o, nullptr, probP*4, g, [&](int k, const float* E, V l) { const float D2[3] = {l.x, l.y, l.z}; for (int j = 0; j < 3; j++) { float* B = &A[(k*3+j)*4]; B[0] += E[j]*.25f*probS; for (int e = 0; e < 3; e++) B[1+e] += E[j]*.5f*D2[e]*probS; } });
      for (int j = 0; j < C*4; j++) A[j] /= probS; Z[i] = float(zle)/probS; } }); for (auto& t : w) t.join(); pisz("sondy_w.f32", R); pisz("sondy_zle.f32", Z); fprintf(stderr, "    sondy: %zu, %.0f s\n", m, czas()); }
  return 0;
}
