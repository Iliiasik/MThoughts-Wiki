[Motyw](./themes.md) to folder z teksturami i kilka linii kodu. Trafia do moda przez pull request do [repozytorium na GitHubie](https://github.com/Iliiasik/MThoughts).

Karta podsumowania ma dwa układy: książkę, jak w motywach „Klasyczny” i „Magiczny”, oraz panel, jak w motywach „Vanilla” i „Techniczny”. Nowy motyw używa jednego z nich.

## Tekstury

Tekstury są w `assets/midnightthoughts/textures/gui`, w folderze o nazwie motywu:

::::tabs
:::tab{label="Klasyczny"}
::theme-textures{theme="classic"}
:::

:::tab{label="Techniczny"}
::theme-textures{theme="tech"}
:::
::::

Pliki motywu i ich rozmiary w pikselach:

| Tekstura                                     | Rozmiar         | Układ                                                                      |
|----------------------------------------------|-----------------|----------------------------------------------------------------------------|
| `frame.png`                                  | 260×200         | Oba                                                                        |
| `info.png`                                   | 220×160         | Oba                                                                        |
| `clock.png`                                  | 42×42 lub 64×42 | Pierwszy rozmiar dla książki, drugi dla panelu                             |
| `achievement_badge.png`                      | 24×24           | Oba                                                                        |
| `button_left.png`, `button_right.png`        | 16×16           | Oba                                                                        |
| `tooltip.png`                                | 16×16           | Oba. Ramka o szerokości 2 pikseli zachowuje rozmiar, środek się rozciąga   |
| `comfort_achieved.png`, `comfort_locked.png` | 7×7             | Oba                                                                        |
| `sleeping_hud.png`                           | 26×16           | Oba                                                                        |
| `underline.png`                              | 32×1            | Książka                                                                    |
| `badge.png`                                  | 14×14           | Panel. Ramka o szerokości 2 pikseli zachowuje rozmiar, środek się rozciąga |
| `days.png`                                   | 64×14           | Panel                                                                      |
| `stats_table.png`                            | 138×98          | Panel                                                                      |

## Kod

Motyw rejestruje się w czterech miejscach:

| Miejsce                         | Co się dodaje                        |
|---------------------------------|--------------------------------------|
| `MidnightThoughtsConfig.THEMES` | Id motywu                            |
| `ThemeColors`                   | Kolor tekstu, z cieniem lub bez      |
| `SummaryLayout.View`            | Id, jeśli motyw używa układu książki |
| Pliki językowe                  | Nazwa widoczna w menu konfiguracji   |

Nazwa ma klucz `midnightthoughts.theme.<id>`.

## Paczki zasobów

Paczka zasobów może zastąpić tekstury istniejącego motywu. Pliki zachowują nazwy i rozmiary, a kolor tekstu się nie zmienia.
