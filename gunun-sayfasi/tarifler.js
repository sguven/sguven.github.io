/* Tarifler. Hangi gün hangilerinin birlikte pişeceği menuler.js dosyasında.
   Kalıp: t(ad, emoji, tür, süre, kaç kişilik, [malzemeler], [yapılışı]) */
const TARIFLER = [];
function t(ad,e,tur,sure,kisi,mal,yap){TARIFLER.push({ad,e,tur,sure,kisi,mal,yap})}

t("Mercimek çorbası","🥣","Çorba","40 dakika","6",
 ["1,5 su bardağı kırmızı mercimek","1 orta boy soğan","1 havuç","1 küçük patates","1 yemek kaşığı salça","3 yemek kaşığı tereyağı ya da sıvı yağ","8 su bardağı sıcak su ya da et suyu","Tuz, karabiber, kimyon","Servis için pul biber ve limon"],
 ["Mercimeği birkaç kez yıka.","Yağı tencerede ısıt, doğranmış soğanı kavur. Salçayı ekleyip bir dakika çevir.","Havucu, patatesi ve mercimeği ekle, sıcak suyu koy. Kaynayınca kısık ateşte 25-30 dakika pişir.","Blenderdan geçir, tuz, karabiber ve kimyonla tatlandır.","Üstüne pul biberli tereyağı gezdir, limonla servis et."]);

t("Kuru fasulye","🫘","Ana yemek","1,5 saat (geceden ıslatma)","5",
 ["2 su bardağı kuru fasulye","250 g kuşbaşı et ya da pastırma (isteğe bağlı)","1 büyük soğan","1 yemek kaşığı domates salçası","1 tatlı kaşığı biber salçası","3 yemek kaşığı sıvı yağ","Sıcak su","Tuz, pul biber"],
 ["Fasulyeyi bir gece önceden bol suda ıslat.","Ertesi gün fasulyeyi 10 dakika haşla, suyunu süz.","Yağda soğanı kavur, varsa eti ekleyip suyunu çekene kadar pişir. Salçaları ekle.","Fasulyeyi koy, üstünü iki parmak geçecek kadar sıcak su ekle.","Kısık ateşte fasulyeler yumuşayana kadar pişir (düdüklüde 25 dakika). Tuzu en son ekle."]);

t("Fırında tavuk baget ve patates","🍗","Ana yemek","1 saat","4",
 ["8 tavuk baget","4 patates","2 yemek kaşığı yoğurt","1 yemek kaşığı domates salçası","4 yemek kaşığı zeytinyağı","2 diş sarımsak","Tuz, karabiber, kekik, pul biber"],
 ["Yoğurt, salça, zeytinyağı, ezilmiş sarımsak ve baharatları karıştır.","Bagetleri bu sosla iyice ov, mümkünse yarım saat beklet.","Patatesleri iri parçalar halinde kes, biraz tuz ve yağla karıştır.","Hepsini fırın tepsisine diz, 200 derece fırında 45-50 dakika, üstleri kızarana kadar pişir."]);

t("Yayla çorbası","🥣","Çorba","30 dakika","6",
 ["1 çay bardağı pirinç","1,5 su bardağı yoğurt","1 yumurta sarısı","2 yemek kaşığı un","6 su bardağı su ya da tavuk suyu","2 yemek kaşığı tereyağı","1 yemek kaşığı kuru nane","Tuz"],
 ["Pirinci yıkayıp suyla birlikte yumuşayana kadar haşla.","Yoğurt, un ve yumurta sarısını bir kapta pürüzsüz olana kadar çırp.","Kaynayan çorbadan birkaç kepçe alıp yoğurtlu karışıma azar azar ekleyerek ılıt.","Karışımı sürekli karıştırarak tencereye dök, kaynayınca 5 dakika daha pişir ve tuzla.","Tereyağında naneyi kızdırıp çorbanın üstüne gezdir."]);

t("İzmir köfte","🧆","Ana yemek","1 saat 10 dakika","5",
 ["500 g kıyma","1 soğan (rendelenmiş)","1 dilim bayat ekmek içi","1 yumurta","4 patates","3 sivri biber","2 domates","1 yemek kaşığı salça","Tuz, karabiber, kimyon"],
 ["Kıyma, soğan, ıslatılıp sıkılmış ekmek, yumurta ve baharatları yoğur, parmak köfte yap.","Köfteleri ve dilimlenmiş patatesleri az yağda hafifçe kızart (fırında da olur).","Tepsiye köfte, patates, domates ve biberleri sırayla diz.","Salçayı 1,5 su bardağı sıcak suyla açıp tuz ekle, tepsinin üstüne dök.","180 derece fırında 30-35 dakika pişir."]);

t("Zeytinyağlı pırasa","🥬","Zeytinyağlı","45 dakika","4",
 ["1 kg pırasa","1 havuç","2 yemek kaşığı pirinç","1 küçük soğan","Yarım çay bardağı zeytinyağı","1 tatlı kaşığı toz şeker","Yarım limonun suyu","1 su bardağı sıcak su","Tuz"],
 ["Pırasaları iyice yıka, 2 cm'lik parçalar halinde kes. Havucu halka halka doğra.","Zeytinyağında soğanı kavur, havucu ekle.","Pırasayı ekleyip birkaç dakika çevir. Pirinç, şeker, tuz, limon suyu ve sıcak suyu ekle.","Kapağı kapalı, kısık ateşte 30 dakika pişir.","Ilık ya da soğuk servis et."]);

t("Sütlaç","🍮","Tatlı","45 dakika","6",
 ["1 litre süt","Yarım su bardağı pirinç","1 su bardağı su","1 su bardağı toz şeker","2 yemek kaşığı pirinç unu","1 paket vanilin","Üstü için tarçın"],
 ["Pirinci yıkayıp 1 su bardağı suyla suyunu çekene kadar haşla.","Sütü ekle, kaynayınca kısık ateşte 15 dakika pişir.","Şekeri ekle. Pirinç ununu biraz soğuk sütle açıp karıştırarak tencereye dök.","Koyulaşana kadar 10 dakika daha karıştırarak pişir, vanilini ekle.","Kaselere paylaştır, soğuyunca tarçın serp."]);

t("Ispanaklı yumurta","🍳","Kahvaltılık","20 dakika","3",
 ["1 bağ ıspanak","1 küçük soğan","3 yumurta","2 yemek kaşığı zeytinyağı ya da tereyağı","Tuz, pul biber","Servis için sarımsaklı yoğurt"],
 ["Ispanağı iyice yıka, iri doğra.","Yağda soğanı kavur, ıspanağı ekle, sönene kadar pişir.","Ispanakta yer açıp yumurtaları kır, tuz ve pul biber serp.","Kapağını kapat, yumurtalar istediğin kıvama gelince ocaktan al. Yoğurtla servis et."]);

