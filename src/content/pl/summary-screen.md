Rano każdy gracz, który przespał noc, widzi podsumowanie: po jednej karcie na każdego z tych graczy, z tym, co zrobił od ostatniego snu.

::summary-card

Karta powyżej działa tak jak w grze. Strzałki przełączają dwóch graczy, a głowa, zegar i osiągnięcia mają podpowiedzi.

## Karta

| Część       | Co pokazuje                                                                                |
|-------------|--------------------------------------------------------------------------------------------|
| Nagłówek    | Czyja to karta i czy ten gracz został MVP                                                  |
| Głowa       | Głowa gracza. Podpowiedź wymienia nagrody z nocy, a gracz bez nagród jej nie ma            |
| Dzień       | Dzień świata                                                                               |
| Zegar       | Podpowiedź pokazuje fazę księżyca tej nocy i porę roku z [modów na pory roku](#integracje) |
| Statystyki  | Sześć [statystyk](./player-statistics.md). Liczby rosną po otwarciu karty                  |
| Osiągnięcia | Do trzech osiągnięć z tej nocy. Podpowiedź zawiera nazwę i opis                            |

Najpierw jest MVP, potem własna karta gracza, potem pozostałe.

Wygląd karty zależy od [motywu](./themes.md).

## Sterowanie

| Czynność         | Mysz                         | Klawiatura                          |
|------------------|------------------------------|-------------------------------------|
| Poprzednia karta | Przycisk ze strzałką w lewo  | Ruch w lewo, domyślnie `A`          |
| Następna karta   | Przycisk ze strzałką w prawo | Ruch w prawo, domyślnie `D`         |
| Zamknięcie       |                              | Ekwipunek, domyślnie `E`, lub `Esc` |

Podsumowanie nie zatrzymuje gry. Jeśli rano jest otwarty czat lub inny ekran, podsumowanie czeka na jego zamknięcie.

## Kiedy przychodzi podsumowanie

Podsumowanie dostają gracze, którzy spali do końca swojej nocy. Wypoczęcie, doświadczenie i MVP przychodzą w tej samej chwili.

### Overworld

Podsumowanie przychodzi, gdy spełnione są oba warunki:

- w Overworldzie jest rano
- wszyscy, którzy spali, wstali z łóżek

Przy śnie vanilla dzieje się tak, gdy wszyscy się budzą. Better Days, Seamless Sleep i podobne mody pozwalają nocy mijać, gdy gracze leżą w łóżkach, więc podsumowanie czeka, aż wstaną.

Rano to chwila, w której gra sama budzi graczy. Przesuwają ją dwa przypadki:

- Burza liczy się jako noc. Po przebudzeniu w czasie burzy podsumowanie przychodzi, gdy się skończy.
- Przy wyłączonym cyklu dnia ranek nastaje, gdy czas zostanie ustawiony na dzień.

### Sen podczas burzy

Podczas burzy gracz może spać także w dzień.

| Co się dzieje                     | Podsumowanie               |
|-----------------------------------|----------------------------|
| Burza zostaje przespana           | Tak, gdy wszyscy wstaną    |
| Gracz leży w łóżku do końca burzy | Tak, gdy burza się skończy |
| Gracz wstaje w trakcie burzy      | Nie                        |

### Wcześniejsze wstanie

Gracz, który opuści łóżko przed rankiem, nie dostaje ani podsumowania, ani nagród. Powód nie ma znaczenia: wstanie, zniszczone łóżko, obrażenia, śmierć i teleportacja liczą się tak samo.

Jeśli gracz znów się położy i prześpi do rana, dostanie wszystko jak zwykle.

### Inne wymiary

| Wymiar                                            | Kiedy przychodzi podsumowanie                                                                          |
|---------------------------------------------------|--------------------------------------------------------------------------------------------------------|
| Z zatrzymanym czasem, na przykład Twilight Forest | Zaraz po tym, jak wymiar obudzi gracza, bez czekania na ranek w Overworldzie                           |
| Z tym samym czasem co Overworld                   | Razem z rankiem w Overworldzie. Jeśli wymiar budzi graczy wcześniej, dostają wtedy osobne podsumowanie |

Gracze w wymiarze z zatrzymanym czasem nigdy nie opóźniają podsumowania w Overworldzie. Gracze, którzy budzą się razem, mają jedno podsumowanie i jednego MVP.

## Integracje

Wszystkie te mody są opcjonalne.

| Mod                                                                 | Co dodaje                                                                                |
|---------------------------------------------------------------------|------------------------------------------------------------------------------------------|
| [MCA Reborn](https://modrinth.com/mod/minecraft-comes-alive-reborn) | Gracze, którzy używają wyglądu z MCA, mają na karcie głowę z MCA                         |
| [Serene Seasons](https://modrinth.com/mod/serene-seasons)           | Pora roku i jej dzień w podpowiedzi zegara. W biomach tropikalnych widać porę tropikalną |
| [Ecliptic Seasons](https://modrinth.com/mod/ecliptic-seasons)       | Okres słoneczny i jego dzień w podpowiedzi zegara                                        |

Gdy zainstalowane są oba mody na pory roku, pokazywany jest Serene Seasons. Pora roku pochodzi z samego moda, więc tuż po przebudzeniu może przez chwilę pokazywać poprzedni dzień.

::shot{name="menu-integrations" alt="Karta „Integracje” w menu konfiguracji"}

## Opcje

::options{section="ui" only="showSummary"}

::options{section="personal" only="summaryScale"}

::options{section="integrations"}

### Rozmiar podsumowania

**Rozmiar podsumowania** to ustawienie osobiste. Każdy gracz wybiera własne, na serwerach też.

| W menu       | W pliku       | Rozmiar                                            |
|--------------|---------------|----------------------------------------------------|
| Automatyczny | `0`           | Największy rozmiar, który mieści się na ekranie    |
| 1x           | `1`           | Zgodny ze skalą interfejsu gry, jak ekrany vanilla |
| Od 2x do 4x  | Od `2` do `4` | Dwa, trzy i cztery razy większy niż 1x             |

Gdy wybrany rozmiar nie mieści się na ekranie, używany jest największy, który się mieści.
