# Przybliżenia

Model odtwarza szkołę na podstawie danych publicznych, zdjęć i filmu. Nikt nie mierzył wnętrz na miejscu.
Każda sala ma swoją podstawę i źródła w [wykazie sal](SALE.md), a linki do materiałów są w [spisie źródeł](ZRODLA.md).

## Zmierzone (`pomiar`)

* Obrysy budynków z EGiB, bez uproszczeń.
* Wysokości dachów, attyk i terenu z LiDAR: dokładność ok. 0,1 m.
* Położenie drzew i krzewów, ich wysokość oraz szerokość korony. Kształt korony jest jednym z kilku wzorów. Daszki, murki i pojemniki, które w LiDAR wyglądały jak rośliny, usunięto po sprawdzeniu na ortofotomapie.
* Obrysy i wysokości sąsiednich budynków w granicach 240 × 120 m.

## Odtworzone ze zdjęć (`zdjecia`)

* Ściany wewnętrzne: zwykle z błędem 0,1–0,2 m, w długich korytarzach do 0,5 m.
* Kolory: zdjęcia mają różny balans bieli, więc odcienie mogą się różnić od prawdziwych.
* Tablice korkowe, plakaty i ekrany: zgadzają się miejsce i wielkość, treść jest neutralna.
* Meble i sprzęt: zgadzają się rodzaj, liczba i układ, bez marek i drobnych szczegółów. W stołówce i sali orkiestry liczba krzeseł jest przybliżona.
* Firany, zasłony i żaluzje: rodzaj i kolor ze zdjęć. Wzór tkaniny oraz to, jak bardzo są zasunięte, jest przybliżone.
* Pokój nauczycielski i warsztat w piwnicy B: wygląd ze zdjęć, miejsce potwierdzone przez osobę znającą szkołę. Ich wymiary i wejścia są założeniem.
* Gdy zdjęcia z różnych lat pokazują co innego, model trzyma się nowszych. Na przykład pracownia PC3 ma kremowe ściany, a w 2021 r. były żółtozielone.
* Dawna sala gimnastyczna: wymiary z EGiB i LiDAR, kratownice, galeria i drabinki ze zdjęć (błąd do ok. 0,2 m).
* Napis i okna na szczycie budynku A oraz okna internatu od strony boiska: położenie obliczone ze zdjęć (błąd do ok. 0,2 m).
* Wejście główne: podest, daszek, słupki i balustrada obliczone z trzech klatek filmu (błąd do ok. 0,3 m). Krzewy obok: miejsce z ortofotomapy i LiDAR, wygląd z filmu.
* Klatka zachodnia budynku B: III piętro i hol przed nią obliczone z czterech klatek filmu (błąd ok. 0,1 m). Niżej powtórzono ten sam układ jako umowny.
* Główna klatka budynku B i hol II piętra: biegi, balustrady, nadproża, okna i lampy obliczone z filmu i panoramy 22 (błąd ok. 0,1 m, przy lampach do ok. 0,3 m). Położenie kratki wentylacyjnej nad biegiem jest umowne.
* Klatka przy oczku w budynku A: układ z filmu, panoramy 07 i LiDAR; liczba stopni w wyższych biegach umowna.
* Maszty przy wejściu: miejsce i wysokość z filmu, liczba i rozstaw z panoramy.
* Drewniany płot od wschodu: przebieg z ortofotomapy, wygląd z panoramy.
* Piłkochwyty, murek i schodki w ogródku: położenie i wysokość z LiDAR, wygląd ze zdjęć.
* Pasy z czerwonej kostki na dziedzińcu: z ortofotomapy; część linii między samochodami uzupełniono w równych odstępach.
* Oczko wodne: kształt i miejsce ze zdjęć. Trzy ryby: liczbę podała osoba znająca szkołę, ich kolory i ruch są umowne.
* Boiska, parkingi, ścieżki, ławki i lampy: położenie z ortofotomapy (błąd do ok. 0,3 m).
* Samochody: miejsca i kolory z ortofotomapy, bez marek i numerów rejestracyjnych.
* Kanały i centrale na dachu hali oraz panele na dachu B: układ z ortofotomapy, wysokość z LiDAR.

## Umowne (`umowne`)

Tego nie widać na zdjęciach albo nie wiadomo dokładnie, gdzie się znajduje. W przeglądarce te miejsca mają gwiazdkę i można je ukryć.

* 102 ze 167 pomieszczeń: podział na sale wynika z rozstawu okien i drzwi, a meble są typowe dla takich sal.
* Sześć z nich wygląda jak na zdjęciach z ogłoszeń, ale ich miejsce i wymiary są założeniem: świetlica (sala 5) oraz sale 110, 213, 306, 309 i 311. Numery sal dobrano według przedmiotów z planu lekcji.
  **Według osoby znającej szkołę duża część z tych sześciu sal jest w złym miejscu.** Nie wiadomo, które dokładnie, i nie są poprawiane, więc nie należy szukać według modelu drogi do żadnej z nich.
* Piętra internatu: tylko elewacje, za oknami nie ma wnętrz.
* Piwnica budynku B poza warsztatem i przedsionkiem: nie ma jej w modelu.
* Okna sąsiednich budynków.
* Teren i drzewa dalej niż 120 m na wschód i zachód oraz 60 m na północ i południe od środka działki.
* Słońce w plikach dla silników gier: jedna pora dnia, z południowego zachodu, 51° nad horyzontem.

## Czego nie ma

* Osób, nazwisk i portretów.
* Zamkniętych zapleczy: do pięciu w budynku A i portierni internatu nie da się wejść, bo nie znamy ich drzwi.

Model nie jest dokumentacją budowlaną ani planem ewakuacji.
