Bütün ayarlar tek bir dosyadadır: `config/midnightthoughts/midnightthoughts.json`. Dosya ilk açılışta oluşturulur. Ayar menüsü aynı dosyayı oyunun içinden değiştirir.

Bu wikideki her seçenek varsayılan değeriyle gösterilir. Değerin altındaki sayılar aralığıdır.

## Ayar menüsü

| Yükleyici       | Nereden açılır                                                                |
|-----------------|-------------------------------------------------------------------------------|
| Forge, NeoForge | Modlar, Midnight Thoughts, Ayarlar                                            |
| Fabric          | [Mod Menu](https://modrinth.com/mod/modmenu), Midnight Thoughts, ayar düğmesi |

::shot{name="menu-main" alt="Ayar menüsünün ana sayfası"}

| Sekme            | Dosyada        | Ne içerir                                                                                                                                                                      |
|------------------|----------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Uyku katmanı     | `sleepOverlay` | [Uyku katmanının](./sleep-overlay.md) resmi, arka planı, slaytları ve metni, sohbetin ve mesajların gizlenmesi                                                                 |
| Arayüz           | `ui`           | [Tema](./themes.md), [günlük özet ekranı](./summary-screen.md), [Dinlenmişlik HUD'u](./well-rested.md#hud) ve [uyuyan oyuncular HUD'u](./for-servers.md#uyuyan-oyuncular-hudu) |
| Puanlama         | `scoring`      | [Puanlar, MVP ve deneyim](./player-statistics.md#puanlar)                                                                                                                      |
| Konfor           | `comfort`      | [Konfor](./comfort-system.md), kâbuslar, uyku engeli ve ağırlıklar                                                                                                             |
| Sunucu davranışı | `server`       | [Hayaletler ve vanilla mesajları](./for-servers.md#sunucu-seçenekleri)                                                                                                         |
| Entegrasyonlar   | `integrations` | [Mevsim modları](./summary-screen.md#entegrasyonlar)                                                                                                                           |
| Düzenleyici      |                | [Slaytlar](./custom-facts.md), [başarımlar](./custom-achievements.md) ve [Dinlenmişlik seviyeleri](./well-rested.md#ayarlardaki-seviyeler)                                     |
| Kişisel          | `personal`     | Özet boyutu ve konfor ipucu                                                                                                                                                    |

Değişiklikler “Kaydet” ile yazılır. Kaydedilmemiş değişikliklerle çıkarken menü ne yapılacağını sorar. “Sıfırla” bir sekmeyi varsayılan değerlere döndürür. “Tümünü sıfırla” bütün ayarları döndürür ve kaydedildiğinde önceki dosyayı `midnightthoughts.json.backup` olarak saklar.

### Ana menüde ve dünyada

| Menünün açıldığı yer                                   | Neler değiştirilebilir                                                                                                            |
|--------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------|
| Ana menü                                               | Oyuncunun kendi dosyası                                                                                                           |
| Tek oyunculu mod ya da bu oyuncunun LAN'a açtığı dünya | Her şey. Değişiklikler çalışan dünyada hemen geçerli olur                                                                         |
| Sunucu, 2. yetki seviyesindeki operatör                | Her şey. Sunucu ayarları sunucuya kaydedilir ve bütün oyunculara gönderilir, kişisel ayarlar oyuncunun kendi dosyasına kaydedilir |
| Sunucu, diğer oyuncular                                | Kişisel ayarlar. Sunucu ayarları salt okunurdur                                                                                   |
| Modun olmadığı sunucu                                  | Kişisel ayarlar                                                                                                                   |

Menü açıkken sunucu ayarlarını başka biri değiştirirse menü yeni değerleri yüklemeyi ya da düzenlemeye devam etmeyi önerir.

## Sunucu ayarları ve kişisel ayarlar

Sunucuda katman, tema, HUD'lar, konfor ve geri kalan her şey sunucunun ayarlarına uyar. Tek istisna “Kişisel” sekmesidir: buradaki ayarlar her zaman oyuncunun kendi dosyasından gelir.

::options{section="personal"}

## Arayüz seçenekleri

::shot{name="menu-interface" alt="Ayar menüsünün “Arayüz” sekmesi"}

::options{section="ui"}

Diğer seçenekler kendi özelliklerinin sayfalarındadır: [uyku katmanı](./sleep-overlay.md#seçenekler), [Dinlenmişlik](./well-rested.md#seçenekler), [puanlama](./player-statistics.md#seçenekler), [konfor](./comfort-system.md#seçenekler), [sunucu](./for-servers.md#sunucu-seçenekleri) ve [entegrasyonlar](./summary-screen.md#seçenekler).

## Dosya

::::tabs{sync="version"}
:::tab{label="1.21.1"}
```json file=src/data/config-1.21.1.json
```
:::

:::tab{label="1.20.1"}
```json file=src/data/config-1.20.1.json
```
:::
::::

Dosya bazı değerleri menüden farklı biçimde saklar:

| Değer        | Menüde       | Dosyada         |
|--------------|--------------|-----------------|
| Anahtar      | AÇIK, KAPALI | `true`, `false` |
| Yüzde        | 40%          | `0.4`           |
| Slayt süresi | 6 s          | `6000`          |

- `/midnightthoughts reload config` elle düzenlenmiş bir dosyayı yeniden başlatmadan uygular.
- `/midnightthoughts config recreate` varsayılan değerlerle yeni bir dosya yazar ve eskisini `midnightthoughts.json.backup` olarak saklar.

Menü dosyanın tamamının üzerine yazar, bu yüzden yeniden yüklenmemiş bir el değişikliği menüden yapılan sonraki kayıtta kaybolur.

## Kontroller

Dosya her okunduğunda kontrol edilir ve her düzeltme günlüğe yazılır.

| Sorun                                                                     | Sonuç                                                                                       |
|---------------------------------------------------------------------------|---------------------------------------------------------------------------------------------|
| Aralığının dışında sayı                                                   | İzin verilen en yakın değere getirilir                                                      |
| **En uzun slayt süresi** değeri **En kısa slayt süresi** değerinden küçük | Aynı değere yükseltilir                                                                     |
| Bilinmeyen ad, örneğin var olmayan bir tema                               | Varsayılana döndürülür                                                                      |
| Bilinmeyen nitelik işlemi                                                 | Sabit bonusa döndürülür, `add_value`                                                        |
| Eksik seçenek ya da bölüm                                                 | Varsayılan değerle eklenir                                                                  |
| Eksik Dinlenmişlik seviyesi                                               | Varsayılan değerlerle eklenir                                                               |
| `id` değeri olmayan nitelik ya da efekt                                   | Silinir                                                                                     |
| Geçersiz JSON içeren dosya                                                | Adı `midnightthoughts.json.broken` olur ve varsayılan değerlerle yeni bir dosya oluşturulur |

Ayarlar ve istatistikler önce geçici bir dosyaya yazılır, sonra yerine taşınır. Bu yüzden kayıt sırasındaki bir çökme onlara zarar vermez.
