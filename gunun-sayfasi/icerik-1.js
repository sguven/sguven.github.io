/* Günün Sayfası içeriği: 7 Aralık 2026 - 31 Aralık 2026
   Kalıp: g("AA-GG", emoji, bilgi başlığı, [paragraf, paragraf], yıl, olay başlığı, olay metni,
            evde işine yarar ipucu, atasözü, anlamı, video başlığı, YouTube arama metni,
            [[soru, [3 şık], doğru şıkkın sırası (0-2), açıklama] x3]) */
const GUNLER = {};
function g(k,e,b,m,y,tb,tm,ipucu,soz,anlam,vb,ara,sorular){
  GUNLER[k]={bilgi:{e,b,m},tarih:{y,b:tb,m:tm},ipucu,soz:{s:soz,a:anlam},video:{b:vb,ara},
    sorular:sorular.map(x=>({s:x[0],c:x[1],d:x[2],a:x[3]}))};
}

g("12-07","🍯","Bal bozulmayan tek yiyecektir",
 ["Mısır'daki firavun mezarlarında binlerce yıllık bal kavanozları bulundu ve bal hâlâ yenebilir durumdaydı.","Sebebi basit: balda su çok az, şeker çok fazladır. Mikroplar bu ortamda yaşayamaz. Kapağı kapalı durdukça bal yıllarca bozulmaz."],
 1941,"Pearl Harbor baskını","Japon uçakları Hawaii'deki Amerikan deniz üssüne ani bir saldırı düzenledi. Bu olay Amerika'nın İkinci Dünya Savaşı'na girmesine yol açtı.",
 "Şekerlenen bal bozulmuş değildir. Kavanozu ılık suyun içinde bir süre bekletirsen eski akışkan haline döner.",
 "Damlaya damlaya göl olur.","Küçük birikimler zamanla büyük bir varlığa dönüşür.",
 "Arılar balı nasıl yapar?","arılar balı nasıl yapar belgesel",
 [["Sınırlarımız içindeki en uzun nehir hangisidir?",["Kızılırmak","Sakarya","Fırat"],0,"Kızılırmak 1.355 km ile Türkiye'de doğup Türkiye'de denize dökülen en uzun nehirdir."],
  ["İstiklal Marşı'nın şairi kimdir?",["Yahya Kemal Beyatlı","Mehmet Akif Ersoy","Namık Kemal"],1,"Mehmet Akif Ersoy marşı 1921'de yazdı ve ödülünü kabul etmedi."],
  ["Bir yılda kaç hafta vardır?",["48","50","52"],2,"Bir yıl 52 hafta ve 1 gündür."]]);

g("12-08","🐙","Ahtapotun üç kalbi vardır",
 ["İki kalp kanı solungaçlara, üçüncüsü vücudun geri kalanına pompalar. Kanı da bizimki gibi kırmızı değil, mavidir.","Ahtapot yüzerken vücuda kan pompalayan kalbi durur. Bu yüzden yüzmek yerine çoğu zaman deniz dibinde yürümeyi tercih eder."],
 1980,"John Lennon hayatını kaybetti","Beatles grubunun kurucularından John Lennon, New York'ta evinin önünde uğradığı silahlı saldırıda öldü. 40 yaşındaydı.",
 "Soğanı doğramadan önce yarım saat buzdolabında beklet. Soğuk soğan gözü çok daha az yakar.",
 "Sakla samanı, gelir zamanı.","Bugün işe yaramaz görünen şey bir gün lazım olabilir.",
 "Ahtapotların şaşırtan zekâsı","ahtapot belgesel türkçe",
 [["Dünyanın en büyük okyanusu hangisidir?",["Atlas Okyanusu","Hint Okyanusu","Büyük Okyanus"],2,"Büyük Okyanus (Pasifik), dünya yüzeyinin yaklaşık üçte birini kaplar."],
  ["Türkiye'nin en yüksek dağı hangisidir?",["Ağrı Dağı","Erciyes","Uludağ"],0,"Ağrı Dağı 5.137 metre ile Türkiye'nin en yüksek noktasıdır."],
  ["Gökkuşağında kaç renk vardır?",["5","7","9"],1,"Kırmızı, turuncu, sarı, yeşil, mavi, lacivert ve mor."]]);

g("12-09","🗿","Göbeklitepe, piramitlerden çok daha eskidir",
 ["Şanlıurfa'daki Göbeklitepe yaklaşık 12 bin yıl önce yapıldı. Mısır piramitlerinden yaklaşık 7 bin yıl daha eskidir.","Bu dev taşları dikenler henüz çiftçilik bilmiyor, çanak çömlek kullanmıyordu. Bilinen en eski anıtsal yapılardan biridir."],
 1979,"Çiçek hastalığı dünyadan silindi","Uluslararası bilim kurulu, çiçek hastalığının tüm dünyada yok edildiğini onayladı. Aşıyla tamamen ortadan kaldırılan ilk insan hastalığı oldu.",
 "Bayat ekmeğin üstünü hafifçe ıslatıp birkaç dakika sıcak fırında tut. Taze ekmek gibi olur.",
 "Ağaç yaşken eğilir.","İnsan küçük yaşta daha kolay eğitilir.",
 "Göbeklitepe'nin hikâyesi","Göbeklitepe belgeseli",
 [["Göbeklitepe hangi ilimizdedir?",["Mardin","Şanlıurfa","Gaziantep"],1,"Göbeklitepe, Şanlıurfa şehir merkezine yaklaşık 15 km uzaklıktadır."],
  ["Yüzölçümü en büyük ilimiz hangisidir?",["Konya","Ankara","Sivas"],0,"Konya, yüzölçümü bakımından Türkiye'nin en büyük ilidir."],
  ["Peribacalarıyla ünlü Kapadokya'nın merkezi sayılan il hangisidir?",["Kayseri","Niğde","Nevşehir"],2,"Göreme, Ürgüp ve Avanos Nevşehir'e bağlıdır."]]);

