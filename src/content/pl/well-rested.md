Po nocy w wygodnym miejscu gracz budzi się z Wypoczęciem. Efekt zwiększa szybkość, obrażenia, szybkość ataku, szybkość kopania i maksymalne zdrowie oraz powoli przywraca zdrowie.

Poziom efektu jest równy [komfortowi](./comfort-system.md) zmierzonemu, gdy gracz się położył, od 1 do 5. [MVP](./player-statistics.md#mvp) dostaje poziom 5 przy dowolnym komforcie, na własny czas 21 minut.

Efekt zaczyna się z pełnym zdrowiem. Zostaje po zmianie wymiaru oraz po wyjściu z serwera i powrocie, a znika po śmierci.

## Fazy

Efekt przechodzi przez trzy fazy równej długości i z każdą słabnie. Regeneracja nie zależy od fazy, a przy wartościach domyślnych maksymalne zdrowie też nie.

::well-rested-levels

## Nowa noc

Każda nowa noc zastępuje trwający efekt, nawet gdy nowy poziom jest niższy. Gracz z poziomem 5, który śpi w miejscu o komforcie 1, budzi się z poziomem 1.

Po nocy z komfortem 0 lub niższym trwający efekt pozostaje bez zmian.

## HUD

HUD pokazuje poziom jako cyfrę, a pozostały czas jako pasek ze znacznikami między fazami. MVP ma osobną ikonę.

Stoi w lewym dolnym rogu, w prawym dolnym albo nad paskiem głodu, gdzie bąbelki powietrza przesuwają się dla niego w górę. Są dwa style:

::well-rested-hud

## Regeneracja

Co 5 sekund efekt przywraca część maksymalnego zdrowia gracza:

```text no-copy
health = maximum health × regeneration bonus × 0.5
```

Na poziomie 5 gracz ma 30 maksymalnego zdrowia, a premia do regeneracji wynosi 0,05, więc za każdym razem wraca 0,75 zdrowia.

## Opcje

::options{section="wellRested"}

::options{section="ui" only="wellRestedHudPosition wellRestedHudStyle hideWellRestedHud"}

## Poziomy w konfiguracji

Poziomy zmienia się w [menu konfiguracji](./config.md#menu-konfiguracji), w sekcjach „Edytor” i „Wypoczęcie”, albo w sekcji `wellRested` pliku, od `level1` do `level5`.

::shot{name="menu-well-rested" alt="Edytor Wypoczęcia w menu konfiguracji"}

| W edytorze                | W pliku           | Wartości                                          |
|---------------------------|-------------------|---------------------------------------------------|
| Czas trwania w minutach   | `durationMinutes` | Od 1 do 1440, czas trwania całego efektu          |
| Premia do regeneracji w % | `regenBonus`      | Od 0.0 do 1.0, zobacz [regenerację](#regeneracja) |
| Atrybuty                  | `attributes`      | Lista [premii do atrybutów](#atrybuty)            |
| Efekty                    | `effects`         | Lista [efektów mikstur](#efekty-mikstur)          |

Po zmianie w konfiguracji trwający efekt od razu używa nowego czasu i nowej regeneracji. Nowe atrybuty i efekty mikstur działają od następnej fazy.

### Atrybuty

Edytor podpowiada atrybuty po nazwie i id:

::shot{name="menu-attribute-list" alt="Podpowiedzi atrybutów w edytorze Wypoczęcia"}

```json
{
  "id": "minecraft:generic.movement_speed",
  "operation": "add_multiplied_base",
  "phase1": 0.25,
  "phase2": 0.15,
  "phase3": 0.08
}
```

- `id` może być dowolnym atrybutem w grze, także z innych modów.
- `operation` określa, jak stosowana jest wartość.
- `phase1`, `phase2` i `phase3` zawierają wartość dla każdej fazy.

Jeśli atrybut jest na liście dwa razy, liczy się pierwszy wpis.

| W pliku                | W edytorze            | Co robi                                                                            | Wartości           |
|------------------------|-----------------------|------------------------------------------------------------------------------------|--------------------|
| `add_value`            | Stała premia          | Dodaje liczbę. `1.5` dla obrażeń ataku dodaje 1,5 obrażeń do każdego ciosu         | Od -10000 do 10000 |
| `add_multiplied_base`  | % wartości bazowej    | Dodaje część wartości bazowej. `0.25` dla szybkości ruchu przyspiesza gracza o 25% | Od -100 do 100     |
| `add_multiplied_total` | % wartości całkowitej | Mnoży wartość po wszystkich innych modyfikatorach. `0.1` zwiększa wynik o 10%      | Od -100 do 100     |

Nazwy z 1.20.1, `addition`, `multiply_base` i `multiply_total`, działają w każdej wersji.

Id atrybutów zależą od wersji Minecrafta:

::::tabs{sync="version"}
:::tab{label="1.21.1"}

| Atrybut            | ID                                   |
|--------------------|--------------------------------------|
| Szybkość ruchu     | `minecraft:generic.movement_speed`   |
| Obrażenia ataku    | `minecraft:generic.attack_damage`    |
| Szybkość ataku     | `minecraft:generic.attack_speed`     |
| Szybkość kopania   | `minecraft:player.block_break_speed` |
| Maksymalne zdrowie | `minecraft:generic.max_health`       |

:::

:::tab{label="1.20.1"}

| Atrybut            | ID                                 |
|--------------------|------------------------------------|
| Szybkość ruchu     | `minecraft:generic.movement_speed` |
| Obrażenia ataku    | `minecraft:generic.attack_damage`  |
| Szybkość ataku     | `minecraft:generic.attack_speed`   |
| Maksymalne zdrowie | `minecraft:generic.max_health`     |

Minecraft 1.20.1 nie ma atrybutu szybkości kopania, więc domyślne poziomy jej nie zmieniają.
:::
::::

Pusta lista `[]` oznacza brak premii. Gdy brakuje klucza `attributes`, poziom odzyskuje domyślną listę.

### Efekty mikstur

```json
{
  "id": "minecraft:night_vision",
  "phase1": 0,
  "phase2": 0,
  "phase3": -1
}
```

Liczby to poziomy efektu mikstury: `0` to poziom I, `1` to poziom II, aż do `255`. `-1` oznacza brak efektu w tej fazie, więc ten przykład daje widzenie w ciemności w pierwszych dwóch fazach.

Efekty mikstur mają ikonę, ale bez cząsteczek, i kończą się razem z Wypoczęciem. Domyślne poziomy ich nie mają.

:::note{type="warning"}
Efekt mikstury z listy jest usuwany według typu. Jeśli gracz wypił też miksturę z tym samym efektem, kończy się ona razem z Wypoczęciem.
:::

Atrybut lub efekt mikstury o nieznanym id, na przykład z niezainstalowanego moda, zostaje w pliku i jest pomijany. Log wymienia go raz.

## Komendy i skrypty

Operatorzy dają, usuwają i sprawdzają efekt komendą [`/midnightthoughts wellrested`](./commands.md#wypoczęcie). Skrypty [KubeJS](./kubejs.md) i mody używające [Java API](./java-api.md) mogą na niego reagować.
