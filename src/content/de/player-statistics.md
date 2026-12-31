Die Mod zählt für jeden Spieler sechs Werte und zeigt sie auf der [Übersichtskarte](./summary-screen.md).

::summary-card

| Wert      | Was gezählt wird                                                                                                          |
|-----------|---------------------------------------------------------------------------------------------------------------------------|
| Abgebaut  | Abgebaute Blöcke                                                                                                          |
| Gelaufen  | Strecke in Blöcken: zu Fuß, schwimmend, fliegend, mit Elytren, in Booten und Loren, auf Pferden, Schweinen und Schreitern |
| Getötet   | Getötete Mobs                                                                                                             |
| Gestorben | Tode                                                                                                                      |
| Gehüpft   | Sprünge                                                                                                                   |
| Zugefügt  | Zugefügter Schaden                                                                                                        |

Jeder Spieler hat seinen eigenen Zähler. Er beginnt nach der letzten Nacht, die der Spieler durchgeschlafen hat. Schlafen andere und er nicht, zählt er weiter. Weder das Verlassen des Servers noch ein Neustart setzt ihn zurück.

In einer Welt, die es vor der Mod schon gab, beginnt die Zählung, wenn der Spieler sie zum ersten Mal mit der Mod betritt.

## Punkte

Aus der Statistik werden Punkte berechnet. Sie bestimmen den MVP und die Erfahrung.

| Am Tag                      | Punkte |
|-----------------------------|--------|
| Je 100 zurückgelegte Blöcke | +2     |
| Jeder abgebaute Block       | +3     |
| Jeder getötete Mob          | +15    |
| Je 10 Sprünge               | +1     |
| Jeder Tod                   | -30    |

Es zählen nur volle Hunderter an Blöcken und volle Zehner an Sprüngen, und die Summe fällt nie unter 0.

## MVP

MVP ist der Spieler mit den meisten Punkten unter denen, die zusammen aufgewacht sind. Er wacht bei jedem Komfort mit [Ausgeruht](./well-rested.md) Stufe 5 auf, und zwar für 21 Minuten. Seine Karte steht in der Tagesübersicht an erster Stelle.

In dieser Nacht gibt es keinen MVP, wenn:

- nur ein Spieler geschlafen hat
- niemand mindestens 10 Punkte erreicht hat
- zwei oder mehr Spieler gleichauf vorn liegen

## Erfahrung für den Tag

Am Morgen bekommt jeder, der geschlafen hat, Erfahrung für seine eigenen Punkte, auch im Einzelspieler. Der MVP-Titel ändert daran nichts. Ein Punkt ist 0,03 Erfahrung wert, Nachkommastellen fallen weg.

| Am Tag                    | Punkte | Erfahrung |
|---------------------------|--------|-----------|
| 2000 zurückgelegte Blöcke | 40     | 1         |
| 20 getötete Mobs          | 300    | 9         |
| 500 abgebaute Blöcke      | 1500   | 45        |
| 2000 abgebaute Blöcke     | 6000   | 180       |

In Modpacks mit Mobfarmen oder Werkzeugen, die viele Blöcke auf einmal abbauen, kommen an einem Tag Tausende Punkte zusammen. **Erfahrungslimit pro Schlaf** begrenzt, was ein einzelner Schlaf bringen kann.

## Rekorde

Die Mod merkt sich drei persönliche Rekorde: Strecke, abgebaute Blöcke und getötete Mobs. Ein neuer Rekord bringt einen Erfolg auf der Übersichtskarte. Die erste Nacht mit der Mod bringt nie einen Rekord.

## Einstellungen

Sie stehen im Tab „Wertung“ des Konfigurationsmenüs.

::shot{name="menu-scoring" alt="Tab „Wertung“ des Konfigurationsmenüs"}

- Steht **Tagesübersicht** auf AUS, werden Rekorde und [eigene Erfolge](./custom-achievements.md) nicht gezählt.
- Sind Übersicht, MVP und Erfahrung alle abgeschaltet, wird nichts gezählt. Wird eines davon wieder eingeschaltet, beginnt die Zählung bei null.

### Punkte pro Aktion

::options{section="scoring"}

### MVP der Nacht

::options{section="scoring.mvp"}

### Erfahrung

::options{section="scoring.experience"}

## Speicherort

Zähler, Rekorde und erreichte Erfolge werden für jede Welt getrennt gespeichert, in `midnightthoughts_stats.json` im Weltordner.