g("12-10","🌷","Lale Hollanda'ya Osmanlı'dan gitti",
 ["Bugün Hollanda'nın simgesi olan lale, Avrupa'ya 16. yüzyılda İstanbul'dan götürüldü. Çiçeğin anavatanı Orta Asya'dır.","Hollanda'da lale öyle sevildi ki bir dönem tek bir lale soğanı bir ev fiyatına satıldı."],
 1948,"İnsan Hakları Evrensel Beyannamesi kabul edildi","Birleşmiş Milletler, bütün insanların eşit haklarla doğduğunu ilan eden beyannameyi Paris'te kabul etti. 10 Aralık o günden beri İnsan Hakları Günü olarak anılır.",
 "Vazodaki çiçeklerin sapını çapraz kes ve suyunu iki günde bir değiştir. Çiçekler daha uzun süre canlı kalır.",
 "Komşu komşunun külüne muhtaçtır.","İnsanlar en küçük şeyde bile birbirine ihtiyaç duyar.",
 "Lalenin İstanbul'dan Hollanda'ya yolculuğu","lalenin tarihi Osmanlı Hollanda belgesel",
 [["Lale Devri hangi padişah zamanındadır?",["III. Ahmed","II. Mahmud","Kanuni Sultan Süleyman"],0,"Lale Devri, III. Ahmed döneminde 1718-1730 yılları arasındadır."],
  ["İstanbul hangi yıl fethedildi?",["1071","1299","1453"],2,"Fatih Sultan Mehmed İstanbul'u 29 Mayıs 1453'te fethetti."],
  ["Nobel Edebiyat Ödülü alan ilk Türk yazar kimdir?",["Yaşar Kemal","Orhan Pamuk","Aziz Nesin"],1,"Orhan Pamuk ödülü 2006 yılında aldı."]]);

g("12-11","🐈","Kediler tatlı tadını alamaz",
 ["Kedilerin dilinde tatlıyı algılayan tat alıcısı çalışmaz. Bu yüzden şekerli yiyecekler onlara bir şey ifade etmez.","Bir kedi pastaya ilgi gösteriyorsa sebebi şekeri değil, içindeki yağ ve süttür."],
 1946,"UNICEF kuruldu","Birleşmiş Milletler, İkinci Dünya Savaşı'ndan zarar gören çocuklara yardım etmek için UNICEF'i kurdu. Kurum bugün 190'dan fazla ülkede çalışıyor.",
 "Limonu sıkmadan önce tezgâhın üzerinde avucunla bastırarak yuvarla. Çok daha fazla su verir.",
 "Bir elin nesi var, iki elin sesi var.","İşler birlikte yapılınca daha kolay ve daha iyi olur.",
 "Kediler hakkında bilmediklerimiz","kediler hakkında ilginç bilgiler belgesel",
 [["Van kedisi en çok hangi özelliğiyle bilinir?",["Kuyruksuz olmasıyla","İki gözünün farklı renkte olabilmesiyle","Hiç miyavlamamasıyla"],1,"Van kedisinin bir gözü mavi, diğeri kehribar rengi olabilir. Suyu sevmesiyle de tanınır."],
  ["İnsan vücudunun en büyük organı hangisidir?",["Deri","Karaciğer","Akciğer"],0,"Deri, yetişkin bir insanda yaklaşık 2 metrekare yer kaplar."],
  ["Bir düzine kaç tanedir?",["10","12","20"],1,"Bir düzine 12 tanedir."]]);

g("12-12","🍵","Dünyada en çok çayı biz içiyoruz",
 ["Kişi başına çay tüketiminde Türkiye dünyada ilk sıradadır. Bir kişi yılda ortalama 3 kilodan fazla çay tüketir.","Oysa çay bizde çok eski değildir. Rize'de yaygın çay tarımı ancak Cumhuriyet döneminde, 1930'larda başladı."],
 1901,"Okyanusu aşan ilk radyo sinyali","İtalyan mucit Marconi, İngiltere'den gönderilen radyo sinyalini Atlas Okyanusu'nun öbür yakasında, Kanada'da almayı başardı. Telsiz haberleşmenin yolu açıldı.",
 "Çaydanlığın dibindeki kireç için içinde yarı yarıya sirkeli su kaynat, yarım saat beklet ve iyice durula.",
 "Üzüm üzüme baka baka kararır.","İnsan birlikte vakit geçirdiği kişilere benzemeye başlar.",
 "Rize'de çay nasıl toplanır?","Rize çay hasadı belgesel",
 [["Türkiye'de çay en çok hangi ilde yetişir?",["Trabzon","Rize","Artvin"],1,"Türkiye'deki çayın büyük bölümü Rize'de üretilir."],
  ["Su deniz seviyesinde kaç derecede kaynar?",["90","100","120"],1,"Su deniz seviyesinde 100 derecede kaynar. Yükseklere çıkıldıkça bu derece düşer."],
  ["Kahve Osmanlı'ya hangi ülkeden gelmiştir?",["Yemen","Brezilya","Hindistan"],0,"Kahve İstanbul'a 16. yüzyılda Yemen'den geldi."]]);

