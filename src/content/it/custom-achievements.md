Un obiettivo personale si riceve al mattino quando le [statistiche](./player-statistics.md) dall'ultimo sonno soddisfano le sue condizioni. Compare sulla [scheda del riepilogo](./summary-screen.md#la-scheda). Ogni giocatore lo riceve una volta per mondo.

## Editor

L'editor è nel [menu di configurazione](./config.md#menu-di-configurazione), in «Editor» e «Obiettivi». Il nome e la descrizione si possono scrivere separatamente per ogni lingua.

::shot{name="menu-achievements" alt="Editor degli obiettivi nel menu di configurazione"}

## File

Gli obiettivi si trovano in `config/midnightthoughts/achievements.json`. Le modifiche al file si applicano con `/midnightthoughts reload achievements`, che indica anche quanti ne sono stati caricati.

```json
{
  "achievements": [
    {
      "id": "quiet_day",
      "name": {
        "en_us": "Quiet day",
        "de_de": "Ruhiger Tag"
      },
      "tooltip": "No deaths and no more than 10 mobs killed",
      "conditions": {
        "deathsEq": 0,
        "mobsKilledMax": 10
      }
    }
  ]
}
```

| Campo        | Valori                                  | Significato                                |
|--------------|-----------------------------------------|--------------------------------------------|
| `id`         | `a-z`, `0-9` e `_`, fino a 64 caratteri | Nome interno. Deve essere unico            |
| `name`       | fino a 48 caratteri                     | Nome sulla scheda del riepilogo            |
| `tooltip`    | fino a 160 caratteri                    | Descrizione sotto il nome. Si può omettere |
| `conditions` | vedi sotto                              | Cosa deve fare il giocatore                |

`name` e `tooltip` sono un testo per tutte le lingue o un elenco di testi per codice di lingua. Una lingua che non è nell'elenco usa `en_us`.

## Condizioni

Tutte le condizioni di un obiettivo vanno soddisfatte nello stesso giorno. Un obiettivo senza condizioni si riceve la prima notte.

Ogni statistica ha tre condizioni, e la fine del nome indica il confronto:

- `Eq` vuol dire esattamente
- `Min` vuol dire almeno
- `Max` vuol dire al massimo

| Statistica      | Condizioni                                                      |
|-----------------|-----------------------------------------------------------------|
| Morti           | `deathsEq`, `deathsMin`, `deathsMax`                            |
| Mob uccisi      | `mobsKilledEq`, `mobsKilledMin`, `mobsKilledMax`                |
| Blocchi scavati | `blocksDestroyedEq`, `blocksDestroyedMin`, `blocksDestroyedMax` |
| Distanza        | `distanceWalkedEq`, `distanceWalkedMin`, `distanceWalkedMax`    |
| Salti           | `jumpsEq`, `jumpsMin`, `jumpsMax`                               |
| Danni inflitti  | `damageDealtEq`, `damageDealtMin`, `damageDealtMax`             |

I valori vanno da 0 a 1000000000.

:::note{type="warning" title="Unità di distanza e danni"}
La distanza e i danni usano le unità delle statistiche vanilla. La distanza è in centimetri, quindi 1000 blocchi sono `100000`. I danni sono in decimi di punto salute, quindi 50 punti di danno sono `500`.
:::

## Obiettivi non validi

Un obiettivo viene saltato, e il log ne indica il motivo, quando ha:

- un id sbagliato
- un nome vuoto
- un testo troppo lungo
- un minimo maggiore del massimo

Se due obiettivi hanno lo stesso id, resta il primo.
