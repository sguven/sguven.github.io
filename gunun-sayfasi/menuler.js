/* Günün menüsü: her gün üç seçenek çıkar (etli, etsiz, pratik), her biri dört çeşit.
   Kalıp: ["çorba","ana yemek","yanına","tatlı", mevsim]. Adlar tarifler.js'deki adlarla birebir aynı olmalı.
   mevsim: "k" kasım-nisan, "y" mayıs-ekim, yazılmazsa bütün yıl. Liste bitince baştan döner.
   Kontrol: node gunun-sayfasi/araclar/menu-kontrol.mjs */
const MENULER={
 etli:{ad:"Etli",liste:[
  ["Mercimek çorbası","İzmir köfte","Pirinç pilavı","Irmik helvası"],
  ["Tarhana çorbası","Fırında tavuk baget ve patates","Mevsim salatası","Revani"],
  ["Ezogelin çorbası","Tas kebabı","Pirinç pilavı","Kabak tatlısı","k"],
  ["Yayla çorbası","Karnıyarık","Bulgur pilavı","Muhallebi","y"],
  ["Domates çorbası","Kıymalı patates oturtma","Mevsim salatası","Sütlaç"],
  ["Tavuk suyu şehriye çorbası","Etli bezelye","Pirinç pilavı","Elmalı tarçınlı kek"],
  ["Mercimek çorbası","Fırında sebzeli balık","Mevsim salatası","Irmik helvası"],
  ["Tarhana çorbası","Yoğurtlu kebap","Çoban salatası","Sütlaç","y"],
  ["Yayla çorbası","Kuru köfte","Patates salatası","Kakaolu kek"],
  ["Ezogelin çorbası","Hünkâr beğendi","Pirinç pilavı","Muhallebi","y"],
  ["Tarhana çorbası","Kıymalı ıspanak","Bulgur pilavı","Ekmek kadayıfı","k"],
  ["Sebze çorbası","Tavuklu pilav","Mevsim salatası","Şekerpare"],
  ["Domates çorbası","Patates musakka","Bulgur pilavı","Fırında sütlü irmik"],
  ["Mercimek çorbası","Mantı (kolay, fırında)","Mevsim salatası","Elma kompostosu"],
  ["Kremalı mantar çorbası","Fırında köfte patates","Mevsim salatası","Kabak tatlısı","k"]
 ]},
 etsiz:{ad:"Etsiz",liste:[
  ["Tarhana çorbası","Kuru fasulye","Pirinç pilavı","Elma kompostosu"],
  ["Mercimek çorbası","Fırın makarna","Zeytinyağlı pırasa","Muhallebi","k"],
  ["Domates çorbası","Zeytinyağlı börülce","Pirinç pilavı","Irmik helvası","y"],
  ["Yayla çorbası","Zeytinyağlı kereviz","Kırmızı mercimekli bulgur pilavı","Irmik helvası","k"],
  ["Ayran aşı çorbası","Zeytinyağlı biber dolması","Çoban salatası","Muhallebi","y"],
  ["Domates çorbası","Nohut yemeği","Bulgur pilavı","Sütlaç"],
  ["Ezogelin çorbası","Lahana sarması (zeytinyağlı)","Havuç tarator","Fırında sütlü irmik","k"],
  ["Mercimek çorbası","Patlıcan kızartması (yoğurtlu)","Bulgur pilavı","Elma kompostosu","y"],
  ["Sebze çorbası","Mercimek köftesi","Mevsim salatası","Elmalı tarçınlı kek"],
  ["Tarhana çorbası","Taze fasulye","Pirinç pilavı","Revani","y"],
  ["Domates çorbası","Fırında karnabahar","Kırmızı mercimekli bulgur pilavı","Kakaolu kek","k"],
  ["Tarhana çorbası","Kabak mücver","Cacık","Kakaolu kek","y"],
  ["Yayla çorbası","Zeytinyağlı barbunya","Bulgur pilavı","Muhallebi"],
  ["Ezogelin çorbası","Zeytinyağlı enginar","Patates salatası","Sütlaç","y"],
  ["Mercimek çorbası","Bamya yemeği","Pirinç pilavı","Muhallebi","y"],
  ["Tarhana çorbası","Güveçte türlü","Bulgur pilavı","Fırında sütlü irmik","y"]
 ]},
 pratik:{ad:"Pratik",liste:[
  ["Tarhana çorbası","Tavuk sote","Bulgur pilavı","Elma kompostosu"],
  ["Yayla çorbası","Ispanaklı yumurta","Bulgur pilavı","Muhallebi","k"],
  ["Domates çorbası","Menemen","Çoban salatası","Muhallebi","y"],
  ["Tavuk suyu şehriye çorbası","Fırında levrek kağıtta","Mevsim salatası","Irmik helvası"],
  ["Kremalı mantar çorbası","Tavuk sote","Mevsim salatası","Mozaik pasta"],
  ["Yayla çorbası","Mantar sote","Kırmızı mercimekli bulgur pilavı","Elma kompostosu"],
  ["Domates çorbası","Kısır","Cacık","Mozaik pasta"],
  ["Tarhana çorbası","Pazı kavurma","Pirinç pilavı","Muhallebi"]
 ]}
};
const MENU_BASLANGIC=Date.UTC(2026,11,7);
// O günün menüsündeki tarifler. ms: günün UTC gece yarısı
function menuBul(tur,ms){
  const ay=new Date(ms).getUTCMonth(), mevsim=ay>=4&&ay<=9?"y":"k";
  const l=MENULER[tur].liste.filter(m=>!m[4]||m[4]===mevsim), n=Math.round((ms-MENU_BASLANGIC)/86400000);
  return l[((n%l.length)+l.length)%l.length].slice(0,4).map(ad=>TARIFLER.find(t=>t.ad===ad));
}
