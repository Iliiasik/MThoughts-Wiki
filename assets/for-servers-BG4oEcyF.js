import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`kurulum`,text:`Kurulum`,depth:2},{id:`sabah-ödüllerini-kim-alır`,text:`Sabah ödüllerini kim alır`,depth:2},{id:`uyuyan-oyuncular-hudu`,text:`Uyuyan oyuncular HUD'u`,depth:2},{id:`hayaletler`,text:`Hayaletler`,depth:2},{id:`vanilla-uyku-mesajları`,text:`Vanilla uyku mesajları`,depth:2},{id:`ayarları-değiştirme`,text:`Ayarları değiştirme`,depth:2},{id:`sunucu-seçenekleri`,text:`Sunucu seçenekleri`,depth:2},{id:`yük`,text:`Yük`,depth:2}];function r(e){let n={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components},{Options:r,Shot:i,SleepingPlayersHud:o}=n;return r||a(`Options`,!0),i||a(`Shot`,!0),o||a(`SleepingPlayersHud`,!0),t.jsxs(t.Fragment,{children:[t.jsx(n.h2,{id:`kurulum`,children:`Kurulum`}),`
`,t.jsx(n.p,{children:`Mod sunucuya ve her istemciye aynı sürümde kurulur. Modu olmayan ya da başka sürümü olan istemci bağlanırken reddedilir ve mesajda sunucudaki sürüm yazar.`}),`
`,t.jsx(n.h2,{id:`sabah-ödüllerini-kim-alır`,children:`Sabah ödüllerini kim alır`}),`
`,t.jsxs(n.p,{children:[`Mod, vanilla `,t.jsx(n.code,{children:`playersSleepingPercentage`}),` oyun kuralına uyar. Değer 100 altındaysa oyuncuların bir kısmı geceyi herkes için geçebilir.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.a,{href:`./summary-screen.md`,children:`Özet`}),`, `,t.jsx(n.a,{href:`./well-rested.md`,children:`Dinlenmişlik`}),` ve `,t.jsx(n.a,{href:`./player-statistics.md#g%C3%BCn%C3%BCn-deneyimi`,children:`deneyim`}),` yalnızca uyuyan oyunculara verilir. Fırtınalar, başka boyutlar ve uyku modları geliş anını değiştirebilir, bkz. `,t.jsx(n.a,{href:`./summary-screen.md#%C3%B6zet-ne-zaman-gelir`,children:`özet ne zaman gelir`}),`.`]}),`
`,t.jsx(n.h2,{id:`uyuyan-oyuncular-hudu`,children:`Uyuyan oyuncular HUD'u`}),`
`,t.jsxs(n.p,{children:[`Overworld'de en az bir oyuncu uyurken küçük bir levha kaç kişinin yatakta olduğunu gösterir. İzleyiciler sayılmaz. Görünümü `,t.jsx(n.a,{href:`./themes.md`,children:`temaya`}),` uyar:`]}),`
`,t.jsx(o,{}),`
`,t.jsxs(n.p,{children:[`Levha sol üst köşede ya da sağ üst köşede, efekt simgelerinin altında durur. `,t.jsx(n.code,{children:`F3`}),` ekranında gizlenir, `,t.jsx(n.code,{children:`F1`}),` ile arayüzün geri kalanıyla birlikte kaybolur.`]}),`
`,t.jsx(n.h2,{id:`hayaletler`,children:`Hayaletler`}),`
`,t.jsx(n.p,{children:`Vanilla oyunda geceyi geçmek hayalet sayacını yalnızca uyuyanlar için sıfırlar, bu yüzden uyanık kalanlar sonraki gece hayaletlerle karşılaşabilir.`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Uyumayanlar için hayalet sayacını sıfırla`}),` izleyiciler dışında boyuttaki bütün oyuncuların sayacını sıfırlar.`]}),`
`,t.jsx(n.h2,{id:`vanilla-uyku-mesajları`,children:`Vanilla uyku mesajları`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Orijinal uyku mesajlarını gizle`}),` uyuyan oyuncu sayısı ve gecenin geçilmesiyle ilgili mesajları kaldırır. Uyuyan oyuncular HUD'u aynı bilgiyi gösterir.`]}),`
`,t.jsx(n.h2,{id:`ayarları-değiştirme`,children:`Ayarları değiştirme`}),`
`,t.jsxs(n.p,{children:[`Yetki seviyesi 2 olan operatörler sunucunun ayarlarını `,t.jsx(n.a,{href:`./config.md#ayar-men%C3%BCs%C3%BC`,children:`ayar menüsünden`}),`, dosyalarına erişmeden değiştirir. Yeni değerler sunucuya kaydedilir ve bütün oyunculara hemen gönderilir.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.code,{children:`config/midnightthoughts/midnightthoughts.json`}),` dosyası elle de düzenlenebilir ve `,t.jsx(n.code,{children:`/midnightthoughts reload config`}),` ile uygulanır.`]}),`
`,t.jsxs(n.p,{children:[`Oyuncular sunucunun ayarlarını kullanır. Kendi dosyalarından yalnızca `,t.jsx(n.a,{href:`./config.md#sunucu-ayarlar%C4%B1-ve-ki%C5%9Fisel-ayarlar`,children:`kişisel ayarlar`}),` gelir.`]}),`
`,t.jsx(n.h2,{id:`sunucu-seçenekleri`,children:`Sunucu seçenekleri`}),`
`,t.jsx(i,{name:`menu-server`,alt:`Ayar menüsünün “Sunucu davranışı” sekmesi`}),`
`,t.jsx(r,{section:`server`}),`
`,t.jsx(r,{section:`ui`,only:`hideSleepingPlayersHud sleepingPlayersHudPosition`}),`
`,t.jsx(n.h2,{id:`yük`,children:`Yük`}),`
`,t.jsx(n.p,{children:`Konfor, oyuncu yatağa girdiğinde ve konfor ipucuyla bir yatağa baktığında taranır. Uyuyan bir oyuncunun sonucu 5 saniye saklanır.`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Konfor tarama yarıçapı`}),` arttıkça maliyet de artar: 5 blok en fazla 1331 bloğu, 8 blok en fazla 4913 bloğu kontrol eder.`]}),`
`,t.jsx(n.p,{children:`Kapatılan bölümler hiç çalışmaz:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Katman olmadan oyunculara slayt gönderilmez.`}),`
`,t.jsx(n.li,{children:`Gizlenen HUD'lar için düzenli güncelleme yapılmaz.`}),`
`,t.jsx(n.li,{children:`Özet, MVP ve deneyim olmadan istatistik sayılmaz.`}),`
`]})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};