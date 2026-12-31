Am Morgen sieht jeder, der die Nacht durchgeschlafen hat, die Übersicht: eine Karte für jeden dieser Spieler mit dem, was er seit dem letzten Schlaf getan hat.

::summary-card

Die Karte oben funktioniert wie im Spiel. Die Pfeile wechseln zwischen zwei Spielern, und Kopf, Uhr und Erfolge haben Hinweise.

## Die Karte

| Bereich     | Was es zeigt                                                                                                     |
|-------------|------------------------------------------------------------------------------------------------------------------|
| Überschrift | Wessen Karte es ist und ob dieser Spieler MVP wurde                                                              |
| Kopf        | Der Kopf des Spielers. Der Hinweis listet die Belohnungen der Nacht auf, ohne Belohnungen gibt es keinen Hinweis |
| Tag         | Der Tag der Welt                                                                                                 |
| Uhr         | Der Hinweis zeigt die Mondphase der Nacht und die Jahreszeit aus [Jahreszeiten-Mods](#integrationen)             |
| Statistik   | Die sechs [Werte](./player-statistics.md). Beim Öffnen der Karte zählen sie hoch                                 |
| Erfolge     | Bis zu drei Erfolge der Nacht. Der Hinweis enthält Name und Beschreibung                                         |

Zuerst kommt der MVP, dann die eigene Karte, dann alle anderen.

Das Aussehen der Karte hängt vom [Design](./themes.md) ab.

## Steuerung

| Aktion        | Maus                               | Tastatur                                |
|---------------|------------------------------------|-----------------------------------------|
| Vorige Karte  | Schaltfläche mit Pfeil nach links  | Nach links, standardmäßig `A`           |
| Nächste Karte | Schaltfläche mit Pfeil nach rechts | Nach rechts, standardmäßig `D`          |
| Schließen     |                                    | Inventar, standardmäßig `E`, oder `Esc` |

Die Übersicht hält das Spiel nicht an. Ist am Morgen der Chat oder ein anderes Fenster offen, wartet sie, bis es geschlossen wird.

## Wann die Übersicht kommt

Die Übersicht bekommen Spieler, die bis zum Ende ihrer Nacht geschlafen haben. Ausgeruht, Erfahrung und MVP kommen im selben Moment.

### Oberwelt

Die Übersicht kommt, wenn beides zutrifft:

- in der Oberwelt ist es Morgen
- alle, die geschlafen haben, sind aufgestanden

Beim Vanilla-Schlaf ist das der Fall, wenn alle aufwachen. Mit Better Days, Seamless Sleep und ähnlichen Mods vergeht die Nacht, während die Spieler im Bett liegen. Die Übersicht wartet dann, bis sie aufstehen.

Morgen ist der Zeitpunkt, zu dem das Spiel selbst die Spieler weckt. Zwei Fälle verschieben ihn:

- Ein Gewitter zählt als Nacht. Wer im Gewitter aufwacht, bekommt die Übersicht, wenn es vorbei ist.
- Ist der Tageszyklus abgeschaltet, kommt der Morgen, wenn die Zeit auf Tag gestellt wird.

### Schlafen im Gewitter

Bei Gewitter kann man auch am Tag schlafen.

| Was passiert                                          | Übersicht                       |
|-------------------------------------------------------|---------------------------------|
| Das Gewitter wird durch Schlafen übersprungen         | Ja, wenn alle aufgestanden sind |
| Der Spieler bleibt bis zum Ende des Gewitters im Bett | Ja, wenn das Gewitter endet     |
| Der Spieler steht während des Gewitters auf           | Nein                            |

### Zu früh aufstehen

Wer das Bett vor dem Morgen verlässt, bekommt weder Übersicht noch Belohnungen. Der Grund spielt keine Rolle: Aufstehen, ein zerstörtes Bett, Schaden, Tod oder ein Teleport zählen alle.

Legt sich der Spieler wieder hin und schläft bis zum Morgen, bekommt er alles wie gewohnt.

### Andere Dimensionen

| Dimension                                            | Wann die Übersicht kommt                                                                                                       |
|------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------|
| Mit stehender Zeit, zum Beispiel der Twilight Forest | Sofort, nachdem die Dimension den Spieler geweckt hat, ohne auf den Morgen der Oberwelt zu warten                              |
| Mit derselben Zeit wie die Oberwelt                  | Zusammen mit dem Morgen der Oberwelt. Weckt die Dimension die Spieler früher, bekommen sie in dem Moment ihre eigene Übersicht |

Spieler in einer Dimension mit stehender Zeit verzögern die Übersicht der Oberwelt nicht. Wer zusammen aufwacht, teilt sich eine Übersicht und einen MVP.

## Integrationen

Alle diese Mods sind optional.

| Mod                                                                 | Was dazukommt                                                                                             |
|---------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------|
| [MCA Reborn](https://modrinth.com/mod/minecraft-comes-alive-reborn) | Spieler, die ihr MCA-Aussehen verwenden, bekommen ihren MCA-Kopf auf der Karte                            |
| [Serene Seasons](https://modrinth.com/mod/serene-seasons)           | Die Jahreszeit und ihr Tag im Hinweis der Uhr. In tropischen Biomen wird die tropische Jahreszeit gezeigt |
| [Ecliptic Seasons](https://modrinth.com/mod/ecliptic-seasons)       | Der Sonnenabschnitt und sein Tag im Hinweis der Uhr                                                       |

Sind beide Jahreszeiten-Mods installiert, gilt Serene Seasons. Die Jahreszeit kommt von der Mod selbst, direkt nach dem Aufwachen kann sie deshalb kurz noch den Vortag zeigen.

::shot{name="menu-integrations" alt="Tab „Integrationen“ des Konfigurationsmenüs"}

## Einstellungen

::options{section="ui" only="showSummary"}

::options{section="personal" only="summaryScale"}

::options{section="integrations"}

### Größe der Tagesübersicht

**Größe der Tagesübersicht** ist eine persönliche Einstellung. Jeder Spieler wählt sie selbst, auch auf Servern.

| Im Menü     | In der Datei | Größe                                                   |
|-------------|--------------|---------------------------------------------------------|
| Automatisch | `0`          | Die größte Größe, die auf den Bildschirm passt          |
| 1x          | `1`          | Folgt der GUI-Größe des Spiels, wie die Vanilla-Fenster |
| 2x bis 4x   | `2` bis `4`  | Zwei-, drei- und viermal so groß wie 1x                 |

Passt die gewählte Größe nicht auf den Bildschirm, gilt die größte passende.
