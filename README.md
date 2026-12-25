# Model 3D ZSE w Bydgoszczy

**[Zwiedzaj w przeglądarce](https://stasolejnik.github.io/zse-bydgoszcz-3d/)**

Nieoficjalny model Zespołu Szkół Elektronicznych w Bydgoszczy do zwiedzania i do gier (Unity, Unreal, Godot, Blender).
Można przejść całą szkołę (budynki A–D), halę sportową z łącznikiem oraz część internatu: PC3, stołówkę, hol i PC4. Piętra internatu mają tylko elewacje, bo nie ma ich zdjęć.
Wokół są dziedziniec, boiska, parkingi, drzewa i sąsiednie budynki.

## Sterowanie

| | |
|---|---|
| W A S D lub strzałki, Shift | chodzenie, bieg |
| mysz | rozglądanie (kliknij widok; Esc zwalnia kursor) |
| M | lista sal |
| Spacja | skok; drugi skok w powietrzu włącza latanie (także przez ściany), dwa szybkie naciśnięcia w locie je wyłączają |
| Spacja i Q w locie | w górę, w dół |
| F | widok z lotu (E i Q: góra, dół) |
| telefon | lewa strona ekranu: chodzenie, prawa: rozglądanie |

Drzwi otwierają się same. Na wolniejszym sprzęcie strona sama zmniejsza ostrość; można to ustawić ręcznie, dopisując do adresu `?jakosc=min` albo `?jakosc=max`. Uruchomienie u siebie: `python3 -m http.server`, potem `http://localhost:8000`.

## Pliki

* `model/zse.glb`: cały model w metrach, oś Y w górę. Węzły są podzielone na kondygnacje i warstwy.
* `model/kolizje.glb`: uproszczona siatka kolizji.
* `model/swiatlo.png`: wypalone światło dla drugiego zestawu UV (sRGB, wartość 1 odpowiada jasności 1,8). Zawiera też słońce wpadające przez okna.
* `model/wersja.json`: skróty plików modelu; dzięki nim przeglądarka nie łączy starych plików z nowymi.
* Pozostałe pliki w `model/` są potrzebne tylko przeglądarce.
* `dane/`: opis każdej kondygnacji w JSON. Tu poprawia się sale, drzwi i meble. Teren, boiska, drzewa i dachy: `dane/otoczenie.json`.
* `narzedzia/`: generator w Pythonie. `web/`: przeglądarka.

Jak użyć modelu w Godot, Unity, Unreal i Blenderze: [docs/SILNIKI.md](docs/SILNIKI.md).

Przebudowa modelu wymaga pakietu z danymi GUGiK (katalogi `02_mapy` i `05_dane`) oraz g++ z biblioteką Embree. Na czterech rdzeniach trwa ok. 30 minut:

```bash
sudo apt install g++ libembree-dev
pip install -r narzedzia/requirements.txt
cd narzedzia && python -m zse.eksport ŚCIEŻKA_DO_PAKIETU
python -m zse.dokumentacja ŚCIEŻKA_DO_PAKIETU   # wykaz sal i źródeł (wymaga też 03_panoramy/indeks.json)
```

Przeglądarkę buduje `npm install && npm run build` w katalogu `web`.

## Co jest pewne, a co nie

| warstwa | znaczenie |
|---|---|
| `pomiar` | bryły, dachy i teren z EGiB, LiDAR i NMT |
| `zdjecia` | odtworzone z panoram i filmu; ściany zwykle z błędem 0,1–0,2 m, w długich korytarzach do 0,5 m |
| `umowne` | układ założony, zwykle bez zdjęć. W przeglądarce oznaczony gwiazdką, można go ukryć |

**Znany błąd:** duża część z sześciu sal – świetlica (5), 110, 213, 306, 309 i 311 – jest w modelu w złym miejscu i tak zostaje.

Przybliżone są też kolory, wzory na tablicach, sprzęt na biurkach, gatunki drzew oraz kolory ryb w oczku.
Samochody stoją tam, gdzie na ortofotomapie, ale nie mają marek ani numerów. Sąsiednie budynki to proste bryły z umownymi oknami, a teren dalej niż 120 × 60 m od środka działki jest tylko tłem.
Szczegóły: [przybliżenia](docs/PRZYBLIZENIA.md), [wykaz sal ze źródłami](docs/SALE.md), [źródła](docs/ZRODLA.md), [notatki pomiarowe](docs/POMIARY.md). Model nie jest dokumentacją budowlaną ani planem ewakuacji.

## Licencja i źródła

Kod, dane i modele: **GPL-3.0-or-later** ([LICENSE](LICENSE)). Nazwa i znaki szkoły oraz godło nie są objęte tą licencją.
Three.js i three-mesh-bvh: MIT ([teksty](web/LICENCJE-BIBLIOTEK.txt)).

Ortofotomapa, NMT, NMPT i LiDAR (19.09.2024): GUGiK. Obrysy budynków: Miasto Bydgoszcz, EGiB.
Wnętrza odtworzono na podstawie wirtualnego spaceru ZSE z 2021 r. i filmu promocyjnego szkoły z 2023 r. Zdjęć ani klatek filmu nie ma w repozytorium.
