import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`sıradan-gece`,text:`Sıradan gece`,depth:2},{id:`kâbus`,text:`Kâbus`,depth:2},{id:`slaytlar`,text:`Slaytlar`,depth:2},{id:`ekranda-kalma-süresi`,text:`Ekranda kalma süresi`,depth:3},{id:`sohbet-ve-mesajlar`,text:`Sohbet ve mesajlar`,depth:2},{id:`seçenekler`,text:`Seçenekler`,depth:2}];function r(e){let n={a:`a`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Options:r,Shot:i,Sprite:o,Sprites:s}=n;return r||a(`Options`,!0),i||a(`Shot`,!0),o||a(`Sprite`,!0),s||a(`Sprites`,!0),t.jsxs(t.Fragment,{children:[t.jsx(n.p,{children:`Katman, oyuncu yataktayken ekranı kaplar. Bir resim, slayt denen bir satır metin ve slaytın kalan süresini gösteren ince bir çubuk içerir. Arkadaki dünya karartılır, nişangâh gizlenir.`}),`
`,t.jsx(i,{name:`overlay-night`,alt:`Dolunay, gezegenler ve bir slaytla uyku katmanı`}),`
`,t.jsx(n.h2,{id:`sıradan-gece`,children:`Sıradan gece`}),`
`,t.jsx(n.p,{children:`Resim, o anki evresindeki aydır.`}),`
`,t.jsxs(s,{children:[t.jsx(o,{name:`moon_phases/full_moon`,label:`Dolunay`}),t.jsx(o,{name:`moon_phases/waning_gibbous`,label:`Küçülen şişkin ay`}),t.jsx(o,{name:`moon_phases/last_quarter`,label:`Son dördün`}),t.jsx(o,{name:`moon_phases/waning_crescent`,label:`Küçülen hilal`}),t.jsx(o,{name:`moon_phases/new_moon`,label:`Yeni ay`}),t.jsx(o,{name:`moon_phases/waxing_crescent`,label:`Büyüyen hilal`}),t.jsx(o,{name:`moon_phases/first_quarter`,label:`İlk dördün`}),t.jsx(o,{name:`moon_phases/waxing_gibbous`,label:`Büyüyen şişkin ay`})]}),`
`,t.jsx(n.p,{children:`Metnin arkasında yıldız tozu süzülür, ayın ve slaytın üzerine gelmez. Uzaktaki gezegenler ve yıldızlar belirip kaybolur. Büyük olanlar daha seyrek ve daha yavaştır.`}),`
`,t.jsx(n.h2,{id:`kâbus`,children:`Kâbus`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.a,{href:`./comfort-system.md#konfor-neyi-de%C4%9Fi%C5%9Ftirir`,children:`Konforu`}),` düşük bir yerde gece kâbusa döner. Ayın yerini bir kafatası alır, ekranın kenarları kırmızı bir parıltıyla nabız gibi atar ve slaytlar kendi kategorilerinden gelir. Yıldız tozu ve uzay nesneleri gösterilmez.`]}),`
`,t.jsx(i,{name:`overlay-nightmare`,alt:`Kâbus sırasında kafatası ve kırmızı parıltıyla uyku katmanı`}),`
`,t.jsx(n.h2,{id:`slaytlar`,children:`Slaytlar`}),`
`,t.jsx(n.p,{children:`Sıradan bir gecede her slaytın kategorisi rastgeledir.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Kategori`}),t.jsx(n.th,{children:`Olasılık`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Bilgiler`}),t.jsx(n.td,{children:`40%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hikâye`}),t.jsx(n.td,{children:`30%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Gerçeküstü`}),t.jsx(n.td,{children:`30%`})]})]})]}),`
`,t.jsx(n.p,{children:`Bundan önce her slaytın nadir “Özel” kategorisinden gelme olasılığı %5 olur.`}),`
`,t.jsx(n.p,{children:`Bir slayt, kategorisinin yarısı gösterilmeden tekrarlanmaz. Kâbuslarda bu sınır üçte birdir.`}),`
`,t.jsxs(n.p,{children:[`Slaytlar oyunun dilinde gösterilir, bkz. `,t.jsx(n.a,{href:`./languages.md`,children:`diller`}),`. Sunucu kendi slaytlarını ekleyebilir, bkz. `,t.jsx(n.a,{href:`./custom-facts.md`,children:`özel slaytlar`}),`.`]}),`
`,t.jsx(n.h3,{id:`ekranda-kalma-süresi`,children:`Ekranda kalma süresi`}),`
`,t.jsxs(n.p,{children:[`Metin ne kadar uzunsa ekranda o kadar uzun kalır. Sınırları `,t.jsx(n.a,{href:`#se%C3%A7enekler`,children:`seçeneklerdeki`}),` en kısa ve en uzun slayt süresi belirler:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`slaytların en kısa onda biri en kısa süreyi alır`}),`
`,t.jsx(n.li,{children:`en uzun onda biri en uzun süreyi alır`}),`
`,t.jsx(n.li,{children:`kalanlar bunların arasında yer alır`}),`
`]}),`
`,t.jsx(n.p,{children:`Sonraki slayt belirmeden önce önceki tamamen kaybolur. Ekrana sığmayan metin küçültülür.`}),`
`,t.jsx(n.h2,{id:`sohbet-ve-mesajlar`,children:`Sohbet ve mesajlar`}),`
`,t.jsx(n.p,{children:`Katman görünürken sohbet gizlidir ve fareye tepki vermez. Başlıklar ve eylem çubuğu metni de gizlenir. Oyuncu kalktığında hepsi geri gelir.`}),`
`,t.jsxs(n.p,{children:[`Uyuyan oyuncularla ilgili vanilla mesajlarını sunucu gizler, bkz. `,t.jsx(n.a,{href:`./for-servers.md#vanilla-uyku-mesajlar%C4%B1`,children:`sunucular için`}),`.`]}),`
`,t.jsx(n.h2,{id:`seçenekler`,children:`Seçenekler`}),`
`,t.jsx(n.p,{children:`Seçenekler ayar menüsünün “Uyku katmanı” sekmesindedir, yanlarında canlı önizleme vardır.`}),`
`,t.jsx(i,{name:`menu-sleep-overlay`,alt:`İki önizlemeyle ayar menüsünün “Uyku katmanı” sekmesi`}),`
`,t.jsx(r,{section:`sleepOverlay`})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};