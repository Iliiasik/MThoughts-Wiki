Nakładka zasłania ekran, gdy gracz leży w łóżku. Pokazuje obraz, linię tekstu zwaną slajdem i cienki pasek z czasem, który został slajdowi. Świat za nią jest przyciemniony, a celownik ukryty.

::shot{name="overlay-night" alt="Nakładka snu z pełnią księżyca, planetami i slajdem"}

## Zwykła noc

Obrazem jest księżyc w aktualnej fazie.

:::sprites
::sprite{name="moon_phases/full_moon" label="Pełnia"}
::sprite{name="moon_phases/waning_gibbous" label="Ubywający garb"}
::sprite{name="moon_phases/last_quarter" label="Ostatnia kwadra"}
::sprite{name="moon_phases/waning_crescent" label="Ubywający sierp"}
::sprite{name="moon_phases/new_moon" label="Nów"}
::sprite{name="moon_phases/waxing_crescent" label="Przybywający sierp"}
::sprite{name="moon_phases/first_quarter" label="Pierwsza kwadra"}
::sprite{name="moon_phases/waxing_gibbous" label="Przybywający garb"}
:::

Za tekstem płynie gwiezdny pył, który omija księżyc i slajd. W oddali pojawiają się i gasną planety oraz gwiazdy. Większe są rzadsze i wolniejsze.

## Koszmar

W miejscu o niskim [komforcie](./comfort-system.md#co-zmienia-komfort) noc zmienia się w koszmar. Księżyc zastępuje czaszka, brzegi ekranu pulsują czerwienią, a slajdy pochodzą z osobnej kategorii. Gwiezdnego pyłu i obiektów kosmicznych wtedy nie ma.

::shot{name="overlay-nightmare" alt="Nakładka snu podczas koszmaru z czaszką i czerwoną poświatą"}

## Slajdy

W zwykłą noc kategoria każdego slajdu jest losowa.

| Kategoria  | Szansa |
|------------|--------|
| Fakty      | 40%    |
| Lore       | 30%    |
| Surrealizm | 30%    |

Wcześniej każdy slajd ma 5% szans, że będzie z rzadkiej kategorii „Specjalne”.

Slajd nie powtarza się, dopóki nie pokaże się połowa jego kategorii, a w koszmarach jedna trzecia.

Slajdy są w języku gry, zobacz [języki](./languages.md). Serwer może dodać własne, zobacz [własne slajdy](./custom-facts.md).

### Czas na ekranie

Im dłuższy tekst, tym dłużej zostaje na ekranie, w granicach najkrótszego i najdłuższego czasu slajdu z [opcji](#opcje):

- najkrótsza dziesiąta część slajdów ma najkrótszy czas
- najdłuższa dziesiąta część ma najdłuższy czas
- reszta mieści się pomiędzy

Poprzedni slajd znika całkowicie, zanim pojawi się następny. Tekst, który nie mieści się na ekranie, jest zmniejszany.

## Czat i komunikaty

Dopóki nakładka jest widoczna, czat jest ukryty i nie reaguje na mysz. Ukryte są też tytuły i tekst nad paskiem przedmiotów. Wszystko wraca, gdy gracz wstanie.

Komunikaty vanilla o śpiących graczach ukrywa serwer, zobacz [dla serwerów](./for-servers.md#komunikaty-vanilla-o-śnie).

## Opcje

Są na karcie „Nakładka snu” w menu konfiguracji, obok podglądu na żywo.

::shot{name="menu-sleep-overlay" alt="Karta „Nakładka snu” w menu konfiguracji z dwoma podglądami"}

::options{section="sleepOverlay"}
