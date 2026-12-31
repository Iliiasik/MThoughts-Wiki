Komfort to ocena miejsca, w którym śpi gracz. Gdy gracz się kładzie, mod sprawdza bloki w promieniu 5 bloków od wezgłowia łóżka i sumuje punkty. Od wyniku zależy:

- poziom [Wypoczęcia](./well-rested.md) rano
- czy noc przyniesie koszmar
- [czy w ogóle można tam spać](#zakaz-snu)

Komfort jest mierzony raz, gdy gracz się kładzie, i nie zmienia się przez całą noc.

## Sprawdzanie łóżka

Skradanie się i patrzenie na łóżko otwiera podpowiedź komfortu.

::comfort-tooltip{found="lighting carpet furniture structure"}

::comfort-tooltip{found="macabre"}

Podpowiedź pokazuje:

- poziom w postaci pięciu pól
- wszystkie kategorie, które podnoszą komfort, a brakujące są przygaszone
- kategorie, które obniżają komfort, jeśli są blisko łóżka
- wynik: spokojny sen, koszmary albo zakaz snu

## Kategorie

Bloki należą do ośmiu kategorii. Każda znaleziona kategoria dodaje swoją wagę raz, więc pokój z jedną latarnią jest tak samo wygodny jak pokój z dwudziestoma.

| Kategoria       | Bloki                                             | Waga |
|-----------------|---------------------------------------------------|------|
| Oświetlenie     | Pochodnie, latarnie, świece i inne źródła światła | +1   |
| Dywany          | Dywany we wszystkich kolorach, dywan z mchu       | +1   |
| Meble           | Biblioteczki, skrzynie, stanowiska pracy, kotły   | +1   |
| Dekoracje       | Doniczki z roślinami i puste                      | +1   |
| Ściany i dach   | Szkło, drzwi, klapy                               | +1   |
| Mroczny wystrój | Czaszki, bloki kości, pajęczyny, róże Withera     | -1   |
| Wrogie bloki    | Spawnery, piasek dusz, netherrack                 | -1   |
| Ciemny kamień   | Łupek, obsydian, sculk                            | -1   |

Przy tych wagach komfort wynosi od -3 do +5. Wszystkie bloki każdej kategorii są na [listach bloków](#listy-bloków).

## Co zmienia komfort

| Komfort    | Noc                                              |
|------------|--------------------------------------------------|
| Od 1 do 5  | Zwykła noc, potem Wypoczęcie tego samego poziomu |
| 0          | Zwykła noc bez Wypoczęcia                        |
| -1         | Koszmar                                          |
| -2 i mniej | Gracz nie może spać                              |

Jeśli wagi podniosą komfort powyżej 5, Wypoczęcie i tak zatrzyma się na poziomie 5.

### Zakaz snu

Gdy sen jest zakazany, gracz widzi komunikat „Nie możesz spać w tak przerażającym miejscu...”. Podpowiedź komfortu ostrzega o tym wcześniej:

::comfort-tooltip{found="macabre hostile"}

Zakaz jest sprawdzany przed koszmarami, więc w miejscu, które spełnia oba warunki, gracz po prostu nie zaśnie.

## Opcje

Są na karcie „Komfort” w menu konfiguracji.

::shot{name="menu-comfort" alt="Karta „Komfort” w menu konfiguracji"}

- Gdy **Zakaz snu w okropnych miejscach** jest WYŁ., gracz może spać wszędzie, a najgorsze miejsca dają zamiast zakazu koszmar.
- Gdy **Koszmary** jest WYŁ., noc przy niskim komforcie jest zwykła, ale bez Wypoczęcia.
- Gdy **Ocena komfortu** jest WYŁ., komfort zawsze wynosi 0. Nie ma koszmarów ani zakazu snu, a Wypoczęcie dostaje tylko [MVP](./player-statistics.md#mvp).

::options{section="comfort"}

::options{section="personal" only="showComfortTooltip"}

### Wagi

Waga może być ujemna lub dodatnia. Kategoria z wagą 0 niczego nie zmienia.

::options{section="comfort.weights"}

## Dodawanie bloków

Każda kategoria to tag bloków, więc paczka danych może dodać bloki z gry lub z innych modów.

| Kategoria       | Tag                                   |
|-----------------|---------------------------------------|
| Oświetlenie     | `midnightthoughts:comfort_lighting`   |
| Dywany          | `midnightthoughts:comfort_carpet`     |
| Meble           | `midnightthoughts:comfort_furniture`  |
| Dekoracje       | `midnightthoughts:comfort_decoration` |
| Ściany i dach   | `midnightthoughts:comfort_structure`  |
| Mroczny wystrój | `midnightthoughts:comfort_macabre`    |
| Wrogie bloki    | `midnightthoughts:comfort_hostile`    |
| Ciemny kamień   | `midnightthoughts:comfort_dark`       |

Nazwa folderu zależy od wersji Minecrafta:

::::tabs{sync="version"}
:::tab{label="1.21.1"}
```
data/midnightthoughts/tags/block/comfort_furniture.json
```
:::

:::tab{label="1.20.1"}
```
data/midnightthoughts/tags/blocks/comfort_furniture.json
```
:::
::::

```json
{
  "replace": false,
  "values": [
    "minecraft:composter",
    { "id": "examplemod:oak_chair", "required": false }
  ]
}
```

- Z `"replace": false` bloki są dodawane do listy moda. Z `true` ją zastępują.
- Wpis z `"required": false` jest pomijany, gdy jego mod nie jest zainstalowany. Bez tego pola nie wczyta się cały tag.

Komenda [`/midnightthoughts comfort`](./commands.md#komfort) pokazuje operatorom wynik w grze.

## Listy bloków

::::tabs
:::tab{label="Oświetlenie"}
::blocks{category="lighting"}
:::

:::tab{label="Dywany"}
::blocks{category="carpet"}
:::

:::tab{label="Meble"}
::blocks{category="furniture"}
:::

:::tab{label="Dekoracje"}
::blocks{category="decoration"}
:::

:::tab{label="Ściany i dach"}
::blocks{category="structure"}
:::

:::tab{label="Mroczny wystrój"}
::blocks{category="macabre"}
:::

:::tab{label="Wrogie bloki"}
::blocks{category="hostile"}
:::

:::tab{label="Ciemny kamień"}
::blocks{category="dark"}
:::
::::
