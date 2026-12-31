Własne osiągnięcie jest przyznawane rano, gdy [statystyki](./player-statistics.md) od ostatniego snu spełniają jego warunki. Pojawia się na [karcie podsumowania](./summary-screen.md#karta). Każdy gracz dostaje je raz na świat.

## Edytor

Edytor jest w [menu konfiguracji](./config.md#menu-konfiguracji), w sekcjach „Edytor” i „Osiągnięcia”. Nazwę i opis można napisać osobno dla każdego języka.

::shot{name="menu-achievements" alt="Edytor osiągnięć w menu konfiguracji"}

## Plik

Osiągnięcia są zapisane w `config/midnightthoughts/achievements.json`. Zmiany w pliku wczytuje `/midnightthoughts reload achievements`, komenda podaje też, ile ich wczytano.

```json
{
  "achievements": [
    {
      "id": "quiet_day",
      "name": {
        "en_us": "Quiet day",
        "de_de": "Ruhiger Tag"
      },
      "tooltip": "No deaths and no more than 10 mobs killed",
      "conditions": {
        "deathsEq": 0,
        "mobsKilledMax": 10
      }
    }
  ]
}
```

| Pole         | Wartości                         | Znaczenie                           |
|--------------|----------------------------------|-------------------------------------|
| `id`         | `a-z`, `0-9` i `_`, do 64 znaków | Nazwa wewnętrzna. Musi być unikalna |
| `name`       | do 48 znaków                     | Nazwa na karcie podsumowania        |
| `tooltip`    | do 160 znaków                    | Opis pod nazwą. Można go pominąć    |
| `conditions` | patrz niżej                      | Co gracz musi zrobić                |

`name` i `tooltip` to jeden tekst dla wszystkich języków albo lista tekstów według kodu języka. Język, którego nie ma na liście, używa `en_us`.

## Warunki

Wszystkie warunki osiągnięcia muszą zostać spełnione tego samego dnia. Osiągnięcie bez warunków jest przyznawane pierwszej nocy.

Każda statystyka ma trzy warunki, a końcówka nazwy określa porównanie:

- `Eq` to dokładnie tyle
- `Min` to co najmniej
- `Max` to co najwyżej

| Statystyka       | Warunki                                                         |
|------------------|-----------------------------------------------------------------|
| Śmierci          | `deathsEq`, `deathsMin`, `deathsMax`                            |
| Zabite moby      | `mobsKilledEq`, `mobsKilledMin`, `mobsKilledMax`                |
| Wykopane bloki   | `blocksDestroyedEq`, `blocksDestroyedMin`, `blocksDestroyedMax` |
| Dystans          | `distanceWalkedEq`, `distanceWalkedMin`, `distanceWalkedMax`    |
| Skoki            | `jumpsEq`, `jumpsMin`, `jumpsMax`                               |
| Zadane obrażenia | `damageDealtEq`, `damageDealtMin`, `damageDealtMax`             |

Wartości od 0 do 1000000000.

:::note{type="warning" title="Jednostki dystansu i obrażeń"}
Dystans i obrażenia używają jednostek statystyk vanilla. Dystans jest w centymetrach, więc 1000 bloków to `100000`. Obrażenia są w dziesiątych częściach punktu zdrowia, więc 50 punktów obrażeń to `500`.
:::

## Niepoprawne osiągnięcia

Osiągnięcie jest pomijane, a log podaje powód, gdy ma:

- złe id
- pustą nazwę
- za długi tekst
- minimum większe niż maksimum

Gdy dwa osiągnięcia mają to samo id, zostaje pierwsze.
