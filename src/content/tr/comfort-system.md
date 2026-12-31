Konfor, oyuncunun uyuduğu yere verilen bir puandır. Oyuncu yattığında mod, yatağın başucundan 5 blok uzaklığa kadar olan blokları tarar ve puanları toplar. Sonuç şunları belirler:

- sabahki [Dinlenmişlik](./well-rested.md) seviyesini
- gecenin kâbus getirip getirmeyeceğini
- [oyuncunun orada uyuyup uyuyamayacağını](#uyku-engeli)

Konfor yalnızca bir kez, oyuncu yattığında ölçülür ve gece boyunca değişmez.

## Yatağı kontrol etme

Eğilerek bir yatağa bakınca konfor ipucu açılır.

::comfort-tooltip{found="lighting carpet furniture structure"}

::comfort-tooltip{found="macabre"}

İpucunda şunlar görünür:

- beş kutucukla gösterilen seviye
- konforu artıran bütün kategoriler, eksik olanlar soluk görünür
- konforu düşüren kategoriler, yatağın yakınında varsa
- sonuç: huzurlu uyku, kâbuslar ya da engellenmiş yatak

## Kategoriler

Bloklar sekiz kategoriye ayrılır. Yatağın yakınında bulunan her kategori ağırlığını bir kez ekler, bu yüzden tek fenerli bir oda yirmi fenerli bir oda kadar konforludur.

| Kategori         | Bloklar                                                     | Ağırlık |
|------------------|-------------------------------------------------------------|---------|
| Aydınlatma       | Meşaleler, fenerler, mumlar ve diğer ışık kaynakları        | +1      |
| Halılar          | Her renkten halı, yosun halısı                              | +1      |
| Mobilya          | Kitaplıklar, sandıklar, çalışma blokları, kazanlar          | +1      |
| Dekorasyon       | Bitkili ve boş saksılar                                     | +1      |
| Duvarlar ve çatı | Cam, kapılar, kapaklar                                      | +1      |
| Ürkütücü dekor   | Kafatasları, kemik blokları, örümcek ağları, Wither gülleri | -1      |
| Düşman bloklar   | Canavar doğurucular, ruh kumu, netherrack                   | -1      |
| Karanlık taş     | Kayrak taşı, obsidyen, sculk                                | -1      |

Bu ağırlıklarla konfor -3 ile +5 arasında değişir. Her kategorinin bütün blokları [blok listelerinde](#blok-listeleri) yer alır.

## Konfor neyi değiştirir

| Konfor        | Gece                                               |
|---------------|----------------------------------------------------|
| 1 ile 5 arası | Sıradan bir gece, sabah aynı seviyede Dinlenmişlik |
| 0             | Dinlenmişlik vermeyen sıradan bir gece             |
| -1            | Kâbus                                              |
| -2 ve altı    | Oyuncu uyuyamaz                                    |

Ağırlıklar konforu 5 üzerine çıkarsa Dinlenmişlik yine de seviye 5 olarak kalır.

### Uyku engeli

Uyku engellendiğinde oyuncu “Böylesine korkunç bir yerde uyuyamazsın...” mesajını görür. Konfor ipucu bunu önceden bildirir:

::comfort-tooltip{found="macabre hostile"}

Engel kâbuslardan önce kontrol edilir, bu yüzden iki sınıra da ulaşan bir yerde oyuncu yalnızca uyuyamaz.

## Seçenekler

Seçenekler ayar menüsünün “Konfor” sekmesindedir.

::shot{name="menu-comfort" alt="Ayar menüsünün “Konfor” sekmesi"}

- **Korkunç yerlerde uykuyu engelle** KAPALI olduğunda oyuncu her yerde uyuyabilir, en kötü yerler ise bunun yerine kâbus getirir.
- **Kâbuslar** KAPALI olduğunda düşük konforlu bir gece sıradan geçer ama Dinlenmişlik vermez.
- **Konfor değerlendirmesi** KAPALI olduğunda konfor her zaman 0 olur. Kâbus ve engellenmiş yatak olmaz, Dinlenmişlik yalnızca [MVP](./player-statistics.md#mvp) oyuncusuna verilir.

::options{section="comfort"}

::options{section="personal" only="showComfortTooltip"}

### Ağırlıklar

Bir ağırlık negatif ya da pozitif olabilir. Ağırlığı 0 olan kategori hiçbir şeyi değiştirmez.

::options{section="comfort.weights"}

## Blok ekleme

Her kategori bir blok etiketidir, bu yüzden bir veri paketi oyundan ya da başka modlardan blok ekleyebilir.

| Kategori         | Etiket                                |
|------------------|---------------------------------------|
| Aydınlatma       | `midnightthoughts:comfort_lighting`   |
| Halılar          | `midnightthoughts:comfort_carpet`     |
| Mobilya          | `midnightthoughts:comfort_furniture`  |
| Dekorasyon       | `midnightthoughts:comfort_decoration` |
| Duvarlar ve çatı | `midnightthoughts:comfort_structure`  |
| Ürkütücü dekor   | `midnightthoughts:comfort_macabre`    |
| Düşman bloklar   | `midnightthoughts:comfort_hostile`    |
| Karanlık taş     | `midnightthoughts:comfort_dark`       |

Klasör adı Minecraft sürümüne göre değişir:

::::tabs{sync="version"}
:::tab{label="1.21.1"}
```
data/midnightthoughts/tags/block/comfort_furniture.json
```
:::

:::tab{label="1.20.1"}
```
data/midnightthoughts/tags/blocks/comfort_furniture.json
```
:::
::::

```json
{
  "replace": false,
  "values": [
    "minecraft:composter",
    { "id": "examplemod:oak_chair", "required": false }
  ]
}
```

- `"replace": false` ile bloklar modun listesine eklenir. `true` ile listenin yerine geçer.
- `"required": false` olan bir kayıt, modu yüklü değilse atlanır. Bu alan olmadan etiketin tamamı yüklenmez.

[`/midnightthoughts comfort`](./commands.md#konfor) komutu sonucu operatörlere oyun içinde gösterir.

## Blok listeleri

::::tabs
:::tab{label="Aydınlatma"}
::blocks{category="lighting"}
:::

:::tab{label="Halılar"}
::blocks{category="carpet"}
:::

:::tab{label="Mobilya"}
::blocks{category="furniture"}
:::

:::tab{label="Dekorasyon"}
::blocks{category="decoration"}
:::

:::tab{label="Duvarlar ve çatı"}
::blocks{category="structure"}
:::

:::tab{label="Ürkütücü dekor"}
::blocks{category="macabre"}
:::

:::tab{label="Düşman bloklar"}
::blocks{category="hostile"}
:::

:::tab{label="Karanlık taş"}
::blocks{category="dark"}
:::
::::
