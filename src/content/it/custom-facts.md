Le slide personali si uniscono a quelle incluse nella [sovrapposizione del sonno](./sleep-overlay.md). Si scrivono nell'editor o direttamente nei file. Un server invia le sue slide a tutti i giocatori.

## Editor

L'editor è nel [menu di configurazione](./config.md#menu-di-configurazione), in «Editor» e «Slide». Ogni slide ha un testo, un peso, una lingua e una categoria.

::shot{name="menu-slides" alt="Editor delle slide nel menu di configurazione"}

La stessa slide nel gioco:

::shot{name="overlay-custom-slide" alt="Una slide personale nella sovrapposizione del sonno"}

## Insieme alle slide incluse

Se una categoria ha slide personali, ogni slide di quella categoria è personale o inclusa con la stessa probabilità. Una categoria senza slide personali usa sempre quelle incluse.

Con **Le diapositive personali sostituiscono quelle incluse** su SÌ, queste categorie mostrano solo le slide personali.

Ogni lingua ha le sue slide. Se la lingua del giocatore non ne ha di personali, vede quelle incluse.

## Opzioni

::options{section="sleepOverlay" only="userContentReplaces specialSlideChance"}

## File

Al primo avvio la mod crea una cartella per ognuna delle 13 [lingue](./languages.md), con un file per categoria:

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

| Categoria | File              | Quando compare               |
|-----------|-------------------|------------------------------|
| Fatti     | `facts.json`      | Nelle notti normali          |
| Lore      | `lore.json`       | Nelle notti normali          |
| Surreale  | `surreal.json`    | Nelle notti normali          |
| Speciali  | `special.json`    | Nelle notti normali, di rado |
| Incubi    | `nightmares.json` | Durante gli incubi           |

Un file è un elenco di slide:

```json
{
  "entries": [
    { "text": "The moon has never seen your ceiling." },
    { "text": "A rare slide.", "rarity": 0.2 }
  ]
}
```

| Nell'editor       | Nel file | Valori                                                                                                                               |
|-------------------|----------|--------------------------------------------------------------------------------------------------------------------------------------|
| Testo della slide | `text`   | Fino a 300 caratteri. I codici di colore e formattazione vengono rimossi                                                             |
| Peso              | `rarity` | Da 0.01 a 1.0. Quanto spesso la slide viene scelta rispetto alle altre della categoria: `0.5` è la metà. Se manca, il valore è `1.0` |

Le modifiche ai file si applicano con `/midnightthoughts reload content`.

## Limiti

| Limite                                           | Cosa succede oltre                                                                                                                                |
|--------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------|
| 300 caratteri per slide                          | La slide viene saltata. Il log indica quante sono state saltate e in quale file                                                                   |
| 512 KB per tutte le slide personali              | Il resto non viene inviato ai giocatori. Il log indica la lingua e la categoria in cui è stato raggiunto il limite                                |
| 1 MB per slide, obiettivi e impostazioni insieme | Gli editor delle slide e degli obiettivi si chiudono. I file continuano a funzionare, e le altre impostazioni si possono ancora cambiare nel menu |

Un file con JSON errato viene saltato e segnalato nel log. Gli altri file vengono caricati.
