/* Ders metni işaretleri: "## " ara başlık · "- " madde · "! " dikkat kutusu · "| " tablo satırı (ilk satır başlık)
   "+ " kelime kartları (osm=okunuş=anlam; ...) · {…} satır içi Osmanlıca · **kalın**
   q: [soru, doğru, yanlış, yanlış, yanlış, açıklama] */
const UNITELER = ["Elifba","Türkçe kelimelerin imlası","Arapça unsurlar","Farsça unsurlar","Metin ve belge"];
const DERSLER = [
/* ---------- 1 ---------- */
{u:0,t:"Osmanlıca nedir, ne değildir",m:`
Osmanlıca ayrı bir dil değil, **Arap harfleriyle yazılan Türkçedir**. Cümlenin iskeleti (fiil, ekler, söz dizimi) Türkçe, kelime hazinesinin büyük kısmı Arapça ve Farsçadır. O yüzden iki ayrı iş öğreneceksin: yazıyı çözmek ve eski kelimeleri tanımak.
+ بن كتاب اوقویورم=Ben kitap okuyorum=
Bu cümlede "kitap" Arapça kökenli, geri kalan her şey Türkçe. Harfleri çözdüğün an cümleyi anlarsın.
## Yazının beş temel özelliği
- Sağdan sola yazılır, rakamlar ise soldan sağa.
- Büyük harf yoktur.
- Harfler birbirine bağlanır ve kelimedeki yerine göre biçim değiştirir.
- Kısa ünlüler çoğu zaman yazılmaz: {بر} (b-r) bir, {قلم} (k-l-m) kalem.
- Aynı ses için birden çok harf vardır (s için {س}, {ص}, {ث}); hangisinin yazılacağını hecenin kalınlığı ya da kelimenin kökeni belirler.
## Dönemler
| Dönem | Yaklaşık tarih | Özelliği
| Eski Anadolu Türkçesi | 13.–15. yy | Türkçe kelime çok, imla oynak, hareke sık
| Klasik Osmanlıca | 16.–19. yy | Arapça ve Farsça tamlama yoğun, uzun cümle
| Yeni Osmanlıca | 19. yy ortası – 1928 | Gazete dili, noktalama, ünlülerin daha çok yazılması
Yeni harfler 1 Kasım 1928'de 1353 sayılı kanunla kabul edildi. En kolay başlangıç **1900–1928 arası matbu metinlerdir**; bu modül de oradan başlar, sonra belge ve divan şiirine geçer.
! Transkripsiyon ile sadeleştirme farklıdır. İlki metni harfi harfine yeni yazıya aktarır, ikincisi bugünkü Türkçeye çevirir. Burada "okunuş" ve "bugünkü Türkçe" diye ayrılır.`,
q:[["Osmanlıcanın söz dizimi ve fiil çekimi hangi dile aittir?","Türkçe","Arapça","Farsça","Arapça ve Farsça karışık","İskelet Türkçedir; Arapça ve Farsçadan kelime ve tamlama alınmıştır."],
["{قلم} kelimesinde hangi ünlüler yazılmıştır?","Hiçbiri","Yalnız a","Yalnız e","İkisi de","Kısa ünlüler yazılmaz: k-l-m harflerinden 'kalem' okunur."],
["Başlangıç için en kolay metin türü hangisidir?","1900–1928 arası matbu metin","16. yy mühimme defteri","Siyakat yazılı tahrir defteri","Divanî ferman","Matbu nesih düzenlidir, ünlüler daha çok yazılır."]]},
/* ---------- 2 ---------- */
{u:0,t:"Harfler nasıl birleşir",m:`
Her harfin gövdesi sabittir, ucu değişir. Harf yalnız başına, başta, ortada ve sonda dört biçim alabilir.
| Yalın | Başta | Ortada | Sonda
| {ب} | {بـ} | {ـبـ} | {ـب}
| {ح} | {حـ} | {ـحـ} | {ـح}
| {ع} | {عـ} | {ـعـ} | {ـع}
| {ه} | {هـ} | {ـهـ} | {ـه}
| {ك} | {كـ} | {ـكـ} | {ـك}
## Sola bağlanmayan sekiz harf
{ا} {د} {ذ} {ر} {ز} {ژ} {و} ve lâmelif {لا} kendinden **öncekine** bağlanır, **sonrakine** bağlanmaz. Bunlardan sonra gelen harf kelime içinde olsa da "başta" biçimiyle yazılır.
+ دفتر=defter=defter; اردو=ordu=ordu; روزگار=rüzgâr=rüzgâr; كتاب=kitap=kitap
{اردو} kelimesinde hiçbir harf birbirine değmez, çünkü ilk üçü de bağlanmayan harftir. Kelime arasındaki bu küçük boşluğu kelime sonu sanma.
! Lâm + elif her zaman {لا} diye tek şekil olur. Ters "elif + lâm" ise {ال} ayrı durur.
Ana sayfadaki kelime çözücüye istediğin kelimeyi yazıp harflerine ayırabilirsin.`,
q:[["Hangisi kendinden sonraki harfe bağlanmaz?","{ر}","{ب}","{ل}","{ه}","Re, elif, dal, zel, ze, je, vav sola bağlanmaz."],
["{ـعـ} hangi harfin orta biçimidir?","{ع} ayın","{ف} fe","{م} mim","{ه} he","Ayın ortada kapanır; fe sanılmamalı: noktası yoktur."],
["{لا} hangi iki harftir?","lâm + elif","elif + lâm","kef + elif","lâm + he","Sırayla lâm sonra elif; 'lâ' okunur."]]},
/* ---------- 3 ---------- */
{u:0,t:"Dişli harfler: ب پ ت ث ن ی",m:`
Bu altı harf başta ve ortada **aynı dişi** paylaşır. Ayıran yalnızca noktadır.
| Harf | Nokta | Başta | Sonda
| {ب} be | altta 1 | {بـ} | {ـب}
| {پ} pe | altta 3 | {پـ} | {ـپ}
| {ت} te | üstte 2 | {تـ} | {ـت}
| {ث} se | üstte 3 | {ثـ} | {ـث}
| {ن} nun | üstte 1 | {نـ} | {ـن}
| {ی} ye | altta 2 | {یـ} | {ـی}
Sonda nun çanağı daha derindir ve satır altına iner; ye ise kıvrılır ve noktasız kalır.
## Okuma yöntemi
Önce dişleri say, sonra noktaları dişlere dağıt. {بیتمك} kelimesinde be, ye, te üç diştir; altta 1 + 2, üstte 2 nokta görürsün.
+ بابا=baba=baba; آنا=ana=anne; ات=et=et; بن=ben=ben; ایی=iyi=iyi; بیتمك=bitmek=bitmek; تاریخ=tarih=tarih
! El yazısında iki nokta kısa bir çizgiye, üç nokta küçük bir şapkaya dönüşür. 23. derste ayrıntısı var.`,
q:[["Altında üç nokta olan diş hangi harftir?","{پ}","{ث}","{ش}","{ت}","Üç nokta altta: pe. Üstte olsaydı se olurdu."],
["{ـنـ} ile {ـتـ} arasındaki fark nedir?","Birinde tek, ötekinde iki nokta","Dişin boyu","Bağlanma yönü","Fark yok","İkisinin dişi aynıdır, noktalar ayırır."],
["Kelime sonunda {ی} nasıl yazılır?","Noktasız, kıvrımlı","İki nokta üstte","Tek diş","Yazılmaz","Osmanlı imlasında sondaki ye noktasızdır."]]},
/* ---------- 4 ---------- */
{u:0,t:"Kıvrımlılar ve satır altına inenler",m:`
## ج چ ح خ
Dört harfin gövdesi aynıdır: içte 1 nokta cim, içte 3 nokta çim, noktasız ha, üstte 1 nokta hı.
+ جان=can=can; چیچك=çiçek=çiçek; چای=çay=çay; حیات=hayat=hayat; خسته=hasta=hasta; خلق=halk=halk
## د ذ ve ر ز ژ
Dal grubu **satır üstünde** köşelidir; re grubu **satır altına** kayan bir yaydır.
+ درس=ders=ders; درت=dört=4; دون=dün=dün; زمان=zaman=zaman; بر=bir=1; قار=kar=kar
## س ش
Üç küçük diş. Üstünde üç nokta varsa ş. El yazısında dişler düzleşip uzun bir çizgi olur.
+ سن=sen=sen; بش=beş=5; شكر=şeker=şeker; ایش=iş=iş; صباح=sabah=sabah
! Türkçe kelime sonunda ç sesi çok kez {ج} ile değil {چ} ile yazılır ama iki yazım da görülür: {اوچ} üç, {آغاج} ağaç, {گنج} genç.`,
q:[["{خ} harfinin sesi nedir?","h (hı)","c","ç","ğ","Üstte tek nokta: hı."],
["{د} ile {ر} nasıl ayrılır?","Dal köşeli ve satır üstünde, re satır altına iner","Dal noktalıdır","Re sola bağlanır","Ayrılmaz, bağlamdan anlaşılır","İkisi de sola bağlanmaz; ayıran biçim ve satır konumudur."],
["{چیچك} nasıl okunur?","çiçek","cicik","hıçkırık","çekiç","ç-i-ç-e-k; ikinci ünlü yazılmamıştır."]]},
/* ---------- 5 ---------- */
{u:0,t:"Kalın harfler: ص ض ط ظ ع غ ف ق",m:`
Osmanlı imlasının en faydalı sırrı buradadır: **harf sana ünlünün kalın mı ince mi olduğunu söyler**.
| Ses | Kalın hecede (a ı o u) | İnce hecede (e i ö ü)
| k | {ق} | {ك}
| g, ğ | {غ} | {گ}
| s | {ص} | {س}
| t | {ط} | {ت}
| d | {ط} (çoğu kez) | {د}
Yani {قیز} "kız"dır; "kiz" olsaydı {كیز} yazılırdı. {صو} su, {سوت} süt.
+ قیز=kız=kız; صو=su=su; طوز=tuz=tuz; طاغ=dağ=dağ; طوغری=doğru=doğru; قاپو=kapı=kapı; صاری=sarı=sarı; آغاج=ağaç=ağaç; فقط=fakat=fakat
## Ayın
{ع} Türkçede ses vermez; bir ünlünün oturağıdır. {ساعت} saat, {علم} ilim, {عالم} âlem. Başta ağzı açık, ortada kapalı, sonda büyük kuyrukludur.
## Dad ve zı
Yalnız Arapça kelimelerdedir. Dad genellikle z, bazı kelimelerde d okunur: {بیاض} beyaz, {قاضی} kadı.
! Kural Türkçe kelimeler içindir ve tam değildir: {اوطه} oda, {طوقوز} dokuz gibi kalın d'ler {ط} ile yazılırken {قادین} kadın {د} ile yazılır. Yabancı kelimeler kendi imlasını korur: {تاریخ} tarih.`,
q:[["Türkçe bir kelimede {ق} görürsen sonraki ünlü nasıldır?","Kalın (a, ı, o, u)","İnce (e, i, ö, ü)","Hep a","Belirsiz","Kaf kalın hecelerin k'sidir."],
["'Dağ' nasıl yazılır?","{طاغ}","{داك}","{تاغ}","{دغ}","Kalın d çoğu kez tı ile, ğ gayın ile yazılır."],
["{صو} nasıl okunur?","su","sü","şu","so","Sad kalınlık bildirir; 'sü' olsaydı sin ile yazılırdı."],
["Arapça kelimelerde {ع} Türkçede nasıl okunur?","Kendi sesi yok, ünlüyü taşır","ğ gibi","h gibi","g gibi","Saat, ilim, âlem kelimelerinde görüldüğü gibi."]]},
/* ---------- 6 ---------- */
{u:0,t:"Kef ailesi, vav, he ve ye",m:`
## Tek harf, beş ses: ك
| Adı | Ses | Tam işaretli | Matbu metinde | Okunuş
| Kâf-ı Arabî | k | {كدی} | {كدی} | kedi
| Kâf-ı Fârisî | g | {گون} | {كون} | gün
| Kâf-ı yâyî | ğ, y | {دگل} | {دكل} | değil
| Kâf-ı vâvî | v | {گوگرجین} | {كوكرجین} | güvercin
| Kâf-ı nûnî (sağır kef) | geniz n'si | {دڭز} | {دكز} | deniz
Metinlerin çoğu bunları ayırmaz, hepsini {ك} yazar. Bu modülde öğrenirken {گ} ve {ڭ} ayrılır; hazır olduğunda üstteki **Matbu görünüm** düğmesiyle işaretleri kaldırıp gerçek metin gibi çalış.
+ گوز=göz=göz; یڭی=yeni=yeni; بیڭ=bin=1000; اڭ=en=en; یگرمی=yirmi=20; اكمك=ekmek=ekmek
## Vav {و}
v, o, ö, u, ü sesleri. {یول} yol, {گول} göl, {بو} bu, {یوز} yüz, {وار} var.
## He {ه}
Başta ve ortada h; kelime ya da ek sonunda çoğu kez **a/e** ünlüsüdür: {قاره} kara, {پنجره} pencere, {خسته} hasta. Ünlü olan he kendinden sonraki harfe bağlanmaz: {سویله‌مك} söylemek.
## Ye {ی}
y, ı, i. {ییل} yıl kelimesinde iki ye vardır: ilki y, ikincisi ı.`,
q:[["{دڭز} kelimesindeki {ڭ} hangi sestir?","Geniz n'si","g","k","ğ","Sağır kef bugün n ile yazılır: deniz."],
["{قاره} kelimesinin sonundaki he nasıl okunur?","a","h","e","okunmaz","Kalın hecede a: kara."],
["Matbu metinde {كون} gördün. Hangisi olabilir?","gün","göz","kin","yön","Kef burada g; vav ü: gün."],
["Hangi harf v, o, ö, u, ü seslerinin hepsini karşılar?","{و}","{ی}","{ه}","{ا}","Vav."]]},
/* ---------- 7 ---------- */
{u:0,t:"Harekeler ve yardımcı işaretler",m:`
Harekeler sıradan metinde yazılmaz; Kur'an, sözlük, çocuk kitabı ve karışabilecek kelimelerde görülür.
| İşaret | Adı | Değeri | Örnek
| {بَ} | üstün | a, e | be
| {بِ} | esre | ı, i | bi
| {بُ} | ötre | u, ü, o, ö | bu, bü
| {بْ} | cezm (sükûn) | ünlüsüz | b
| {بّ} | şedde | harfi ikiler | {مدّت} müddet
| {آ} | med | a / â | {آدم} adam
| {ءً} {اً} | tenvin | -en, -an | {مثلاً} meselâ, {رسماً} resmen
## Hemze {ء}
Kesme sesidir. Tek başına ya da elif, vav, ye üstünde durur: {مأمور} memur, {سؤال} sual, {رئیس} reis. Farsça tamlamada {ۀ} biçiminde "-i" bildirir: {منظرۀ عمومیه} manzara-i umûmiyye.
## Tâ-i merbûta {ة}
Arapça kelime sonundaki yuvarlak te. Osmanlıcada ya {ت} (-et) ya {ه} (-e) olarak yazılır: {دولت} devlet, {مدرسه} medrese.
+ مثلاً=meselâ=örneğin; آدم=adam=adam; مأمور=memur=memur; سؤال=sual=soru; رئیس=reis=başkan; قوت=kuvvet=kuvvet`,
q:[["Şedde ne yapar?","Harfi iki kez okutur","Ünlüyü uzatır","Harfi susturur","-en ekler","Müddet kelimesindeki çift d gibi."],
["{رسماً} nasıl okunur?","resmen","resim","ressam","resmî","Sondaki tenvin -en okunur."],
["Kelime başında {آ} nasıl okunur?","Kesinlikle a/â","e","ı","Bağlama göre her ünlü","Med, elifin a olduğunu kesinleştirir."]]},
/* ---------- 8 ---------- */
{u:0,t:"Rakamlar ve ebced",m:`
## Rakamlar
| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
| {٠} | {١} | {٢} | {٣} | {٤} | {٥} | {٦} | {٧} | {٨} | {٩}
Sayılar **soldan sağa** okunur: {١٣٣٥} = 1335. Beşin yuvarlağı ile sıfırın noktasını karıştırma. El yazısında 2 ile 3, 7 ile 8 dikkat ister.
! Belgelerde binler basamağı sık atılır: {٣٢٥} çoğu kez 1325 demektir.
## Ebced
Her Arap harfinin sayı değeri vardır: elif 1'den ye 10'a, kef 20'den kaf 100'e, sonra yüzer yüzer gayın 1000'e. Şairler bir olayın yılını veren mısraya **tarih düşürme** derdi. Farsça harfler benzerinin değerini alır ({پ} = {ب} = 2, {چ} = {ج} = 3, {ژ} = {ز} = 7, {گ} = {ك} = 20).
| Kelime | Hesap | Toplam
| {هلال} | 5+30+1+30 | 66
| {لاله} | 30+1+30+5 | 66
| {الله} | 1+30+30+5 | 66
Lale ve hilâlin süslemedeki yerini açıklarken bu eşitliğe sık başvurulur. Kendi kelimeni Araçlar'daki ebced hesaplayıcıda deneyebilirsin.`,
q:[["{١٩٠٨} kaçtır?","1908","8091","1903","1605","Rakamlar soldan sağa okunur."],
["{٥} hangi rakamdır?","5","0","6","9","Sıfır nokta, beş yuvarlaktır."],
["Belgede tarih {٣٢٧} yazıyorsa büyük olasılıkla kastedilen yıl:","1327","327","1927","3270","Binler basamağı atılır."],
["Bir olayın yılını harf değerleriyle vermeye ne denir?","Tarih düşürme","Tahmis","Siyakat","Tenvin","Ebced hesabıyla yapılır."]]},
/* ---------- 9 ---------- */
{u:1,t:"Ünlüler nasıl yazılır",m:`
Türkçede sekiz ünlü var, Arap yazısında ise ünlü işi gören dört harf: {ا} {و} {ی} {ه}. Bunlara **okutucu harf** (huruf-ı imlâ) denir.
| Ünlü | Kelime başında | İçeride | Sonda
| a | {آ} | {ا} ya da yazılmaz | {ه} ya da {ا}
| e | {ا} | çoğu kez yazılmaz | {ه}
| ı, i | {ای} (bazen {ا}) | {ی} ya da yazılmaz | {ی}
| o, ö, u, ü | {او} | {و} | {و}
+ آت=at=at; ات=et=et; ایش=iş=iş; اون=on=10; اوزوم=üzüm=üzüm; اوطه=oda=oda; ایكی=iki=2; آی=ay=ay
## Pratik sonuçlar
- Kelime başında {او} görürsen o, ö, u, ü'yü dene: {اون} on **veya** un; {اوچ} üç **veya** uç.
- Yanındaki ünsüz karar verdirir: {اوق} ok (kaf, kalın), {اوكسوز} öksüz (kef, ince).
- İlk hece dışındaki ünlü çoğu kez düşer: {چوجق} da {چوجوق} da çocuktur.
- Yuvarlak/düz uyumu yazıya geç yansır: {قاپو} kapı, eski {كندو} kendi.
! İmla dönem ve yazara göre değişir. Aynı kelimenin iki üç yazımını görmek hata değil, normaldir. Ezberleme, tanı.`,
q:[["{ات} ve {آت} sırasıyla nasıl okunur?","et, at","at, et","it, at","et, et","Medli elif a, medsiz elif burada e."],
["{اون} hangisi OLAMAZ?","in","on","un","ön","Vav yuvarlak ünlüdür; i olamaz."],
["Kelime sonunda a/e genellikle hangi harfle yazılır?","{ه}","{ع}","{و}","{ی}","Kara, pencere, oda gibi."]]},
/* ---------- 10 ---------- */
{u:1,t:"En sık geçen kelimeler",m:`
Herhangi bir metindeki kelimelerin önemli bir kısmı aşağıdaki küçük gruptan gelir. Bunları harf harf çözmeden, resim gibi tanımalısın.
## Zamirler ve işaretler
+ بن=ben=ben; سن=sen=sen; او=o=o (ayrıca: ev); بز=biz=biz; سز=siz=siz; اونلر=onlar=onlar; بو=bu=bu; شو=şu=şu; بڭا=bana=bana; سڭا=sana=sana; اوڭا=ona=ona; كندی=kendi=kendi
## Bağlaçlar ve edatlar
+ و=ve=ve; ایله=ile=ile; ایچون=için=için; گبی=gibi=gibi; قدر=kadar=kadar; صوڭره=sonra=sonra; اول=evvel=önce; فقط=fakat=fakat; چونكه=çünkü=çünkü; بلكه=belki=belki; اگر=eğer=eğer; كه=ki=ki; یاخود=yahut=yahut
## Nicelik, soru, yargı
+ بر=bir=bir; هر=her=her; هیچ=hiç=hiç; چوق=çok=çok; پك=pek=pek; اڭ=en=en; دها=daha=daha; وار=var=var; یوق=yok=yok; دكل=değil=değil; نه=ne=ne; كیم=kim=kim; نیچون=niçin=niçin; ناصل=nasıl=nasıl
! {او} hem "o" hem "ev"dir; {اول} hem "evvel" hem eski metinlerde "ol" (o); {اولو} hem "ulu" hem "ölü". Karar cümlenindir.`,
q:[["{دكل} nasıl okunur?","değil","dikil","de ki","delik","Kâf-ı yâyî: ğ."],
["{صوڭره} nedir?","sonra","sıra","sor","suret","Sad kalın, sağır kef n: sonra."],
["{نیچون} nedir?","niçin","nice","neden","nişan","ne + için."],
["{پك گوزل} nasıl okunur?","pek güzel","bak gözle","pek közel","beyaz gül","Pe + kef: pek."]]},
/* ---------- 11 ---------- */
{u:1,t:"İsim ekleri",m:`
Eklerin büyük iyiliği şudur: **yazımları kalıplaşmıştır**. Ünlü uyumu yazıya yansımaz; {لر} hem -lar hem -ler okunur.
| Ek | Yazılış | Örnek | Okunuş
| Çoğul -lar/-ler | {لر} | {قیزلر} | kızlar
| Belirtme -ı/-i/-u/-ü | {ی} | {اوی} | evi
| Yönelme -a/-e | {ه} | {یوله} | yola
| Bulunma -da/-de | {ده} | {یولده} | yolda
| Ayrılma -dan/-den | {دن} | {اودن} | evden
| İlgi -ın/-in | {ڭ} | {اوڭ} | evin
| Ünlüden sonra ilgi | {نڭ} | {قاپونڭ} | kapının
| Vasıta -la/-le | {له} | {قلمله} | kalemle
## İyelik ekleri: {كتاب} üzerinde
| Kişi | Yazılış | Okunuş
| benim | {كتابم} | kitabım
| senin | {كتابڭ} | kitabın
| onun | {كتابی} | kitabı
| bizim | {كتابمز} | kitabımız
| sizin | {كتابڭز} | kitabınız
| onların | {كتابلری} | kitapları
Ünlüyle biten kelimede 3. kişi {سی} olur: {آننه‌سی} annesi.
## Yapım ekleri
| Ek | Yazılış | Örnek
| -lı/-li | {لی} | {طاتلی} tatlı
| -sız/-siz | {سز} | {اوسز} evsiz
| -lık/-lik | {لق} / {لك} | {گوزللك} güzellik, {آغیرلق} ağırlık
| -cı/-ci | {جی} | {غزته‌جی} gazeteci
| -ca/-ce | {جه} | {توركجه} Türkçe
! Sertleşme de yazılmaz: "kitapta" {كتابده}, "Türkçe" {توركجه}. Gördüğün {ده}yi -da/-de/-ta/-te diye okuyabilirsin.`,
q:[["{اوده} nasıl okunur?","evde","oda","öte","ovada","Ev + -de."],
["{لر} eki nasıl okunur?","-lar ya da -ler","yalnız -lar","yalnız -ler","-lur","Uyum yazıya yansımaz."],
["'Kitabımız' hangisidir?","{كتابمز}","{كتابڭز}","{كتابلر}","{كتابم}","-miz {مز}, -niz {ڭز}."],
["{قاپونڭ} ne demektir?","kapının","kapıdan","kapıya","kapılar","Ünlüden sonra ilgi eki {نڭ}."]]},
/* ---------- 12 ---------- */
{u:1,t:"Fiil çekimi",m:`
Mastarda kalın fiiller {مق}, ince fiiller {مك} alır: {آلمق} almak, {گلمك} gelmek. Bu tek harf kökün bütün ünlülerini ele verir.
| Kip | Yazılış | Örnek | Okunuş
| Geçmiş -dı | {دی} | {گلدی} | geldi
| Duyulan -mış | {مش} | {گلمش} | gelmiş
| Şimdiki -yor | {یور} | {گلیور} | geliyor
| Gelecek -acak/-ecek | {ه‌جق} / {ه‌جك} | {گله‌جك} | gelecek
| Geniş -r | {ر} | {گلیر} | gelir
| Gereklik -malı/-meli | {ملی} | {گلملی} | gelmeli
| Şart -sa/-se | {سه} | {گلسه} | gelse
| Bildirme -dır | {در} | {گوزلدر} | güzeldir
| Olumsuz -ma/-me | {مه} ({م}) | {گلمه‌دی} | gelmedi
## Geçmiş zamanda kişiler
+ گلدم=geldim=ben; گلدڭ=geldin=sen; گلدی=geldi=o; گلدك=geldik=biz; گلدڭز=geldiniz=siz; گلدیلر=geldiler=onlar; آلدق=aldık=biz (kalın)
## Fiilimsiler
| Ek | Yazılış | Örnek
| -ıp | {وب} | {گلوب} gelip
| -arak/-erek | {ه‌رق} / {ه‌رك} | {گوله‌رك} gülerek
| -ınca | {نجه} | {گلنجه} gelince
| -dığı | {دیغی} / {دیگی} | {آلدیغی} aldığı, {گلدیگی} geldiği
| -an/-en | {ان} / {ن} | {گلن} gelen, {آلان} alan
| -ken | {ایكن} / {كن} | {گلیركن} gelirken
! {وب} "-vb" diye okunmaz: her zaman -ıp/-ip/-up/-üp'tür. Eski metinlerde "etmek" yerine {ایتمك} (itmek), "demek" yerine {دیمك} yazılır; bugünkü okunuşu etmek, demektir.`,
q:[["{گله‌جك} nasıl okunur?","gelecek","gelerek","gülücük","gelince","Gelecek zaman eki, ince."],
["{یازوب} nasıl okunur?","yazıp","yazub (isim)","yazova","yazdı","{وب} = -ıp."],
["{مق} ile biten bir fiilde kök nasıldır?","Kalın ünlülü","İnce ünlülü","Yuvarlak ünlülü","Bilinemez","Kaf kalınlık gösterir."],
["{آلدق} nedir?","aldık","aldı","aldığı","alnı","1. çoğul kişi, kalın: {ق}."]]},
/* ---------- 13 ---------- */
{u:1,t:"Karışan yazımlar ve çözme yöntemi",m:`
Kısa ünlüler yazılmadığı ve {ك} ile {و} çok sesli olduğu için bazı yazımlar birden çok okunur.
| Yazım | Olası okunuşlar
| {كوز} | göz, güz
| {اون} | on, un, ön
| {اوچ} | üç, uç, öç
| {كل} | gel, gül, kel, kül
| {اولو} | ulu, ölü
| {بك} | bey, ben (vücuttaki)
| {كورك} | kürk, kürek, görün (emir)
| {اولدی} | oldu, öldü
## Beş adımda çözüm
- **Eki ayır.** Sondan başla: {لرندن} = -lerinden. Geriye kısa bir kök kalır.
- **Kalınlığa bak.** {ق غ ص ط} varsa kalın, {ك گ س ت} varsa ince ünlü dene.
- **Kökeni tahmin et.** {ث ح ذ ض ظ ع} varsa kelime neredeyse kesin Arapçadır; kökü ve veznini ara (3. ünite).
- **Ünlüleri dene.** Ünlüsüz iskeleti bugünkü kelimelerle eşleştir.
- **Cümleye sor.** Bir önceki ve sonraki kelime çoğu ikiliği çözer: {كوز یاشی} göz yaşı, {كوز گونی} güz günü.
## Uygulama
{ساعتلرڭ حیاتمزه} → {لر + ڭ} -lerin; {مز + ه} -mıza → saatlerin hayatımıza.
+ گوزلرمدن=gözlerimden=göz + ler + im + den; اوڭزده=evinizde=ev + iniz + de; یوللرمزه=yollarımıza=yol + lar + ımız + a; آرقداشلرڭز=arkadaşlarınız=arkadaş + lar + ınız`,
q:[["{ث ح ذ ض ظ ع} harflerinden biri varsa kelime büyük olasılıkla:","Arapça kökenlidir","Türkçedir","Fransızcadır","Özel addır","Türkçe kelimelerde bu harfler kullanılmaz."],
["{گوزلرمدن} çözümü hangisi?","göz-ler-im-den","göz-ler-in-de","güzel-im-den","gözle-me-den","{لر}+{م}+{دن}."],
["Çözmeye nereden başlamak en verimlidir?","Sondaki eklerden","İlk harften","Noktalardan","Sözlükten","Ekler kalıplaşmıştır; ayrılınca kök kısalır."]]},
/* ---------- 14 ---------- */
{u:2,t:"Kök ve vezin mantığı",m:`
Arapça kelimeler çoğunlukla **üç kök harften** türetilir. Kök anlamı, kalıp (**vezin**) görevi taşır. Kalıplar {ف ع ل} (f-'-l) harfleriyle adlandırılır: kökün 1. harfi f, 2. harfi ', 3. harfi l yerine geçer.
| Kök {ك ت ب} "yazmak" | Vezin | Anlam
| {كاتب} kâtib | {فاعل} fâ'il | yazan
| {مكتوب} mektûb | {مفعول} mef'ûl | yazılmış
| {مكتب} mekteb | {مفعل} mef'al | yazma yeri
| {كتابت} kitâbet | {فعالت} fi'âlet | yazma işi
Aynı kalıbı {ح ك م} köküne uygula: {حاكم} hâkim, {محكوم} mahkûm, {محكمه} mahkeme. **Yüz kök ve on beş kalıp bilen kişi, bin beş yüz kelimeyi tahmin edebilir.**
## Kökü bulmak
Kelimeden şu ek harfleri at: baştaki {م}, {ت}, {ا}, {است}, {ان}; içteki {ا}, {و}, {ی}; sondaki {ت}, {ه}, {ات}, {ین}. Kalan üç harf köktür.
{استقبال} → {ق ب ل}; {مأمور} → {أ م ر}; {معلومات} → {ع ل م}.
+ كاتب=kâtip=yazıcı; حاكم=hâkim=hükmeden, yargıç; معلوم=malum=bilinen; مكتب=mektep=okul; محكمه=mahkeme=mahkeme
Araçlar'daki **Vezin tezgâhı** on iki kökün türevlerini yan yana gösterir.
! Kökte {و}, {ی} ya da hemze varsa ("illetli" kök) harf düşebilir ya da değişebilir: {قول} kavl → {قائل} kâil; {وصل} vasl → {اتصال} ittisâl.`,
q:[["{منشور} kelimesinin kökü nedir?","{ن ش ر}","{م ن ش}","{ش و ر}","{م ش ر}","Baştaki mim ve içteki vav mef'ûl vezninin harfleridir."],
["{فاعل} vezni ne bildirir?","İşi yapanı","Yapılan işi","Yeri","Çoğulu","Kâtib yazan, hâkim hükmeden."],
["{ف ع ل} harfleri niçin kullanılır?","Kök harflerinin yerini gösterir","Hepsi 'yapmak' demektir","Çoğul yapar","Farsça tamlama kurar","Vezin adlandırma şablonudur."]]},
/* ---------- 15 ---------- */
{u:2,t:"Sıfat-fiiller: yapan, yapılan, yer",m:`
| Vezin | Görevi | Örnekler
| {فاعل} fâ'il | yapan | {ناظر} nâzır, {عادل} âdil, {طالب} tâlib
| {مفعول} mef'ûl | yapılan | {مشهور} meşhur, {محبوس} mahbus, {معلوم} malum
| {فعیل} fa'îl | kalıcı nitelik | {كریم} kerim, {رئیس} reis, {وكیل} vekil
| {فعّال} fa''âl | çok yapan, meslek | {نقّاش} nakkaş, {خطّاط} hattat
| {افعل} ef'al | daha/en | {اكبر} ekber, {اعظم} a'zam, {احسن} ahsen
| {مفعل} mef'al, mef'il | yer, zaman | {مكتب} mektep, {مجلس} meclis, {مقصد} maksat
| {مفعله} mef'ale | yer | {مدرسه} medrese, {محكمه} mahkeme
| {مفعال} mif'âl | alet | {مفتاح} miftah, {میزان} mizan
## Türemiş fiillerde
Baştaki {م} mü- okunur. Son hece **i** ise yapan, **e** ise yapılandır ve yazıda ikisi aynıdır:
+ معلم=muallim=öğreten; مدیر=müdür=yöneten; مدرس=müderris=ders veren; مشترك=müşterek=ortak; محترم=muhterem=saygı duyulan; مستقل=müstakil=bağımsız
{مرتب} hem mürettib (düzenleyen) hem müretteb (düzenlenmiş) okunabilir; cümle belirler.
! Dişil biçim {ه} ile yapılır: {معلم} → {معلمه} muallime. Farsça sıfat tamlamasında bu uyum önem kazanır (20. ders).`,
q:[["{مشهور} hangi vezindedir?","mef'ûl","fâ'il","tef'îl","fa'îl","Baştaki mim + içteki vav: mef'ûl."],
["{اعظم} ne anlama gelir?","en büyük","büyüten","büyütülmüş","büyüklük","ef'al üstünlük bildirir: sadrazam."],
["{مرتب} neden iki türlü okunabilir?","-tib / -teb ünlüsü yazılmaz","Yanlış yazılmıştır","Mim iki harftir","Te iki noktalıdır","Mürettib yapan, müretteb yapılandır."],
["{مدرسه} ne bildirir?","ders yeri","ders veren","ders kitabı","çok ders","mef'ale yer vezni."]]},
/* ---------- 16 ---------- */
{u:2,t:"Mastar babları",m:`
Kök fiilden yeni anlamda fiiller türetilir; Osmanlıca bunların mastarlarını isim olarak kullanır ve yanına {ایتمك} / {اولمق} getirir: {تعریف ایتمك} tarif etmek.
| Bab | Tanıma ipucu | Kattığı anlam | Örnek | Yapanı
| {تفعیل} tef'îl | {ت‍} … {ی‍} | yaptırma, çokluk | {تعلیم} talim, {تنظیم} tanzim | mufa''il {معلم}
| {مفاعله} müfâ'ale | {م} … {ا} … {ه / ت} | karşılıklılık | {محاربه} muharebe, {مقابله} mukabele | müfâ'il
| {افعال} if'âl | {ا} … {ا} | ettirme | {اعلان} ilan, {اخراج} ihraç | müf'il {مدیر}
| {انفعال} infi'âl | {ان} … {ا} | kendi kendine olma | {انقلاب} inkılap, {انكشاف} inkişaf | münfa'il
| {افتعال} ifti'âl | {ا}_{ت}_{ا} | dönüşlülük | {اجتماع} içtima, {انتظار} intizar | müfta'il {منتظر}
| {تفعّل} tefa''ul | {ت} + üç harf | edinme | {تشكّر} teşekkür, {تكبّر} tekebbür | mütefa''il
| {تفاعل} tefâ'ul | {ت}_{ا} | karşılıklı, gibi görünme | {تجاوز} tecavüz, {تمارض} temaruz | mütefâ'il
| {استفعال} istif'âl | {است} … {ا} | isteme, sayma | {استقبال} istikbal, {استعمال} istimal | müstef'il
## Hızlı tanıma
{است} ile başlıyorsa istif'âl; {ان} ile başlıyorsa büyük olasılıkla infi'âl (ama {انتظار} ifti'âldir, kökü {ن ظ ر}); {ت} ile başlayıp içinde {ی} varsa tef'îl.
+ تعلیم=talim=öğretme; اعلان=ilan=duyurma; انقلاب=inkılap=köklü değişim; اجتماع=içtima=toplanma; تشكر=teşekkür=teşekkür; استعمال=istimal=kullanma; محافظه=muhafaza=koruma; تأثیر=tesir=etki`,
q:[["{استقلال} hangi babdandır?","istif'âl","ifti'âl","infi'âl","tef'îl","{است} ile başlar."],
["{تشكیل} hangi babdandır?","tef'îl","tefa''ul","if'âl","tefâ'ul","te- … -î-: tef'îl."],
["Müfâ'ale babı en çok ne bildirir?","Karşılıklılık","İsteme","Üstünlük","Yer","Muharebe: karşılıklı savaşma."],
["{انتظار} neden infi'âl değildir?","Nun kökün harfidir ({ن ظ ر})","Sonunda re vardır","Elif yoktur","Türkçedir","Kökün ikinci harfinden önce {ت} vardır: ifti'âl."]]},
/* ---------- 17 ---------- */
{u:2,t:"Arapça çoğullar",m:`
Türkçe {لر} yanında Arapça çoğullar da kullanılır; anlamı tekilden tahmin edemezsen metin kilitlenir.
## Kurallı çoğul
| Tür | Ek | Örnek
| Erkek | {ین} -în ({ون} -ûn) | {مأمورین} memurîn, {معلمین} muallimîn
| Dişil/soyut | {ات} -ât | {حیوانات} hayvanat, {معلومات} malumat, {تشكیلات} teşkilat
| İkil | {ین} -eyn | {طرفین} tarafeyn (iki taraf), {دولتین} devleteyn
## Kırık çoğul
Kelime içten değişir. En sık kalıplar:
| Vezin | Tekil → çoğul
| {افعال} ef'âl | {فكر} fikir → {افكار} efkâr; {ولد} veled → {اولاد} evlât; {وقت} vakit → {اوقات} evkat
| {فعول} fu'ûl | {علم} ilim → {علوم} ulûm; {حرف} harf → {حروف} huruf; {حق} hak → {حقوق} hukuk
| {فعلا} fu'alâ | {شاعر} şair → {شعرا} şuarâ; {وكیل} vekil → {وكلا} vükelâ; {عالم} âlim → {علما} ulemâ
| {فعّال} fu''âl | {تاجر} tacir → {تجار} tüccar; {حاكم} hâkim → {حكّام} hükkâm
| {مفاعل} mefâ'il | {مكتب} mektep → {مكاتب} mekâtip; {مسجد} mescit → {مساجد} mesacit
| {فعائل} fa'âil | {جزیره} cezire → {جزائر} cezair; {وظیفه} vazife → {وظائف} vezaif
| {فواعل} fevâ'il | {ساحل} sahil → {سواحل} sevahil
| {فعل} fu'ul | {كتاب} kitap → {كتب} kütüp; {رسول} resul → {رسل} rüsül
+ افكار=efkâr=fikirler; حقوق=hukuk=haklar; اولاد=evlât=çocuklar; احوال=ahval=hâller; شرائط=şerait=şartlar; ممالك=memalik=ülkeler; علما=ulemâ=âlimler
! Bugün tekil sandığımız "evlat, eşya, tüccar, talebe, ecdat" aslında çoğuldur.`,
q:[["{افكار} hangi kelimenin çoğuludur?","{فكر} fikir","{كفر} küfür","{فقیر} fakir","{كار} kâr","ef'âl vezni: f-k-r."],
["{مكاتب} nedir?","mektepler","mektuplar","kâtipler","kitaplar","mefâ'il, mef'al'in çoğuludur."],
["{طرفین} nasıl okunur ve ne demektir?","tarafeyn, iki taraf","tarafın, tarafının","türfin, süslü","tarifin, tanımın","-eyn ikildir."],
["{معلومات} ne demektir?","bilgiler","bilginler","bilinmeyen","öğretmenler","malum + -ât."]]},
/* ---------- 18 ---------- */
{u:2,t:"Harf-i tarif ve Arapça kalıplar",m:`
Arapçanın belirlilik takısı {ال} (el-) Osmanlıcada tek başına değil, hazır kalıplar içinde görülür. **Yazılışı hiç değişmez, okunuşu değişir.**
## Şemsî ve kamerî harfler
Kelime {ت ث د ذ ر ز س ش ص ض ط ظ ل ن} (şemsî) ile başlıyorsa lâm okunmaz, o harf ikilenir. Ötekilerde (kamerî) lâm okunur.
| Yazılış | Okunuş | Tür
| {عبد الرحمن} | Abdurrahman | şemsî
| {نجم الدین} | Necmeddin | şemsî
| {عبد القادر} | Abdülkadir | kamerî
| {دار الفنون} | dârülfünun | kamerî
## Edatlı kalıplar
| Kalıp | Okunuş | Anlam
| {بالجمله} | bilcümle | bütün
| {بالذات} | bizzat | kendisi
| {بالفعل} | bilfiil | gerçekten, eylemli
| {فی الحقیقه} | filhakika | gerçekten
| {علی العموم} | alelumum | genellikle
| {علی العاده} | alelade | sıradan
| {الی الابد} | ilelebet | sonsuza dek
| {عن قصد} | an kasdin | bilerek
| {مع ما فیه} | mamafih | bununla birlikte
| {ما بعد} | mâba'd | devamı
| {بلا استثنا} | bilâistisna | ayrımsız
| {غیر ممكن} | gayr-i mümkün | olanaksız
## Tenvinli zarflar
Sonda {اً} = -en/-an.
+ مثلاً=meselâ=örneğin; رسماً=resmen=resmî olarak; دائماً=daimen=sürekli; تقریباً=takriben=yaklaşık; اولاً=evvelâ=ilk olarak; شفاهاً=şifahen=sözlü olarak; بالذات=bizzat=kendisi
## Nisbet {ی}
İsimden sıfat yapar, uzun î okunur: {علمی} ilmî, {تاریخی} tarihî. Yazıda Türkçe -i ekiyle aynıdır: {تاریخی} "tarihi" de olabilir.`,
q:[["{نجم الدین} nasıl okunur?","Necmeddin","Necmüldin","Necim el-din","Encümeddin","Dal şemsîdir: lâm düşer, d ikilenir."],
["{بالذات} nedir?","bizzat","bilzat","bâliğ","bedava","Zel şemsîdir."],
["Kamerî harfle başlayan kelimede {ال} nasıl davranır?","Lâm okunur","Lâm düşer","Elif uzar","Hiç yazılmaz","Abdülkadir gibi."],
["{تقریباً} nedir?","takriben","takrir","takrip","tertip","Tenvin: -en."]]},
/* ---------- 19 ---------- */
{u:3,t:"Farsça ekler ve birleşikler",m:`
Farsçadan alınan ekler, kelimeyi parçalayıp anlamanı sağlar.
## Ön ekler
| Ek | Anlam | Örnek
| {بی} bî- | -sız | {بیچاره} biçare, {بیتاب} bitap
| {نا} nâ- | olumsuz | {نامساعد} nâmüsait, {ناتمام} nâtamam
| {هم} hem- | ortak, aynı | {همشهری} hemşehri, {همشیره} hemşire
| {بر} ber- | üzere | {برباد} berbat, {برمعتاد} bermutat
| {پر} pür- | dolu | {پرحدت} pürhiddet
## Son ekler
| Ek | Anlam | Örnek
| {خانه} -hâne | yer, ev | {كتبخانه} kütüphane, {خسته‌خانه} hastane
| {نامه} -nâme | yazı | {سیاحتنامه} seyahatname, {بیاننامه} beyanname
| {گاه} -gâh | yer, zaman | {قرارگاه} karargâh, {سحرگاه} sehergâh
| {ستان} -istân | ülke, yer | {گلستان} gülistan, {عربستان} Arabistan
| {دار} -dâr | tutan | {حكمدار} hükümdar, {دفتردار} defterdar
| {كار} -kâr | yapan | {صنعتكار} sanatkâr
| {پرور} -perver | besleyen, seven | {وطنپرور} vatanperver
| {انه} -âne | gibi, -ca | {شاهانه} şahane, {دوستانه} dostane
| {دان} -dân | kap | {قلمدان} kalemdan
| {بان} -bân | bekçi | {باغبان} bağban
## Farsça çoğul
Canlılarda {ان} -ân, sonu {ه} ise {گان} -gân: {مردان} merdân (erkekler), {بندگان} bendegân (kullar). Cansızda {ها} -hâ, seyrek.
+ بیچاره=biçare=çaresiz; كتبخانه=kütüphane=kütüphane; حكمدار=hükümdar=hükümdar; دوستانه=dostane=dostça; وطنپرور=vatanperver=yurtsever; روزنامه=ruzname=gündem, takvim defteri; آشنا=aşina=tanıdık`,
q:[["{بیچاره} parçaları:","bî + çare: çaresiz","biç + are: biçen","bey + çare: beyin çaresi","bir + çare: tek çare","bî- yokluk bildirir."],
["{قلمدان} nedir?","kalem kutusu","kalemden","kalemci","kalemle","-dân kap bildirir. Ayrılma eki {دن} elifsiz yazılır."],
["{دفتردار} ne demektir?","defteri tutan","defterden","defterlik","defter evi","-dâr tutan, sahip."],
["-perver ne katar?","seven, besleyen","yazan","kaçan","gören","Vatanperver, misafirperver."]]},
/* ---------- 20 ---------- */
{u:3,t:"Farsça tamlama (izafet)",m:`
Osmanlıcada metni en çok açan konu budur. Sıra Türkçenin **tersidir**: önce tamlanan, sonra tamlayan; aralarına -ı/-i girer.
| Osmanlıca | Okunuş | Türkçe sırayla
| {باب عالی} | bâb-ı âlî | yüce kapı
| {لسان عثمانی} | lisân-ı Osmânî | Osmanlı dili
| {حرب عمومی} | harb-i umûmî | genel savaş
| {دولت عثمانیه} | devlet-i Osmâniyye | Osmanlı Devleti
## -ı/-i nasıl yazılır?
| Birinci kelime | İşaret | Örnek
| Ünsüzle bitiyorsa | **hiç yazılmaz** | {اهل وطن} ehl-i vatan
| Ünlü {ه} ile bitiyorsa | {ۀ} hemze | {منظرۀ عمومیه} manzara-i umûmiyye
| {ا} ya da {و} ile bitiyorsa | {ی} -yı/-yi | {دعوای وطن} da'vâ-yı vatan, {آرزوی دل} arzû-yı dil
| {ی} ile bitiyorsa | yazılmaz, şeddeli okunur | {قاضی عسكر} kadıasker (kâdî-i asker)
Tamlama işareti çoğu kez görünmediği için **iki yabancı kelime yan yana gelip aralarında Türkçe ek yoksa izafet dene**.
## Dişil uyumu
Sıfat tamlamasında birinci kelime Arapça dişil ya da çoğul (cansız) ise sıfat {ه} alır.
+ امور خارجیه=umûr-ı hâriciyye=dış işleri; تنظیمات خیریه=Tanzîmât-ı Hayriyye=Tanzimat; اخلاق حمیده=ahlâk-ı hamîde=güzel ahlak; دولت علیه=Devlet-i Aliyye=yüce devlet
## Zincirleme
{حقوق اساسیۀ ملت} hukuk-ı esâsiyye-i millet: milletin temel hakları. Çevirirken **sondan başa** git.
! Bazı tamlamalarda izafet düşmüştür (fekk-i izafet): {سرعسكر} serasker, {شاه‌زاده} şehzade.`,
q:[["{اهل وطن} nasıl okunur?","ehl-i vatan","ehil vatan","vatan ehli (bu sırayla)","ehlin vatanı","İşaret yazılmaz, okurken eklenir."],
["{ۀ} işareti neyi gösterir?","İzafet -i'sini","Çoğulu","Uzun a'yı","Olumsuzluğu","Ünlü he ile biten kelimelerde hemze izafet bildirir."],
["'Umûr-ı hâriciyye' sıfatı niçin {ه} alır?","Umûr cansız çoğuldur, dişil sayılır","Yönelme ekidir","Farsça çoğuldur","Süs içindir","Dişil/çoğul uyumu."],
["{آرزوی دل} nasıl okunur?","arzû-yı dil","arzuyu del","arzı dil","arzulu dil","Vavla biten kelimede -yı."]]},
/* ---------- 21 ---------- */
{u:3,t:"Vasf-ı terkibî, atıf ve ağdalı cümle",m:`
## Birleşik sıfatlar
İki kelime birleşip sıfat olur; izafet -i'si **okunmaz**.
| Yapı | Örnek | Anlam
| isim + fiil kökü | {دلربا} dilrubâ | gönül kapan
| | {جهانگیر} cihângîr | dünyayı tutan
| | {دلنشین} dilnişîn | gönülde oturan, hoş
| sıfat + isim | {خوشبو} hoşbû | güzel kokulu
| isim + isim | {گلچهره} gülçehre | gül yüzlü
| Arapça sıfat + isim | {عالیجناب} âlicenâb | yüksek huylu
## Atıf vavı
İki yabancı kelimeyi bağlayan {و} "ve" değil **u, ü, vü** okunur: {فقر و ضرورت} fakr u zaruret, {عدل و احسان} adl ü ihsan, {جان و دل} cân u dil.
## Uzun cümleyi açma
Resmî nesirde cümle sayfalarca sürebilir. Yöntem:
- Yüklemi bul: en sondadır ({در}, {ایدی}, {اولنور}, {بیورلدی}).
- Zarf-fiillerden kes: {وب} -ıp, {ه‌رق} -arak, {مغله} -mağla (-dığı için), {دیگندن} -diğinden.
- Tamlama zincirlerini tek isim say.
- {كه} "ki" görürsen önünde ana yargı, arkasında açıklaması vardır.
+ اولمغله=olmağla=olduğu için; اولدیغندن=olduğundan=olduğundan; اوزره=üzere=üzere; حالده=hâlde=durumda; طولایی=dolayı=dolayı; دائر=dair=ilgili; خصوصنده=hususunda=konusunda; بناءً علیه=binaenaleyh=bundan dolayı`,
q:[["{عدل و احسان} nasıl okunur?","adl ü ihsan","adil ve hasan","adla ihsan","adlı ihsan","Atıf vavı ü okunur."],
["{اولمغله} ne demektir?","olduğu için","olmakla kalmayıp","olmasa","olunca da","-mağla neden bildirir."],
["{جهانگیر} ne demektir?","dünyayı tutan","dünyaya giren","dünya yolu","cihanın sonu","-gîr tutan."],
["Uzun cümlede ilk ne aranır?","En sondaki yüklem","İlk kelime","Özel ad","Tarih","Türkçe söz dizimi: yüklem sondadır."]]},
/* ---------- 22 ---------- */
{u:4,t:"Tarihler ve takvimler",m:`
Belgelerde iki takvim vardır. **Hicrî** ay takvimidir (yıl yaklaşık 354 gün). **Rûmî** (malî) takvim güneş yılıdır, Mart'ta başlar; Tanzimat'la malî işlerde yaygınlaştı.
## Hicrî aylar ve belge kısaltmaları
| Ay | Yazılış | Rumuz
| Muharrem | {محرم} | {م}
| Safer | {صفر} | {ص}
| Rebîülevvel | {ربیع الاول} | {را}
| Rebîülâhir | {ربیع الآخر} | {ر}
| Cemâziyelevvel | {جمادی الاولی} | {جا}
| Cemâziyelâhir | {جمادی الآخره} | {ج}
| Receb | {رجب} | {ب}
| Şaban | {شعبان} | {ش}
| Ramazan | {رمضان} | {ن}
| Şevval | {شوال} | {ل}
| Zilkade | {ذی القعده} | {ذا}
| Zilhicce | {ذی الحجه} | {ذ}
Kural: ikişer kardeş aydan **ilki elifli**dir. Receb, Ramazan, Şevval son harflerinden kısaltılır.
## Rûmî aylar
Mart, Nisan, Mayıs, Haziran, Temmuz, Ağustos, Eylül, **Teşrîn-i evvel** (Ekim), **Teşrîn-i sânî** (Kasım), **Kânûn-ı evvel** (Aralık), **Kânûn-ı sânî** (Ocak), Şubat.
+ تشرین اول=Teşrîn-i evvel=Ekim; تشرین ثانی=Teşrîn-i sânî=Kasım; كانون اول=Kânûn-ı evvel=Aralık; كانون ثانی=Kânûn-ı sânî=Ocak
## Çevirme
Rûmî gün + 13 (1900'den önce + 12), yıl + 584; Ocak ve Şubat'ta yıl + 585. {٣١ مارت ١٣٢٥} = 13 Nisan 1909. Rûmî takvimde 15 Şubat 1332'yi 1 Mart 1333 (1917) izledi ve gün farkı kalktı; yılbaşı da 1918'de 1 Ocak'a alındı. Araçlar'daki tarih çevirici bunu yapar.
## Gün yerine
+ غره=gurre=ayın 1'i; سلخ=selh=ayın son günü; اوائل=evâil=1–10; اواسط=evâsıt=11–20; اواخر=evâhir=21–son
! Hicrî tarihler ayın görülmesine bağlı olduğundan hesapla ±1 gün oynar. Kesinlik gerekiyorsa belgede yazan haftanın gününü kontrol et.`,
q:[["Belgede {١٥ ن ١٢٥٥} yazıyor. Ay hangisi?","Ramazan","Nisan","Muharrem","Şaban","Nun, Ramazan'ın son harfidir."],
["{را} ile {ر} arasındaki fark?","Rebîülevvel / Rebîülâhir","Receb / Ramazan","Aynı ay","Rûmî / hicrî","Elifli olan birinci aydır."],
["Teşrîn-i sânî hangi aydır?","Kasım","Ekim","Aralık","Ocak","sânî: ikinci."],
["31 Mart 1325 (rûmî) hangi tarihtir?","13 Nisan 1909","31 Mart 1909","13 Mart 1909","18 Mart 1909","+13 gün, +584 yıl."],
["{سلخ} ne demektir?","ayın son günü","ayın ilk günü","ayın ortası","yılbaşı","Gurre ilk, selh son gündür."]]},
/* ---------- 23 ---------- */
{u:4,t:"Yazı türleri ve rik'a okuma",m:`
Harfleri nesihte öğrenmek işin yarısıdır; mektup ve geç dönem belgelerinin çoğu **rik'a**dır.
| Tür | Nerede | Nasıl tanınır
| Nesih | Matbu kitap, Kur'an | Düzenli, tüm noktalar ayrı
| Ta'lik / nesta'lik | Divan, ilmiye belgeleri, kitabeler | Sağdan sola eğik iniş, uzun yatay çekmeler
| Rik'a | 19–20. yy mektup, büro yazısı | Kısa, köşeli, noktalar çizgi olur
| Divanî | Ferman, berat | Satır sonu yükselir, harfler iç içe
| Sülüs | Levha, kitabe, başlık | İri, uzun elifler
| Siyakat | Maliye, tahrir defteri | Noktasız, uzmanlık ister
## Aynı kelime üç yazıda
~ حكومت عثمانیه
## Rik'a'nın kısayolları
- İki nokta → kısa yatay çizgi; üç nokta → küçük şapka (^).
- {س} ve {ش} dişleri kaybolur, düz çizgi olur; ş'nin noktaları şapkaya döner.
- {ق} ve {ن} sonda noktayı kuyruğa birleştirir; küçük bir kanca görürsün.
- {ه} ortada küçük bir çentik ya da kıvrıma iner.
- {ك} üst çizgisi gövdeden ayrı, eğik atılır.
- Harfler satıra sağ üstten iner; kelime hafif eğimlidir.
## Çalışma sırası
Önce aynı kelimeyi iki yazıda yan yana gör (Alıştırma'da yazı türünü rik'aya çevir), sonra kısa mektuplara, en son belgeye geç. Bir elin alışkanlıklarını çıkar: metinde kesin bildiğin kelimeleri (tarih, {ایله}, {اولان}, {افندم}) bul ve o elin {ه}, {ك}, {ن} biçimlerini listele.
! Buradaki rik'a ve ta'lik bilgisayar yazı tipidir; gerçek el yazısı daha serbesttir. Bunu ara basamak say.`,
q:[["Rik'ada iki nokta neye dönüşür?","Kısa çizgiye","Üçgene","Daireye","Hiç yazılmaz","Üç nokta da şapkaya."],
["Noktasız yazılan, maliye defterlerinin yazısı hangisi?","Siyakat","Nesih","Sülüs","Rik'a","Okunması ayrı uzmanlık ister."],
["Kadı ve ilmiye belgelerinde, divanlarda sık görülen eğik yazı?","Ta'lik","Divanî","Siyakat","Kûfî","Ta'lik (İran'da nesta'lik)."],
["Ferman ve beratların klasik yazısı?","Divanî","Rik'a","Nesih","Ta'lik","Satır sonları yükselir."]]},
/* ---------- 24 ---------- */
{u:4,t:"Belge dili ve belge türleri",m:`
Resmî belge kalıp demektir. Kalıbı tanıyan, okuyamadığı kelimeyi de tahmin eder.
## Türler
| Belge | Kimden kime | Tanıma
| {فرمان} ferman | Padişahtan | Tuğra; {حكم} "… hükm ki"; {بیوردم كه} "buyurdum ki"
| {برات} berat | Padişahtan, atama/hak | Tuğra; {نشان شریف} "nişân-ı şerîf"
| {خط همایون} hatt-ı hümayun | Padişahın kendi yazısı | Kısa, belgenin üstünde
| {تذكره} tezkire | Makamlar arasında | {افندم حضرتلری} hitabı
| {عرضحال} arzuhal | Halktan makama | {معروض} "ma'rûz" ile başlar, {بنده} ile biter
| {حجت} hüccet | Kadıdan | Karar içermeyen tespit
| {اعلام} ilam | Kadıdan | Karar içerir
| {مضبطه} mazbata | Meclisten | Altında çok sayıda mühür
## Belgenin bölümleri (ferman)
- **Davet:** {هو} "Hû" – Allah'ın adı
- **Tuğra**
- **Elkab:** muhatabın rütbesine göre sıfatlar
- **Dua:** {دام اقباله} "dâme ikbâlühû"
- **Nakil/iblağ:** konunun özeti
- **Emir:** {بیوردم كه} "buyurdum ki"
- **Tekit ve tehdit**
- **Tarih:** {تحریرا فی} "tahrîren fî …"
- **Mahall-i tahrir:** {قسطنطنیه} Kostantıniyye
## Adı geçen kişi: rütbeye göre
+ مشار الیه=müşârünileyh=üst rütbeli, adı geçen; مومی الیه=mûmâileyh=orta rütbeli, adı geçen; مذكور=mezkûr=anılan (yer, şey); مرقوم=merkum=alt mertebe, anılan; مزبور=mezbur=anılan
## Sık kalıplar
+ موجبنجه=mûcibince=gereğince; حسبیله=hasebiyle=nedeniyle; بابنده=bâbında=konusunda; طرفندن=tarafından=tarafından; عرض اولنور=arz olunur=sunulur; بیورلدی=buyuruldu=emredildi; اوزره=üzere=üzere; كما فی السابق=kemâ fi's-sâbık=eskisi gibi`,
q:[["Halktan birinin makama verdiği dilekçe?","arzuhal","ferman","ilam","berat","'Ma'rûz' ile başlar."],
["İlam ile hüccetin farkı?","İlam kadının kararını içerir","Hüccet padişahtandır","İlam tuğralıdır","Fark yok","Hüccet tespit, ilam karar belgesidir."],
["{مشار الیه} kimin için kullanılır?","Yüksek rütbeli kişi","Suçlu","Köy","Gayrimüslim tebaa","Müşârünileyh en üst derecedir."],
["{موجبنجه} ne demektir?","gereğince","cevabınca","merhametle","tarafından","mucib: gerektiren."]]},
/* ---------- 25 ---------- */
{u:4,t:"Aruz ve beyit okuma",m:`
Divan şiirinde ölçü hece sayısına değil **hecenin açık/kapalı** oluşuna dayanır. Ölçüyü bilmek yanlış okumanı yakalar: mısra tutmuyorsa kelimeyi yanlış okumuşsundur.
## Heceler
| Hece | Değer | Örnek
| Açık (kısa ünlüyle biter) | • kısa | ba, ne
| Kapalı (ünsüzle ya da uzun ünlüyle biter) | – uzun | bâ, gel, hal-
| Medli (uzun ünlü + ünsüz ya da iki ünsüz) | – • bir buçuk | yâr, derd, aşk
Mısranın son hecesi her zaman uzun sayılır.
## Örnek
hal-ki-çin-de / mu'-te-ber-bir / nes-ne-yok-dev / let-gi-bi → – • – – / – • – – / – • – – / – • –
**Fâ'ilâtün fâ'ilâtün fâ'ilâtün fâ'ilün.** İlk parçada ulama vardır: "Halk içinde" → **hal-ki-çin-de**. Sondaki "-de" kısa olduğu hâlde ölçü için uzatılır (imâle).
## Terimler
- **İmâle:** ölçü gereği kısa ünlüyü uzatmak. Türkçe eklerde sık.
- **Zihâf:** uzun ünlüyü kısa okumak; kusur sayılır.
- **Vasl (ulama):** sondaki ünsüzü sonraki ünlüye bağlamak.
- **Med:** medli heceyi bir buçuk okumak.
## Sık kalıplar
| Kalıp | Ünlü örnek
| fâ'ilâtün ×3 fâ'ilün | Halk içinde mu'teber bir nesne yok devlet gibi
| mefâ'îlün ×4 | Beni cândan usandırdı cefâdan yâr usanmaz mı
| fe'ilâtün ×3 fe'ilün | Korkma, sönmez bu şafaklarda yüzen al sancak
| mef'ûlü fâ'ilâtü mefâ'îlü fâ'ilün | Bâkî kalan bu kubbede bir hoş sadâ imiş
## Mazmunlar
Kelime düz anlamıyla yetinmez: {سرو} servi = boy, {نرگس} nergis = göz, {لعل} la'l = dudak, {زلف} zülf = saç, {شمع و پروانه} mum ve pervane = sevgili ve âşık.
+ سرو=serv=servi, boy; زلف=zülf=saç; شمع=şem'=mum; پروانه=pervane=pervane, âşık; ساقی=sâkî=içki sunan; رقیب=rakîb=rakip; آه=âh=ah`,
q:[["Aruzda 'bâ' hecesi nedir?","Uzun (kapalı değerinde)","Kısa","Bir buçuk","Ölçü dışı","Uzun ünlü bir uzun hece eder."],
["Kısa ünlüyü ölçü için uzatmaya ne denir?","İmâle","Zihâf","Vasl","Med","Zihâf bunun tersidir."],
["Divan şiirinde {نرگس} neyin yerine geçer?","göz","dudak","boy","saç","Nergis mahmur göze benzetilir."],
["Ünsüzü sonraki kelimenin ünlüsüne bağlamak?","Vasl","Zihâf","Tenvin","Atıf","Ulama."]]},
/* ---------- 26 ---------- */
{u:4,t:"Kendi başına okumaya geçiş",m:`
Buraya kadar geldiysen matbu metni sözlükle okuyabilirsin. Bundan sonrası saat işi: her gün kısa ve düzenli okuma.
## Önerilen basamaklar
- **1. basamak:** 1910–1928 arası matbu, sade nesir: Ömer Seyfettin hikâyeleri, okul kitapları, gazete haberi. Hedef: 10 dakikada bir sayfa.
- **2. basamak:** Nutuk, Ahmet Haşim, Tanzimat gazeteleri, Kanûn-ı Esâsî. Tamlama ve Arapça çoğul yoğunlaşır.
- **3. basamak:** Rik'a mektup ve kartpostal, okuması yayımlanmış belgeler. Yanıt anahtarı olan metinle çalış.
- **4. basamak:** Kadı sicili, tezkire, divan; ardından divanî ferman ve mühimme.
## Çalışma düzeni
Bir metni üç kez oku: ilkinde takılmadan, bilmediğini işaretle; ikincisinde sözlükle; üçüncüsünde sesli ve akıcı. Bilmediğin kelimeyi ünlüsüz iskeletiyle ara.
## Başvuru eserleri
| Eser | Ne için
| Şemseddin Sâmî, Kâmûs-ı Türkî (1901) | Eski harf sırasıyla Türkçe sözlük
| James Redhouse, A Turkish and English Lexicon (1890) | En geniş yazım varyantları
| Ferit Devellioğlu, Osmanlıca-Türkçe Ansiklopedik Lûgat | Latin harfiyle arama
| Muallim Nâci, Lügat-ı Nâcî | Arapça ve Farsça kelimeler
| Muharrem Ergin, Osmanlıca Dersleri | Gramer ve metin
| Faruk K. Timurtaş, Osmanlı Türkçesine Giriş | Sistemli ders kitabı
| Hayati Develi, Osmanlı Türkçesi Kılavuzu | Kendi kendine çalışma
| Mübahat S. Kütükoğlu, Osmanlı Belgelerinin Dili | Diplomatik
## Sözlükte arama
- Eki at, köke in. Kök fiilse mastarıyla ara: {گلدی} → {گلمك}.
- Eski harfli sözlükte sıra Elifba sırasıdır; {پ} {ب}'den, {چ} {ج}'den, {ژ} {ز}'den sonradır.
- Kelime bulunmuyorsa {ك}'yi g ve n olarak yeniden dene.
- Arapça görünüyorsa çoğul olabilir: tekilini bul.`,
q:[["{كتابلرمزدن} için sözlükte ne ararsın?","{كتاب}","{كتابلر}","{مزدن}","{كتب}","Ekleri at: kitap-lar-ımız-dan."],
["Eski harfle Türkçeden Türkçeye 1901 tarihli sözlük?","Kâmûs-ı Türkî","Redhouse Lexicon","Lügat-ı Nâcî","Burhân-ı Kâtı","Şemseddin Sâmî'nin eseri."],
["Kelimeyi bulamadın, içinde {ك} var. Ne yaparsın?","g ve n olarak da denerim","Metni bırakırım","Baştan silerim","Farsça sayarım","Kef beş ses taşır."]]},
];