t("Tarhana çorbası","🥣","Çorba","20 dakika","4",
 ["4 yemek kaşığı tarhana","1 yemek kaşığı salça","2 yemek kaşığı tereyağı","5 su bardağı su ya da et suyu","Tuz","İsteğe bağlı nane ve pul biber"],
 ["Tarhanayı 1 su bardağı ılık suda 10 dakika beklet.","Tereyağını erit, salçayı kavur.","Kalan suyu ekle, kaynayınca tarhanayı karıştırarak ilave et.","Topaklanmaması için ara ara karıştırarak 10 dakika pişir, tuzla.","Naneli tereyağıyla servis et."]);

t("Karnıyarık","🍆","Ana yemek","1 saat 15 dakika","4",
 ["6 bostan patlıcanı","300 g kıyma","1 soğan","2 domates","2 sivri biber","2 diş sarımsak","1 yemek kaşığı salça","Kızartmak için sıvı yağ","Tuz, karabiber"],
 ["Patlıcanları alacalı soy, tuzlu suda 20 dakika beklet, kurula ve yağda kızart.","Soğanı kavur, kıymayı ekle. Sarımsak, biber, bir domates ve yarım kaşık salçayı ekleyip pişir.","Patlıcanları tepsiye diz, ortalarını yarıp iç harcı doldur. Üstlerine domates ve biber koy.","Kalan salçayı 1 su bardağı sıcak suyla açıp tepsiye dök.","180 derece fırında 25-30 dakika pişir."]);

t("Bulgur pilavı","🍚","Pilav","30 dakika","4",
 ["1,5 su bardağı pilavlık bulgur","1 soğan","1 sivri biber","1 domates ya da 1 yemek kaşığı salça","2 yemek kaşığı tereyağı","3 su bardağı sıcak su ya da et suyu","Tuz, karabiber"],
 ["Tereyağında soğanı ve biberi kavur.","Domatesi ya da salçayı ekleyip pişir.","Bulguru ekle, 2 dakika çevir.","Sıcak suyu ve tuzu ekle, kaynayınca kısık ateşte suyunu çekene kadar pişir.","Ocaktan alıp üstüne kağıt havlu koyarak 10 dakika demlendir."]);

t("Çoban salatası","🥗","Salata","15 dakika","4",
 ["3 domates","2 salatalık","2 sivri biber","1 soğan","Yarım bağ maydanoz","3 yemek kaşığı zeytinyağı","1 limonun suyu ya da nar ekşisi","Tuz"],
 ["Domates, salatalık ve biberi küçük küpler halinde doğra.","Soğanı ince doğra, biraz tuzla ovup acısını al.","Maydanozu ince kıy.","Hepsini karıştır, zeytinyağı, limon suyu ve tuzla tatlandırıp hemen servis et."]);

t("Fırın makarna","🧀","Ana yemek","50 dakika","6",
 ["500 g kalem ya da burgu makarna","2 yemek kaşığı tereyağı","2 yemek kaşığı un","3 su bardağı süt","2 yumurta","1 su bardağı rendelenmiş kaşar","Tuz, karabiber"],
 ["Makarnayı tuzlu suda haşla, süz.","Tereyağında unu kavur, sütü karıştırarak ekle, koyulaşınca ocaktan al.","Ilıyınca yumurtaları ve kaşarın yarısını ekleyip karıştır.","Makarnayı sosla karıştırıp yağlanmış tepsiye yay, kalan kaşarı üstüne serp.","190 derece fırında üstü kızarana kadar 25 dakika pişir."]);

t("Ezogelin çorbası","🥣","Çorba","40 dakika","6",
 ["1 su bardağı kırmızı mercimek","2 yemek kaşığı pirinç","2 yemek kaşığı ince bulgur","1 soğan","1 yemek kaşığı domates salçası","1 tatlı kaşığı biber salçası","3 yemek kaşığı tereyağı","8 su bardağı su","Nane, pul biber, tuz"],
 ["Mercimek, pirinç ve bulguru yıka.","Tereyağında soğanı kavur, salçaları ekle.","Bakliyatı ve suyu ekle, kısık ateşte 30 dakika pişir.","Tuzla, isteğe göre hafifçe ez ya da olduğu gibi bırak.","Tereyağında nane ve pul biberi kızdırıp üstüne gezdir."]);

t("Taze fasulye","🫛","Zeytinyağlı","50 dakika","4",
 ["750 g taze fasulye","2 domates","1 büyük soğan","Yarım çay bardağı zeytinyağı","1 tatlı kaşığı toz şeker","1 su bardağı sıcak su","Tuz"],
 ["Fasulyelerin uçlarını ve kılçıklarını ayıklayıp ikiye kes.","Zeytinyağında soğanı kavur.","Fasulyeleri ekle, birkaç dakika çevir.","Rendelenmiş domates, şeker, tuz ve sıcak suyu ekle.","Kapağı kapalı, kısık ateşte fasulyeler yumuşayana kadar 35-40 dakika pişir."]);

t("Revani","🍰","Tatlı","1 saat","12",
 ["4 yumurta","1 su bardağı toz şeker","1 su bardağı yoğurt","1 su bardağı irmik","1 su bardağı un","1 paket kabartma tozu","1 limonun kabuğu","Şerbet için: 3 su bardağı şeker, 4 su bardağı su, birkaç damla limon"],
 ["Şerbeti hazırla: şeker ve suyu 15 dakika kaynat, limonu ekle, soğumaya bırak.","Yumurta ve şekeri köpük köpük olana kadar çırp, yoğurdu ekle.","İrmik, un, kabartma tozu ve limon kabuğunu ekleyip karıştır.","Yağlanmış tepsiye dök, 180 derece fırında 30-35 dakika pişir.","Sıcak tatlıya soğuk şerbeti dök, şerbeti çekince dilimle."]);

t("Patates musakka","🥔","Ana yemek","1 saat","4",
 ["5 patates","300 g kıyma","1 soğan","1 sivri biber","1 domates","1 yemek kaşığı salça","Kızartmak için sıvı yağ","Tuz, karabiber, pul biber"],
 ["Patatesleri halka halka dilimle, hafifçe kızart ya da fırınla.","Soğan ve biberi kavur, kıymayı ekle, suyunu çekince domates ve baharatları koy.","Tepsiye bir kat patates, bir kat kıyma olacak şekilde diz.","Salçayı 1 su bardağı sıcak suyla açıp üstüne dök.","180 derece fırında 25 dakika pişir."]);

