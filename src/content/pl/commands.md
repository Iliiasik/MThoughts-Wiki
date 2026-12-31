Wszystkie komendy zaczynają się od `/midnightthoughts` i wymagają poziomu uprawnień 2. W grze jednoosobowej trzeba włączyć kody.

```text no-copy
/midnightthoughts
├── reload [config | achievements | content | all]
├── config recreate
├── comfort [player]
└── wellrested
    ├── grant <players> <level>
    ├── clear <players>
    └── info [player]
```

Komendy działają też w konsoli serwera, blokach poleceń i funkcjach paczek danych. Tam `comfort` i `wellrested info` wymagają nazwy gracza.

## Przeładowanie

| Komenda                                 | Co wczytuje ponownie                                                            |
|-----------------------------------------|---------------------------------------------------------------------------------|
| `/midnightthoughts reload config`       | [Konfigurację](./config.md)                                                     |
| `/midnightthoughts reload achievements` | [Własne osiągnięcia](./custom-achievements.md)                                  |
| `/midnightthoughts reload content`      | [Własne slajdy](./custom-facts.md). Brakujące pliki slajdów są tworzone od nowa |
| `/midnightthoughts reload all`          | Wszystko powyżej. `reload` bez argumentu robi to samo                           |

Nowe dane od razu trafiają do wszystkich graczy.

## Nowa konfiguracja

`/midnightthoughts config recreate` zapisuje nową konfigurację z wartościami domyślnymi i wysyła ją wszystkim graczom.

Stary plik dostaje nazwę `midnightthoughts.json.backup` i zastępuje wcześniejszą kopię. Jeśli nie da się zmienić jego nazwy, komenda niczego nie zmienia.

## Komfort

`/midnightthoughts comfort` pokazuje [komfort](./comfort-system.md) wokół gracza, a jeśli gracz leży w łóżku, to wokół łóżka.

```text no-copy
[Midnight Thoughts] Comfort Report: Steve
  Scan radius: 5
  Adds comfort
    ● Lighting +1
    ● Carpets +1
    ○ Furniture -
    ● Decoration +1
    ○ Walls and roof -
  Takes comfort away
    ○ Macabre decor -
    ● Hostile blocks -1
    ○ Dark stone -
  Total comfort: +2
  Nightmares: no (triggers at ≤ -1)
  Sleep blocked: no (triggers at ≤ -2)
```

Pełne kółko oznacza, że kategoria została znaleziona. Kategorie są pogrupowane według znaku ich [wagi](./comfort-system.md#wagi). Te z wagą 0 są wymienione pod „Changes nothing”.

## Wypoczęcie

| Komenda                                                | Co robi                                               |
|--------------------------------------------------------|-------------------------------------------------------|
| `/midnightthoughts wellrested grant <players> <level>` | Daje [Wypoczęcie](./well-rested.md) poziomu od 1 do 5 |
| `/midnightthoughts wellrested clear <players>`         | Usuwa efekt                                           |
| `/midnightthoughts wellrested info [player]`           | Pokazuje poziom, fazę i pozostały czas                |

`<players>` przyjmuje nazwy i selektory, takie jak `@a`. Gdy Wypoczęcie jest wyłączone w konfiguracji, `grant` nic nie robi i o tym informuje.

```text no-copy
[Midnight Thoughts] Well Rested: Steve
  Level: 5
  Phase: 2 / 3
  Time left: 6:41 (8020 ticks)
  Duration: 15:00 (18000 ticks)
```

U MVP zamiast poziomu widać `MVP`.
