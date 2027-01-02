Das Overlay bedeckt den Bildschirm, solange der Spieler im Bett liegt. Es zeigt ein Bild, eine Textzeile, die Folie heißt, und einen dünnen Balken mit der Restzeit der Folie. Die Welt dahinter ist abgedunkelt, das Fadenkreuz ausgeblendet.

::shot{name="overlay-night" alt="Schlaf-Overlay mit Vollmond, Planeten und einer Folie"}

## Gewöhnliche Nacht

Das Bild ist der Mond in seiner aktuellen Phase.

:::sprites
::sprite{name="moon_phases/full_moon" label="Vollmond"}
::sprite{name="moon_phases/waning_gibbous" label="Abnehmender Mond"}
::sprite{name="moon_phases/last_quarter" label="Letztes Viertel"}
::sprite{name="moon_phases/waning_crescent" label="Abnehmende Sichel"}
::sprite{name="moon_phases/new_moon" label="Neumond"}
::sprite{name="moon_phases/waxing_crescent" label="Zunehmende Sichel"}
::sprite{name="moon_phases/first_quarter" label="Erstes Viertel"}
::sprite{name="moon_phases/waxing_gibbous" label="Zunehmender Mond"}
:::

Hinter dem Text zieht Sternenstaub vorbei, der Mond und Folie ausweicht. In der Ferne tauchen Planeten und Sterne auf und verblassen wieder. Die größeren sind seltener und langsamer.

## Albtraum

An einem Ort mit wenig [Komfort](./comfort-system.md#was-der-komfort-bewirkt) wird die Nacht zum Albtraum. Statt des Mondes erscheint ein Schädel, die Bildschirmränder pulsieren rot, und die Folien kommen aus einer eigenen Kategorie. Sternenstaub und Himmelskörper gibt es dann nicht.

::shot{name="overlay-nightmare" alt="Schlaf-Overlay in einem Albtraum mit Schädel und rotem Leuchten"}

## Folien

In einer normalen Nacht ist die Kategorie jeder Folie zufällig.

| Kategorie | Chance |
|-----------|--------|
| Fakten    | 40%    |
| Lore      | 30%    |
| Surreal   | 30%    |

Vorher hat jede Folie eine Chance von 5%, aus der seltenen Kategorie „Besonderes“ zu kommen.

Eine Folie wiederholt sich erst, wenn die Hälfte ihrer Kategorie gezeigt wurde, bei Albträumen ein Drittel.

Die Folien erscheinen in der Spielsprache, siehe [Sprachen](./languages.md). Ein Server kann eigene hinzufügen, siehe [eigene Folien](./custom-facts.md).

### Anzeigedauer

Je länger der Text, desto länger bleibt er stehen, innerhalb der kürzesten und längsten Anzeigedauer aus den [Einstellungen](#einstellungen):

- das kürzeste Zehntel der Folien bekommt die kürzeste Zeit
- das längste Zehntel bekommt die längste Zeit
- der Rest liegt dazwischen

Die vorige Folie verschwindet ganz, bevor die nächste erscheint. Text, der nicht auf den Bildschirm passt, wird verkleinert.

## Chat und Meldungen

Solange das Overlay zu sehen ist, ist der Chat ausgeblendet und reagiert nicht auf die Maus. Auch Titel und der Text über der Schnellleiste sind ausgeblendet. Wenn der Spieler aufsteht, kommt alles zurück.

Die Vanilla-Meldungen über schlafende Spieler blendet der Server aus, siehe [für Server](./for-servers.md#vanilla-schlafmeldungen).

## Einstellungen

Sie stehen im Tab „Schlaf-Overlay“ des Konfigurationsmenüs, daneben läuft eine Live-Vorschau.

::shot{name="menu-sleep-overlay" alt="Tab „Schlaf-Overlay“ des Konfigurationsmenüs mit zwei Vorschauen"}

::options{section="sleepOverlay"}
