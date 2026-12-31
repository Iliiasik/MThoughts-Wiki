Wszystkie ustawienia są w jednym pliku, `config/midnightthoughts/midnightthoughts.json`, który powstaje przy pierwszym uruchomieniu. Menu konfiguracji zmienia ten sam plik z poziomu gry.

Każda opcja na tej wiki jest pokazana z wartością domyślną. Liczby pod wartością to jej zakres.

## Menu konfiguracji

| Loader          | Gdzie się otwiera                                                                      |
|-----------------|----------------------------------------------------------------------------------------|
| Forge, NeoForge | Mody, Midnight Thoughts, Konfiguracja                                                  |
| Fabric          | [Mod Menu](https://modrinth.com/mod/modmenu), Midnight Thoughts, przycisk konfiguracji |

::shot{name="menu-main" alt="Główna strona menu konfiguracji"}

| Karta              | W pliku        | Co zawiera                                                                                                                                                                    |
|--------------------|----------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Nakładka snu       | `sleepOverlay` | Obraz, tło, slajdy i tekst [nakładki snu](./sleep-overlay.md), ukrywanie czatu i komunikatów                                                                                  |
| Interfejs          | `ui`           | [Motyw](./themes.md), [ekran podsumowania](./summary-screen.md), [HUD wypoczęcia](./well-rested.md#hud) i [licznik śpiących graczy](./for-servers.md#licznik-śpiących-graczy) |
| Punktacja          | `scoring`      | [Punkty, MVP i doświadczenie](./player-statistics.md#punkty)                                                                                                                  |
| Komfort            | `comfort`      | [Komfort](./comfort-system.md), koszmary, zakaz snu i wagi                                                                                                                    |
| Zachowanie serwera | `server`       | [Fantomy i komunikaty vanilla](./for-servers.md#opcje-serwera)                                                                                                                |
| Integracje         | `integrations` | [Mody na pory roku](./summary-screen.md#integracje)                                                                                                                           |
| Edytor             |                | [Slajdy](./custom-facts.md), [osiągnięcia](./custom-achievements.md) i [poziomy Wypoczęcia](./well-rested.md#poziomy-w-konfiguracji)                                          |
| Osobiste           | `personal`     | Rozmiar podsumowania i podpowiedź komfortu                                                                                                                                    |

Zmiany są zapisywane przyciskiem „Zapisz”. Przy wyjściu z niezapisanymi zmianami menu pyta, co z nimi zrobić. „Resetuj” przywraca wartości domyślne na jednej karcie. „Resetuj wszystko” przywraca wszystkie ustawienia, a poprzedni plik po zapisie zostaje jako `midnightthoughts.json.backup`.

### W menu głównym i w świecie

| Gdzie jest otwarte menu                                           | Co można zmienić                                                                                                  |
|-------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------|
| Menu główne                                                       | Własny plik gracza                                                                                                |
| Gra jednoosobowa albo świat, który ten gracz otworzył w sieci LAN | Wszystko. Zmiany od razu działają w uruchomionym świecie                                                          |
| Serwer, operator z poziomem uprawnień 2                           | Wszystko. Ustawienia serwera są zapisywane na serwerze i wysyłane do wszystkich graczy, a osobiste w pliku gracza |
| Serwer, pozostali gracze                                          | Ustawienia osobiste. Ustawienia serwera są tylko do odczytu                                                       |
| Serwer bez moda                                                   | Ustawienia osobiste                                                                                               |

Jeśli ktoś inny zmieni ustawienia serwera, gdy menu jest otwarte, menu zaproponuje wczytanie nowych wartości albo dalszą edycję.

## Ustawienia serwera i osobiste

Na serwerze nakładka, motyw, HUD-y, komfort i cała reszta korzystają z ustawień serwera. Wyjątkiem jest karta „Osobiste”: jej ustawienia zawsze pochodzą z pliku gracza.

::options{section="personal"}

## Opcje interfejsu

::shot{name="menu-interface" alt="Karta „Interfejs” w menu konfiguracji"}

::options{section="ui"}

Pozostałe opcje są na stronach swoich funkcji: [nakładka snu](./sleep-overlay.md#opcje), [Wypoczęcie](./well-rested.md#opcje), [punktacja](./player-statistics.md#opcje), [komfort](./comfort-system.md#opcje), [serwer](./for-servers.md#opcje-serwera) i [integracje](./summary-screen.md#opcje).

## Plik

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

Niektóre wartości są w pliku zapisane inaczej niż w menu:

| Wartość     | W menu    | W pliku         |
|-------------|-----------|-----------------|
| Przełącznik | WŁ., WYŁ. | `true`, `false` |
| Procent     | 40%       | `0.4`           |
| Czas slajdu | 6 s       | `6000`          |

- `/midnightthoughts reload config` wczytuje plik zmieniony ręcznie, bez ponownego uruchamiania.
- `/midnightthoughts config recreate` zapisuje nowy plik z wartościami domyślnymi, a stary zostawia jako `midnightthoughts.json.backup`.

Menu nadpisuje cały plik, więc ręczna zmiana, która nie została wczytana, przepadnie przy następnym zapisie z menu.

## Sprawdzanie

Plik jest sprawdzany przy każdym odczycie, a każda poprawka trafia do logu.

| Problem                                                           | Wynik                                                                            |
|-------------------------------------------------------------------|----------------------------------------------------------------------------------|
| Liczba poza zakresem                                              | Zmieniana na najbliższą dozwoloną                                                |
| **Najdłuższy czas slajdu** krótszy niż **Najkrótszy czas slajdu** | Podnoszony do tej samej wartości                                                 |
| Nieznana nazwa, na przykład motyw, którego nie ma                 | Przywracana do domyślnej                                                         |
| Nieznana operacja atrybutu                                        | Zamieniana na stałą premię, `add_value`                                          |
| Brak opcji lub sekcji                                             | Dodawana z wartością domyślną                                                    |
| Brak poziomu Wypoczęcia                                           | Dodawany z wartościami domyślnymi                                                |
| Atrybut lub efekt bez `id`                                        | Usuwany                                                                          |
| Plik z niepoprawnym JSON-em                                       | Dostaje nazwę `midnightthoughts.json.broken`, a obok powstaje nowy plik domyślny |

Konfiguracja i statystyki są najpierw zapisywane w pliku tymczasowym, a potem przenoszone na miejsce, więc awaria podczas zapisu ich nie uszkodzi.
