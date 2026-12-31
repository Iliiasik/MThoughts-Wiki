Eigene Folien erscheinen im [Schlaf-Overlay](./sleep-overlay.md) neben den mitgelieferten. Man schreibt sie im Editor oder direkt in den Dateien. Ein Server sendet seine Folien an alle Spieler.

## Editor

Der Editor ist im [Konfigurationsmenü](./config.md#konfigurationsmenü) unter „Editor“ und „Folien“. Jede Folie hat einen Text, ein Gewicht, eine Sprache und eine Kategorie.

::shot{name="menu-slides" alt="Folien-Editor im Konfigurationsmenü"}

Dieselbe Folie im Spiel:

::shot{name="overlay-custom-slide" alt="Eine eigene Folie im Schlaf-Overlay"}

## Mischen mit mitgelieferten Folien

Hat eine Kategorie eigene Folien, ist jede Folie dieser Kategorie mit gleicher Chance eine eigene oder eine mitgelieferte. Eine Kategorie ohne eigene Folien zeigt immer die mitgelieferten.

Steht **Eigene Folien ersetzen die mitgelieferten** auf AN, erscheinen in so einer Kategorie nur die eigenen Folien.

Jede Sprache hat ihre eigenen Folien. Gibt es für die Sprache des Spielers keine, sieht er die mitgelieferten.

## Einstellungen

::options{section="sleepOverlay" only="userContentReplaces specialSlideChance"}

## Dateien

Beim ersten Start legt die Mod für jede der 13 [Sprachen](./languages.md) einen Ordner an, mit einer Datei pro Kategorie:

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

| Kategorie  | Datei             | Wann sie erscheint          |
|------------|-------------------|-----------------------------|
| Fakten     | `facts.json`      | In normalen Nächten         |
| Lore       | `lore.json`       | In normalen Nächten         |
| Surreal    | `surreal.json`    | In normalen Nächten         |
| Besonderes | `special.json`    | In normalen Nächten, selten |
| Albträume  | `nightmares.json` | In Albträumen               |

Eine Datei ist eine Liste von Folien:

```json
{
  "entries": [
    { "text": "The moon has never seen your ceiling." },
    { "text": "A rare slide.", "rarity": 0.2 }
  ]
}
```

| Im Editor  | In der Datei | Werte                                                                                                                                 |
|------------|--------------|---------------------------------------------------------------------------------------------------------------------------------------|
| Folientext | `text`       | Bis zu 300 Zeichen. Farb- und Formatierungscodes werden entfernt                                                                      |
| Gewicht    | `rarity`     | 0.01 bis 1.0. Wie oft die Folie im Vergleich zu anderen der Kategorie gewählt wird: `0.5` ist halb so oft. Fehlt das Feld, gilt `1.0` |

Änderungen in den Dateien übernimmt `/midnightthoughts reload content`.

## Grenzen

| Grenze                                              | Was darüber passiert                                                                                                                           |
|-----------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------|
| 300 Zeichen pro Folie                               | Die Folie wird übersprungen. Das Log zeigt, wie viele es waren und in welcher Datei                                                            |
| 512 KB für alle eigenen Folien                      | Der Rest wird nicht an die Spieler gesendet. Das Log nennt Sprache und Kategorie, bei der die Grenze erreicht war                              |
| 1 MB für Folien, Erfolge und Einstellungen zusammen | Die Editoren für Folien und Erfolge schließen sich. Die Dateien funktionieren weiter, und die anderen Einstellungen lassen sich im Menü ändern |

Eine Datei mit fehlerhaftem JSON wird übersprungen und im Log gemeldet. Die anderen Dateien werden geladen.
