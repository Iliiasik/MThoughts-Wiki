Un [thème](./themes.md) est un dossier de textures et quelques lignes de code. Il entre dans le mod par une pull request sur le [dépôt GitHub](https://github.com/Iliiasik/MThoughts).

La carte du bilan a deux mises en page : un livre, comme dans « Classique » et « Magique », et un panneau, comme dans « Vanilla » et « Techno ». Un nouveau thème utilise l'une des deux.

## Textures

Les textures sont dans `assets/midnightthoughts/textures/gui`, dans un dossier qui porte le nom du thème :

::::tabs
:::tab{label="Classique"}
::theme-textures{theme="classic"}
:::

:::tab{label="Techno"}
::theme-textures{theme="tech"}
:::
::::

Les fichiers d'un thème et leurs tailles en pixels :

| Texture                                      | Taille         | Mise en page                                                        |
|----------------------------------------------|----------------|---------------------------------------------------------------------|
| `frame.png`                                  | 260×200        | Les deux                                                            |
| `info.png`                                   | 220×160        | Les deux                                                            |
| `clock.png`                                  | 42×42 ou 64×42 | La première taille pour le livre, la seconde pour le panneau        |
| `achievement_badge.png`                      | 24×24          | Les deux                                                            |
| `button_left.png`, `button_right.png`        | 16×16          | Les deux                                                            |
| `tooltip.png`                                | 16×16          | Les deux. La bordure de 2 pixels garde sa taille, le centre s'étire |
| `comfort_achieved.png`, `comfort_locked.png` | 7×7            | Les deux                                                            |
| `sleeping_hud.png`                           | 26×16          | Les deux                                                            |
| `underline.png`                              | 32×1           | Livre                                                               |
| `badge.png`                                  | 14×14          | Panneau. La bordure de 2 pixels garde sa taille, le centre s'étire  |
| `days.png`                                   | 64×14          | Panneau                                                             |
| `stats_table.png`                            | 138×98         | Panneau                                                             |

## Code

Le thème se déclare à quatre endroits :

| Endroit                         | Ce qu'on y ajoute                                           |
|---------------------------------|-------------------------------------------------------------|
| `MidnightThoughtsConfig.THEMES` | L'identifiant du thème                                      |
| `ThemeColors`                   | La couleur du texte, avec ou sans ombre                     |
| `SummaryLayout.View`            | L'identifiant, si le thème utilise la mise en page du livre |
| Fichiers de langue              | Le nom affiché dans le menu de configuration                |

Le nom a pour clé `midnightthoughts.theme.<id>`.

## Packs de ressources

Un pack de ressources peut remplacer les textures d'un thème existant. Les fichiers gardent leur nom et leur taille, et la couleur du texte ne change pas.
