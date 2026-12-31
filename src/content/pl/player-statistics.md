Mod liczy sześć statystyk każdego gracza i pokazuje je na [karcie podsumowania](./summary-screen.md).

::summary-card

| Statystyka | Co jest liczone                                                                                                    |
|------------|--------------------------------------------------------------------------------------------------------------------|
| Wykopałeś  | Wykopane bloki                                                                                                     |
| Przebyłeś  | Dystans w blokach: pieszo, wpław, w locie, na elytrach, w łodziach i wagonikach, na koniach, świniach i striderach |
| Zabiłeś    | Zabite moby                                                                                                        |
| Zginąłeś   | Śmierci                                                                                                            |
| Skoczyłeś  | Skoki                                                                                                              |
| Zadałeś    | Zadane obrażenia                                                                                                   |

Każdy gracz ma własny licznik, który zaczyna się po ostatniej przespanej w całości nocy. Gdy inni śpią, a ten gracz nie, licznik działa dalej. Wyjście z serwera i restart go nie zerują.

W świecie, który istniał przed instalacją moda, liczenie zaczyna się, gdy gracz pierwszy raz wejdzie do niego z modem.

## Punkty

Statystyki są zamieniane na punkty. Korzystają z nich i MVP, i doświadczenie.

| W ciągu dnia                | Punkty |
|-----------------------------|--------|
| Każde 100 przebytych bloków | +2     |
| Każdy wykopany blok         | +3     |
| Każdy zabity mob            | +15    |
| Każde 10 skoków             | +1     |
| Każda śmierć                | -30    |

Liczą się tylko pełne setki bloków i pełne dziesiątki skoków, a wynik nigdy nie spada poniżej 0.

## MVP

MVP to gracz z największą liczbą punktów spośród tych, którzy obudzili się razem. Budzi się z [Wypoczęciem](./well-rested.md) poziomu 5 przy dowolnym komforcie, na 21 minut, a jego karta jest pierwsza na ekranie podsumowania.

Noc nie ma MVP, gdy:

- spał tylko jeden gracz
- nikt nie zdobył co najmniej 10 punktów
- najwyższy wynik ma dwóch lub więcej graczy

## Doświadczenie za dzień

Rano każdy gracz, który spał, dostaje doświadczenie za własne punkty, w grze jednoosobowej też. Tytuł MVP tego nie zmienia. Jeden punkt jest wart 0,03 doświadczenia, a część ułamkowa przepada.

| W ciągu dnia           | Punkty | Doświadczenie |
|------------------------|--------|---------------|
| 2000 przebytych bloków | 40     | 1             |
| 20 zabitych mobów      | 300    | 9             |
| 500 wykopanych bloków  | 1500   | 45            |
| 2000 wykopanych bloków | 6000   | 180           |

W paczkach z farmami mobów lub narzędziami, które kopią wiele bloków naraz, jeden dzień może dać tysiące punktów. **Limit doświadczenia za sen** ogranicza to, co daje jeden sen.

## Rekordy

Mod przechowuje trzy rekordy osobiste: dystans, wykopane bloki i zabite moby. Pobicie rekordu daje osiągnięcie na karcie podsumowania. Pierwsza noc z modem nigdy nie daje rekordu.

## Opcje

Są na karcie „Punktacja” w menu konfiguracji.

::shot{name="menu-scoring" alt="Karta „Punktacja” w menu konfiguracji"}

- Gdy **Ekran podsumowania** jest WYŁ., rekordy i [własne osiągnięcia](./custom-achievements.md) nie są liczone.
- Gdy podsumowanie, MVP i doświadczenie są wyłączone jednocześnie, nic nie jest liczone. Po ponownym włączeniu którejś z tych opcji liczenie zaczyna się od zera.

### Punkty za czynność

::options{section="scoring"}

### MVP nocy

::options{section="scoring.mvp"}

### Doświadczenie

::options{section="scoring.experience"}

## Przechowywanie

Liczniki, rekordy i zdobyte osiągnięcia są zapisywane osobno dla każdego świata, w pliku `midnightthoughts_stats.json` w folderze świata.