t("Menemen","🍳","Kahvaltılık","20 dakika","3",
 ["4 sivri biber","3 olgun domates","4 yumurta","2 yemek kaşığı tereyağı ya da zeytinyağı","Tuz, pul biber","İsteğe bağlı 1 küçük soğan"],
 ["Biberleri ince doğra, yağda yumuşayana kadar kavur (soğan ekleyeceksen önce onu kavur).","Kabuğu soyulmuş domatesleri küp doğrayıp ekle, suyunu biraz çekene kadar pişir.","Yumurtaları kır, tuz ve pul biber ekle.","Hafifçe karıştırıp yumurtalar pişince hemen ocaktan al."]);

t("Tavuk sote","🍗","Ana yemek","35 dakika","4",
 ["500 g tavuk göğsü","1 soğan","2 sivri biber","1 kırmızı biber","2 domates","1 yemek kaşığı salça","3 yemek kaşığı sıvı yağ","Tuz, karabiber, kekik"],
 ["Tavuğu kuşbaşı doğra, yağda suyunu çekene kadar sotele.","Soğan ve biberleri ekle, 5 dakika kavur.","Salça ve doğranmış domatesleri ekle.","Baharatları ve yarım su bardağı sıcak suyu ekleyip 15 dakika pişir.","Pilav ya da bulgurla servis et."]);

t("Pirinç pilavı","🍚","Pilav","35 dakika","4",
 ["2 su bardağı baldo pirinç","3 su bardağı sıcak su ya da tavuk suyu","2 yemek kaşığı tereyağı","1 yemek kaşığı sıvı yağ","Yarım çay bardağı arpa şehriye (isteğe bağlı)","1 tatlı kaşığı tuz"],
 ["Pirinci ılık tuzlu suda 20 dakika beklet, nişastası gidene kadar yıka.","Yağları ısıt, varsa şehriyeyi kızart.","Pirinci ekleyip 3-4 dakika kavur.","Sıcak suyu ve tuzu ekle, kaynayınca kısık ateşte suyunu çekene kadar pişir.","Kapağın altına kağıt havlu koyup 15 dakika demlendir."]);

t("Mantar sote","🍄","Ara yemek","20 dakika","3",
 ["500 g kültür mantarı","1 soğan","1 sivri biber","2 diş sarımsak","2 yemek kaşığı tereyağı","Tuz, karabiber, kekik","Biraz maydanoz"],
 ["Mantarları silip dilimle.","Tereyağında soğanı ve biberi kavur.","Mantarları ekle, yüksek ateşte suyunu salıp çekene kadar pişir.","Sarımsak ve baharatları ekle, maydanozla servis et."]);

t("Kabak mücver","🥒","Ara yemek","40 dakika","4",
 ["3 kabak","2 yumurta","1 su bardağı un","1 taze soğan","Yarım bağ dereotu","100 g beyaz peynir","Tuz, karabiber","Kızartmak için sıvı yağ"],
 ["Kabakları rendele, tuzlayıp 10 dakika beklet, suyunu iyice sık.","Yumurta, un, ince kıyılmış soğan ve dereotu, ufalanmış peyniri ekle.","Karıştırıp kıvamlı bir hamur yap.","Kızgın yağa kaşıkla dök, iki yüzünü kızart. Sarımsaklı yoğurtla servis et."]);

t("Kıymalı ıspanak","🥬","Ana yemek","35 dakika","4",
 ["1 kg ıspanak","200 g kıyma","1 soğan","2 yemek kaşığı pirinç","1 yemek kaşığı salça","3 yemek kaşığı sıvı yağ","1 su bardağı sıcak su","Tuz, pul biber"],
 ["Ispanağı iyice yıkayıp iri doğra.","Yağda soğanı kavur, kıymayı ekleyip pişir, salçayı koy.","Ispanağı azar azar ekle, sönsün.","Pirinç, tuz ve sıcak suyu ekle, kısık ateşte 15-20 dakika pişir. Yoğurtla servis et."]);

t("Mozaik pasta","🍫","Tatlı","20 dakika (+4 saat buzdolabı)","10",
 ["2 paket pötibör bisküvi","125 g tereyağı","1 su bardağı toz şeker","2 yemek kaşığı kakao","1 su bardağı süt","1 yumurta","İsteğe bağlı fındık ya da ceviz"],
 ["Tereyağı, şeker, kakao ve sütü tencerede eritip karıştır.","Ocaktan alıp ılıyınca çırpılmış yumurtayı hızlıca karıştırarak ekle, 1-2 dakika daha ısıt.","Elle kırılmış bisküvileri ve fındığı ekle.","Streç filme ya da kalıba sarıp şekil ver.","Buzdolabında en az 4 saat beklet, dilimleyip servis et."]);

t("Domates çorbası","🍅","Çorba","30 dakika","4",
 ["5 olgun domates ya da 1 kutu rendelenmiş domates","2 yemek kaşığı un","2 yemek kaşığı tereyağı","1 yemek kaşığı salça","4 su bardağı su ya da tavuk suyu","1 su bardağı süt","Tuz, karabiber","Üstü için rendelenmiş kaşar"],
 ["Tereyağında unu kokusu çıkana kadar kavur, salçayı ekle.","Rendelenmiş domatesi ekleyip 5 dakika pişir.","Suyu ekle, kaynayınca 10 dakika pişir.","Sütü karıştırarak ekle, bir taşım kaynat, tuzla.","Üstüne kaşar serperek sıcak servis et."]);

t("Nohut yemeği","🫘","Ana yemek","1 saat (geceden ıslatma)","5",
 ["2 su bardağı nohut","250 g kuşbaşı et (isteğe bağlı)","1 soğan","1 yemek kaşığı domates salçası","1 tatlı kaşığı biber salçası","3 yemek kaşığı sıvı yağ","Sıcak su","Tuz, karabiber"],
 ["Nohudu bir gece önceden ılık suda ıslat.","Yağda soğanı kavur, varsa eti ekleyip pişir, salçaları koy.","Nohudu ekle, üstünü geçecek kadar sıcak su koy.","Düdüklüde 20-25 dakika, normal tencerede nohutlar yumuşayana kadar pişir. Tuzu sonra ekle."]);