g("12-13","🦩","Flamingolar pembe doğmaz",
 ["Yavru flamingolar gri-beyazdır. Pembe renklerini yedikleri küçük karideslerden ve yosunlardan alırlar.","Tuz Gölü, flamingoların dünyadaki en büyük kuluçka alanlarından biridir. Her yaz binlerce yavru burada yumurtadan çıkar."],
 1642,"Yeni Zelanda'yı gören ilk Avrupalı","Hollandalı denizci Abel Tasman, Yeni Zelanda kıyılarını gören ilk Avrupalı oldu. Avustralya'nın güneyindeki Tasmanya adası onun adını taşır.",
 "Tuzluğun içine birkaç pirinç tanesi at. Pirinç nemi çeker, tuz topaklanmaz.",
 "Dost acı söyler.","Gerçek dost, hoşa gitmese de doğruyu söyler.",
 "Tuz Gölü'nün flamingoları","Tuz Gölü flamingolar belgesel",
 [["Türkiye'nin en büyük gölü hangisidir?",["Tuz Gölü","Beyşehir Gölü","Van Gölü"],2,"Van Gölü, Türkiye'nin en büyük gölüdür. Tuz Gölü ikinci sıradadır."],
  ["Tuz Gölü hangi bölgemizdedir?",["İç Anadolu","Ege","Akdeniz"],0,"Tuz Gölü Ankara, Konya ve Aksaray arasında, İç Anadolu'dadır."],
  ["Karada en hızlı koşan hayvan hangisidir?",["Aslan","Çita","Ceylan"],1,"Çita kısa mesafede saatte 100 kilometreyi aşabilir."]]);

g("12-14","🐻‍❄️","Kutup ayısı ile penguen doğada hiç karşılaşmaz",
 ["Kutup ayıları yalnızca Kuzey Kutbu çevresinde, penguenler ise Güney Yarımküre'de yaşar. Aralarında koca bir dünya vardır.","Kutup ayısının tüyleri aslında beyaz değil, saydamdır. Tüylerin altındaki derisi ise simsiyahtır."],
 1911,"Güney Kutbu'na ilk kez ulaşıldı","Norveçli kâşif Roald Amundsen ve ekibi, köpeklerin çektiği kızaklarla Güney Kutbu'na ulaşan ilk insanlar oldu.",
 "Buzdolabındaki kötü koku için bir kahve fincanına karbonat koyup rafa bırak. Ayda bir yenile.",
 "Yuvarlanan taş yosun tutmaz.","Sık sık iş ve yer değiştiren kişi bir şey biriktiremez.",
 "Kutup ayılarının yaşamı","kutup ayıları belgesel türkçe",
 [["Güney Kutbu hangi kıtadadır?",["Antarktika","Avustralya","Asya"],0,"Güney Kutbu, buzlarla kaplı Antarktika kıtasının ortasındadır."],
  ["Dünyanın en büyük kıtası hangisidir?",["Afrika","Asya","Avrupa"],1,"Asya hem yüzölçümü hem nüfus bakımından en büyük kıtadır."],
  ["Penguen nasıl bir hayvandır?",["Balık","Memeli","Kuş"],2,"Penguen uçamayan ama çok iyi yüzen bir kuştur."]]);

g("12-15","🌰","Dünyadaki fındığın çoğu bizden",
 ["Dünyada üretilen fındığın yaklaşık üçte ikisi Türkiye'de yetişir. Ordu ve Giresun bu işin merkezidir.","Fındık dalında yeşil bir kılıfın içinde büyür. Toplandıktan sonra günlerce güneşte kurutulur."],
 1939,"Rüzgâr Gibi Geçti ilk kez gösterildi","Sinema tarihinin en ünlü filmlerinden Rüzgâr Gibi Geçti, Amerika'nın Atlanta şehrinde ilk kez seyirciyle buluştu.",
 "Ceviz, fındık gibi kuruyemişleri cam kavanozda serin yerde sakla. Uzun süre duracaksa buzluğa koy, acımaz.",
 "Emek olmadan yemek olmaz.","Çalışmadan hiçbir şey elde edilmez.",
 "Karadeniz'de fındık hasadı","Giresun fındık hasadı belgesel",
 [["Fındık en çok hangi bölgemizde yetişir?",["Karadeniz","Ege","Akdeniz"],0,"Ordu, Giresun, Trabzon ve Sakarya başlıca fındık illeridir."],
  ["Kayısısıyla ünlü ilimiz hangisidir?",["Malatya","Aydın","Bursa"],0,"Dünyadaki kuru kayısının büyük bölümü Malatya'dan gelir."],
  ["İnciriyle ünlü ilimiz hangisidir?",["Rize","Aydın","Erzurum"],1,"Aydın'ın kuru inciri dünyaca tanınır."]]);

