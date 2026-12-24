# Model w silnikach gier

Jednostka to metr, oś Y w górę, północ to −Z. Początek układu: E 434780, N 584660 (EPSG:2180), 37,00 m n.p.m.

| węzeł | co zawiera |
|---|---|
| `A0`, `A1`, …, `G1` | kondygnacje; `Ak`, `Bk`, `Gk` to klatki schodowe |
| `…_pomiar`, `…_zdjecia`, `…_umowne` | warstwy; żeby pokazać tylko pewne części, ukryj `_umowne` |
| `otoczenie…`, `dachy` | teren, zieleń, wyposażenie podwórza i dachów |
| `drzwi\|…` | skrzydła z osią w zawiasie; `extras.obrot` to kąt otwarcia w stopniach, `extras.przesun` to przesunięcie w metrach |
| `ryba\|…` | ryby z gotową zapętloną animacją |

* **Kolizje** są w osobnym pliku `kolizje.glb`. Ustaw go jako niewidoczną siatkę kolizji (`MeshCollider`, *Use Complex Collision As Simple*, `StaticBody3D` z kształtem *trimesh*).
* **Światło**: ściany, podłogi i sufity mają drugi zestaw UV i mapę `swiatlo.png` (sRGB; biel = 1,8). Możesz jej użyć albo policzyć światło w silniku na tych samych UV.
* **Teren** ma cienie w kanale *occlusion* (drugi zestaw UV).
* **Firany** (`firana`) mają półprzezroczystą teksturę i materiał dwustronny.
* **Liście** (`liscie`) używają przezroczystości progowej. Obie strony są już w siatce, więc materiał jest jednostronny.

## Import

* **Godot 4**: przeciągnij `zse.glb` do projektu. Do kolizji: `kolizje.glb`, potem *Mesh → Create Trimesh Static Body*.
* **Unity**: zainstaluj pakiet `com.unity.cloud.gltfast`, przeciągnij oba pliki do `Assets`.
* **Unreal 5**: *Import Into Level* (Interchange glTF).
* **Blender**: *File → Import → glTF 2.0*.

W Blenderze import jest sprawdzany skryptem. W Unity, Unreal i Godot modelu nie uruchamiano.
