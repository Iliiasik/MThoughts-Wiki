## Instalacja

Mod instaluje się na serwerze i na każdym kliencie, w tej samej wersji. Klient bez moda lub z inną wersją nie połączy się z serwerem, a komunikat poda wersję serwera.

## Kto dostaje poranne nagrody

Mod stosuje się do zasady gry vanilla `playersSleepingPercentage`. Gdy wynosi mniej niż 100, część graczy może pominąć noc za wszystkich.

[Podsumowanie](./summary-screen.md), [Wypoczęcie](./well-rested.md) i [doświadczenie](./player-statistics.md#doświadczenie-za-dzień) trafiają tylko do graczy, którzy spali. Burze, inne wymiary i mody na sen mogą przesunąć ten moment, zobacz [kiedy przychodzi podsumowanie](./summary-screen.md#kiedy-przychodzi-podsumowanie).

## Licznik śpiących graczy

Dopóki w Overworldzie śpi choć jeden gracz, mała tabliczka pokazuje, ile osób leży w łóżkach. Obserwatorzy się nie liczą. Wygląd zależy od [motywu](./themes.md):

::sleeping-players-hud

Tabliczka stoi w lewym górnym rogu albo w prawym górnym, pod ikonami efektów. Na ekranie `F3` jest ukryta, a po `F1` znika razem z resztą interfejsu.

## Fantomy

W vanilla pominięcie nocy zeruje licznik fantomów tylko tym, którzy spali, więc pozostali mogą następnej nocy spotkać fantomy.

**Zeruj licznik fantomów tym, którzy nie spali** zeruje licznik wszystkim graczom w wymiarze poza obserwatorami.

## Komunikaty vanilla o śnie

**Ukryj oryginalne komunikaty o śnie** wyłącza komunikaty o liczbie śpiących i o pominięciu nocy. Te same informacje pokazuje licznik śpiących graczy.

## Zmiana ustawień

Operatorzy z poziomem uprawnień 2 zmieniają ustawienia serwera w [menu konfiguracji](./config.md#menu-konfiguracji), bez dostępu do jego plików. Nowe wartości są zapisywane na serwerze i od razu wysyłane do wszystkich graczy.

Plik `config/midnightthoughts/midnightthoughts.json` można też zmienić ręcznie i wczytać komendą `/midnightthoughts reload config`.

Graczy obowiązują ustawienia serwera. Z ich własnych plików pochodzą tylko [ustawienia osobiste](./config.md#ustawienia-serwera-i-osobiste).

## Opcje serwera

::shot{name="menu-server" alt="Karta „Zachowanie serwera” w menu konfiguracji"}

::options{section="server"}

::options{section="ui" only="hideSleepingPlayersHud sleepingPlayersHudPosition"}

## Obciążenie

Komfort jest liczony, gdy gracz kładzie się spać i gdy patrzy na łóżko z podpowiedzią komfortu. Dla śpiącego gracza wynik jest pamiętany przez 5 sekund.

Koszt rośnie razem z ustawieniem **Promień skanowania komfortu**: 5 bloków to do 1331 sprawdzanych bloków, 8 bloków to do 4913.

Wyłączone części nic nie robią:

- Bez nakładki slajdy nie są wysyłane do graczy.
- Ukryte HUD-y nie dostają regularnych aktualizacji.
- Bez podsumowania, MVP i doświadczenia statystyki nie są liczone.
