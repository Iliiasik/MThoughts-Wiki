Sabah, geceyi uyuyarak geçiren her oyuncu özeti görür: bu oyuncuların her biri için, son uykusundan bu yana yaptıklarını gösteren bir kart.

::summary-card

Yukarıdaki kart oyundaki gibi çalışır. Oklar iki oyuncu arasında geçiş yapar, kafa, saat ve başarımların ipuçları vardır.

## Kart

| Bölüm         | Ne gösterir                                                                                |
|---------------|--------------------------------------------------------------------------------------------|
| Başlık        | Kartın kime ait olduğu ve bu oyuncunun MVP olup olmadığı                                   |
| Kafa          | Oyuncunun kafası. İpucu gecenin ödüllerini listeler, ödülü olmayan oyuncunun ipucu olmaz   |
| Gün           | Dünyanın günü                                                                              |
| Saat          | İpucu, gecenin ay evresini ve [mevsim modlarından](#entegrasyonlar) gelen mevsimi gösterir |
| İstatistikler | Altı [istatistik](./player-statistics.md). Kart açılırken sayılar yükselir                 |
| Başarımlar    | Gecenin en fazla üç başarımı. İpucunda ad ve açıklama vardır                               |

Önce MVP, sonra oyuncunun kendi kartı, sonra diğer herkes gelir.

Kartın görünümü [temaya](./themes.md) bağlıdır.

## Kontroller

| Eylem        | Fare           | Klavye                                |
|--------------|----------------|---------------------------------------|
| Önceki kart  | Sol ok düğmesi | Sola hareket, varsayılan `A`          |
| Sonraki kart | Sağ ok düğmesi | Sağa hareket, varsayılan `D`          |
| Kapatma      |                | Envanter, varsayılan `E`, ya da `Esc` |

Özet oyunu duraklatmaz. Sabah sohbet ya da başka bir ekran açıksa kapanmasını bekler.

## Özet ne zaman gelir

Özet, gecesi bitene kadar uyuyan oyunculara verilir. Dinlenmişlik, deneyim ve MVP aynı anda gelir.

### Overworld

Özet, iki koşul birden sağlandığında gelir:

- Overworld'de sabah olduğunda
- uyuyan her oyuncu yataktan kalktığında

Vanilla uykuda bu, herkes uyandığında olur. Better Days, Seamless Sleep ve benzeri modlar oyuncular yataktayken geceyi geçirir, bu yüzden özet onların kalkmasını bekler.

Sabah, oyunun oyuncuları kendisinin uyandırdığı zamandır. İki durum onu değiştirir:

- Gök gürültülü fırtına gece sayılır. Fırtınada uyanıldığında özet, fırtına bitince gelir.
- Gün döngüsü kapalıysa sabah, zaman gündüze ayarlandığında gelir.

### Fırtınada uyuma

Gök gürültülü fırtınada oyuncu gündüz de uyuyabilir.

| Ne olur                                   | Özet                     |
|-------------------------------------------|--------------------------|
| Fırtına uyuyarak geçilir                  | Evet, herkes kalktığında |
| Oyuncu fırtına bitene kadar yatakta kalır | Evet, fırtına bittiğinde |
| Oyuncu fırtına sırasında kalkar           | Hayır                    |

### Yataktan erken kalkma

Sabahtan önce yataktan kalkan oyuncu özet de ödül de almaz. Nedeni önemli değildir: kalkmak, kırılan yatak, hasar, ölüm ve ışınlanma aynı sayılır.

Oyuncu yeniden yatıp sabaha kadar uyursa her şey her zamanki gibi verilir.

### Diğer boyutlar

| Boyut                                  | Özet ne zaman gelir                                                                                   |
|----------------------------------------|-------------------------------------------------------------------------------------------------------|
| Zamanı durmuş, örneğin Twilight Forest | Boyut oyuncuyu uyandırır uyandırmaz, Overworld sabahını beklemeden                                    |
| Zamanı Overworld ile aynı              | Overworld sabahıyla birlikte. Boyut oyuncuları daha erken uyandırırsa o anda kendi özetlerini alırlar |

Zamanı durmuş bir boyuttaki oyuncular Overworld özetini hiçbir zaman geciktirmez. Birlikte uyananlar tek bir özeti ve tek bir MVP'yi paylaşır.

## Entegrasyonlar

Bu modların hepsi isteğe bağlıdır.

| Mod                                                                 | Ne ekler                                                                              |
|---------------------------------------------------------------------|---------------------------------------------------------------------------------------|
| [MCA Reborn](https://modrinth.com/mod/minecraft-comes-alive-reborn) | MCA görünümünü kullanan oyuncuların kartında MCA kafası yer alır                      |
| [Serene Seasons](https://modrinth.com/mod/serene-seasons)           | Saat ipucunda mevsim ve mevsimin günü. Tropikal biyomlarda tropikal mevsim gösterilir |
| [Ecliptic Seasons](https://modrinth.com/mod/ecliptic-seasons)       | Saat ipucunda güneş dönemi ve dönemin günü                                            |

İki mevsim modu da yüklüyse Serene Seasons gösterilir. Mevsim, modun kendisinden gelir, bu yüzden uyandıktan hemen sonra kısa bir an önceki günü gösterebilir.

::shot{name="menu-integrations" alt="Ayar menüsünün “Entegrasyonlar” sekmesi"}

## Seçenekler

::options{section="ui" only="showSummary"}

::options{section="personal" only="summaryScale"}

::options{section="integrations"}

### Özet boyutu

**Özet boyutu** kişisel bir ayardır. Her oyuncu kendininkini seçer, sunucularda da.

| Menüde          | Dosyada           | Boyut                                               |
|-----------------|-------------------|-----------------------------------------------------|
| Otomatik        | `0`               | Ekrana sığan en büyük boyut                         |
| 1x              | `1`               | Vanilla ekranları gibi oyunun arayüz ölçeğini izler |
| 2x ile 4x arası | `2` ile `4` arası | 1x boyutunun iki, üç ve dört katı                   |

Seçilen boyut ekrana sığmazsa sığan en büyük boyut kullanılır.
