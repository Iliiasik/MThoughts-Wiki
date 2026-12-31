import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`puanlar`,text:`Puanlar`,depth:2},{id:`mvp`,text:`MVP`,depth:2},{id:`günün-deneyimi`,text:`Günün deneyimi`,depth:2},{id:`rekorlar`,text:`Rekorlar`,depth:2},{id:`seçenekler`,text:`Seçenekler`,depth:2},{id:`eylem-başına-puan`,text:`Eylem başına puan`,depth:3},{id:`gecenin-mvpsi`,text:`Gecenin MVP'si`,depth:3},{id:`deneyim`,text:`Deneyim`,depth:3},{id:`saklama`,text:`Saklama`,depth:2}];function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Options:r,Shot:i,SummaryCard:o}=n;return r||a(`Options`,!0),i||a(`Shot`,!0),o||a(`SummaryCard`,!0),t.jsxs(t.Fragment,{children:[t.jsxs(n.p,{children:[`Mod her oyuncu için altı istatistik sayar ve bunları `,t.jsx(n.a,{href:`./summary-screen.md`,children:`özet kartında`}),` gösterir.`]}),`
`,t.jsx(o,{}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`İstatistik`}),t.jsx(n.th,{children:`Neler sayılır`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Kazıldı`}),t.jsx(n.td,{children:`Kazılan bloklar`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Yüründü`}),t.jsx(n.td,{children:`Blok cinsinden mesafe: yürüyerek, yüzerek, uçarak, elitrayla, teknelerde ve maden arabalarında, at, domuz ve strider üzerinde`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Öldürüldü`}),t.jsx(n.td,{children:`Öldürülen yaratıklar`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ölündü`}),t.jsx(n.td,{children:`Ölümler`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Zıplandı`}),t.jsx(n.td,{children:`Zıplamalar`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Verildi`}),t.jsx(n.td,{children:`Verilen hasar`})]})]})]}),`
`,t.jsx(n.p,{children:`Her oyuncunun kendi sayacı vardır ve sayaç, oyuncunun sonuna kadar uyuduğu son geceden sonra başlar. Diğerleri uyurken bu oyuncu uyumazsa sayaç devam eder. Sunucudan çıkmak ve yeniden başlatmak onu sıfırlamaz.`}),`
`,t.jsx(n.p,{children:`Mod kurulmadan önce var olan bir dünyada sayım, oyuncu modla ilk kez girdiğinde başlar.`}),`
`,t.jsx(n.h2,{id:`puanlar`,children:`Puanlar`}),`
`,t.jsx(n.p,{children:`İstatistikler puana çevrilir. MVP de deneyim de bu puanları kullanır.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Gün içinde`}),t.jsx(n.th,{children:`Puanlar`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Gidilen her 100 blok`}),t.jsx(n.td,{children:`+2`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Kazılan her blok`}),t.jsx(n.td,{children:`+3`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Öldürülen her yaratık`}),t.jsx(n.td,{children:`+15`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Her 10 zıplama`}),t.jsx(n.td,{children:`+1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Her ölüm`}),t.jsx(n.td,{children:`-30`})]})]})]}),`
`,t.jsx(n.p,{children:`Yalnızca tam yüzlük bloklar ve tam onluk zıplamalar sayılır, puan hiçbir zaman 0 altına inmez.`}),`
`,t.jsx(n.h2,{id:`mvp`,children:`MVP`}),`
`,t.jsxs(n.p,{children:[`MVP, birlikte uyananlar arasında en yüksek puanı alan oyuncudur. Konfor ne olursa olsun 21 dakikalık seviye 5 `,t.jsx(n.a,{href:`./well-rested.md`,children:`Dinlenmişlik`}),` ile uyanır ve kartı özet ekranında ilk sırada gelir.`]}),`
`,t.jsx(n.p,{children:`Şu durumlarda gecenin MVP'si olmaz:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`yalnızca bir oyuncu uyuduysa`}),`
`,t.jsx(n.li,{children:`kimse en az 10 puan alamadıysa`}),`
`,t.jsx(n.li,{children:`en yüksek puan iki ya da daha fazla oyuncudaysa`}),`
`]}),`
`,t.jsx(n.h2,{id:`günün-deneyimi`,children:`Günün deneyimi`}),`
`,t.jsx(n.p,{children:`Sabah uyuyan her oyuncu kendi puanları için deneyim alır, tek oyunculu modda da. MVP olmak bunu değiştirmez. Bir puan 0,03 deneyim eder, kesirli kısım atılır.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Gün içinde`}),t.jsx(n.th,{children:`Puanlar`}),t.jsx(n.th,{children:`Deneyim`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Gidilen 2000 blok`}),t.jsx(n.td,{children:`40`}),t.jsx(n.td,{children:`1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Öldürülen 20 yaratık`}),t.jsx(n.td,{children:`300`}),t.jsx(n.td,{children:`9`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Kazılan 500 blok`}),t.jsx(n.td,{children:`1500`}),t.jsx(n.td,{children:`45`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Kazılan 2000 blok`}),t.jsx(n.td,{children:`6000`}),t.jsx(n.td,{children:`180`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Yaratık çiftlikleri ya da bir seferde çok blok kazan aletler içeren mod paketlerinde bir gün binlerce puan getirebilir. `,t.jsx(n.strong,{children:`Uyku başına deneyim sınırı`}),` tek bir uykunun verebileceğini sınırlar.`]}),`
`,t.jsx(n.h2,{id:`rekorlar`,children:`Rekorlar`}),`
`,t.jsx(n.p,{children:`Mod üç kişisel rekor tutar: mesafe, kazılan bloklar ve öldürülen yaratıklar. Birini kırmak özet kartında bir başarım verir. Modla geçen ilk gece hiçbir zaman rekor vermez.`}),`
`,t.jsx(n.h2,{id:`seçenekler`,children:`Seçenekler`}),`
`,t.jsx(n.p,{children:`Seçenekler ayar menüsünün “Puanlama” sekmesindedir.`}),`
`,t.jsx(i,{name:`menu-scoring`,alt:`Ayar menüsünün “Puanlama” sekmesi`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Günlük özet ekranı`}),` KAPALI olduğunda rekorlar ve `,t.jsx(n.a,{href:`./custom-achievements.md`,children:`özel başarımlar`}),` sayılmaz.`]}),`
`,t.jsx(n.li,{children:`Özet, MVP ve deneyimin üçü de kapalıysa hiçbir şey sayılmaz. Biri yeniden açıldığında sayım sıfırdan başlar.`}),`
`]}),`
`,t.jsx(n.h3,{id:`eylem-başına-puan`,children:`Eylem başına puan`}),`
`,t.jsx(r,{section:`scoring`}),`
`,t.jsx(n.h3,{id:`gecenin-mvpsi`,children:`Gecenin MVP'si`}),`
`,t.jsx(r,{section:`scoring.mvp`}),`
`,t.jsx(n.h3,{id:`deneyim`,children:`Deneyim`}),`
`,t.jsx(r,{section:`scoring.experience`}),`
`,t.jsx(n.h2,{id:`saklama`,children:`Saklama`}),`
`,t.jsxs(n.p,{children:[`Sayaçlar, rekorlar ve kazanılan başarımlar her dünya için ayrı, dünya klasöründeki `,t.jsx(n.code,{children:`midnightthoughts_stats.json`}),` dosyasında saklanır.`]})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};