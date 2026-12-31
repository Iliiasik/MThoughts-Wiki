Bütün komutlar `/midnightthoughts` ile başlar ve 2. yetki seviyesini gerektirir. Tek oyunculu modda hilelerin açık olması gerekir.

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

Komutlar sunucu konsolunda, komut bloklarında ve veri paketi işlevlerinde de çalışır. Orada `comfort` ve `wellrested info` için oyuncu adı gerekir.

## Yeniden yükleme

| Komut                                   | Neyi yeniden okur                                                              |
|-----------------------------------------|--------------------------------------------------------------------------------|
| `/midnightthoughts reload config`       | [Ayar dosyasını](./config.md)                                                  |
| `/midnightthoughts reload achievements` | [Özel başarımları](./custom-achievements.md)                                   |
| `/midnightthoughts reload content`      | [Özel slaytları](./custom-facts.md). Eksik slayt dosyaları yeniden oluşturulur |
| `/midnightthoughts reload all`          | Yukarıdakilerin tümünü. Bağımsız değişken olmadan `reload` da aynısını yapar   |

Yeni veriler bütün oyunculara hemen gönderilir.

## Yeni ayar dosyası

`/midnightthoughts config recreate` varsayılan değerlerle yeni bir ayar dosyası yazar ve bütün oyunculara gönderir.

Eski dosyanın adı `midnightthoughts.json.backup` olur ve önceki yedeğin yerine geçer. Dosya yeniden adlandırılamazsa komut hiçbir şeyi değiştirmez.

## Konfor

`/midnightthoughts comfort` oyuncunun çevresindeki [konforu](./comfort-system.md) gösterir. Oyuncu yatıyorsa yatağın çevresine bakılır.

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

Dolu daire, kategorinin bulunduğunu gösterir. Kategoriler [ağırlıklarının](./comfort-system.md#ağırlıklar) işaretine göre gruplanır. Ağırlığı 0 olanlar “Changes nothing” altında listelenir.

## Dinlenmişlik

| Komut                                                  | Ne yapar                                                      |
|--------------------------------------------------------|---------------------------------------------------------------|
| `/midnightthoughts wellrested grant <players> <level>` | 1 ile 5 arası seviyede [Dinlenmişlik](./well-rested.md) verir |
| `/midnightthoughts wellrested clear <players>`         | Efekti kaldırır                                               |
| `/midnightthoughts wellrested info [player]`           | Seviyeyi, evreyi ve kalan süreyi gösterir                     |

`<players>` adları ve `@a` gibi seçicileri kabul eder. Dinlenmişlik ayarlarda kapalıysa `grant` hiçbir şey yapmaz ve bunu bildirir.

```text no-copy
[Midnight Thoughts] Well Rested: Steve
  Level: 5
  Phase: 2 / 3
  Time left: 6:41 (8020 ticks)
  Duration: 15:00 (18000 ticks)
```

MVP oyuncusunda seviye `MVP` olarak görünür.
