Усі команди починаються з `/midnightthoughts` і потребують рівня прав 2. В одиночній грі треба ввімкнути чити.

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

Команди працюють і в консолі сервера, командних блоках та функціях датапаків. Там для `comfort` і `wellrested info` треба вказати ім'я гравця.

## Перезавантаження

| Команда                                 | Що перечитує                                                                    |
|-----------------------------------------|---------------------------------------------------------------------------------|
| `/midnightthoughts reload config`       | [Конфіг](./config.md)                                                           |
| `/midnightthoughts reload achievements` | [Свої досягнення](./custom-achievements.md)                                     |
| `/midnightthoughts reload content`      | [Свої слайди](./custom-facts.md). Файли слайдів, яких бракує, створюються знову |
| `/midnightthoughts reload all`          | Усе перелічене. `reload` без аргументу робить те саме                           |

Нові дані одразу надсилаються всім гравцям.

## Новий конфіг

`/midnightthoughts config recreate` створює новий конфіг зі стандартними значеннями й надсилає його всім гравцям.

Старий файл перейменовується на `midnightthoughts.json.backup` і замінює попередню копію. Якщо перейменувати його не вдалося, команда нічого не змінює.

## Комфорт

`/midnightthoughts comfort` показує [комфорт](./comfort-system.md) навколо гравця. Якщо гравець лежить у ліжку, оцінюється місце навколо ліжка.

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

Зафарбований кружок означає, що категорію знайдено. Категорії згруповано за знаком [ваги](./comfort-system.md#ваги). Категорії з вагою 0 потрапляють до розділу «Changes nothing».

## Відпочинок

| Команда                                                | Що робить                                             |
|--------------------------------------------------------|-------------------------------------------------------|
| `/midnightthoughts wellrested grant <players> <level>` | Видає [Відпочинок](./well-rested.md) рівня від 1 до 5 |
| `/midnightthoughts wellrested clear <players>`         | Знімає ефект                                          |
| `/midnightthoughts wellrested info [player]`           | Показує рівень, фазу й час, що лишився                |

`<players>` приймає імена й селектори, наприклад `@a`. Якщо Відпочинок вимкнено в конфігу, `grant` нічого не робить і повідомляє про це.

```text no-copy
[Midnight Thoughts] Well Rested: Steve
  Level: 5
  Phase: 2 / 3
  Time left: 6:41 (8020 ticks)
  Duration: 15:00 (18000 ticks)
```

У MVP замість рівня показано `MVP`.
