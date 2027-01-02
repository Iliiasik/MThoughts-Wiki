Katman, oyuncu yataktayken ekranı kaplar. Bir resim, slayt denen bir satır metin ve slaytın kalan süresini gösteren ince bir çubuk içerir. Arkadaki dünya karartılır, nişangâh gizlenir.

::shot{name="overlay-night" alt="Dolunay, gezegenler ve bir slaytla uyku katmanı"}

## Sıradan gece

Resim, o anki evresindeki aydır.

:::sprites
::sprite{name="moon_phases/full_moon" label="Dolunay"}
::sprite{name="moon_phases/waning_gibbous" label="Küçülen şişkin ay"}
::sprite{name="moon_phases/last_quarter" label="Son dördün"}
::sprite{name="moon_phases/waning_crescent" label="Küçülen hilal"}
::sprite{name="moon_phases/new_moon" label="Yeni ay"}
::sprite{name="moon_phases/waxing_crescent" label="Büyüyen hilal"}
::sprite{name="moon_phases/first_quarter" label="İlk dördün"}
::sprite{name="moon_phases/waxing_gibbous" label="Büyüyen şişkin ay"}
:::

Metnin arkasında yıldız tozu süzülür, ayın ve slaytın üzerine gelmez. Uzaktaki gezegenler ve yıldızlar belirip kaybolur. Büyük olanlar daha seyrek ve daha yavaştır.

## Kâbus

[Konforu](./comfort-system.md#konfor-neyi-değiştirir) düşük bir yerde gece kâbusa döner. Ayın yerini bir kafatası alır, ekranın kenarları kırmızı bir parıltıyla nabız gibi atar ve slaytlar kendi kategorilerinden gelir. Yıldız tozu ve uzay nesneleri gösterilmez.

::shot{name="overlay-nightmare" alt="Kâbus sırasında kafatası ve kırmızı parıltıyla uyku katmanı"}

## Slaytlar

Sıradan bir gecede her slaytın kategorisi rastgeledir.

| Kategori   | Olasılık |
|------------|----------|
| Bilgiler   | 40%      |
| Hikâye     | 30%      |
| Gerçeküstü | 30%      |

Bundan önce her slaytın nadir “Özel” kategorisinden gelme olasılığı %5 olur.

Bir slayt, kategorisinin yarısı gösterilmeden tekrarlanmaz. Kâbuslarda bu sınır üçte birdir.

Slaytlar oyunun dilinde gösterilir, bkz. [diller](./languages.md). Sunucu kendi slaytlarını ekleyebilir, bkz. [özel slaytlar](./custom-facts.md).

### Ekranda kalma süresi

Metin ne kadar uzunsa ekranda o kadar uzun kalır. Sınırları [seçeneklerdeki](#seçenekler) en kısa ve en uzun slayt süresi belirler:

- slaytların en kısa onda biri en kısa süreyi alır
- en uzun onda biri en uzun süreyi alır
- kalanlar bunların arasında yer alır

Sonraki slayt belirmeden önce önceki tamamen kaybolur. Ekrana sığmayan metin küçültülür.

## Sohbet ve mesajlar

Katman görünürken sohbet gizlidir ve fareye tepki vermez. Başlıklar ve eylem çubuğu metni de gizlenir. Oyuncu kalktığında hepsi geri gelir.

Uyuyan oyuncularla ilgili vanilla mesajlarını sunucu gizler, bkz. [sunucular için](./for-servers.md#vanilla-uyku-mesajları).

## Seçenekler

Seçenekler ayar menüsünün “Uyku katmanı” sekmesindedir, yanlarında canlı önizleme vardır.

::shot{name="menu-sleep-overlay" alt="İki önizlemeyle ayar menüsünün “Uyku katmanı” sekmesi"}

::options{section="sleepOverlay"}
