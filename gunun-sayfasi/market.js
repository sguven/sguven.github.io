/* Market alışveriş listesi: günün menüsündeki malzemeleri kişi sayısına göre ölçekler,
   her malzemeyi BİM, A101, ŞOK ve Migros'taki en uygun ürünle eşleştirir, market başına toplamı çıkarır.
   Fiyatlar: marketfiyati.org.tr (T.C. Ticaret Bakanlığı + TÜBİTAK). Resmi, belgelenmiş bir API yok;
   sitenin kullandığı uç noktalar kullanılıyor, bu yüzden her şey önbellekli ve az istekle çalışır.
   Tarayıcıda (index.html) ve Node'da (araclar/market-fiyat-guncelle.mjs) aynı kod kullanılır. */
(function(kok){
"use strict";
const API="https://api.marketfiyati.org.tr/api/v2";
const kucuk=s=>String(s).toLocaleLowerCase("tr");
// Türkçe harfleri de kelime harfi sayan "kelime başı" kalıbı
const K=s=>new RegExp("(?<![\\p{L}])(?:"+s+")","u");

/* Katalog. Alanlar:
   k: anahtar, ad: listede görünen ad, re: tarif metninde arama kalıbı, ara: marketfiyati'nda aranacak kelime,
   bir: temel birim (g | ml | adet | paket), sb: 1 su bardağının gram/ml karşılığı, yk: 1 yemek kaşığı,
   tane: 1 adetin gram karşılığı (tartıyla satılanlar), bag: 1 bağ/demetin karşılığı, dis: 1 diş,
   az: miktar yazmıyorsa varsayılan, dokme: kiloyla satılır (paket yuvarlaması yok),
   dahil/haric: ürün adı süzgeci, evde: alınmaz, evde olduğu varsayılır.
   Sıra önemli: aynı yerden başlayan iki kalıpta listede önce gelen kazanır. */
const KATALOG=[
 // Evde olduğu varsayılanlar
 {k:"su",ad:"Su / et suyu",re:"(et |tavuk )?su(yu)?(?![\\p{L}])",evde:1},
 {k:"tuz",ad:"Tuz",re:"tuz(?![\\p{L}])",evde:1},
 {k:"karabiber",ad:"Karabiber",re:"karabiber",evde:1},
 {k:"pulbiber",ad:"Pul biber",re:"pul biber",evde:1},
 {k:"kimyon",ad:"Kimyon",re:"kimyon",evde:1},
 {k:"kekik",ad:"Kekik",re:"kekik",evde:1},
 {k:"nane",ad:"Nane",re:"(kuru )?nane",evde:1},
 {k:"tarcin",ad:"Tarçın",re:"tarçın",evde:1},
 {k:"defne",ad:"Defne yaprağı",re:"defne",evde:1},
 {k:"yenibahar",ad:"Yenibahar",re:"yenibahar",evde:1},
 {k:"sumak",ad:"Sumak",re:"sumak",evde:1},
 {k:"muskat",ad:"Muskat",re:"muskat",evde:1},
 {k:"corekotu",ad:"Çörek otu",re:"çörek otu",evde:1},
 {k:"susam",ad:"Susam",re:"susam",evde:1},
 {k:"bayatekmek",ad:"Bayat ekmek",re:"bayat ekmek",evde:1},
 // Salça, yağ
 {k:"bibersalca",ad:"Biber salçası",re:"biber salça",ara:"biber salçası",bir:"g",yk:20,dahil:"biber salça"},
 {k:"salca",ad:"Domates salçası",re:"(domates )?salça",ara:"domates salçası",bir:"g",yk:20,dahil:"domates salça",haric:"biber"},
 {k:"tereyagi",ad:"Tereyağı",re:"tereyağ",ara:"tereyağı",bir:"g",yk:14,sb:200,dahil:"tereyağ",haric:"margarin"},
 {k:"zeytinyagi",ad:"Zeytinyağı",re:"zeytinyağ",ara:"zeytinyağı",bir:"ml",yk:15,az:60,dahil:"zeytinyağ"},
 {k:"sivi",ad:"Ayçiçek yağı",re:"sıvı yağ",ara:"ayçiçek yağı",bir:"ml",yk:15,az:150,dahil:"ayçiçe"},
 {k:"narekşisi",ad:"Nar ekşisi",re:"nar ekşi",ara:"nar ekşisi",bir:"ml",yk:15,dahil:"nar ekşi"},
 // Un, şeker, kuru gıda
 {k:"misirunu",ad:"Mısır unu",re:"mısır unu",ara:"mısır unu",bir:"g",sb:130,yk:9,dahil:"mısır unu"},
 {k:"pirincunu",ad:"Pirinç unu",re:"pirinç unu",ara:"pirinç unu",bir:"g",sb:120,yk:10,dahil:"pirinç unu"},
 {k:"galeta",ad:"Galeta unu",re:"galeta",ara:"galeta unu",bir:"g",yk:8,dahil:"galeta"},
 {k:"nisasta",ad:"Buğday nişastası",re:"nişasta",ara:"nişasta",bir:"g",yk:10,dahil:"nişasta"},
 {k:"un",ad:"Buğday unu",re:"(buğday )?unu?(?![\\p{L}])",ara:"buğday unu",bir:"g",sb:110,yk:10,az:50,dahil:"un(?![\\p{L}])",haric:"mısır|pirinç|galeta|kepek|tam buğday|bisküvi|kek"},
 {k:"pudra",ad:"Pudra şekeri",re:"pudra şeker",ara:"pudra şekeri",bir:"g",sb:130,yk:8,dahil:"pudra"},
 {k:"seker",ad:"Toz şeker",re:"(toz )?şeker",ara:"toz şeker",bir:"g",sb:180,yk:12,dahil:"şeker",haric:"pudra|küp|esmer|vanilya|şekerleme|şekersiz"},
 {k:"kabartma",ad:"Kabartma tozu",re:"kabartma tozu",ara:"kabartma tozu",bir:"paket",dahil:"kabartma"},
 {k:"vanilin",ad:"Vanilin",re:"vanilin",ara:"vanilin",bir:"paket",dahil:"vanilin"},
 {k:"maya",ad:"Instant maya",re:"(instant )?maya",ara:"instant maya",bir:"paket",dahil:"maya",haric:"mayalı|mayonez"},
 {k:"kakao",ad:"Kakao",re:"kakao",ara:"kakao",bir:"g",yk:8,dahil:"kakao",haric:"kreması|kakaolu|çikolata|gofret|bisküvi"},
 {k:"mercimek",ad:"Kırmızı mercimek",re:"kırmızı mercimek|mercimek",ara:"kırmızı mercimek",bir:"g",sb:180,yk:12,dahil:"kırmızı mercimek"},
 {k:"kurufasulye",ad:"Kuru fasulye",re:"kuru fasulye",ara:"kuru fasulye",bir:"g",sb:180,dahil:"kuru fasulye",haric:"konserve|haşlanmış"},
 {k:"barbunya",ad:"Barbunya",re:"barbunya",ara:"barbunya",bir:"g",sb:180,dahil:"barbunya",haric:"haşlanmış|konserve|pilaki"},
 {k:"nohut",ad:"Nohut",re:"nohut",ara:"nohut",bir:"g",sb:180,dahil:"nohut",haric:"haşlanmış|leblebi|konserve|cips|unu"},
 {k:"incebulgur",ad:"Köftelik (ince) bulgur",re:"ince bulgur",ara:"köftelik bulgur",bir:"g",sb:170,yk:11,dahil:"bulgur",haric:"pilavlık"},
 {k:"bulgur",ad:"Pilavlık bulgur",re:"(pilavlık )?bulgur",ara:"pilavlık bulgur",bir:"g",sb:170,yk:11,dahil:"bulgur",haric:"köftelik|ince"},
 {k:"pirinc",ad:"Baldo pirinç",re:"(baldo )?pirinç",ara:"baldo pirinç",bir:"g",sb:180,yk:13,dahil:"pirinç",haric:"unu|patlak|nişasta"},
 {k:"irmik",ad:"İrmik",re:"irmik",ara:"irmik",bir:"g",sb:160,yk:10,dahil:"irmik",haric:"helva"},
 {k:"bugday",ad:"Aşurelik buğday",re:"buğday(?! unu| nişasta)",ara:"aşurelik buğday",bir:"g",sb:180,dahil:"buğday",haric:"unu|nişasta|ekmek"},
 {k:"makarna",ad:"Makarna",re:"makarna",ara:"makarna burgu",bir:"g",dahil:"makarna|burgu|kalem|fiyonk",haric:"şehriye|spagetti|erişte|sos"},
 {k:"telsehriye",ad:"Tel şehriye",re:"tel şehriye",ara:"tel şehriye",bir:"g",sb:120,dahil:"tel şehriye"},
 {k:"arpasehriye",ad:"Arpa şehriye",re:"arpa şehriye",ara:"arpa şehriye",bir:"g",sb:160,dahil:"arpa şehriye"},
 {k:"tarhana",ad:"Tarhana",re:"tarhana",ara:"tarhana",bir:"g",yk:12,dahil:"tarhana",haric:"çorbası|çorba hazır"},
 {k:"kusuzumu",ad:"Kuş üzümü",re:"kuş üzüm",ara:"kuş üzümü",bir:"g",yk:10,dahil:"kuş üzüm"},
 {k:"fistik",ad:"Dolmalık / çam fıstığı",re:"(dolmalık |çam )fıstı",ara:"dolmalık fıstık",bir:"g",yk:10,dahil:"fıstı",haric:"antep|yer fıstığı|ezmesi"},
 {k:"ceviz",ad:"Ceviz içi",re:"ceviz",ara:"ceviz içi",bir:"g",sb:100,yk:7,az:30,dahil:"ceviz",haric:"kabuklu|gofret|çikolata"},
 {k:"findik",ad:"Fındık içi",re:"fındık",ara:"fındık içi",bir:"g",sb:120,az:30,dahil:"fındık",haric:"kremas|ezmesi|çikolata|gofret"},
 {k:"tahin",ad:"Tahin",re:"tahin",ara:"tahin",bir:"g",yk:15,az:30,dahil:"tahin",haric:"helva|pekmez"},
 // Süt ürünleri, yumurta, et
 {k:"suzme",ad:"Süzme yoğurt",re:"süzme yoğurt",ara:"süzme yoğurt",bir:"g",sb:220,yk:15,dahil:"süzme"},
 {k:"yogurt",ad:"Yoğurt",re:"(sarımsaklı )?yoğurt",ara:"yoğurt",bir:"g",sb:200,yk:15,az:300,dahil:"yoğurt",haric:"çilek|ananas|activia|çırpılmış|süzme|meyveli|içecek|ayran|kaymaklı"},
 {k:"sut",ad:"Süt",re:"süt(?![\\p{L}])",ara:"tam yağlı süt",bir:"ml",sb:200,yk:15,dahil:"süt",haric:"çikolatalı|laktozsuz|keçi|bebek|kakaolu|muzlu|çilekli|tozu"},
 {k:"krema",ad:"Krema",re:"krema",ara:"krema",bir:"paket",dahil:"krema",haric:"şanti|krem peynir"},
 {k:"kaymak",ad:"Kaymak",re:"kaymak",ara:"kaymak",bir:"g",az:100,dahil:"kaymak",haric:"dondur|kornet|yoğurt"},
 {k:"kasar",ad:"Kaşar peyniri",re:"kaşar",ara:"kaşar peyniri",bir:"g",sb:90,az:60,dahil:"kaşar"},
 {k:"beyazpeynir",ad:"Beyaz peynir",re:"beyaz peynir",ara:"beyaz peynir",bir:"g",dahil:"beyaz peynir"},
 {k:"yumurta",ad:"Yumurta",re:"yumurta",ara:"yumurta",bir:"adet",dahil:"yumurta",haric:"çikolata|oyuncak|toy|mini|makarna|erişte|bıldırcın"},
 {k:"kiyma",ad:"Kıyma",re:"kıyma",ara:"dana kıyma",bir:"g",dahil:"kıyma"},
 {k:"kusbasi",ad:"Kuşbaşı dana eti",re:"kuşbaşı( dana)?( eti?)?|dana eti|et(?![\\p{L}])",ara:"dana kuşbaşı",bir:"g",dahil:"kuşbaşı"},
 {k:"baget",ad:"Tavuk baget",re:"tavuk baget|baget",ara:"tavuk baget",bir:"g",tane:110,dahil:"baget"},
 {k:"tavukbut",ad:"Tavuk but",re:"tavuk but",ara:"tavuk but",bir:"g",tane:250,dahil:"but"},
 {k:"tavukgogus",ad:"Tavuk göğsü",re:"tavuk göğs|tavuk(?![\\p{L}])",ara:"tavuk göğüs",bir:"g",tane:300,az:200,dahil:"göğüs|fileto"},
 {k:"balik",ad:"Balık (levrek/çupra)",re:"levrek|balık|çupra",ara:"levrek",bir:"g",tane:300,dahil:"levrek|çupra|balık"},
 // Hamur işleri, paketli
 {k:"yufka",ad:"Yufka",re:"yufka",ara:"yufka",bir:"adet",dahil:"yufka"},
 {k:"pide",ad:"Lavaş / pide",re:"pide|lavaş",ara:"lavaş",bir:"adet",dahil:"lavaş|pide"},
 {k:"kadayif",ad:"Ekmek kadayıfı",re:"ekmek kadayıf",ara:"ekmek kadayıfı",bir:"paket",dahil:"kadayıf"},
 {k:"petibor",ad:"Pötibör bisküvi",re:"pötibör|bisküvi",ara:"pötibör bisküvi",bir:"paket",dahil:"pötibör|petibör|bisküvi",haric:"kakaolu|kremalı|çikolata"},
 {k:"bezelye",ad:"Bezelye (dondurulmuş)",re:"bezelye",ara:"dondurulmuş bezelye",bir:"g",sb:150,dahil:"bezelye",haric:"konserve"},
 // Sebze, meyve (tartıyla)
 {k:"tazesogan",ad:"Taze soğan",re:"taze soğan",ara:"taze soğan",bir:"adet",dahil:"taze soğan"},
 {k:"sogan",ad:"Kuru soğan",re:"soğan",ara:"kuru soğan",bir:"g",tane:150,dokme:1,dahil:"soğan",haric:"taze|halka|cips|toz"},
 {k:"sarimsak",ad:"Sarımsak",re:"sarımsak(?!lı)",ara:"sarımsak",bir:"g",dis:5,tane:50,dahil:"sarımsak",haric:"ezme|turşu|toz|sos|salça|sucuk"},
 {k:"domates",ad:"Domates",re:"domates(?! salça| sosu)",ara:"domates",bir:"g",tane:150,dokme:1,dahil:"domates",haric:"rende|doğranmış|kokteyl|şeker|salça|sos|ketçap|kurutul|konserve|kutu|çeri|cherry|püre|rendelenmiş|suyu"},
 {k:"kapya",ad:"Kırmızı (kapya) biber",re:"kırmızı biber|kapya",ara:"kapya biber",bir:"g",tane:150,dokme:1,dahil:"kapya|kırmızı biber",haric:"salça|toz|pul|közlenmiş|turşu"},
 {k:"dolmalik",ad:"Dolmalık biber",re:"dolmalık biber",ara:"dolmalık biber",bir:"g",tane:60,dokme:1,dahil:"dolmalık",haric:"turşu"},
 {k:"sivribiber",ad:"Sivri biber",re:"(sivri )?biber(?! salça)",ara:"sivri biber",bir:"g",tane:25,dokme:1,dahil:"sivri|çarliston|biber",haric:"salça|toz|pul|turşu|kapya|dolmalık|közlenmiş|kara"},
 {k:"havuc",ad:"Havuç",re:"havuç",ara:"havuç",bir:"g",tane:100,dokme:1,dahil:"havuç",haric:"püre|muz|suyu|turşu"},
 {k:"patates",ad:"Patates",re:"patates",ara:"patates",bir:"g",tane:180,dokme:1,dahil:"patates",haric:"cips|kızartma|dondurul|püre|tatlı patates"},
 {k:"balkabagi",ad:"Bal kabağı",re:"bal kaba",ara:"bal kabağı",bir:"g",tane:1500,dokme:1,dahil:"bal kaba",haric:"tatlı|çekirdek"},
 {k:"kabak",ad:"Kabak",re:"kaba[kğ]",ara:"sakız kabak",bir:"g",tane:250,dokme:1,dahil:"kabak",haric:"bal kaba|çekirdek|tatlı"},
 {k:"patlican",ad:"Patlıcan",re:"patlıcan",ara:"patlıcan",bir:"g",tane:250,dokme:1,dahil:"patlıcan",haric:"kızartma|dolma|humus|köz|közlenmiş|turşu|salata|konserve"},
 {k:"karnabahar",ad:"Karnabahar",re:"karnabahar",ara:"karnabahar",bir:"g",tane:1200,dokme:1,dahil:"karnabahar",haric:"dondurul"},
 {k:"lahana",ad:"Lahana",re:"lahana",ara:"lahana",bir:"g",tane:1500,dilim:300,dokme:1,dahil:"lahana",haric:"turşu|brüksel"},
 {k:"marul",ad:"Marul",re:"marul",ara:"marul",bir:"adet",dahil:"marul"},
 {k:"roka",ad:"Roka",re:"roka",ara:"roka",bir:"adet",dahil:"roka"},
 {k:"ispanak",ad:"Ispanak",re:"ıspanak",ara:"ıspanak",bir:"g",bag:500,dokme:1,dahil:"ıspanak",haric:"dondurul"},
 {k:"pazi",ad:"Pazı",re:"pazı",ara:"pazı",bir:"g",bag:500,dokme:1,dahil:"pazı"},
 {k:"pirasa",ad:"Pırasa",re:"pırasa",ara:"pırasa",bir:"g",tane:300,dokme:1,dahil:"pırasa"},
 {k:"kereviz",ad:"Kereviz",re:"kereviz",ara:"kereviz",bir:"g",tane:400,dokme:1,dahil:"kereviz",haric:"sap"},
 {k:"enginar",ad:"Enginar",re:"enginar",ara:"enginar",bir:"adet",dahil:"enginar",haric:"konserve"},
 {k:"bamya",ad:"Bamya",re:"bamya",ara:"bamya",bir:"g",dokme:1,dahil:"bamya",haric:"konserve"},
 {k:"borulce",ad:"Taze börülce",re:"börülce",ara:"börülce",bir:"g",dokme:1,dahil:"börülce",haric:"haşlanmış|maş|konserve|kuru"},
 {k:"tazefasulye",ad:"Taze fasulye",re:"taze fasulye|fasulye",ara:"taze fasulye",bir:"g",az:100,dokme:1,dahil:"fasulye",haric:"kuru|konserve|dondurul"},
 {k:"mantar",ad:"Kültür mantarı",re:"(kültür )?mantar",ara:"kültür mantarı",bir:"g",tane:20,dahil:"mantar",haric:"cips|çorba|makarna|pizza|trüf|kavanoz|dilim|konserve|istiridye"},
 {k:"salatalik",ad:"Salatalık",re:"salatalık",ara:"salatalık",bir:"g",tane:150,dokme:1,dahil:"salatalık",haric:"turşu"},
 {k:"maydanoz",ad:"Maydanoz",re:"maydanoz",ara:"maydanoz",bir:"adet",az:0.5,dahil:"maydanoz",haric:"köfte|çay"},
 {k:"dereotu",ad:"Dereotu",re:"dereotu",ara:"dereotu",bir:"adet",az:0.3,dahil:"dereotu"},
 {k:"limon",ad:"Limon",re:"limon",ara:"limon",bir:"g",tane:100,az:100,dokme:1,dahil:"limon",haric:"sos|suyu|tuzu|kolonya|aroma|limonata"},
 {k:"portakal",ad:"Portakal",re:"portakal",ara:"portakal",bir:"g",tane:200,dokme:1,dahil:"portakal",haric:"bisküvi|suyu|reçel|aroma"},
 {k:"elma",ad:"Elma",re:"elma(?![\\p{L}])",ara:"elma",bir:"g",tane:180,dokme:1,dahil:"elma",haric:"patates|tart|kurabiye|freeze|suyu|sirke|cips|kurusu"},
 {k:"nar",ad:"Nar",re:"nar(?![\\p{L}])",ara:"nar",bir:"g",tane:350,dokme:1,dahil:"nar(?![\\p{L}])",haric:"şeker|ekşi|suyu"}
];
KATALOG.forEach(u=>{u.RE=K(u.re); if(u.dahil) u.DAHIL=K(u.dahil); if(u.haric) u.HARIC=new RegExp(u.haric,"u")});
const KAT=Object.fromEntries(KATALOG.map(u=>[u.k,u]));
// Adında malzeme geçse de yemekte kullanılmayan ürünler (limonlu parlatıcı, sürpriz yumurta, havuçlu içecek...)
const GENEL_HARIC=/dondurma|sorbe|içece|gazoz|gazlı|aromalı|cips|şampuan|sabun|havlu|parlatıcı|sürpriz|surprise|çeşni|bebek|kruvasan/u;
function uygunMu(u,ad,boy){
  const s=kucuk(ad||"");
  if(u.DAHIL&&!u.DAHIL.test(s)||u.HARIC&&u.HARIC.test(s)||GENEL_HARIC.test(s)) return false;
  return !(u.bir==="g"&&boy&&boy.bir==="ml");
}

/* ---------- Tarif metnini çözümleme ---------- */
const BIRIMLER=[["su bardağı","sb"],["çay bardağı","cb"],["yemek kaşığı","yk"],["tatlı kaşığı","tk"],["kg","kg"],["g","g"],["litre","lt"],["lt","lt"],
 ["paket","paket"],["bağ","bag"],["demet","bag"],["diş","dis"],["dilim","dilim"],["adet","adet"],["kutu","kutu"],["porsiyon","adet"],["avuç","avuc"]];
const sayiAl=s=>parseFloat(String(s).replace(",","."));

function parcala(satir){
  let s=kucuk(satir);
  const istege=/isteğe bağlı/.test(s);
  s=s.replace(/\([^)]*\)/g," ").replace(/isteğe bağlı/g," ");
  let az=false;
  const on=/^(servis|üstü|bulamak|kızartmak|yapıştırmak) için\s*/.exec(s);
  if(on){ s=s.slice(on[0].length); if(on[1]!=="servis"&&on[1]!=="kızartmak"&&on[1]!=="bulamak") az=true; else az=true; }
  s=s.replace(/^[^:]{2,30}için:\s*/,"");               // "Sos için: ..." gibi başlıklar
  return s.split(/,(?!\d)|\s+ve\s+/).map(x=>x.trim()).filter(Boolean).map(p=>({metin:p,istege,az}));
}

function olcuAl(p){
  // "1,5 su bardağı ...", "3,5-4 su bardağı ...", "yarım ...", "birkaç ..."
  let s=p, q=null, m;
  if((m=/^(\d+(?:,\d+)?)(?:\s*-\s*(\d+(?:,\d+)?))?\s+/.exec(s))){ q=m[2]?(sayiAl(m[1])+sayiAl(m[2]))/2:sayiAl(m[1]); s=s.slice(m[0].length); }
  else if((m=/^yarım\s+/.exec(s))){ q=0.5; s=s.slice(m[0].length); }
  else if((m=/^birkaç damla\s+/.exec(s))) return {q:1,birim:"damla",ad:s.slice(m[0].length)};
  else if((m=/^(birkaç|biraz|bir avuç|bir tutam)\s+/.exec(s))){ s=s.slice(m[0].length); if(m[1]==="bir avuç") return {q:1,birim:"avuc",ad:s}; }
  let birim=null;
  for(const [b,kod] of BIRIMLER){ if(s.startsWith(b+" ")){ birim=kod; s=s.slice(b.length+1); break; } }
  let boy=1;
  if(/^(büyük|iri)\s/.test(s)) boy=1.4; else if(/^küçük\s/.test(s)) boy=0.6;
  if(/dilimi?(?![\p{L}])/u.test(s)&&!birim) birim="dilim";
  return {q,birim,ad:s,boy};
}

function eslestir(ad){
  let en=null, enYer=1e9;
  for(const u of KATALOG){ const m=u.RE.exec(ad); if(m&&m.index<enYer){ en=u; enYer=m.index; } }
  return en;
}

// İhtiyacı katalog birimine çevirir. Dönüş: miktar (u.bir cinsinden) ya da null (bilinmiyor)
function miktar(u,o,az){
  const {q,birim,boy=1}=o;
  if(q===null||az&&q===null) return u.az!=null?u.az:(u.bir==="adet"||u.bir==="paket"?1:(u.tane||50));
  const sb=u.sb||(u.bir==="ml"?200:150), yk=u.yk||sb*15/200;
  switch(birim){
    case "kg": return q*1000;
    case "g": return q;
    case "lt": return q*1000;
    case "sb": return q*sb;
    case "cb": return q*sb/2;
    case "yk": return q*yk;
    case "tk": return q*yk/3;
    case "dis": return q*(u.dis||5);
    case "dilim": return q*(u.dilim||(u.tane?u.tane/6:1));
    case "bag": return u.bir==="adet"?q:q*(u.bag||250);
    case "damla": return u.bir==="g"?(u.tane||100)*0.15:0.15;
    case "avuc": return u.bir==="adet"?q*0.3:q*80;
    case "paket": return u.bir==="paket"?q:{paket:q};
    default: return u.bir==="adet"||u.bir==="paket"?q:q*(u.tane||100)*boy;   // adet, kutu ya da birimsiz
  }
}

/* Tarifi alışveriş ihtiyacına çevirir. kat: kişi sayısı oranı.
   Dönüş: {liste:[{u,mik,istege,paket}], evde:[ad], bilinmeyen:[metin]} */
function ihtiyac(tarif,kat){
  const top={}, evde=new Set(), bilinmeyen=[];
  for(const satir of tarif.mal) for(const p of parcala(satir)){
    const o=olcuAl(p.metin), u=eslestir(o.ad)||eslestir(p.metin);
    if(!u){ bilinmeyen.push(p.metin); continue; }
    if(u.evde){ evde.add(u.ad); continue; }
    let m=miktar(u,o,p.az); const paket=typeof m==="object"; if(paket) m=m.paket;
    const x=top[u.k]||(top[u.k]={u,mik:0,paket:0,istege:true});
    if(paket) x.paket+=m*kat; else x.mik+=m*kat;
    x.istege=x.istege&&p.istege;
  }
  return {liste:Object.values(top),evde:[...evde],bilinmeyen};
}

/* Birkaç tarifin ihtiyacını tek listede toplar; ortak malzemeler (soğan, salça...) birleşir.
   Büyük tepsi tatlıları ve hamur işleri bölünemediği için en az bir tam tarif sayılır.
   Birinde isteğe bağlı, ötekinde gerekli olan malzemenin yalnız gerekli kısmı sayılır. */
const bolunmez=t=>(t.tur==="Tatlı"||t.tur==="Hamur işi")&&parseInt(t.kisi)>=8;
function menuIhtiyac(tarifler,kisi){
  const top={}, evde=new Set();
  for(const t of tarifler){
    const kat=kisi/(parseInt(t.kisi)||4), h=ihtiyac(t,bolunmez(t)?Math.max(1,kat):kat);
    h.evde.forEach(x=>evde.add(x));
    for(const x of h.liste){
      const v=top[x.u.k];
      if(!v||v.istege&&!x.istege) top[x.u.k]={...x};
      else if(v.istege===x.istege){ v.mik+=x.mik; v.paket+=x.paket; }
    }
  }
  return {liste:Object.values(top),evde:[...evde]};
}

/* ---------- Ürün seçimi (marketfiyati yanıtından) ---------- */
// "1 kg", "500 g", "1 lt", "15'li", "10 adet" → {mik, bir}
function paketBoyu(...metinler){
  for(const t of metinler){ if(!t) continue; const s=kucuk(t);
    let m=/(\d+(?:[.,]\d+)?)\s*(kg|kilo|gr|g|lt|litre|l|ml|cl)(?![\p{L}])/u.exec(s);
    if(m){ const n=sayiAl(m[1].replace(".",",")), b=m[2];
      if(b==="kg"||b==="kilo") return {mik:n*1000,bir:"g"};
      if(b==="g"||b==="gr") return {mik:n,bir:"g"};
      if(b==="lt"||b==="litre"||b==="l") return {mik:n*1000,bir:"ml"};
      if(b==="ml") return {mik:n,bir:"ml"};
      if(b==="cl") return {mik:n*10,bir:"ml"}; }
    m=/(\d+)\s*(?:'|’)?\s*(?:li|lı|lu|lü|adet)(?![\p{L}])/u.exec(s);
    if(m) return {mik:+m[1],bir:"adet"};
  }
  return null;
}

const MARKETLER=[["bim","BİM"],["a101","A101"],["sok","ŞOK"],["migros","Migros"]];
// "şok", "ŞOK Market", "sok-123", "migros_jet" → bim | a101 | sok | migros | null
function marketKodu(x){
  // Büyük harfli adlar ("MIGROS", "BIM") Türkçe küçültmede "ı" olur; harfleri sade Latin'e indir
  const s=String(x||"").replace(/[İIı]/g,"i").replace(/[Şş]/g,"s").replace(/[Öö]/g,"o").replace(/[Üü]/g,"u").replace(/[Çç]/g,"c").replace(/[Ğğ]/g,"g").toLowerCase().replace(/[^a-z0-9]/g,"");
  for(const [k] of MARKETLER) if(s.startsWith(k)) return k;
  return null;
}
// Bir arama yanıtından bu malzeme için her marketteki uygun ürünleri seçer: {bim:[...], a101:[...], ...}
function urunSec(u,yanit){
  const sonuc={};
  for(const c of (yanit&&yanit.content)||[]){
    const boy=paketBoyu(c.refinedVolumeOrWeight,c.title);
    if(!uygunMu(u,c.title,boy)) continue;
    const enUcuz={};
    for(const d of c.productDepotInfoList||[]){
      const m=marketKodu(d.marketAdi||d.depotId); if(!m||!(d.price>0)) continue;
      if(!enUcuz[m]||d.price<enUcuz[m].price) enUcuz[m]=d;
    }
    for(const [m,d] of Object.entries(enUcuz)){
      const kiloyla=/\/\s*kg/i.test(d.unitPrice||"")&&(!boy||boy.mik===1000);
      let mik=boy?boy.mik:(u.bir==="adet"||u.bir==="paket"?1:null);
      if(u.bir==="adet"&&boy&&boy.bir!=="adet") mik=1;
      if(u.bir==="paket") mik=boy&&boy.bir==="adet"?boy.mik:1;
      (sonuc[m]||(sonuc[m]=[])).push({ad:c.title,marka:c.brand,fiyat:d.price,mik,dokme:!!(u.dokme&&kiloyla),birimFiyat:mik?d.price/mik:Infinity,zaman:d.indexTime||null,sube:d.depotName||null});
    }
  }
  for(const m in sonuc) sonuc[m]=sonuc[m].sort((a,b)=>a.birimFiyat-b.birimFiyat).slice(0,6);
  return sonuc;
}

// Aday listesinden ihtiyaca göre en ucuz kasa tutarını veren ürünü seçer ve maliyeti hesaplar
function hesapla(x,adaylar){
  const u=x.u; let en=null;
  for(const a of adaylar||[]){
    if(!uygunMu(u,a.ad,paketBoyu(a.ad))) continue;   // önbellekteki eski listeler için de süz
    let ihtiyac=x.mik, adet, kasa, pay;
    if(u.bir==="paket"){ ihtiyac=x.paket||x.mik; adet=Math.max(1,Math.ceil(ihtiyac/(a.mik||1)-0.05)); kasa=adet*a.fiyat; pay=Math.min(ihtiyac/(a.mik||1),adet)*a.fiyat; }
    else{
      if(x.paket&&a.mik) ihtiyac+=x.paket*a.mik;
      if(!a.mik){ adet=1; kasa=a.fiyat; pay=a.fiyat; }
      else if(a.dokme){ adet=null; kasa=ihtiyac/1000*a.fiyat; pay=kasa; }
      else{ adet=Math.max(1,Math.ceil(ihtiyac/a.mik-0.05)); kasa=adet*a.fiyat; pay=Math.min(ihtiyac/a.mik,adet)*a.fiyat; }
    }
    const r={...a,adet,kasa,pay,ihtiyac};
    if(!en||r.kasa<en.kasa-0.01||(Math.abs(r.kasa-en.kasa)<0.01&&r.pay<en.pay)) en=r;
  }
  return en;
}

/* ---------- marketfiyati istekleri ---------- */
async function postJSON(yol,govde,f=kok.fetch){
  const r=await f(API+yol,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify(govde)});
  if(!r.ok) throw new Error(yol+" "+r.status);
  return r.json();
}
// Her marketten en yakın en fazla 3 şube
async function yakinDepolar(lat,lon,f){
  let secilen=[];
  for(const mesafe of [5,15,40]){
    const l=await postJSON("/nearest",{latitude:lat,longitude:lon,distance:mesafe},f);
    const say={}; secilen=[];
    for(const d of (l||[]).slice().sort((a,b)=>(a.distance||0)-(b.distance||0))){
      const m=marketKodu(d.marketName||d.id); if(!m||(say[m]||0)>=3) continue;
      say[m]=(say[m]||0)+1; secilen.push(d.id);
    }
    if(MARKETLER.every(([m])=>say[m])) break;
  }
  return secilen;
}
async function ara(u,konum,f){
  const y=await postJSON("/search",{keywords:u.ara,latitude:konum.lat,longitude:konum.lon,distance:konum.mesafe||15,depots:konum.depolar,pages:0,size:24},f);
  return urunSec(u,y);
}

const MARKET={KATALOG,KAT,MARKETLER,marketKodu,parcala,olcuAl,eslestir,miktar,ihtiyac,menuIhtiyac,bolunmez,paketBoyu,urunSec,hesapla,yakinDepolar,ara,API};
if(typeof module!=="undefined"&&module.exports) module.exports=MARKET; else kok.MARKET=MARKET;
})(typeof globalThis!=="undefined"?globalThis:this);
