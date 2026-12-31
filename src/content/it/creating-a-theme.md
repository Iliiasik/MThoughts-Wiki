Un [tema](./themes.md) è una cartella di texture e poche righe di codice. Entra nella mod con una pull request al [repository GitHub](https://github.com/Iliiasik/MThoughts).

La scheda del riepilogo ha due layout: un libro, come in «Classico» e «Magico», e un pannello, come in «Vanilla» e «Tech». Un nuovo tema usa uno dei due.

## Texture

Le texture sono in `assets/midnightthoughts/textures/gui`, in una cartella con il nome del tema:

::::tabs
:::tab{label="Classico"}
::theme-textures{theme="classic"}
:::

:::tab{label="Tech"}
::theme-textures{theme="tech"}
:::
::::

I file di un tema e le loro dimensioni in pixel:

| Texture                                      | Dimensione    | Layout                                                                         |
|----------------------------------------------|---------------|--------------------------------------------------------------------------------|
| `frame.png`                                  | 260×200       | Entrambi                                                                       |
| `info.png`                                   | 220×160       | Entrambi                                                                       |
| `clock.png`                                  | 42×42 o 64×42 | La prima dimensione per il libro, la seconda per il pannello                   |
| `achievement_badge.png`                      | 24×24         | Entrambi                                                                       |
| `button_left.png`, `button_right.png`        | 16×16         | Entrambi                                                                       |
| `tooltip.png`                                | 16×16         | Entrambi. Il bordo di 2 pixel mantiene la sua dimensione, il centro si allunga |
| `comfort_achieved.png`, `comfort_locked.png` | 7×7           | Entrambi                                                                       |
| `sleeping_hud.png`                           | 26×16         | Entrambi                                                                       |
| `underline.png`                              | 32×1          | Libro                                                                          |
| `badge.png`                                  | 14×14         | Pannello. Il bordo di 2 pixel mantiene la sua dimensione, il centro si allunga |
| `days.png`                                   | 64×14         | Pannello                                                                       |
| `stats_table.png`                            | 138×98        | Pannello                                                                       |

## Codice

Il tema si registra in quattro punti:

| Punto                           | Cosa si aggiunge                            |
|---------------------------------|---------------------------------------------|
| `MidnightThoughtsConfig.THEMES` | L'id del tema                               |
| `ThemeColors`                   | Il colore del testo, con o senza ombra      |
| `SummaryLayout.View`            | L'id, se il tema usa il layout del libro    |
| File delle lingue               | Il nome mostrato nel menu di configurazione |

Il nome ha la chiave `midnightthoughts.theme.<id>`.

## Pacchetti di risorse

Un pacchetto di risorse può sostituire le texture di un tema esistente. I file mantengono nome e dimensioni, e il colore del testo resta lo stesso.
