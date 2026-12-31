## Modloader

| Minecraft | Modloader        | Unterstützung für KubeJS |
|-----------|------------------|--------------------------|
| 1.20.1    | Forge, Fabric    | Forge, Fabric            |
| 1.21.1    | NeoForge, Fabric | NeoForge                 |
| 26.1.2    | NeoForge, Fabric | NeoForge                 |

Die Mod wird auf dem Client und auf dem Server gebraucht, beide in derselben Version.

## Integrationen

| Mod                                                                 | Was dazukommt                                                             |
|---------------------------------------------------------------------|---------------------------------------------------------------------------|
| [MCA Reborn](https://modrinth.com/mod/minecraft-comes-alive-reborn) | Der MCA-Kopf auf der [Übersichtskarte](./summary-screen.md#integrationen) |
| [Serene Seasons](https://modrinth.com/mod/serene-seasons)           | Die Jahreszeit im Hinweis der Uhr                                         |
| [Ecliptic Seasons](https://modrinth.com/mod/ecliptic-seasons)       | Der Sonnenabschnitt im Hinweis der Uhr                                    |
| [KubeJS](./kubejs.md)                                               | Funktionen und Ereignisse für Skripte                                     |
| [Mod Menu](https://modrinth.com/mod/modmenu)                        | Öffnet das Konfigurationsmenü unter Fabric                                |

Alle diese Mods sind optional.

## Schlaf-Mods

Eine Schlaf-Mod verträgt sich mit Midnight Thoughts, wenn sie die Spieler zum Vanilla-Morgen oder später weckt. Weckt sie früher, kommen Übersicht und Belohnungen trotzdem erst zum Vanilla-Morgen.

| Mod                         | Zusammenspiel                                                                                  |
|-----------------------------|------------------------------------------------------------------------------------------------|
| Better Days, Seamless Sleep | Die Nacht vergeht, während die Spieler im Bett liegen. Die Übersicht kommt, wenn sie aufstehen |
| Sleep Tight                 | Verträglich                                                                                    |

Overlay, Übersicht und Ausgeruht setzen voraus, dass die Spieler im Bett liegen. Eine Nacht, die per Abstimmung oder Befehl übersprungen wird, löst sie nicht aus.

## Dimensionen

Schlafen in Dimensionen anderer Mods wird überall unterstützt, wo die Dimension es erlaubt. Die Übersicht kann dort zu einer anderen Zeit kommen, siehe [andere Dimensionen](./summary-screen.md#andere-dimensionen).

## Inhalte anderer Mods

- Blöcke kommen über ein Datenpaket zum [Komfort](./comfort-system.md#blöcke-hinzufügen) dazu.
- Attribute und Trankeffekte kommen über die Konfiguration zu den [Stufen von Ausgeruht](./well-rested.md#stufen-in-der-konfiguration) dazu.
