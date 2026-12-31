Nach einer Nacht an einem gemütlichen Ort wacht der Spieler mit Ausgeruht auf. Der Effekt erhöht Tempo, Schaden, Angriffsgeschwindigkeit, Abbaugeschwindigkeit und maximale Gesundheit und stellt langsam Gesundheit wieder her.

Die Stufe des Effekts entspricht dem [Komfort](./comfort-system.md) beim Hinlegen, von 1 bis 5. Der [MVP](./player-statistics.md#mvp) bekommt bei jedem Komfort Stufe 5, sein Effekt dauert 21 Minuten.

Der Effekt beginnt mit voller Gesundheit. Er bleibt beim Wechsel der Dimension und nach dem Verlassen des Servers erhalten, beim Tod geht er verloren.

## Phasen

Der Effekt durchläuft drei gleich lange Phasen und wird mit jeder schwächer. Die Regeneration hängt nicht von der Phase ab, die maximale Gesundheit mit den Standardwerten auch nicht.

::well-rested-levels

## Eine neue Nacht

Jede neue Nacht ersetzt den laufenden Effekt, auch wenn die neue Stufe niedriger ist. Ein Spieler mit Stufe 5, der bei Komfort 1 schläft, wacht mit Stufe 1 auf.

Nach einer Nacht mit Komfort 0 oder weniger bleibt der laufende Effekt, wie er war.

## Anzeige

Die Anzeige zeigt die Stufe als Ziffer und die Restzeit als Balken mit Marken zwischen den Phasen. Der MVP hat ein eigenes Symbol.

Sie sitzt unten links, unten rechts oder über der Hungerleiste, dort rücken die Luftblasen dafür nach oben. Es gibt zwei Stile:

::well-rested-hud

## Regeneration

Alle 5 Sekunden stellt der Effekt einen Anteil der maximalen Gesundheit wieder her:

```text no-copy
health = maximum health × regeneration bonus × 0.5
```

Auf Stufe 5 hat der Spieler 30 maximale Gesundheit und einen Regenerationsbonus von 0,05, jeder Schritt stellt also 0,75 Gesundheit wieder her.

## Einstellungen

::options{section="wellRested"}

::options{section="ui" only="wellRestedHudPosition wellRestedHudStyle hideWellRestedHud"}

## Stufen in der Konfiguration

Die Stufen lassen sich im [Konfigurationsmenü](./config.md#konfigurationsmenü) unter „Editor“ und „Ausgeruht“ bearbeiten oder in der Datei im Abschnitt `wellRested`, von `level1` bis `level5`.

::shot{name="menu-well-rested" alt="Editor für Ausgeruht im Konfigurationsmenü"}

| Im Editor               | In der Datei      | Werte                                            |
|-------------------------|-------------------|--------------------------------------------------|
| Dauer in Minuten        | `durationMinutes` | 1 bis 1440, die Dauer des ganzen Effekts         |
| Regenerationsbonus in % | `regenBonus`      | 0.0 bis 1.0, siehe [Regeneration](#regeneration) |
| Attribute               | `attributes`      | Eine Liste von [Attributboni](#attribute)        |
| Effekte                 | `effects`         | Eine Liste von [Trankeffekten](#trankeffekte)    |

Nach einer Änderung der Konfiguration übernimmt ein laufender Effekt die neue Dauer und Regeneration sofort. Neue Attribute und Trankeffekte gelten ab der nächsten Phase.

### Attribute

Der Editor schlägt Attribute nach Name und ID vor:

::shot{name="menu-attribute-list" alt="Attributvorschläge im Editor für Ausgeruht"}

```json
{
  "id": "minecraft:generic.movement_speed",
  "operation": "add_multiplied_base",
  "phase1": 0.25,
  "phase2": 0.15,
  "phase3": 0.08
}
```

- `id` kann jedes Attribut im Spiel sein, auch aus anderen Mods.
- `operation` legt fest, wie der Wert angewendet wird.
- `phase1`, `phase2` und `phase3` enthalten den Wert für jede Phase.

Steht ein Attribut zweimal in der Liste, gilt der erste Eintrag.

| In der Datei           | Im Editor        | Was er tut                                                                                   | Werte            |
|------------------------|------------------|----------------------------------------------------------------------------------------------|------------------|
| `add_value`            | Fester Bonus     | Addiert die Zahl. `1.5` beim Angriffsschaden bringt 1,5 Schaden mehr pro Treffer             | -10000 bis 10000 |
| `add_multiplied_base`  | % vom Basiswert  | Addiert einen Anteil des Basiswerts. `0.25` beim Lauftempo macht den Spieler 25% schneller   | -100 bis 100     |
| `add_multiplied_total` | % vom Gesamtwert | Multipliziert den Wert nach allen anderen Modifikatoren. `0.1` macht das Ergebnis 10% größer | -100 bis 100     |

Die Namen aus 1.20.1, `addition`, `multiply_base` und `multiply_total`, funktionieren in jeder Version.

Die IDs der Attribute hängen von der Minecraft-Version ab:

::::tabs{sync="version"}
:::tab{label="1.21.1"}

| Attribut                | ID                                   |
|-------------------------|--------------------------------------|
| Lauftempo               | `minecraft:generic.movement_speed`   |
| Angriffsschaden         | `minecraft:generic.attack_damage`    |
| Angriffsgeschwindigkeit | `minecraft:generic.attack_speed`     |
| Abbaugeschwindigkeit    | `minecraft:player.block_break_speed` |
| Maximale Gesundheit     | `minecraft:generic.max_health`       |

:::

:::tab{label="1.20.1"}

| Attribut                | ID                                 |
|-------------------------|------------------------------------|
| Lauftempo               | `minecraft:generic.movement_speed` |
| Angriffsschaden         | `minecraft:generic.attack_damage`  |
| Angriffsgeschwindigkeit | `minecraft:generic.attack_speed`   |
| Maximale Gesundheit     | `minecraft:generic.max_health`     |

Minecraft 1.20.1 hat kein Attribut für die Abbaugeschwindigkeit, die Standardstufen ändern sie dort also nicht.
:::
::::

Eine leere Liste `[]` bedeutet keine Boni. Fehlt der Schlüssel `attributes`, bekommt die Stufe ihre Standardliste zurück.

### Trankeffekte

```json
{
  "id": "minecraft:night_vision",
  "phase1": 0,
  "phase2": 0,
  "phase3": -1
}
```

Die Zahlen sind Stufen des Trankeffekts: `0` ist Stufe I, `1` ist Stufe II, bis hin zu `255`. `-1` bedeutet keinen Effekt in dieser Phase, das Beispiel gibt also Nachtsicht in den ersten beiden Phasen.

Trankeffekte zeigen ihr Symbol, aber keine Partikel, und sie enden zusammen mit Ausgeruht. Die Standardstufen haben keine.

:::note{type="warning"}
Ein Trankeffekt aus der Liste wird nach seinem Typ entfernt. Hat der Spieler zusätzlich einen Trank mit demselben Effekt getrunken, endet der zusammen mit Ausgeruht.
:::

Ein Attribut oder Trankeffekt mit unbekannter ID, zum Beispiel aus einer nicht installierten Mod, bleibt in der Datei und wird übersprungen. Das Log nennt ihn einmal.

## Befehle und Skripte

Operatoren vergeben, entfernen und prüfen den Effekt mit [`/midnightthoughts wellrested`](./commands.md#ausgeruht). [KubeJS](./kubejs.md)-Skripte und Mods, die die [Java API](./java-api.md) nutzen, können darauf reagieren.
