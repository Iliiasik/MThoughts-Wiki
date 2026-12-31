Las diapositivas propias se suman a las incluidas en la [superposición de sueño](./sleep-overlay.md). Se escriben en el editor o directamente en los archivos. Un servidor envía sus diapositivas a todos los jugadores.

## Editor

El editor está en el [menú de configuración](./config.md#menú-de-configuración), en «Editor» y «Diapositivas». Cada diapositiva tiene un texto, un peso, un idioma y una categoría.

::shot{name="menu-slides" alt="Editor de diapositivas en el menú de configuración"}

La misma diapositiva en el juego:

::shot{name="overlay-custom-slide" alt="Una diapositiva propia en la superposición de sueño"}

## Mezcla con las diapositivas incluidas

Si una categoría tiene diapositivas propias, cada diapositiva de esa categoría es propia o incluida con la misma probabilidad. Una categoría sin diapositivas propias usa siempre las incluidas.

Con **Las diapositivas propias sustituyen a las incluidas** en SÍ, esas categorías solo muestran las diapositivas propias.

Cada idioma tiene sus propias diapositivas. Si el idioma del jugador no tiene ninguna, ve las incluidas.

## Opciones

::options{section="sleepOverlay" only="userContentReplaces specialSlideChance"}

## Archivos

En el primer inicio el mod crea una carpeta para cada uno de los 13 [idiomas](./languages.md), con un archivo por categoría:

```text no-copy
config/midnightthoughts/dreams/
├── en_us/
│   ├── facts.json
│   ├── lore.json
│   ├── nightmares.json
│   ├── special.json
│   └── surreal.json
├── de_de/
└── ...
```

| Categoría   | Archivo           | Cuándo aparece               |
|-------------|-------------------|------------------------------|
| Datos       | `facts.json`      | En noches normales           |
| Historia    | `lore.json`       | En noches normales           |
| Surrealista | `surreal.json`    | En noches normales           |
| Especiales  | `special.json`    | En noches normales, rara vez |
| Pesadillas  | `nightmares.json` | Durante las pesadillas       |

Un archivo es una lista de diapositivas:

```json
{
  "entries": [
    { "text": "The moon has never seen your ceiling." },
    { "text": "A rare slide.", "rarity": 0.2 }
  ]
}
```

| En el editor | En el archivo | Valores                                                                                                                               |
|--------------|---------------|---------------------------------------------------------------------------------------------------------------------------------------|
| Texto        | `text`        | Hasta 300 caracteres. Los códigos de color y formato se eliminan                                                                      |
| Peso         | `rarity`      | 0.01 a 1.0. Con qué frecuencia se elige la diapositiva frente a otras de su categoría: `0.5` es la mitad. Si falta, el valor es `1.0` |

Los cambios en los archivos se aplican con `/midnightthoughts reload content`.

## Límites

| Límite                                          | Qué pasa al superarlo                                                                                                               |
|-------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------|
| 300 caracteres por diapositiva                  | La diapositiva se omite. El registro dice cuántas se omitieron y en qué archivo                                                     |
| 512 KB para todas las diapositivas propias      | El resto no se envía a los jugadores. El registro indica el idioma y la categoría en los que se alcanzó el límite                   |
| 1 MB para diapositivas, logros y ajustes juntos | Los editores de diapositivas y logros se cierran. Los archivos siguen funcionando, y los demás ajustes se pueden cambiar en el menú |

Un archivo con el JSON roto se omite y queda anotado en el registro. Los demás archivos se cargan.
