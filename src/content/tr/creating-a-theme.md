Bir [tema](./themes.md), doku klasörü ve birkaç satır koddan oluşur. Moda, [GitHub deposuna](https://github.com/Iliiasik/MThoughts) açılan bir pull request ile eklenir.

Özet kartının iki düzeni vardır: “Klasik” ve “Büyü” temalarındaki gibi bir kitap, “Vanilla” ve “Teknoloji” temalarındaki gibi bir panel. Yeni bir tema bunlardan birini kullanır.

## Dokular

Dokular `assets/midnightthoughts/textures/gui` içinde, temanın adını taşıyan klasördedir:

::::tabs
:::tab{label="Klasik"}
::theme-textures{theme="classic"}
:::

:::tab{label="Teknoloji"}
::theme-textures{theme="tech"}
:::
::::

Bir temanın dosyaları ve piksel cinsinden boyutları:

| Doku                                         | Boyut             | Düzen                                                           |
|----------------------------------------------|-------------------|-----------------------------------------------------------------|
| `frame.png`                                  | 260×200           | İkisi de                                                        |
| `info.png`                                   | 220×160           | İkisi de                                                        |
| `clock.png`                                  | 42×42 ya da 64×42 | İlk boyut kitap için, ikincisi panel için                       |
| `achievement_badge.png`                      | 24×24             | İkisi de                                                        |
| `button_left.png`, `button_right.png`        | 16×16             | İkisi de                                                        |
| `tooltip.png`                                | 16×16             | İkisi de. 2 piksellik kenarlık boyutunu korur, orta kısım esner |
| `comfort_achieved.png`, `comfort_locked.png` | 7×7               | İkisi de                                                        |
| `sleeping_hud.png`                           | 26×16             | İkisi de                                                        |
| `underline.png`                              | 32×1              | Kitap                                                           |
| `badge.png`                                  | 14×14             | Panel. 2 piksellik kenarlık boyutunu korur, orta kısım esner    |
| `days.png`                                   | 64×14             | Panel                                                           |
| `stats_table.png`                            | 138×98            | Panel                                                           |

## Kod

Tema dört yerde kaydedilir:

| Yer                             | Ne eklenir                               |
|---------------------------------|------------------------------------------|
| `MidnightThoughtsConfig.THEMES` | Temanın kimliği                          |
| `ThemeColors`                   | Metin rengi, gölgeli ya da gölgesiz      |
| `SummaryLayout.View`            | Tema kitap düzenini kullanıyorsa kimliği |
| Dil dosyaları                   | Ayar menüsünde gösterilen ad             |

Adın anahtarı `midnightthoughts.theme.<id>` biçimindedir.

## Kaynak paketleri

Bir kaynak paketi var olan bir temanın dokularını değiştirebilir. Dosyaların adı ve boyutu aynı kalır, metin rengi değişmez.
