## Kurulum

Mod sunucuya ve her istemciye aynı sürümde kurulur. Modu olmayan ya da başka sürümü olan istemci bağlanırken reddedilir ve mesajda sunucudaki sürüm yazar.

## Sabah ödüllerini kim alır

Mod, vanilla `playersSleepingPercentage` oyun kuralına uyar. Değer 100 altındaysa oyuncuların bir kısmı geceyi herkes için geçebilir.

[Özet](./summary-screen.md), [Dinlenmişlik](./well-rested.md) ve [deneyim](./player-statistics.md#günün-deneyimi) yalnızca uyuyan oyunculara verilir. Fırtınalar, başka boyutlar ve uyku modları geliş anını değiştirebilir, bkz. [özet ne zaman gelir](./summary-screen.md#özet-ne-zaman-gelir).

## Uyuyan oyuncular HUD'u

Overworld'de en az bir oyuncu uyurken küçük bir levha kaç kişinin yatakta olduğunu gösterir. İzleyiciler sayılmaz. Görünümü [temaya](./themes.md) uyar:

::sleeping-players-hud

Levha sol üst köşede ya da sağ üst köşede, efekt simgelerinin altında durur. `F3` ekranında gizlenir, `F1` ile arayüzün geri kalanıyla birlikte kaybolur.

## Hayaletler

Vanilla oyunda geceyi geçmek hayalet sayacını yalnızca uyuyanlar için sıfırlar, bu yüzden uyanık kalanlar sonraki gece hayaletlerle karşılaşabilir.

**Uyumayanlar için hayalet sayacını sıfırla** izleyiciler dışında boyuttaki bütün oyuncuların sayacını sıfırlar.

## Vanilla uyku mesajları

**Orijinal uyku mesajlarını gizle** uyuyan oyuncu sayısı ve gecenin geçilmesiyle ilgili mesajları kaldırır. Uyuyan oyuncular HUD'u aynı bilgiyi gösterir.

## Ayarları değiştirme

2. yetki seviyesindeki operatörler sunucunun ayarlarını [ayar menüsünden](./config.md#ayar-menüsü), dosyalarına erişmeden değiştirir. Yeni değerler sunucuya kaydedilir ve bütün oyunculara hemen gönderilir.

`config/midnightthoughts/midnightthoughts.json` dosyası elle de düzenlenebilir ve `/midnightthoughts reload config` ile uygulanır.

Oyuncular sunucunun ayarlarını kullanır. Kendi dosyalarından yalnızca [kişisel ayarlar](./config.md#sunucu-ayarları-ve-kişisel-ayarlar) gelir.

## Sunucu seçenekleri

::shot{name="menu-server" alt="Ayar menüsünün “Sunucu davranışı” sekmesi"}

::options{section="server"}

::options{section="ui" only="hideSleepingPlayersHud sleepingPlayersHudPosition"}

## Yük

Konfor, oyuncu yatağa girdiğinde ve konfor ipucuyla bir yatağa baktığında taranır. Uyuyan bir oyuncunun sonucu 5 saniye saklanır.

**Konfor tarama yarıçapı** arttıkça maliyet de artar: 5 blok en fazla 1331 bloğu, 8 blok en fazla 4913 bloğu kontrol eder.

Kapatılan bölümler hiç çalışmaz:

- Katman olmadan oyunculara slayt gönderilmez.
- Gizlenen HUD'lar için düzenli güncelleme yapılmaz.
- Özet, MVP ve deneyim olmadan istatistik sayılmaz.