g("12-16","🧂","Tuz bir zamanlar para yerine geçerdi",
 ["Eski Roma'da tuz çok değerliydi; askerlere tuz alabilsinler diye ayrıca ödeme yapılırdı.","İngilizcede maaş anlamına gelen 'salary' kelimesi Latince tuz demek olan 'sal' sözcüğünden gelir."],
 1770,"Beethoven doğdu","Büyük besteci Ludwig van Beethoven'ın Almanya'nın Bonn şehrinde bu tarihte doğduğu kabul edilir. İşitme duyusunu kaybettikten sonra da beste yapmayı sürdürdü.",
 "Yumurtanın taze olup olmadığını anlamak için su dolu bardağa koy. Dibe yatıyorsa taze, yüzeye çıkıyorsa bayattır.",
 "Tatlı dil yılanı deliğinden çıkarır.","Güzel sözle en zor insan bile ikna edilir.",
 "Tuz nasıl üretilir?","tuz nasıl üretilir Tuz Gölü belgesel",
 [["Beethoven hangi ülkede doğdu?",["Avusturya","Almanya","İtalya"],1,"Beethoven 1770'te Almanya'nın Bonn şehrinde doğdu."],
  ["Müzikte kaç ana nota vardır?",["5","7","12"],1,"Do, re, mi, fa, sol, la, si."],
  ["Kemanın kaç teli vardır?",["4","6","8"],0,"Kemanın dört teli vardır ve yayla çalınır."]]);

g("12-17","🌀","Semazenin kıyafetindeki her parça bir anlam taşır",
 ["Semazenin başındaki uzun külah mezar taşını, beyaz elbisesi kefeni, üzerindeki siyah hırka ise mezarı simgeler.","Sema sırasında sağ el göğe, sol el yere dönüktür. Anlamı 'Hak'tan alır, halka veririz' diye açıklanır."],
 1273,"Mevlana Konya'da vefat etti","Mevlana Celaleddin Rumi bu tarihte Konya'da hayata veda etti. Ölüm gecesi, sevgiliye kavuşma anlamında Şeb-i Arus, yani düğün gecesi olarak anılır.",
 "Pilavın tane tane olması için pirinci sıcak tuzlu suda 20 dakika beklet, sonra nişastası gidene kadar yıka.",
 "Ya olduğun gibi görün, ya göründüğün gibi ol.","Mevlana'ya atfedilen bu söz, insanın içiyle dışının bir olması gerektiğini anlatır.",
 "Şeb-i Arus ve sema töreni","Şebi Arus sema töreni Konya",
 [["Mevlana'nın türbesi hangi ilimizdedir?",["Konya","Bursa","Kayseri"],0,"Mevlana Müzesi, yeşil kubbesiyle Konya'nın simgesidir."],
  ["Mesnevi kimin eseridir?",["Yunus Emre","Mevlana","Hacı Bektaş Veli"],1,"Mesnevi, Mevlana'nın altı ciltlik en ünlü eseridir."],
  ["Nasreddin Hoca'nın türbesi nerededir?",["Akşehir","Sivrihisar","Beypazarı"],0,"Hoca Sivrihisar'da doğmuş, Konya'nın Akşehir ilçesinde yaşamıştır."]]);

g("12-18","❄️","Her kar tanesi altı köşelidir",
 ["Kar taneleri hangi şekilde olursa olsun hep altı kolludur. Bunun sebebi su moleküllerinin donarken altıgen biçimde dizilmesidir.","Bir kar tanesi yere düşene kadar farklı sıcaklık ve nemden geçer. Bu yüzden birbirinin tıpatıp aynısı iki kar tanesi bulmak neredeyse imkânsızdır."],
 1892,"Fındıkkıran Balesi ilk kez sahnelendi","Çaykovski'nin müziğini yaptığı Fındıkkıran Balesi, Rusya'nın St. Petersburg şehrinde ilk kez sahnelendi. Bugün dünyanın en çok izlenen balelerindendir.",
 "Yün kazakları ılık suda elde yıka, sıkmadan bir havlunun üzerine yatırarak kurut. Asarsan sarkar.",
 "Ak akçe kara gün içindir.","Biriktirilen para zor günde işe yarar.",
 "Kar taneleri nasıl oluşur?","kar tanesi nasıl oluşur",
 [["Su kaç derecede donar?",["0","10","-10"],0,"Su sıfır derecede donmaya başlar."],
  ["Fındıkkıran Balesi'nin bestecisi kimdir?",["Mozart","Çaykovski","Chopin"],1,"Kuğu Gölü ve Uyuyan Güzel de Çaykovski'nin eseridir."],
  ["Türkiye'nin en soğuk illerinden biri hangisidir?",["Antalya","Erzurum","İzmir"],1,"Erzurum'da kışın sıcaklık eksi 30 derecenin altına düşebilir."]]);

