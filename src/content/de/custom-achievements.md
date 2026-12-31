Einen eigenen Erfolg gibt es am Morgen, wenn die [Statistik](./player-statistics.md) seit dem letzten Schlaf seine Bedingungen erfüllt. Er erscheint auf der [Übersichtskarte](./summary-screen.md#die-karte). Jeder Spieler bekommt ihn einmal pro Welt.

## Editor

Der Editor ist im [Konfigurationsmenü](./config.md#konfigurationsmenü) unter „Editor“ und „Erfolge“. Name und Beschreibung lassen sich für jede Sprache getrennt schreiben.

::shot{name="menu-achievements" alt="Erfolgs-Editor im Konfigurationsmenü"}

## Datei

Die Erfolge stehen in `config/midnightthoughts/achievements.json`. Änderungen in der Datei übernimmt `/midnightthoughts reload achievements`, der Befehl meldet auch, wie viele geladen wurden.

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

| Feld         | Werte                                   | Bedeutung                                    |
|--------------|-----------------------------------------|----------------------------------------------|
| `id`         | `a-z`, `0-9` und `_`, bis zu 64 Zeichen | Interner Name. Er muss eindeutig sein        |
| `name`       | bis zu 48 Zeichen                       | Name auf der Übersichtskarte                 |
| `tooltip`    | bis zu 160 Zeichen                      | Beschreibung unter dem Namen. Kann entfallen |
| `conditions` | siehe unten                             | Was der Spieler tun muss                     |

`name` und `tooltip` sind ein Text für alle Sprachen oder eine Liste von Texten nach Sprachcode. Fehlt eine Sprache in der Liste, gilt `en_us`.

## Bedingungen

Alle Bedingungen eines Erfolgs müssen am selben Tag erfüllt sein. Einen Erfolg ohne Bedingungen gibt es gleich in der ersten Nacht.

Jeder Wert hat drei Bedingungen, das Ende des Namens bestimmt den Vergleich:

- `Eq` heißt genau so viel
- `Min` heißt mindestens
- `Max` heißt höchstens

| Wert               | Bedingungen                                                     |
|--------------------|-----------------------------------------------------------------|
| Tode               | `deathsEq`, `deathsMin`, `deathsMax`                            |
| Getötete Mobs      | `mobsKilledEq`, `mobsKilledMin`, `mobsKilledMax`                |
| Abgebaute Blöcke   | `blocksDestroyedEq`, `blocksDestroyedMin`, `blocksDestroyedMax` |
| Strecke            | `distanceWalkedEq`, `distanceWalkedMin`, `distanceWalkedMax`    |
| Sprünge            | `jumpsEq`, `jumpsMin`, `jumpsMax`                               |
| Zugefügter Schaden | `damageDealtEq`, `damageDealtMin`, `damageDealtMax`             |

Erlaubt sind Werte von 0 bis 1000000000.

:::note{type="warning" title="Einheiten für Strecke und Schaden"}
Strecke und Schaden verwenden die Einheiten der Vanilla-Statistik. Die Strecke zählt in Zentimetern, 1000 Blöcke sind also `100000`. Der Schaden zählt in Zehnteln eines Gesundheitspunkts, 50 Schadenspunkte sind also `500`.
:::

## Ungültige Erfolge

Ein Erfolg wird übersprungen, und das Log nennt den Grund, wenn er Folgendes hat:

- eine falsche ID
- einen leeren Namen
- einen zu langen Text
- ein Minimum über dem Maximum

Haben zwei Erfolge dieselbe ID, bleibt der erste.
