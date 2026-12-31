## Installation

Die Mod kommt auf den Server und auf jeden Client, überall in derselben Version. Ein Client ohne die Mod oder mit einer anderen Version wird beim Verbinden abgewiesen, und die Meldung nennt die Version des Servers.

## Wer die Belohnungen am Morgen bekommt

Die Mod beachtet die Vanilla-Spielregel `playersSleepingPercentage`. Liegt sie unter 100, kann ein Teil der Spieler die Nacht für alle überspringen.

[Übersicht](./summary-screen.md), [Ausgeruht](./well-rested.md) und [Erfahrung](./player-statistics.md#erfahrung-für-den-tag) bekommen nur die Spieler, die geschlafen haben. Gewitter, andere Dimensionen und Schlaf-Mods können den Zeitpunkt verschieben, siehe [wann die Übersicht kommt](./summary-screen.md#wann-die-übersicht-kommt).

## Anzeige schlafender Spieler

Solange in der Oberwelt mindestens ein Spieler schläft, zeigt ein kleines Schild, wie viele im Bett liegen. Zuschauer zählen nicht mit. Das Aussehen richtet sich nach dem [Design](./themes.md):

::sleeping-players-hud

Das Schild sitzt in der oberen linken oder in der oberen rechten Ecke, dort unter den Effektsymbolen. Im `F3`-Bildschirm ist es ausgeblendet, mit `F1` verschwindet es zusammen mit der übrigen Oberfläche.

## Phantome

In Vanilla setzt das Überspringen der Nacht den Phantom-Zähler nur bei denen zurück, die geschlafen haben. Wer wach geblieben ist, kann in der nächsten Nacht Phantomen begegnen.

**Phantom-Zeit auch für Wachgebliebene zurücksetzen** setzt den Zähler bei allen Spielern der Dimension zurück, außer bei Zuschauern.

## Vanilla-Schlafmeldungen

**Vanilla-Schlafmeldungen ausblenden** unterdrückt die Meldungen über die Zahl der Schlafenden und über das Überspringen der Nacht. Dieselben Angaben macht die Anzeige schlafender Spieler.

## Einstellungen ändern

Operatoren mit Berechtigungsstufe 2 ändern die Einstellungen des Servers im [Konfigurationsmenü](./config.md#konfigurationsmenü), Zugriff auf die Dateien brauchen sie dafür nicht. Die neuen Werte werden auf dem Server gespeichert und sofort an alle Spieler gesendet.

Die Datei `config/midnightthoughts/midnightthoughts.json` lässt sich auch von Hand bearbeiten und mit `/midnightthoughts reload config` übernehmen.

Für die Spieler gelten die Einstellungen des Servers. Aus ihren eigenen Dateien kommen nur die [persönlichen Einstellungen](./config.md#server--und-persönliche-einstellungen).

## Servereinstellungen

::shot{name="menu-server" alt="Tab „Serververhalten“ des Konfigurationsmenüs"}

::options{section="server"}

::options{section="ui" only="hideSleepingPlayersHud sleepingPlayersHudPosition"}

## Last

Der Komfort wird geprüft, wenn ein Spieler ins Bett geht und wenn er ein Bett mit dem Komfort-Hinweis ansieht. Bei schlafenden Spielern wird das Ergebnis 5 Sekunden lang behalten.

Der Aufwand wächst mit **Radius der Komfortprüfung**: Bei 5 Blöcken sind es bis zu 1331 geprüfte Blöcke, bei 8 Blöcken bis zu 4913.

Abgeschaltete Teile arbeiten nicht:

- Ohne das Overlay werden keine Folien an die Spieler gesendet.
- Für ausgeblendete Anzeigen gibt es keine regelmäßigen Aktualisierungen.
- Ohne Übersicht, MVP und Erfahrung wird keine Statistik gezählt.
