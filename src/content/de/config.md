Alle Einstellungen stehen in einer Datei, `config/midnightthoughts/midnightthoughts.json`. Sie entsteht beim ersten Start. Das Konfigurationsmenü ändert dieselbe Datei aus dem Spiel heraus.

Jede Einstellung ist in diesem Wiki mit ihrem Standardwert angegeben. Die Zahlen unter dem Wert sind der erlaubte Bereich.

## Konfigurationsmenü

| Modloader       | Wo es sich öffnet                                                                                       |
|-----------------|---------------------------------------------------------------------------------------------------------|
| Forge, NeoForge | Mods, Midnight Thoughts, Konfiguration                                                                  |
| Fabric          | [Mod Menu](https://modrinth.com/mod/modmenu), Midnight Thoughts, die Schaltfläche für die Konfiguration |

::shot{name="menu-main" alt="Hauptseite des Konfigurationsmenüs"}

| Tab             | In der Datei   | Inhalt                                                                                                                                                                                      |
|-----------------|----------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Schlaf-Overlay  | `sleepOverlay` | Bild, Hintergrund, Folien und Text des [Schlaf-Overlays](./sleep-overlay.md), Ausblenden von Chat und Meldungen                                                                             |
| Oberfläche      | `ui`           | [Design](./themes.md), [Tagesübersicht](./summary-screen.md), [Ausgeruht-Anzeige](./well-rested.md#anzeige) und [Anzeige schlafender Spieler](./for-servers.md#anzeige-schlafender-spieler) |
| Wertung         | `scoring`      | [Punkte, MVP und Erfahrung](./player-statistics.md#punkte)                                                                                                                                  |
| Komfort         | `comfort`      | [Komfort](./comfort-system.md), Albträume, Schlafverbot und Gewichte                                                                                                                        |
| Serververhalten | `server`       | [Phantome und Vanilla-Meldungen](./for-servers.md#servereinstellungen)                                                                                                                      |
| Integrationen   | `integrations` | [Jahreszeiten-Mods](./summary-screen.md#integrationen)                                                                                                                                      |
| Editor          |                | [Folien](./custom-facts.md), [Erfolge](./custom-achievements.md) und [Stufen von Ausgeruht](./well-rested.md#stufen-in-der-konfiguration)                                                   |
| Persönlich      | `personal`     | Größe der Übersicht und Komfort-Hinweis                                                                                                                                                     |

Änderungen werden mit „Speichern“ geschrieben. Wer mit ungespeicherten Änderungen geht, wird gefragt, was mit ihnen passieren soll. „Zurücksetzen“ setzt einen Tab auf die Standardwerte. „Alles zurücksetzen“ gilt für alle Einstellungen, und die bisherige Datei bleibt beim Speichern als `midnightthoughts.json.backup` erhalten.

### Im Hauptmenü und in einer Welt

| Wo das Menü offen ist                                                | Was sich ändern lässt                                                                                                            |
|----------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------|
| Hauptmenü                                                            | Die eigene Datei des Spielers                                                                                                    |
| Einzelspieler oder eine Welt, die dieser Spieler im LAN geöffnet hat | Alles. Änderungen gelten sofort in der laufenden Welt                                                                            |
| Server, Operator mit Berechtigungsstufe 2                            | Alles. Servereinstellungen werden auf dem Server gespeichert und an alle Spieler gesendet, persönliche in der Datei des Spielers |
| Server, andere Spieler                                               | Persönliche Einstellungen. Servereinstellungen lassen sich nur ansehen                                                           |
| Server ohne die Mod                                                  | Persönliche Einstellungen                                                                                                        |

Ändert jemand die Servereinstellungen, während das Menü offen ist, bietet es an, die neuen Werte zu laden oder weiter zu bearbeiten.

## Server- und persönliche Einstellungen

Auf einem Server gelten für Overlay, Design, Anzeigen, Komfort und alles Übrige die Einstellungen des Servers. Die Ausnahme ist der Tab „Persönlich“, seine Werte kommen immer aus der Datei des Spielers.

::options{section="personal"}

## Einstellungen der Oberfläche

::shot{name="menu-interface" alt="Tab „Oberfläche“ des Konfigurationsmenüs"}

::options{section="ui"}

Die übrigen Einstellungen stehen auf den Seiten ihrer Funktionen: [Schlaf-Overlay](./sleep-overlay.md#einstellungen), [Ausgeruht](./well-rested.md#einstellungen), [Wertung](./player-statistics.md#einstellungen), [Komfort](./comfort-system.md#einstellungen), [Server](./for-servers.md#servereinstellungen) und [Integrationen](./summary-screen.md#einstellungen).

## Datei

::::tabs{sync="version"}
:::tab{label="1.21.1"}
```json file=src/data/config-1.21.1.json
```
:::

:::tab{label="1.20.1"}
```json file=src/data/config-1.20.1.json
```
:::
::::

Manche Werte sind in der Datei anders gespeichert als im Menü:

| Zahl         | Im Menü | In der Datei    |
|--------------|---------|-----------------|
| Schalter     | AN, AUS | `true`, `false` |
| Prozent      | 40%     | `0.4`           |
| Anzeigedauer | 6 s     | `6000`          |

- `/midnightthoughts reload config` übernimmt eine von Hand bearbeitete Datei ohne Neustart.
- `/midnightthoughts config recreate` schreibt eine neue Datei mit den Standardwerten und behält die alte als `midnightthoughts.json.backup`.

Das Menü überschreibt immer die ganze Datei. Eine Änderung von Hand, die nicht neu geladen wurde, geht beim nächsten Speichern im Menü verloren.

## Prüfungen

Die Datei wird bei jedem Lesen geprüft, und jede Korrektur steht im Log.

| Problem                                                        | Ergebnis                                                                                              |
|----------------------------------------------------------------|-------------------------------------------------------------------------------------------------------|
| Zahl außerhalb des Bereichs                                    | Wird auf den nächsten erlaubten Wert gesetzt                                                          |
| **Längste Anzeigedauer** kleiner als **Kürzeste Anzeigedauer** | Wird auf denselben Wert angehoben                                                                     |
| Unbekannter Name, zum Beispiel ein Design, das es nicht gibt   | Wird auf den Standard zurückgesetzt                                                                   |
| Unbekannte Attribut-Operation                                  | Wird zum festen Bonus, `add_value`                                                                    |
| Fehlende Einstellung oder fehlender Abschnitt                  | Wird mit dem Standardwert ergänzt                                                                     |
| Fehlende Stufe von Ausgeruht                                   | Wird mit den Standardwerten ergänzt                                                                   |
| Attribut oder Effekt ohne `id`                                 | Wird entfernt                                                                                         |
| Datei mit ungültigem JSON                                      | Wird in `midnightthoughts.json.broken` umbenannt, und eine neue Datei mit den Standardwerten entsteht |

Konfiguration und Statistik werden zuerst in eine temporäre Datei geschrieben und dann an ihren Platz verschoben. Ein Absturz beim Speichern beschädigt sie deshalb nicht.
