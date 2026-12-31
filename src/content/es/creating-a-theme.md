Un [tema](./themes.md) es una carpeta de texturas y unas líneas de código. Llega al mod con una pull request al [repositorio de GitHub](https://github.com/Iliiasik/MThoughts).

La tarjeta del resumen tiene dos diseños: un libro, como en «Clásico» y «Mágico», y un panel, como en «Vanilla» y «Tecno». Un tema nuevo usa uno de los dos.

## Texturas

Las texturas están en `assets/midnightthoughts/textures/gui`, en una carpeta con el nombre del tema:

::::tabs
:::tab{label="Clásico"}
::theme-textures{theme="classic"}
:::

:::tab{label="Tecno"}
::theme-textures{theme="tech"}
:::
::::

Los archivos de un tema y sus tamaños en píxeles:

| Textura                                      | Tamaño        | Diseño                                                                  |
|----------------------------------------------|---------------|-------------------------------------------------------------------------|
| `frame.png`                                  | 260×200       | Los dos                                                                 |
| `info.png`                                   | 220×160       | Los dos                                                                 |
| `clock.png`                                  | 42×42 o 64×42 | El primer tamaño para el libro, el segundo para el panel                |
| `achievement_badge.png`                      | 24×24         | Los dos                                                                 |
| `button_left.png`, `button_right.png`        | 16×16         | Los dos                                                                 |
| `tooltip.png`                                | 16×16         | Los dos. El borde de 2 píxeles conserva su tamaño y el centro se estira |
| `comfort_achieved.png`, `comfort_locked.png` | 7×7           | Los dos                                                                 |
| `sleeping_hud.png`                           | 26×16         | Los dos                                                                 |
| `underline.png`                              | 32×1          | Libro                                                                   |
| `badge.png`                                  | 14×14         | Panel. El borde de 2 píxeles conserva su tamaño y el centro se estira   |
| `days.png`                                   | 64×14         | Panel                                                                   |
| `stats_table.png`                            | 138×98        | Panel                                                                   |

## Código

El tema se registra en cuatro lugares:

| Lugar                           | Qué se añade                                        |
|---------------------------------|-----------------------------------------------------|
| `MidnightThoughtsConfig.THEMES` | El identificador del tema                           |
| `ThemeColors`                   | El color del texto, con sombra o sin ella           |
| `SummaryLayout.View`            | El identificador, si el tema usa el diseño de libro |
| Archivos de idioma              | El nombre que aparece en el menú de configuración   |

El nombre tiene la clave `midnightthoughts.theme.<id>`.

## Paquetes de recursos

Un paquete de recursos puede sustituir las texturas de un tema existente. Los archivos conservan su nombre y su tamaño, y el color del texto no cambia.