g("12-19","📚","Efes'teki kütüphane 12 bin eser barındırıyordu",
 ["İzmir'in Selçuk ilçesindeki Celsus Kütüphanesi yaklaşık 1.900 yıl önce yapıldı ve döneminin en büyük kütüphanelerinden biriydi.","Kitaplar o zaman rulo halindeydi. Rulolar nemden korunsun diye duvarların arkasında hava boşlukları bırakılmıştı."],
 1843,"Dickens'ın ünlü Noel hikâyesi yayımlandı","Charles Dickens'ın cimri Scrooge'un değişimini anlatan kitabı 'Bir Noel Şarkısı' Londra'da yayımlandı ve birkaç gün içinde tükendi.",
 "Gardıroba küçük bir lavanta kesesi as. Çamaşırlar güzel kokar, güveler de uzak durur.",
 "Bir kahvenin kırk yıl hatırı vardır.","Yapılan küçük bir iyilik bile uzun yıllar unutulmaz.",
 "Efes Antik Kenti gezisi","Efes Antik Kenti Celsus Kütüphanesi belgesel",
 [["Efes Antik Kenti hangi ilimizdedir?",["İzmir","Muğla","Antalya"],0,"Efes, İzmir'in Selçuk ilçesindedir."],
  ["Oliver Twist romanının yazarı kimdir?",["Charles Dickens","Victor Hugo","Jules Verne"],0,"Dickens, İngiliz edebiyatının en sevilen yazarlarındandır."],
  ["Çalıkuşu romanının yazarı kimdir?",["Halide Edib Adıvar","Reşat Nuri Güntekin","Yakup Kadri"],1,"Feride'nin hikâyesini anlatan Çalıkuşu 1922'de yayımlandı."]]);

g("12-20","🫒","Zeytin dalından koparıldığında yenmez",
 ["Taze zeytin çok acıdır. Sofraya gelmeden önce haftalarca tuzlu suda bekletilerek acısı alınır.","Zeytin ağacı çok uzun ömürlüdür. Ege'de bin yaşını geçtiği düşünülen anıt zeytin ağaçları vardır."],
 1803,"Amerika topraklarını iki katına çıkardı","Amerika, Fransa'dan satın aldığı Louisiana topraklarını bu tarihte resmen teslim aldı. Ülkenin yüzölçümü bir anda iki katına çıktı.",
 "Zeytinyağını ocağın yanında değil, ışık almayan serin bir dolapta ve koyu renk şişede sakla. Tadı bozulmaz.",
 "Ne ekersen onu biçersin.","İnsan yaptığının karşılığını görür.",
 "Zeytinyağı nasıl yapılır?","zeytinyağı nasıl yapılır taş baskı",
 [["Zeytin en çok hangi bölgemizde yetişir?",["Ege","Doğu Anadolu","İç Anadolu"],0,"Aydın, İzmir, Muğla, Balıkesir ve Manisa başlıca zeytin illeridir."],
  ["Zeytinyağıyla ünlü Ayvalık hangi ilimize bağlıdır?",["Balıkesir","Çanakkale","İzmir"],0,"Ayvalık, Balıkesir'in Ege kıyısındaki ilçesidir."],
  ["Barışın simgesi sayılan kuş hangisidir?",["Kartal","Güvercin","Serçe"],1,"Ağzında zeytin dalı taşıyan güvercin barışın simgesidir."]]);

g("12-21","🌙","Bugün yılın en uzun gecesi",
 ["21 Aralık, Kuzey Yarımküre'de yılın en uzun gecesi ve en kısa gündüzüdür. Yarından itibaren günler yavaş yavaş uzamaya başlar.","İran'da bu geceye Yelda denir. Aileler bir araya gelir, nar ve karpuz yer, şiir okur."],
 1913,"İlk bulmaca yayımlandı","Arthur Wynne'in hazırladığı ilk çengel bulmaca, New York'ta bir gazetenin pazar ekinde yayımlandı. Okurlar o kadar sevdi ki her hafta devam etti.",
 "Narı kolay ayıklamak için ortadan ikiye kes, kesik yüzünü avucuna alıp sırtına tahta kaşıkla vur. Taneler dökülür.",
 "Gün doğmadan neler doğar.","Umutsuzluğa kapılmamalı; kısa sürede çok şey değişebilir.",
 "Gece ve gündüz neden uzayıp kısalır?","mevsimler nasıl oluşur gündönümü",
 [["Yılın en uzun gündüzü hangi tarihtedir?",["21 Mart","21 Haziran","23 Eylül"],1,"21 Haziran'da Kuzey Yarımküre'de en uzun gündüz yaşanır."],
  ["Dünya Güneş'in etrafındaki bir turunu ne kadar sürede tamamlar?",["24 saat","30 gün","365 gün 6 saat"],2,"Artan 6 saatler dört yılda bir gün eder; şubat o yıl 29 çeker."],
  ["Gece ile gündüzün eşit olduğu günlerden biri hangi aydadır?",["Mart","Ocak","Temmuz"],0,"21 Mart ve 23 Eylül'de gece ile gündüz eşittir."]]);

