Alle Befehle beginnen mit `/midnightthoughts` und brauchen Berechtigungsstufe 2. Im Einzelspieler müssen Cheats aktiviert sein.

```text no-copy
/midnightthoughts
├── reload [config | achievements | content | all]
├── config recreate
├── comfort [player]
└── wellrested
    ├── grant <players> <level>
    ├── clear <players>
    └── info [player]
```

Die Befehle funktionieren auch in der Serverkonsole, in Befehlsblöcken und in Funktionen von Datenpaketen. Dort brauchen `comfort` und `wellrested info` einen Spielernamen.

## Neu laden

| Befehl                                  | Was neu gelesen wird                                                           |
|-----------------------------------------|--------------------------------------------------------------------------------|
| `/midnightthoughts reload config`       | [Konfiguration](./config.md)                                                   |
| `/midnightthoughts reload achievements` | [Eigene Erfolge](./custom-achievements.md)                                     |
| `/midnightthoughts reload content`      | [Eigene Folien](./custom-facts.md). Fehlende Foliendateien werden neu angelegt |
| `/midnightthoughts reload all`          | Alles zusammen. `reload` ohne Argument macht dasselbe                          |

Die neuen Daten gehen sofort an alle Spieler.

## Neue Konfiguration

`/midnightthoughts config recreate` schreibt eine neue Konfiguration mit den Standardwerten und sendet sie an alle Spieler.

Die alte Datei wird in `midnightthoughts.json.backup` umbenannt und ersetzt eine ältere Sicherung. Lässt sie sich nicht umbenennen, ändert der Befehl nichts.

## Komfort

`/midnightthoughts comfort` zeigt den [Komfort](./comfort-system.md) rund um den Spieler. Liegt er in einem Bett, zählt die Umgebung des Betts.

```text no-copy
[Midnight Thoughts] Comfort Report: Steve
  Scan radius: 5
  Adds comfort
    ● Lighting +1
    ● Carpets +1
    ○ Furniture -
    ● Decoration +1
    ○ Walls and roof -
  Takes comfort away
    ○ Macabre decor -
    ● Hostile blocks -1
    ○ Dark stone -
  Total comfort: +2
  Nightmares: no (triggers at ≤ -1)
  Sleep blocked: no (triggers at ≤ -2)
```

Ein gefüllter Kreis bedeutet, dass die Kategorie gefunden wurde. Die Kategorien sind nach dem Vorzeichen ihres [Gewichts](./comfort-system.md#gewichtung) gruppiert. Solche mit Gewicht 0 stehen unter „Changes nothing“.

## Ausgeruht

| Befehl                                                 | Was er tut                                           |
|--------------------------------------------------------|------------------------------------------------------|
| `/midnightthoughts wellrested grant <players> <level>` | Gibt [Ausgeruht](./well-rested.md) der Stufe 1 bis 5 |
| `/midnightthoughts wellrested clear <players>`         | Entfernt den Effekt                                  |
| `/midnightthoughts wellrested info [player]`           | Zeigt Stufe, Phase und Restzeit                      |

`<players>` nimmt Namen und Selektoren wie `@a` an. Ist Ausgeruht in der Konfiguration abgeschaltet, tut `grant` nichts und meldet das.

```text no-copy
[Midnight Thoughts] Well Rested: Steve
  Level: 5
  Phase: 2 / 3
  Time left: 6:41 (8020 ticks)
  Duration: 15:00 (18000 ticks)
```

Beim MVP steht statt der Stufe `MVP`.