t("Zeytinyağlı biber dolması","🫑","Zeytinyağlı","1 saat","5",
 ["12 dolmalık biber","1,5 su bardağı pirinç","2 soğan","Yarım çay bardağı zeytinyağı","1 yemek kaşığı kuş üzümü","1 yemek kaşığı dolmalık fıstık","1 domates","Nane, karabiber, yenibahar, tarçın, tuz, 1 tatlı kaşığı şeker"],
 ["Soğanı zeytinyağında kavur, fıstığı ekle.","Yıkanmış pirinci ekleyip 3 dakika kavur. Üzüm, baharat, şeker, tuz ve yarım su bardağı sıcak su ekleyip suyunu çektir.","Biberlerin içini harçla 3/4 oranında doldur, ağızlarını domates dilimiyle kapat.","Tencereye diz, yarısına kadar sıcak su koy.","Kısık ateşte 40 dakika pişir, soğuk servis et."]);

t("Patates salatası","🥔","Salata","30 dakika","4",
 ["5 patates","3 taze soğan","Yarım bağ maydanoz","Birkaç dal dereotu","4 yemek kaşığı zeytinyağı","1 limonun suyu","Tuz, pul biber, sumak"],
 ["Patatesleri kabuklu haşla, soyup küp doğra.","Taze soğan, maydanoz ve dereotunu ince kıy.","Zeytinyağı, limon suyu ve baharatları karıştır.","Hepsini harmanlayıp servis et."]);

t("Kıymalı börek","🥧","Hamur işi","1 saat","8",
 ["3 adet yufka","300 g kıyma","1 soğan","1 su bardağı süt","Yarım çay bardağı sıvı yağ","2 yumurta","Tuz, karabiber, pul biber","Üstü için susam"],
 ["Kıymayı soğanla kavur, baharatları ekle, soğumaya bırak.","Süt, yağ ve bir yumurtayı çırp (diğer yumurtanın sarısını üstü için ayır).","Yufkayı tepsiye ser, sosla ıslat, ikinci yufkayı katlayıp koy, kıymayı yay.","Kalan yufkaları da sosla ıslatarak üstüne kapat.","Üstüne yumurta sarısı sürüp susam serp, 180 derece fırında 35-40 dakika pişir."]);

t("Lahana sarması (zeytinyağlı)","🥬","Zeytinyağlı","1,5 saat","6",
 ["1 orta boy beyaz lahana","1,5 su bardağı pirinç","2 soğan","Yarım çay bardağı zeytinyağı","1 yemek kaşığı salça","Nane, karabiber, pul biber, tuz","1 limon"],
 ["Lahana yapraklarını ayırıp kaynar suda yumuşayana kadar haşla, kalın damarlarını kes.","Soğanı zeytinyağında kavur, pirinç, salça ve baharatları ekleyip karıştır.","Yapraklara birer kaşık iç koyup sıkıca sar.","Tencereye diz, üstüne limon dilimleri koy, sarmaları geçecek kadar sıcak su ekle.","Üstüne ters tabak kapatıp kısık ateşte 45-50 dakika pişir."]);

t("Kakaolu kek","🍫","Tatlı","50 dakika","10",
 ["3 yumurta","1 su bardağı toz şeker","1 su bardağı süt","Yarım su bardağı sıvı yağ","2,5 su bardağı un","3 yemek kaşığı kakao","1 paket kabartma tozu","1 paket vanilin"],
 ["Yumurta ve şekeri köpürene kadar çırp.","Süt ve yağı ekle.","Un, kakao, kabartma tozu ve vanilini eleyerek ekle, karıştır.","Yağlanmış kek kalıbına dök.","Önceden ısıtılmış 175 derece fırında 35-40 dakika pişir. Kürdan kuru çıkınca hazır."]);

t("Tavuk suyu şehriye çorbası","🍜","Çorba","35 dakika","5",
 ["Yarım çay bardağı tel şehriye","6 su bardağı tavuk suyu","1 yemek kaşığı tereyağı","1 yemek kaşığı salça","Didiklenmiş haşlanmış tavuk (isteğe bağlı)","Tuz, karabiber","Limon"],
 ["Tereyağında şehriyeyi hafifçe kavur.","Salçayı ekleyip çevir.","Tavuk suyunu ekle, kaynayınca 10 dakika pişir.","Tavuk eti ve baharatları ekle. Limonla servis et."]);

t("Hünkâr beğendi","🍖","Ana yemek","1,5 saat","4",
 ["500 g kuşbaşı dana eti","1 soğan","2 domates","1 yemek kaşığı salça","Beğendi için: 4 patlıcan, 2 yemek kaşığı tereyağı, 2 yemek kaşığı un, 1,5 su bardağı süt, yarım su bardağı rendelenmiş kaşar","Tuz, karabiber"],
 ["Eti suyunu çekene kadar kavur, soğanı, salçayı ve domatesi ekle. Sıcak su ekleyip et yumuşayana kadar pişir.","Patlıcanları közle, kabuğunu soyup ince kıy.","Tereyağında unu kavur, patlıcanı ekle, sütü azar azar koyarak koyulaştır.","Kaşarı ve tuzu ekleyip karıştır.","Tabağa beğendiyi yay, ortasına eti koyarak servis et."]);

t("Kısır","🥗","Salata","30 dakika","6",
 ["2 su bardağı ince bulgur","1,5 su bardağı sıcak su","1 yemek kaşığı domates salçası","1 yemek kaşığı biber salçası","4 yemek kaşığı zeytinyağı","3 yemek kaşığı nar ekşisi","4 taze soğan, 1 bağ maydanoz, birkaç yaprak nane","Tuz, pul biber, kimyon"],
 ["Bulguru sıcak suyla ıslat, kapağını kapatıp 15 dakika beklet.","Salçaları ve zeytinyağını ekleyip iyice yoğur.","İnce kıyılmış yeşillikleri ekle.","Nar ekşisi ve baharatlarla tatlandır. Marul yaprağıyla servis et."]);

t("Fırında sebzeli balık","🐟","Ana yemek","45 dakika","4",
 ["4 porsiyon balık (levrek, çupra ya da mevsim balığı)","2 patates","1 soğan","2 domates","2 sivri biber","4 yemek kaşığı zeytinyağı","1 limon","Tuz, karabiber, defne yaprağı"],
 ["Patatesleri ince dilimle, tepsiye yay, üstüne soğan halkaları koy.","Balıkları tuz ve karabiberle tatlandırıp sebzelerin üstüne yerleştir.","Domates ve biber dilimleri, limon dilimleri ve defne yaprağı ekle.","Zeytinyağını gezdir, yarım su bardağı su koy.","200 derece fırında 30-35 dakika pişir."]);

