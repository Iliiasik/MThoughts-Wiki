Özel slaytlar [uyku katmanında](./sleep-overlay.md) yerleşik olanlarla birlikte gösterilir. Düzenleyicide ya da doğrudan dosyalarda yazılırlar. Sunucu, slaytlarını bütün oyunculara gönderir.

## Düzenleyici

Düzenleyici [ayar menüsünde](./config.md#ayar-menüsü), “Düzenleyici” ve “Slaytlar” altındadır. Her slaytın bir metni, ağırlığı, dili ve kategorisi vardır.

::shot{name="menu-slides" alt="Ayar menüsündeki slayt düzenleyicisi"}

Aynı slayt oyunda:

::shot{name="overlay-custom-slide" alt="Uyku katmanında özel bir slayt"}

## Yerleşik slaytlarla karışım

Bir kategoride özel slaytlar varsa o kategorinin her slaytı eşit olasılıkla özel ya da yerleşik olur. Özel slaytı olmayan bir kategori her zaman yerleşik olanları kullanır.

**Özel slaytlar yerleşik olanların yerine geçer** AÇIK olduğunda böyle bir kategoride yalnızca özel slaytlar gösterilir.

Her dilin kendi slaytları vardır. Dilinde özel slayt olmayan oyuncu yerleşik olanları görür.

## Seçenekler

::options{section="sleepOverlay" only="userContentReplaces specialSlideChance"}

## Dosyalar

İlk açılışta mod, 13 [dilin](./languages.md) her biri için bir klasör oluşturur, her kategoriye bir dosya düşer:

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

| Kategori   | Dosya             | Ne zaman gösterilir        |
|------------|-------------------|----------------------------|
| Bilgiler   | `facts.json`      | Sıradan gecelerde          |
| Hikâye     | `lore.json`       | Sıradan gecelerde          |
| Gerçeküstü | `surreal.json`    | Sıradan gecelerde          |
| Özel       | `special.json`    | Sıradan gecelerde, nadiren |
| Kâbuslar   | `nightmares.json` | Kâbuslar sırasında         |

Dosya bir slayt listesidir:

```json
{
  "entries": [
    { "text": "The moon has never seen your ceiling." },
    { "text": "A rare slide.", "rarity": 0.2 }
  ]
}
```

| Düzenleyicide | Dosyada  | Değerler                                                                                                                                         |
|---------------|----------|--------------------------------------------------------------------------------------------------------------------------------------------------|
| Slayt metni   | `text`   | En fazla 300 karakter. Renk ve biçim kodları silinir                                                                                             |
| Ağırlık       | `rarity` | 0.01 ile 1.0 arası. Slaytın kategorisindeki diğerlerine göre ne sıklıkta seçildiği: `0.5` yarısı kadar sık demektir. Alan yoksa değer `1.0` olur |

Dosyalardaki değişiklikler `/midnightthoughts reload content` ile uygulanır.

## Sınırlar

| Sınır                                            | Aşılınca ne olur                                                                                                     |
|--------------------------------------------------|----------------------------------------------------------------------------------------------------------------------|
| Slayt başına 300 karakter                        | Slayt atlanır. Günlük, kaç slaytın atlandığını ve hangi dosyada olduklarını gösterir                                 |
| Bütün özel slaytlar için 512 KB                  | Kalanı oyunculara gönderilmez. Günlük, sınıra hangi dil ve kategoride ulaşıldığını gösterir                          |
| Slaytlar, başarımlar ve ayarlar için toplam 1 MB | Slayt ve başarım düzenleyicileri kapanır. Dosyalar çalışmaya devam eder, diğer ayarlar menüden yine değiştirilebilir |

Bozuk JSON içeren bir dosya atlanır ve günlüğe yazılır. Diğer dosyalar yüklenir.
