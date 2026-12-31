Własne slajdy pokazują się na [nakładce snu](./sleep-overlay.md) razem z wbudowanymi. Pisze się je w edytorze albo wprost w plikach. Serwer wysyła swoje slajdy wszystkim graczom.

## Edytor

Edytor jest w [menu konfiguracji](./config.md#menu-konfiguracji), w sekcjach „Edytor” i „Slajdy”. Każdy slajd ma tekst, wagę, język i kategorię.

::shot{name="menu-slides" alt="Edytor slajdów w menu konfiguracji"}

Ten sam slajd w grze:

::shot{name="overlay-custom-slide" alt="Własny slajd na nakładce snu"}

## Łączenie z wbudowanymi slajdami

Gdy kategoria ma własne slajdy, każdy slajd z tej kategorii jest z równą szansą własny albo wbudowany. Kategoria bez własnych slajdów zawsze używa wbudowanych.

Gdy **Własne slajdy zastępują wbudowane** jest WŁ., w takiej kategorii pokazują się tylko własne slajdy.

Każdy język ma własne slajdy. Gracz, którego język ich nie ma, widzi wbudowane.

## Opcje

::options{section="sleepOverlay" only="userContentReplaces specialSlideChance"}

## Pliki

Przy pierwszym uruchomieniu mod tworzy folder dla każdego z 13 [języków](./languages.md), z jednym plikiem na kategorię:

```text no-copy
config/midnightthoughts/dreams/
├── en_us/
│   ├── facts.json
│   ├── lore.json
│   ├── nightmares.json
│   ├── special.json
│   └── surreal.json
├── de_de/
└── ...
```

| Kategoria  | Plik              | Kiedy się pokazuje    |
|------------|-------------------|-----------------------|
| Fakty      | `facts.json`      | W zwykłe noce         |
| Lore       | `lore.json`       | W zwykłe noce         |
| Surrealizm | `surreal.json`    | W zwykłe noce         |
| Specjalne  | `special.json`    | W zwykłe noce, rzadko |
| Koszmary   | `nightmares.json` | Podczas koszmarów     |

Plik to lista slajdów:

```json
{
  "entries": [
    { "text": "The moon has never seen your ceiling." },
    { "text": "A rare slide.", "rarity": 0.2 }
  ]
}
```

| W edytorze   | W pliku  | Wartości                                                                                                                                          |
|--------------|----------|---------------------------------------------------------------------------------------------------------------------------------------------------|
| Tekst slajdu | `text`   | Do 300 znaków. Kody kolorów i formatowania są usuwane                                                                                             |
| Waga         | `rarity` | Od 0.01 do 1.0. Jak często slajd jest wybierany w porównaniu z innymi w kategorii: `0.5` to dwa razy rzadziej. Bez tego pola wartość wynosi `1.0` |

Zmiany w plikach wczytuje `/midnightthoughts reload content`.

## Limity

| Limit                                          | Co się dzieje po przekroczeniu                                                                                    |
|------------------------------------------------|-------------------------------------------------------------------------------------------------------------------|
| 300 znaków na slajd                            | Slajd jest pomijany. Log podaje, ile slajdów pominięto i w którym pliku                                           |
| 512 KB na wszystkie własne slajdy              | Reszta nie jest wysyłana graczom. Log podaje język i kategorię, przy których skończyło się miejsce                |
| 1 MB na slajdy, osiągnięcia i ustawienia razem | Edytory slajdów i osiągnięć są zamykane. Pliki działają dalej, a pozostałe ustawienia nadal można zmieniać w menu |

Plik z uszkodzonym JSON-em jest pomijany, a informacja trafia do logu. Pozostałe pliki są wczytywane.