t("Irmik helvası","🍮","Tatlı","35 dakika","6",
 ["2 su bardağı irmik","125 g tereyağı","2 yemek kaşığı çam fıstığı","1,5 su bardağı toz şeker","2 su bardağı süt","1 su bardağı su"],
 ["Süt, su ve şekeri bir tencerede şeker eriyene kadar ısıt.","Ayrı bir tencerede tereyağını erit, irmik ve fıstığı ekle.","Kısık ateşte irmik pembeleşene kadar 15-20 dakika sürekli karıştırarak kavur.","Sıcak şerbeti dikkatlice ekle, karıştır, kapağı kapatıp suyunu çekmesini bekle.","Ocaktan al, 10 dakika demlendirip servis et."]);

t("Zeytinyağlı kereviz","🥕","Zeytinyağlı","50 dakika","4",
 ["2 kereviz","1 havuç","1 patates","1 soğan","Yarım su bardağı bezelye","Yarım çay bardağı zeytinyağı","1 limon, 1 tatlı kaşığı şeker","1 portakalın suyu (isteğe bağlı)","Tuz, dereotu"],
 ["Kerevizleri soyup kararmaması için limonlu suda beklet.","Zeytinyağında soğanı kavur, küp doğranmış havuç ve patatesi ekle.","Kerevizleri tencereye diz, bezelyeyi ekle.","Şeker, tuz, limon ve portakal suyunu ekleyip yarısına kadar su koy.","Kısık ateşte 35 dakika pişir, soğuyunca dereotuyla servis et."]);

t("Etli bezelye","🫛","Ana yemek","1 saat","4",
 ["500 g bezelye (taze ya da dondurulmuş)","250 g kuşbaşı et","1 soğan","2 havuç","1 patates","1 yemek kaşığı salça","3 yemek kaşığı sıvı yağ","Tuz, karabiber"],
 ["Eti yağda suyunu çekene kadar kavur.","Soğanı ekle, salçayı koy.","Biraz sıcak su ekleyip eti yumuşayana kadar pişir.","Küp havuç, patates ve bezelyeyi ekle, üstünü geçecek kadar su koy.","Sebzeler yumuşayana kadar 20-25 dakika pişir, tuzla."]);

t("Pişi","🫓","Kahvaltılık","1 saat 15 dakika","6",
 ["3,5 su bardağı un","1 paket instant maya","1 su bardağı ılık süt","1 su bardağı ılık su","1 tatlı kaşığı şeker","1 tatlı kaşığı tuz","Kızartmak için sıvı yağ"],
 ["Un, maya, şeker ve tuzu karıştır.","Ilık süt ve suyu ekleyerek yumuşak bir hamur yoğur.","Üstünü örtüp 45 dakika mayalandır.","Yağlı elle ceviz büyüklüğünde parçalar koparıp elle aç.","Kızgın yağda iki yüzünü kızart. Peynir ve reçelle servis et."]);

t("Kremalı mantar çorbası","🍄","Çorba","35 dakika","4",
 ["300 g mantar","2 yemek kaşığı tereyağı","2 yemek kaşığı un","4 su bardağı su ya da tavuk suyu","1 su bardağı süt","Yarım paket krema (isteğe bağlı)","Tuz, karabiber"],
 ["Mantarları küçük doğra, tereyağında suyunu çekene kadar sotele.","Unu ekleyip 2 dakika kavur.","Suyu karıştırarak ekle, 10 dakika pişir.","Sütü ve kremayı ekle, bir taşım kaynat.","Tuz ve karabiberle tatlandır."]);

t("Tas kebabı","🍖","Ana yemek","1,5 saat","4",
 ["500 g kuşbaşı dana eti","2 soğan","2 domates","1 yemek kaşığı salça","2 havuç","2 patates","2 yemek kaşığı tereyağı","Tuz, karabiber, kekik"],
 ["Eti tereyağında suyunu salıp çekene kadar kavur.","Soğanları ekle, pembeleşince salça ve domatesi koy.","Sıcak su ekleyip et yumuşayana kadar kısık ateşte pişir.","Küp doğranmış havuç ve patatesi ekle, 20 dakika daha pişir.","Pilavla servis et."]);

t("Havuç tarator","🥕","Meze","20 dakika","4",
 ["4 havuç","2 su bardağı süzme yoğurt","2 diş sarımsak","2 yemek kaşığı zeytinyağı","Birkaç ceviz içi","Tuz"],
 ["Havuçları rendele.","Zeytinyağında havuçları yumuşayana kadar 5 dakika sotele, soğut.","Yoğurt, ezilmiş sarımsak ve tuzla karıştır.","Ceviz içiyle süsleyip servis et."]);

t("Fırında karnabahar","🥦","Ara yemek","45 dakika","4",
 ["1 karnabahar","2 yemek kaşığı tereyağı","2 yemek kaşığı un","2 su bardağı süt","1 su bardağı rendelenmiş kaşar","Tuz, karabiber, muskat"],
 ["Karnabaharı çiçeklerine ayırıp tuzlu suda 8 dakika haşla, süz.","Tereyağında unu kavur, sütü ekleyip beşamel sos yap, baharatları koy.","Karnabaharı fırın kabına diz, sosu dök.","Üstüne kaşar serpip 200 derece fırında 20 dakika kızart."]);

t("Şekerpare","🍪","Tatlı","1 saat","20",
 ["125 g tereyağı (oda ısısında)","1 yumurta","Yarım su bardağı pudra şekeri","1 paket vanilin","1 paket kabartma tozu","2 yemek kaşığı irmik","2,5 su bardağı un","Şerbet için: 2,5 su bardağı şeker, 3 su bardağı su, birkaç damla limon","Üstü için fındık"],
 ["Şerbeti kaynatıp soğumaya bırak.","Tereyağı, yumurta ve pudra şekerini karıştır, vanilin, kabartma tozu ve irmiği ekle.","Unu azar azar ekleyerek ele yapışmayan bir hamur yap.","Ceviz büyüklüğünde yuvarlak yap, ortasına fındık bastır.","180 derece fırında 25 dakika pişir, sıcakken soğuk şerbeti dök."]);

t("Bamya yemeği","🍲","Ana yemek","50 dakika","4",
 ["500 g bamya","200 g kuşbaşı et (isteğe bağlı)","1 soğan","2 domates","1 yemek kaşığı salça","1 limonun suyu","3 yemek kaşığı zeytinyağı","Tuz"],
 ["Bamyaların şapkalarını kalem açar gibi ayıkla, limonlu suda beklet.","Yağda soğanı kavur, varsa eti ekleyip pişir.","Salça ve domatesi ekle.","Bamyaları ekle, üstünü geçecek kadar su ve limon suyunu koy.","Çok karıştırmadan kısık ateşte 25-30 dakika pişir."]);

