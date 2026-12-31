Özel başarım, son uykudan bu yana toplanan [istatistikler](./player-statistics.md) koşullarını karşıladığında sabah verilir. [Özet kartında](./summary-screen.md#kart) görünür. Her oyuncu onu dünya başına bir kez alır.

## Düzenleyici

Düzenleyici [ayar menüsünde](./config.md#ayar-menüsü), “Düzenleyici” ve “Başarımlar” altındadır. Ad ve açıklama her dil için ayrı yazılabilir.

::shot{name="menu-achievements" alt="Ayar menüsündeki başarım düzenleyicisi"}

## Dosya

Başarımlar `config/midnightthoughts/achievements.json` içinde saklanır. Dosyadaki değişiklikler `/midnightthoughts reload achievements` ile uygulanır, komut kaç başarımın yüklendiğini de gösterir.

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

| Alan         | Değerler                                  | Anlamı                                  |
|--------------|-------------------------------------------|-----------------------------------------|
| `id`         | `a-z`, `0-9` ve `_`, en fazla 64 karakter | İç ad. Benzersiz olmalıdır              |
| `name`       | en fazla 48 karakter                      | Özet kartındaki ad                      |
| `tooltip`    | en fazla 160 karakter                     | Adın altındaki açıklama. Yazılmayabilir |
| `conditions` | aşağıya bakın                             | Oyuncunun ne yapması gerektiği          |

`name` ve `tooltip`, bütün diller için tek bir metin ya da dil koduna göre bir metin listesidir. Listede olmayan bir dil `en_us` metnini kullanır.

## Koşullar

Bir başarımın bütün koşulları aynı gün içinde karşılanmalıdır. Koşulsuz bir başarım ilk gece verilir.

Her istatistiğin üç koşulu vardır ve adın sonu karşılaştırmayı belirler:

- `Eq` tam olarak demektir
- `Min` en az demektir
- `Max` en fazla demektir

| İstatistik           | Koşullar                                                        |
|----------------------|-----------------------------------------------------------------|
| Ölümler              | `deathsEq`, `deathsMin`, `deathsMax`                            |
| Öldürülen yaratıklar | `mobsKilledEq`, `mobsKilledMin`, `mobsKilledMax`                |
| Kazılan bloklar      | `blocksDestroyedEq`, `blocksDestroyedMin`, `blocksDestroyedMax` |
| Mesafe               | `distanceWalkedEq`, `distanceWalkedMin`, `distanceWalkedMax`    |
| Zıplamalar           | `jumpsEq`, `jumpsMin`, `jumpsMax`                               |
| Verilen hasar        | `damageDealtEq`, `damageDealtMin`, `damageDealtMax`             |

Değerler 0 ile 1000000000 arasındadır.

:::note{type="warning" title="Mesafe ve hasar birimleri"}
Mesafe ve hasar, vanilla istatistiklerinin birimlerini kullanır. Mesafe santimetredir, yani 1000 blok `100000` eder. Hasar, can puanının onda biridir, yani 50 hasar puanı `500` eder.
:::

## Geçersiz başarımlar

Bir başarım şu durumlarda atlanır ve nedeni günlüğe yazılır:

- kimliği yanlışsa
- adı boşsa
- metni çok uzunsa
- en küçük değeri en büyük değerinden fazlaysa

İki başarımın kimliği aynıysa ilki kalır.