g("12-22","🦉","Baykuş başını neredeyse tam tur çevirebilir",
 ["Baykuşlar başlarını 270 derece döndürebilir. Çünkü gözleri yuvasında sabittir, sağa sola bakmak için başını çevirmek zorundadır.","Kanat tüylerinin kenarı yumuşak ve tırtıklıdır. Bu sayede neredeyse hiç ses çıkarmadan uçarlar."],
 1989,"Brandenburg Kapısı yeniden açıldı","Berlin'in simgesi Brandenburg Kapısı, şehri ikiye bölen duvarın yıkılmasının ardından yaklaşık otuz yıl sonra yeniden geçişe açıldı.",
 "Camları güneş vurmayan saatte, sirkeli suyla sil. Güneşte silinen cam çabuk kurur ve iz bırakır.",
 "Akıl yaşta değil baştadır.","Olgunluk yaşla değil, akılla ölçülür.",
 "Baykuşların gece hayatı","baykuş belgesel türkçe",
 [["Almanya'nın başkenti neresidir?",["Münih","Berlin","Viyana"],1,"Berlin, 1990'da birleşen Almanya'nın başkentidir."],
  ["Baykuşlar genellikle ne zaman avlanır?",["Sabah","Öğlen","Gece"],2,"Baykuşlar gece görüşü ve keskin işitmeleriyle karanlıkta avlanır."],
  ["Hangisi uçamayan bir kuştur?",["Devekuşu","Leylek","Martı"],0,"Devekuşu uçamaz ama saatte 70 km hızla koşabilir."]]);

g("12-23","🌻","Ayçiçeği güneşi takip eder",
 ["Genç ayçiçekleri gün boyu yüzlerini güneşe çevirir; sabah doğuya, akşam batıya bakarlar.","Çiçek olgunlaşınca dönmeyi bırakır ve yüzü doğuya dönük kalır. Böylece sabah erkenden ısınır ve arıları kendine çeker."],
 1888,"Van Gogh kulağını kesti","Ressam Vincent van Gogh, arkadaşı Gauguin'le yaşadığı tartışmanın ardından geçirdiği bunalımda kendi kulağını kesti. Ünlü Ayçiçekleri tablolarını aynı yıl yapmıştı.",
 "Kızartma yağını lavaboya dökme, boruları tıkar. Bir şişede biriktirip atık yağ toplama noktasına ver.",
 "Güneş girmeyen eve doktor girer.","Güneş ışığı ve temiz hava sağlık için şarttır.",
 "Van Gogh'un hayatı ve tabloları","Van Gogh hayatı belgesel türkçe",
 [["Ressam Van Gogh hangi ülkelidir?",["Hollanda","Fransa","İspanya"],0,"Van Gogh 1853'te Hollanda'da doğdu, hayatının son yıllarını Fransa'da geçirdi."],
  ["Türkiye'de ayçiçeği en çok nerede yetişir?",["Trakya","Doğu Karadeniz","Güneydoğu"],0,"Tekirdağ, Edirne ve Kırklareli ayçiçeği tarlalarıyla ünlüdür."],
  ["Mona Lisa tablosunu kim yapmıştır?",["Picasso","Leonardo da Vinci","Michelangelo"],1,"Tablo bugün Paris'teki Louvre Müzesi'nde sergilenir."]]);

g("12-24","🌕","Ay bize hep aynı yüzünü gösterir",
 ["Ay kendi etrafında ve Dünya'nın etrafında aynı sürede döner. Bu yüzden Dünya'dan bakınca hep aynı yüzünü görürüz.","Ay her yıl Dünya'dan yaklaşık 4 santimetre uzaklaşıyor. Bu, tırnaklarımızın uzama hızına yakındır."],
 1968,"Dünya'nın Ay'dan çekilen ünlü fotoğrafı","Apollo 8 astronotları Ay'ın çevresinde dolanırken Dünya'nın Ay ufkundan yükselişini fotoğrafladı. 'Dünya'nın Doğuşu' tarihin en bilinen fotoğraflarından biri oldu.",
 "Kurabiyeler yumuşak kalsın istiyorsan saklama kabına bir dilim ekmek koy. Ekmek kurur, kurabiye taze kalır.",
 "Her şeyin yenisi, dostun eskisi.","Eşya yeniyken, dostluk ise eskidikçe değerlidir.",
 "Ay'a yolculuk: Apollo görevleri","Apollo Ay'a yolculuk belgesel türkçe",
 [["Ay'a ilk ayak basan insan kimdir?",["Yuri Gagarin","Neil Armstrong","Buzz Aldrin"],1,"Neil Armstrong 1969'da Apollo 11 ile Ay'a ayak bastı."],
  ["Dünya'nın kaç doğal uydusu vardır?",["1","2","4"],0,"Dünya'nın tek doğal uydusu Ay'dır."],
  ["Ay, Dünya'nın çevresinde yaklaşık kaç günde döner?",["7","27","365"],1,"Ay bir turunu yaklaşık 27 günde tamamlar."]]);

g("12-25","🍊","Portakalın adı Portekiz'den gelir",
 ["Portakal Avrupa'ya Asya'dan, Portekizli denizciler eliyle yayıldı. Bu yüzden Türkçede ve birçok dilde adı Portekiz'i hatırlatır.","Portakalın rengi sıcaklığa bağlıdır. Sıcak ülkelerde olgun portakalın kabuğu yeşil kalabilir."],
 1991,"Sovyetler Birliği sona erdi","Mihail Gorbaçov devlet başkanlığından istifa etti. Ertesi gün Sovyetler Birliği resmen dağıldı ve on beş ayrı ülke ortaya çıktı.",
 "Portakal ve mandalina kabuklarını kaloriferin üzerinde kurut. Oda doğal ve hoş bir kokuyla dolar.",
 "Bugünün işini yarına bırakma.","Yapılacak iş ertelenirse birikir ve zorlaşır.",
 "Narenciye bahçelerinde hasat","Finike portakal hasadı",
 [["Rusya'nın başkenti neresidir?",["Moskova","Kiev","St. Petersburg"],0,"Moskova, Rusya'nın en kalabalık şehri ve başkentidir."],
  ["Portakal en çok hangi vitaminle bilinir?",["A vitamini","C vitamini","D vitamini"],1,"Bir orta boy portakal günlük C vitamini ihtiyacının çoğunu karşılar."],
  ["Portakalıyla ünlü Finike hangi ilimize bağlıdır?",["Antalya","Mersin","Hatay"],0,"Finike portakalı coğrafi işaretli bir üründür."]]);