t("Mevsim salatası","🥗","Salata","15 dakika","4",
 ["1 marul","1 demet roka","2 havuç","1 kırmızı lahana dilimi","Yarım nar","3 yemek kaşığı zeytinyağı","2 yemek kaşığı nar ekşisi ya da limon","Tuz"],
 ["Marulu ve rokayı yıkayıp doğra.","Havucu ve kırmızı lahanayı ince rendele.","Hepsini bir kapta birleştir, nar tanelerini ekle.","Zeytinyağı, nar ekşisi ve tuzla sosla, hemen servis et."]);

t("Mantı (kolay, fırında)","🥟","Ana yemek","1,5 saat","4",
 ["Hamur için: 3 su bardağı un, 1 yumurta, 1 su bardağı su, tuz","İç için: 250 g kıyma, 1 küçük soğan, tuz, karabiber","2 su bardağı sarımsaklı yoğurt","Sos için: 3 yemek kaşığı tereyağı, 1 yemek kaşığı salça, pul biber, nane"],
 ["Hamuru yoğurup 20 dakika dinlendir. Kıymayı rendelenmiş soğan ve baharatla yoğur.","Hamuru ince açıp küçük kareler kes, ortasına iç koyup bohça şeklinde kapat.","Mantıları yağlı tepsiye diz, 200 derece fırında üstleri kızarana kadar 15 dakika pişir.","Üstlerine kaynar tavuk suyu ya da tuzlu su dökerek suyunu çekene kadar 10 dakika daha pişir.","Tabağa al, sarımsaklı yoğurt ve salçalı tereyağı sosuyla servis et."]);

t("Kabak tatlısı","🎃","Tatlı","1 saat (+1 gece)","6",
 ["1 kg bal kabağı","1,5 su bardağı toz şeker","Üstü için dövülmüş ceviz ve tahin"],
 ["Kabağı soyup iri dilimler halinde kes, tencereye diz.","Üstüne şekeri serpip bir gece beklet, suyunu salsın.","Ertesi gün kısık ateşte, su eklemeden kabaklar yumuşayıp şerbetini çekene kadar 40-45 dakika pişir.","Soğuyunca ceviz ve tahinle servis et."]);

t("Pazı kavurma","🥬","Ara yemek","25 dakika","4",
 ["1 bağ pazı","1 soğan","2 yemek kaşığı pirinç ya da bulgur","1 yemek kaşığı salça","3 yemek kaşığı zeytinyağı","Tuz, pul biber"],
 ["Pazıyı yıkayıp doğra.","Zeytinyağında soğanı kavur, salçayı ekle.","Pazıyı ekleyip sönmesini bekle.","Pirinç ya da bulguru ve yarım su bardağı sıcak suyu ekleyip 15 dakika pişir. Yoğurtla servis et."]);

t("Fırında köfte patates","🧆","Ana yemek","1 saat","4",
 ["500 g kıyma","1 soğan","1 yumurta","3 yemek kaşığı galeta unu","4 patates","2 yemek kaşığı zeytinyağı","Tuz, karabiber, kimyon, kekik"],
 ["Kıyma, rendelenmiş soğan, yumurta, galeta unu ve baharatları yoğur, köfte şekli ver.","Patatesleri elma dilim kes, zeytinyağı ve tuzla karıştır.","Tepsiye köfteleri ve patatesleri diz.","200 derece fırında 35-40 dakika, ara ara çevirerek pişir."]);

t("Sebze çorbası","🥕","Çorba","40 dakika","6",
 ["1 havuç","1 patates","1 kabak","1 soğan","Yarım su bardağı bezelye","2 yemek kaşığı tereyağı","2 yemek kaşığı un","6 su bardağı su ya da tavuk suyu","1 su bardağı süt","Tuz, karabiber"],
 ["Sebzeleri küçük küp doğra.","Tereyağında soğanı kavur, unu ekleyip kokusu çıkana kadar çevir.","Sebzeleri ve suyu ekle, yumuşayana kadar 25 dakika pişir.","Sütü ekle, istersen blenderdan geçir. Tuz ve karabiberle tatlandır."]);

t("Patlıcan kızartması (yoğurtlu)","🍆","Meze","40 dakika","4",
 ["3 patlıcan","2 sivri biber","Kızartmak için sıvı yağ","2 su bardağı yoğurt","2 diş sarımsak","Domates sosu için: 2 domates, 1 yemek kaşığı zeytinyağı, tuz"],
 ["Patlıcanları alacalı soyup dilimle, tuzlu suda 20 dakika beklet, kurula.","Patlıcan ve biberleri kızgın yağda kızart, kağıt havluya al.","Domatesleri rendeleyip zeytinyağında koyulaşana kadar pişir.","Patlıcanların üstüne sarımsaklı yoğurt ve domates sosunu dökerek servis et."]);

t("Ekmek kadayıfı","🍯","Tatlı","40 dakika (+soğuma)","8",
 ["1 paket ekmek kadayıfı","2,5 su bardağı toz şeker","3 su bardağı su","Birkaç damla limon","Servis için kaymak ya da dövülmüş fındık"],
 ["Şeker ve suyu 10 dakika kaynatıp limonu ekle.","Kadayıfı tepsiye koy, sıcak şerbetin bir kısmını üstüne gezdir.","Kadayıf şerbeti çektikçe kalanını azar azar dök.","Kısık ateşte ya da 170 derece fırında 15-20 dakika şerbetini iyice çekene kadar pişir.","Soğuyunca dilimleyip kaymakla servis et."]);

t("Zeytinyağlı barbunya","🫘","Zeytinyağlı","1 saat","5",
 ["500 g taze barbunya ya da 2 su bardağı kuru barbunya (geceden ıslatılmış)","2 havuç","1 patates","2 soğan","2 domates","Yarım çay bardağı zeytinyağı","1 tatlı kaşığı şeker","Tuz"],
 ["Kuru barbunya kullanıyorsan önceden yarı yumuşayana kadar haşla.","Zeytinyağında soğanı kavur, küp doğranmış havuç ve patatesi ekle.","Rendelenmiş domates, barbunya, şeker ve tuzu ekle.","Üstünü geçecek kadar sıcak su koy, kısık ateşte 40 dakika pişir.","Soğuk servis et."]);

