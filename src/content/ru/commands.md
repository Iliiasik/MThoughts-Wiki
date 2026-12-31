Все команды начинаются с `/midnightthoughts` и требуют уровень прав 2. В одиночной игре нужно включить читы.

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

Команды работают и в консоли сервера, командных блоках и функциях датапаков. Там для `comfort` и `wellrested info` нужно указать имя игрока.

## Перезагрузка

| Команда                                 | Что перечитывает                                                             |
|-----------------------------------------|------------------------------------------------------------------------------|
| `/midnightthoughts reload config`       | [Конфиг](./config.md)                                                        |
| `/midnightthoughts reload achievements` | [Свои достижения](./custom-achievements.md)                                  |
| `/midnightthoughts reload content`      | [Свои слайды](./custom-facts.md). Недостающие файлы слайдов создаются заново |
| `/midnightthoughts reload all`          | Всё перечисленное. `reload` без аргумента делает то же самое                 |

Новые данные сразу отправляются всем игрокам.

## Новый конфиг

`/midnightthoughts config recreate` создаёт новый конфиг со значениями по умолчанию и отправляет его всем игрокам.

Старый файл переименовывается в `midnightthoughts.json.backup` и заменяет прежнюю копию. Если переименовать его не удалось, команда ничего не меняет.

## Комфорт

`/midnightthoughts comfort` показывает [комфорт](./comfort-system.md) вокруг игрока. Если игрок лежит в кровати, считается место вокруг неё.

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

Закрашенный кружок означает, что категория найдена. Категории сгруппированы по знаку [веса](./comfort-system.md#веса). Категории с весом 0 попадают в раздел «Changes nothing».

## Отдых

| Команда                                                | Что делает                                        |
|--------------------------------------------------------|---------------------------------------------------|
| `/midnightthoughts wellrested grant <players> <level>` | Выдаёт [Отдых](./well-rested.md) уровня от 1 до 5 |
| `/midnightthoughts wellrested clear <players>`         | Снимает эффект                                    |
| `/midnightthoughts wellrested info [player]`           | Показывает уровень, фазу и оставшееся время       |

`<players>` принимает имена и селекторы, например `@a`. Если Отдых выключен в конфиге, `grant` ничего не делает и сообщает об этом.

```text no-copy
[Midnight Thoughts] Well Rested: Steve
  Level: 5
  Phase: 2 / 3
  Time left: 6:41 (8020 ticks)
  Duration: 15:00 (18000 ticks)
```

У MVP вместо уровня показано `MVP`.