g("12-26","🔬","Marie Curie iki ayrı bilim dalında Nobel aldı",
 ["Marie Curie, Nobel Ödülü alan ilk kadındır. Önce fizik, sonra kimya dalında ödül alarak iki farklı bilim dalında Nobel kazanan tek kişi oldu.","Çalıştığı maddeler o kadar ışın yayıyordu ki not defterleri bugün bile kurşun kutularda saklanıyor."],
 1898,"Radyumun keşfi duyuruldu","Marie ve Pierre Curie, karanlıkta ışık saçan yeni bir element bulduklarını açıkladı. Radyum adını verdikleri bu element tıpta yeni bir çağ başlattı.",
 "Dibi tutmuş tencereye su ve iki kaşık karbonat koyup kaynat, bir saat beklet. Yanıklar kolayca çıkar.",
 "İşleyen demir ışıldar.","Çalışan insan gelişir, zinde ve değerli kalır.",
 "Marie Curie'nin hayatı","Marie Curie hayatı belgesel türkçe",
 [["Marie Curie hangi ülkede doğdu?",["Fransa","Polonya","Almanya"],1,"Varşova'da doğdu, çalışmalarını Paris'te yaptı."],
  ["Röntgen ışınlarını kim bulmuştur?",["Wilhelm Röntgen","Thomas Edison","Isaac Newton"],0,"Röntgen bu buluşuyla 1901'de ilk Nobel Fizik Ödülü'nü aldı."],
  ["Nobel Ödülleri'nin çoğu hangi ülkede verilir?",["İsveç","İngiltere","Amerika"],0,"Ödüller her yıl 10 Aralık'ta Stockholm'de verilir; barış ödülü Oslo'da takdim edilir."]]);

g("12-27","🐐","Ankara'nın üç ünlü hayvanı",
 ["Ankara kedisi, Ankara keçisi ve Ankara tavşanı dünyada bu şehrin adıyla anılır. Üçünün de ortak özelliği uzun, ipeksi tüyleridir.","Ankara keçisinin tüyünden yapılan ipliğe tiftik denir. Yumuşak ve parlak olduğu için çok değerlidir."],
 1919,"Atatürk Ankara'ya geldi","Mustafa Kemal ve Heyet-i Temsiliye üyeleri Ankara'ya geldi ve halk tarafından coşkuyla karşılandı. Ankara o günden sonra Millî Mücadele'nin merkezi oldu.",
 "Kazaklardaki tüy topaklarını bir tıraş bıçağını hafifçe gezdirerek alabilirsin. Kazak yeni gibi görünür.",
 "Su akar, yolunu bulur.","İşler zamanla kendiliğinden yoluna girer.",
 "Ankara keçisi ve tiftik","Ankara keçisi tiftik belgesel",
 [["Ankara hangi tarihte başkent oldu?",["23 Nisan 1920","13 Ekim 1923","29 Ekim 1923"],1,"Ankara, Cumhuriyet'in ilanından 16 gün önce başkent yapıldı."],
  ["Anıtkabir hangi ilimizdedir?",["İstanbul","Ankara","Samsun"],1,"Atatürk'ün anıt mezarı Ankara'da Anıttepe'dedir."],
  ["Tiftik hangi hayvandan elde edilir?",["Ankara keçisi","Deve","Koyun"],0,"Tiftik, Ankara keçisinin parlak ve yumuşak tüyüdür."]]);

g("12-28","🍿","Patlamış mısır sinemaya kriz yıllarında girdi",
 ["1930'larda Amerika'daki büyük ekonomik krizde insanlar ucuz eğlence arıyordu. Patlamış mısır çok ucuzdu ve sinemaların vazgeçilmezi oldu.","Mısır tanesinin içinde azıcık su vardır. Isınınca bu su buhara dönüşür ve taneyi içinden patlatır."],
 1895,"İlk sinema gösterimi yapıldı","Lumière Kardeşler Paris'te bir kafede bilet karşılığında ilk film gösterimini yaptı. Perdede trenin gelişini gören seyircilerin korkup yerinden kalktığı anlatılır.",
 "Patlamayan mısırlar kurumuş demektir. Mısırı ağzı sıkı kapalı kavanozda saklarsan nemini korur ve hepsi patlar.",
 "Söz gümüşse sükût altındır.","Yerinde susmak, konuşmaktan daha değerli olabilir.",
 "Sinemanın doğuşu","sinemanın doğuşu Lumiere kardeşler belgesel",
 [["Şarlo karakterini canlandıran oyuncu kimdir?",["Charlie Chaplin","Buster Keaton","Laurel"],0,"Charlie Chaplin, sessiz sinemanın en ünlü yıldızıdır."],
  ["Türk sinemasının 'Sultan'ı olarak anılan oyuncu kimdir?",["Türkan Şoray","Fatma Girik","Hülya Koçyiğit"],0,"Türkan Şoray 200'den fazla filmde oynamıştır."],
  ["Hababam Sınıfı'nda Mahmut Hoca'yı kim oynamıştır?",["Kemal Sunal","Münir Özkul","Adile Naşit"],1,"Münir Özkul'un Mahmut Hoca'sı Türk sinemasının unutulmaz karakterlerindendir."]]);

