Der Komfort bewertet den Ort, an dem der Spieler schläft. Beim Hinlegen prüft die Mod alle Blöcke im Umkreis von 5 Blöcken um das Kopfende des Betts und zählt Punkte zusammen. Davon hängt ab:

- welche Stufe [Ausgeruht](./well-rested.md) am Morgen hat
- ob die Nacht einen Albtraum bringt
- [ob man dort überhaupt schlafen kann](#schlafverbot)

Der Komfort wird einmal gemessen, wenn sich der Spieler hinlegt, und gilt für die ganze Nacht.

## Ein Bett prüfen

Wer schleicht und dabei ein Bett ansieht, bekommt den Komfort-Hinweis angezeigt.

::comfort-tooltip{found="lighting carpet furniture structure"}

::comfort-tooltip{found="macabre"}

Der Hinweis zeigt:

- die Stufe als fünf Felder
- alle Kategorien, die den Komfort erhöhen, fehlende sind abgedunkelt
- die Kategorien, die den Komfort senken, falls es welche beim Bett gibt
- das Ergebnis: ruhiger Schlaf, Albträume oder gesperrtes Bett

## Kategorien

Die Blöcke sind in acht Kategorien eingeteilt. Jede gefundene Kategorie zählt ihr Gewicht einmal, ein Raum mit einer Laterne ist also genauso gemütlich wie einer mit zwanzig.

| Kategorie         | Blöcke                                            | Gewicht |
|-------------------|---------------------------------------------------|---------|
| Beleuchtung       | Fackeln, Laternen, Kerzen und andere Lichtquellen | +1      |
| Teppiche          | Teppiche in allen Farben, Moosteppich             | +1      |
| Möbel             | Bücherregale, Truhen, Arbeitsblöcke, Kessel       | +1      |
| Dekoration        | Blumentöpfe mit und ohne Pflanzen                 | +1      |
| Wände und Dach    | Glas, Türen, Falltüren                            | +1      |
| Düstere Deko      | Schädel, Knochenblöcke, Spinnennetze, Witherrosen | -1      |
| Feindliche Blöcke | Spawner, Seelensand, Netherrack                   | -1      |
| Dunkler Stein     | Tiefenschiefer, Obsidian, Sculk                   | -1      |

Mit diesen Gewichten liegt der Komfort zwischen -3 und +5. Alle Blöcke jeder Kategorie stehen in den [Blocklisten](#blocklisten).

## Was der Komfort bewirkt

| Komfort        | Nacht                                           |
|----------------|-------------------------------------------------|
| 1 bis 5        | Normale Nacht, danach Ausgeruht derselben Stufe |
| 0              | Normale Nacht ohne Ausgeruht                    |
| -1             | Albtraum                                        |
| -2 und weniger | Der Spieler kann nicht schlafen                 |

Bringen die Gewichte den Komfort über 5, bleibt Ausgeruht trotzdem bei Stufe 5.

### Schlafverbot

Ist der Schlaf verboten, erscheint die Meldung „Du kannst an einem so furchterregenden Ort nicht schlafen...“. Der Komfort-Hinweis warnt vorher davor:

::comfort-tooltip{found="macabre hostile"}

Das Verbot wird vor den Albträumen geprüft. Erreicht ein Ort beide Grenzen, kann man dort nur nicht schlafen.

## Einstellungen

Sie stehen im Tab „Komfort“ des Konfigurationsmenüs.

::shot{name="menu-comfort" alt="Tab „Komfort“ des Konfigurationsmenüs"}

- Steht **Schlaf an schlimmen Orten verbieten** auf AUS, kann man überall schlafen, und die schlimmsten Orte bringen stattdessen einen Albtraum.
- Steht **Albträume** auf AUS, verläuft eine Nacht mit wenig Komfort normal, aber ohne Ausgeruht.
- Steht **Komfortbewertung** auf AUS, ist der Komfort immer 0. Albträume und gesperrte Betten gibt es dann nicht, und nur der [MVP](./player-statistics.md#mvp) bekommt Ausgeruht.

::options{section="comfort"}

::options{section="personal" only="showComfortTooltip"}

### Gewichtung

Ein Gewicht kann negativ oder positiv sein. Eine Kategorie mit Gewicht 0 ändert nichts.

::options{section="comfort.weights"}

## Blöcke hinzufügen

Jede Kategorie ist ein Block-Tag. Ein Datenpaket kann also Blöcke aus dem Spiel oder aus anderen Mods hinzufügen.

| Kategorie         | Tag                                   |
|-------------------|---------------------------------------|
| Beleuchtung       | `midnightthoughts:comfort_lighting`   |
| Teppiche          | `midnightthoughts:comfort_carpet`     |
| Möbel             | `midnightthoughts:comfort_furniture`  |
| Dekoration        | `midnightthoughts:comfort_decoration` |
| Wände und Dach    | `midnightthoughts:comfort_structure`  |
| Düstere Deko      | `midnightthoughts:comfort_macabre`    |
| Feindliche Blöcke | `midnightthoughts:comfort_hostile`    |
| Dunkler Stein     | `midnightthoughts:comfort_dark`       |

Der Ordnername hängt von der Minecraft-Version ab:

::::tabs{sync="version"}
:::tab{label="1.21.1"}
```
data/midnightthoughts/tags/block/comfort_furniture.json
```
:::

:::tab{label="1.20.1"}
```
data/midnightthoughts/tags/blocks/comfort_furniture.json
```
:::
::::

```json
{
  "replace": false,
  "values": [
    "minecraft:composter",
    { "id": "examplemod:oak_chair", "required": false }
  ]
}
```

- Mit `"replace": false` kommen die Blöcke zur Liste der Mod dazu. Mit `true` ersetzen sie die Liste.
- Ein Eintrag mit `"required": false` wird übersprungen, wenn seine Mod nicht installiert ist. Ohne dieses Feld lädt das ganze Tag nicht.

Der Befehl [`/midnightthoughts comfort`](./commands.md#komfort) zeigt Operatoren das Ergebnis im Spiel.

## Blocklisten

::::tabs
:::tab{label="Beleuchtung"}
::blocks{category="lighting"}
:::

:::tab{label="Teppiche"}
::blocks{category="carpet"}
:::

:::tab{label="Möbel"}
::blocks{category="furniture"}
:::

:::tab{label="Dekoration"}
::blocks{category="decoration"}
:::

:::tab{label="Wände und Dach"}
::blocks{category="structure"}
:::

:::tab{label="Düstere Deko"}
::blocks{category="macabre"}
:::

:::tab{label="Feindliche Blöcke"}
::blocks{category="hostile"}
:::

:::tab{label="Dunkler Stein"}
::blocks{category="dark"}
:::
::::