t("Tavuklu pilav","🍗","Ana yemek","1 saat","5",
 ["2 su bardağı pirinç","2 tavuk but ya da yarım tavuk göğsü","1 küçük soğan","1 defne yaprağı","3 yemek kaşığı tereyağı","Yarım su bardağı nohut (haşlanmış, isteğe bağlı)","Tuz, karabiber"],
 ["Tavuğu soğan, defne yaprağı ve tuzla haşla, suyunu ayır, etini didikle.","Pirinci ılık tuzlu suda bekletip yıka.","Tereyağında pirinci kavur, 3 su bardağı tavuk suyunu ekle.","Nohudu ekle, suyunu çekene kadar pişir.","Demlendirdikten sonra üstüne didiklenmiş tavuk ve karabiberle servis et."]);

t("Kuru köfte","🧆","Ana yemek","40 dakika","4",
 ["500 g kıyma","1 soğan","2 dilim bayat ekmek içi","1 yumurta","Yarım bağ maydanoz","Tuz, karabiber, kimyon","Bulamak için un","Kızartmak için sıvı yağ"],
 ["Ekmek içini ıslatıp sık.","Kıyma, rendelenmiş soğan, ekmek, yumurta, maydanoz ve baharatları iyice yoğur.","Hamuru buzdolabında yarım saat dinlendir.","Yassı köfteler yap, una bulayıp kızgın yağda iki yüzünü kızart."]);

t("Mısır ekmeği","🌽","Hamur işi","50 dakika","8",
 ["2 su bardağı mısır unu","1 su bardağı buğday unu","2 yumurta","1 su bardağı yoğurt","1 su bardağı süt","Yarım su bardağı sıvı yağ","1 paket kabartma tozu","1 tatlı kaşığı tuz, 1 tatlı kaşığı şeker"],
 ["Yumurta, yoğurt, süt ve yağı çırp.","Unları, kabartma tozu, tuz ve şekeri ekleyip karıştır.","Yağlanmış tepsiye dök.","180 derece fırında 35 dakika, üstü kızarana kadar pişir. Çorba yanında çok güzel olur."]);

t("Zeytinyağlı enginar","🌿","Zeytinyağlı","50 dakika","4",
 ["6 enginar çanağı","1 havuç","1 patates","1 küçük soğan","Yarım su bardağı bezelye","Yarım çay bardağı zeytinyağı","1 limon, 1 tatlı kaşığı şeker","Tuz, dereotu"],
 ["Enginarları limonlu suda beklet.","Zeytinyağında soğanı kavur, küp havuç, patates ve bezelyeyi ekle.","Enginarları tencereye diz, ortalarına sebzeleri doldur.","Şeker, tuz, limon suyu ve enginarların yarısına kadar su ekle.","Kısık ateşte 35 dakika pişir, soğuyunca dereotuyla servis et."]);

t("Yoğurtlu kebap","🍖","Ana yemek","45 dakika","4",
 ["400 g kuşbaşı et ya da tavuk","2 pide ya da lavaş","2 su bardağı yoğurt","1 diş sarımsak","2 domates (sos için)","1 yemek kaşığı salça","3 yemek kaşığı tereyağı","Tuz, pul biber"],
 ["Eti tavada suyunu çekip kızarana kadar pişir, tuzla.","Pideyi küp doğrayıp fırında kızart, tabağa yay.","Üstüne sarımsaklı yoğurdu dök.","Domates ve salçayı tereyağında pişirip sos yap.","Eti yoğurdun üstüne koy, sosu ve kızdırılmış tereyağını gezdir."]);

t("Fırında sütlü irmik","🍮","Tatlı","40 dakika","6",
 ["1 litre süt","Yarım su bardağı irmik","1 su bardağı toz şeker","2 yumurta sarısı","1 yemek kaşığı tereyağı","1 paket vanilin"],
 ["Süt, şeker ve irmiği tencerede karıştırarak koyulaşana kadar pişir.","Ocaktan alıp tereyağı ve vanilini ekle.","Biraz ılıyınca yumurta sarılarını hızlıca karıştır.","Fırın kaplarına paylaştır, 200 derece fırında üstü kızarana kadar 15 dakika pişir."]);

t("Mercimek köftesi","🥙","Ara yemek","45 dakika","8",
 ["1 su bardağı kırmızı mercimek","2,5 su bardağı su","1,5 su bardağı ince bulgur","1 soğan","3 yemek kaşığı zeytinyağı","1 yemek kaşığı domates salçası, 1 yemek kaşığı biber salçası","5 taze soğan, 1 bağ maydanoz","Tuz, kimyon, pul biber, limon"],
 ["Mercimeği suyla yumuşayana kadar haşla. Ocaktan alıp bulguru ekle, kapağını kapatıp 20 dakika beklet.","Zeytinyağında soğanı kavur, salçaları ekle.","Kavrulmuş soğanı mercimekli bulgura ekleyip iyice yoğur.","İnce kıyılmış yeşillik ve baharatları ekle.","Elinle sıkarak köfte şekli ver, marul ve limonla servis et."]);

t("Ayran aşı çorbası","🥣","Çorba","40 dakika (+geceden ıslatma)","6",
 ["Yarım su bardağı buğday (aşurelik)","Yarım su bardağı nohut","2 su bardağı yoğurt","1 yumurta","1 yemek kaşığı un","6 su bardağı su","2 yemek kaşığı tereyağı, 1 yemek kaşığı kuru nane","Tuz"],
 ["Buğday ve nohudu geceden ıslatıp yumuşayana kadar haşla.","Yoğurt, yumurta ve unu çırp.","Kaynayan sudan birkaç kepçe ekleyerek ılıt, sonra karıştırarak tencereye dök.","Bir taşım kaynayınca tuzla.","Naneli tereyağı gezdirip servis et."]);

t("Fırında levrek kağıtta","🐟","Ana yemek","35 dakika","2",
 ["2 levrek fileto","1 domates","1 küçük soğan","4 mantar","1 sivri biber","2 yemek kaşığı zeytinyağı","Yarım limon","Tuz, karabiber, kekik"],
 ["Yağlı kağıdı geniş kes, ortasına balığı koy.","Üstüne ince dilimlenmiş sebzeleri yerleştir.","Zeytinyağı, limon suyu ve baharatları gezdir.","Kağıdın kenarlarını kapatıp paket yap.","200 derece fırında 20-25 dakika pişir."]);