g("12-29","☔","Yağmur damlası gözyaşı şeklinde değildir",
 ["Resimlerde ucu sivri çizilse de küçük yağmur damlaları yuvarlaktır. Büyük damlalar ise düşerken alttan basılır ve hamburger ekmeğine benzer.","Yağmurdan sonra topraktan yükselen o güzel kokunun bir adı da vardır: petrikor."],
 1766,"Yağmurluğun mucidi doğdu","Su geçirmeyen kumaşı bulan İskoç kimyager Charles Macintosh bu tarihte doğdu. İngilizcede yağmurluğa bugün de onun adıyla 'mac' denir.",
 "Islanan ayakkabının içine buruşturulmuş gazete kâğıdı doldur. Kâğıt nemi çeker, ayakkabı şeklini kaybetmez.",
 "Rüzgâr eken fırtına biçer.","Kötülük yapan, sonunda daha büyüğüyle karşılaşır.",
 "Yağmur nasıl oluşur?","yağmur nasıl oluşur su döngüsü",
 [["Türkiye'nin en çok yağış alan ili hangisidir?",["Rize","Konya","Şanlıurfa"],0,"Rize yılın her mevsiminde yağış alır."],
  ["Hava sıcaklığını ölçen alet hangisidir?",["Barometre","Termometre","Pusula"],1,"Barometre basıncı, termometre sıcaklığı ölçer."],
  ["Gökkuşağı ne zaman görülür?",["Yağmur sırasında veya sonrasında güneş açınca","Yalnızca kar yağarken","Gece yarısı"],0,"Güneş ışığı su damlacıklarından geçerken renklerine ayrılır."]]);

g("12-30","🐫","Deve hörgücünde su taşımaz",
 ["Develerin hörgücünde su değil, yağ depolanır. Yiyecek bulamadıklarında bu yağı enerji olarak kullanırlar.","Susuz kalmış bir deve birkaç dakikada yüz litreye yakın su içebilir. Kumdan korunmak için burun deliklerini de kapatabilir."],
 1922,"Sovyetler Birliği kuruldu","Rusya, Ukrayna, Belarus ve Kafkasya cumhuriyetleri birleşerek Sovyetler Birliği'ni kurdu. Bu devlet 69 yıl sonra, 1991'de dağıldı.",
 "Nohut ve kuru fasulyeyi akşamdan bol suya ıslat. Hem çabuk pişer hem de mideyi daha az yorar.",
 "Sabır acıdır, meyvesi tatlıdır.","Sabretmek zordur ama sonu güzel olur.",
 "Çölde yaşam: develer","deve belgesel türkçe çöl",
 [["Dünyanın en büyük sıcak çölü hangisidir?",["Sahra","Gobi","Kalahari"],0,"Sahra Çölü Kuzey Afrika'nın büyük bölümünü kaplar."],
  ["Yüzölçümü en büyük ülke hangisidir?",["Çin","Kanada","Rusya"],2,"Rusya, dünya karalarının yaklaşık sekizde birini kaplar."],
  ["Tarihî İpek Yolu hangi ülkeden başlar?",["Çin","Mısır","İtalya"],0,"İpek Yolu Çin'den başlayıp Anadolu üzerinden Avrupa'ya uzanırdı."]]);

g("12-31","🎆","Yeni yıla ilk giren ülke Kiribati",
 ["Büyük Okyanus'taki ada ülkesi Kiribati, yeni yıla dünyada ilk giren yerdir. Türkiye'den on saatten fazla önce gece yarısını görür.","İspanya'da gece yarısı saat on iki kez çalarken her vuruşta bir üzüm yenir. On iki üzüm, yeni yılın on iki ayına şans getirsin diyedir."],
 1879,"Edison ampulünü halka gösterdi","Thomas Edison, geliştirdiği uzun ömürlü ampulü laboratuvarının çevresini aydınlatarak ilk kez halka gösterdi. Binlerce kişi görmek için trenle geldi.",
 "Evdeki eski ampulleri LED ampulle değiştir. Aynı ışığı çok daha az elektrik harcayarak verir ve yıllarca dayanır.",
 "Geçmişe mazi, yenmişe kuzu derler.","Olup bitene hayıflanmanın faydası yoktur, ileriye bakmak gerekir.",
 "Dünyada yeni yıl gelenekleri","dünyada yılbaşı gelenekleri",
 [["Uzun ömürlü ampulü geliştiren mucit kimdir?",["Thomas Edison","Graham Bell","Nikola Tesla"],0,"Edison ampulün yanında gramofonu da icat etmiştir."],
  ["Şubat ayı kaç yılda bir 29 gün çeker?",["2","4","10"],1,"Dört yılda bir gelen bu yıllara artık yıl denir."],
  ["Bir asır kaç yıldır?",["10","50","100"],2,"Bir asır, yani yüzyıl, 100 yıldır."]]);
