Mod her oyuncu için altı istatistik sayar ve bunları [özet kartında](./summary-screen.md) gösterir.

::summary-card

| İstatistik | Neler sayılır                                                                                                                 |
|------------|-------------------------------------------------------------------------------------------------------------------------------|
| Kazıldı    | Kazılan bloklar                                                                                                               |
| Yüründü    | Blok cinsinden mesafe: yürüyerek, yüzerek, uçarak, elitrayla, teknelerde ve maden arabalarında, at, domuz ve strider üzerinde |
| Öldürüldü  | Öldürülen yaratıklar                                                                                                          |
| Ölündü     | Ölümler                                                                                                                       |
| Zıplandı   | Zıplamalar                                                                                                                    |
| Verildi    | Verilen hasar                                                                                                                 |

Her oyuncunun kendi sayacı vardır ve sayaç, oyuncunun sonuna kadar uyuduğu son geceden sonra başlar. Diğerleri uyurken bu oyuncu uyumazsa sayaç devam eder. Sunucudan çıkmak ve yeniden başlatmak onu sıfırlamaz.

Mod kurulmadan önce var olan bir dünyada sayım, oyuncu modla ilk kez girdiğinde başlar.

## Puanlar

İstatistikler puana çevrilir. MVP de deneyim de bu puanları kullanır.

| Gün içinde            | Puanlar |
|-----------------------|---------|
| Gidilen her 100 blok  | +2      |
| Kazılan her blok      | +3      |
| Öldürülen her yaratık | +15     |
| Her 10 zıplama        | +1      |
| Her ölüm              | -30     |

Yalnızca tam yüzlük bloklar ve tam onluk zıplamalar sayılır, puan hiçbir zaman 0 altına inmez.

## MVP

MVP, birlikte uyananlar arasında en yüksek puanı alan oyuncudur. Konfor ne olursa olsun 21 dakikalık seviye 5 [Dinlenmişlik](./well-rested.md) ile uyanır ve kartı özet ekranında ilk sırada gelir.

Şu durumlarda gecenin MVP'si olmaz:

- yalnızca bir oyuncu uyuduysa
- kimse en az 10 puan alamadıysa
- en yüksek puan iki ya da daha fazla oyuncudaysa

## Günün deneyimi

Sabah uyuyan her oyuncu kendi puanları için deneyim alır, tek oyunculu modda da. MVP olmak bunu değiştirmez. Bir puan 0,03 deneyim eder, kesirli kısım atılır.

| Gün içinde           | Puanlar | Deneyim |
|----------------------|---------|---------|
| Gidilen 2000 blok    | 40      | 1       |
| Öldürülen 20 yaratık | 300     | 9       |
| Kazılan 500 blok     | 1500    | 45      |
| Kazılan 2000 blok    | 6000    | 180     |

Yaratık çiftlikleri ya da bir seferde çok blok kazan aletler içeren mod paketlerinde bir gün binlerce puan getirebilir. **Uyku başına deneyim sınırı** tek bir uykunun verebileceğini sınırlar.

## Rekorlar

Mod üç kişisel rekor tutar: mesafe, kazılan bloklar ve öldürülen yaratıklar. Birini kırmak özet kartında bir başarım verir. Modla geçen ilk gece hiçbir zaman rekor vermez.

## Seçenekler

Seçenekler ayar menüsünün “Puanlama” sekmesindedir.

::shot{name="menu-scoring" alt="Ayar menüsünün “Puanlama” sekmesi"}

- **Günlük özet ekranı** KAPALI olduğunda rekorlar ve [özel başarımlar](./custom-achievements.md) sayılmaz.
- Özet, MVP ve deneyimin üçü de kapalıysa hiçbir şey sayılmaz. Biri yeniden açıldığında sayım sıfırdan başlar.

### Eylem başına puan

::options{section="scoring"}

### Gecenin MVP'si

::options{section="scoring.mvp"}

### Deneyim

::options{section="scoring.experience"}

## Saklama

Sayaçlar, rekorlar ve kazanılan başarımlar her dünya için ayrı, dünya klasöründeki `midnightthoughts_stats.json` dosyasında saklanır.