t("Kurabiye (tuzlu)","🥨","Hamur işi","45 dakika","20",
 ["125 g tereyağı (oda ısısında)","Yarım su bardağı sıvı yağ","1 su bardağı yoğurt","1 yumurta (sarısı üstü için ayrılacak)","1 paket kabartma tozu","1 tatlı kaşığı tuz","3,5-4 su bardağı un","Üstü için çörek otu ve susam"],
 ["Tereyağı, sıvı yağ, yoğurt, yumurta beyazı, kabartma tozu ve tuzu karıştır.","Unu azar azar ekleyerek ele yapışmayan yumuşak bir hamur yap.","Ceviz büyüklüğünde parçalar alıp istediğin şekli ver, tepsiye diz.","Üstlerine yumurta sarısı sürüp çörek otu ve susam serp.","180 derece fırında 25 dakika pişir."]);

t("Zeytinyağlı börülce","🫘","Zeytinyağlı","40 dakika","4",
 ["500 g taze börülce","2 domates","1 soğan","2 diş sarımsak","Yarım çay bardağı zeytinyağı","1 limonun suyu","Tuz"],
 ["Börülcelerin uçlarını kesip ikiye böl.","Zeytinyağında soğan ve sarımsağı kavur.","Börülce ve rendelenmiş domatesi ekle.","Tuz ve 1 su bardağı sıcak su ekleyip 25 dakika pişir.","Limon suyunu ekle, soğuk servis et."]);

t("Güveçte türlü","🍲","Ana yemek","1,5 saat","5",
 ["250 g kuşbaşı et (isteğe bağlı)","1 patlıcan","1 kabak","1 patates","1 havuç","Bir avuç taze fasulye","2 sivri biber","2 domates, 1 soğan","1 yemek kaşığı salça, 4 yemek kaşığı zeytinyağı, tuz"],
 ["Eti yağda soğanla kavurup salçayı ekle.","Bütün sebzeleri iri küp doğra.","Güvece ya da tencereye eti ve sebzeleri katlar halinde yerleştir, domatesleri en üste koy.","Tuz ve 1 su bardağı sıcak su ekle.","Kapağı kapalı, kısık ateşte ya da 190 derece fırında 1 saat pişir."]);

t("Muhallebi","🍮","Tatlı","25 dakika","6",
 ["1 litre süt","1 su bardağı toz şeker","3 yemek kaşığı pirinç unu","2 yemek kaşığı buğday nişastası","1 yemek kaşığı tereyağı","1 paket vanilin","Üstü için tarçın ya da dövülmüş fıstık"],
 ["Süt, şeker, pirinç unu ve nişastayı soğukken tencerede çırp.","Orta ateşte sürekli karıştırarak koyulaşana kadar pişir.","Kaynadıktan sonra 3-4 dakika daha karıştır, tereyağı ve vanilini ekle.","Kaselere paylaştır, soğuyunca üstünü süsle."]);

t("Sigara böreği","🥟","Hamur işi","40 dakika","6",
 ["3 yufka","250 g beyaz peynir","Yarım bağ maydanoz","1 yumurta","Yapıştırmak için biraz su","Kızartmak için sıvı yağ"],
 ["Peyniri ez, kıyılmış maydanoz ve yumurtayla karıştır.","Yufkaları sekiz üçgen parçaya kes.","Geniş kenara bir kaşık iç koy, kenarları içe katlayıp sigara gibi sar, ucunu suyla yapıştır.","Kızgın yağda altın rengi olana kadar kızart, kağıt havluya al."]);

t("Kırmızı mercimekli bulgur pilavı","🍚","Pilav","35 dakika","4",
 ["1 su bardağı pilavlık bulgur","Yarım su bardağı kırmızı mercimek","1 soğan","1 yemek kaşığı salça","3 yemek kaşığı tereyağı","3 su bardağı sıcak su","Tuz, pul biber, nane"],
 ["Tereyağında soğanı kavur, salçayı ekle.","Yıkanmış mercimek ve bulguru ekleyip 2 dakika çevir.","Sıcak su ve tuzu ekle, kaynayınca kısık ateşte suyunu çekene kadar pişir.","10 dakika demlendir, naneli yoğurtla servis et."]);

t("Kıymalı patates oturtma","🥔","Ana yemek","50 dakika","4",
 ["4 patates","300 g kıyma","1 soğan","2 domates","2 sivri biber","1 yemek kaşığı salça","3 yemek kaşığı sıvı yağ","Tuz, karabiber"],
 ["Patatesleri küp doğra.","Yağda soğanı kavur, kıymayı ekleyip pişir.","Biber, domates ve salçayı ekle.","Patatesleri ve 1,5 su bardağı sıcak suyu ekle, tuzla.","Kapağı kapalı, kısık ateşte patatesler yumuşayana kadar 25 dakika pişir."]);

t("Elmalı tarçınlı kek","🍎","Tatlı","1 saat","10",
 ["3 yumurta","1 su bardağı toz şeker","Yarım su bardağı sıvı yağ","1 su bardağı süt","2,5 su bardağı un","1 paket kabartma tozu","3 elma","1 tatlı kaşığı tarçın","Yarım su bardağı ceviz"],
 ["Elmaları küçük küp doğra, tarçınla karıştır.","Yumurta ve şekeri köpürene kadar çırp, yağ ve sütü ekle.","Un ve kabartma tozunu ekleyip karıştır.","Elma ve cevizi una bulayıp hamura ekle.","Yağlanmış kalıpta 175 derece fırında 40-45 dakika pişir."]);

t("Cacık","🥒","Meze","10 dakika","4",
 ["2 su bardağı yoğurt","2 salatalık","1 diş sarımsak","1 su bardağı soğuk su","1 yemek kaşığı zeytinyağı","Tuz, kuru nane"],
 ["Salatalıkları rendele ya da küçük küçük doğra.","Yoğurdu ezilmiş sarımsak ve tuzla pürüzsüz olana kadar çırp.","Soğuk suyu azar azar ekleyip istediğin kıvama getir.","Salatalığı karıştır, üstüne nane ve zeytinyağı gezdir. Soğuk servis et."]);

t("Elma kompostosu","🍏","Tatlı","25 dakika (+soğuma)","4",
 ["3 elma","Yarım su bardağı toz şeker","5 su bardağı su","Yarım limonun suyu","1 çubuk tarçın"],
 ["Elmaları soy, dilimle, kararmaması için limonlu suda beklet.","Su, şeker ve tarçını kaynat.","Elmaları ekle, dağılmadan yumuşayana kadar 10-12 dakika pişir.","Ocaktan al, tarçını çıkar. Soğuyunca kaselere paylaştır."]);
