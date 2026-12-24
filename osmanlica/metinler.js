// Her satır: osmanlıca | okunuş | bugünkü Türkçe. Osmanlıca ve okunuş kelime sayıları eşittir (dokun-gör için).
const METINLER = [
{id:"ilk",ad:"İlk cümleler",sv:1,kaynak:"Bu modül için yazıldı.",g:{},s:`
بن كتاب اوقویورم | Ben kitap okuyorum
بابام بوگون گلدی | Babam bugün geldi
باغچه‌ده بر گل وار | Bahçede bir gül var
هوا پك گوزل | Hava pek güzel
آننه‌م بڭا مكتوب یازدی | Annem bana mektup yazdı
آقشام اوه گیتدك | Akşam eve gittik
بو كتاب سنڭ دكل | Bu kitap senin değil
چوجوقلر صو ایچدی | Çocuklar su içti
یارین مكتبه گیده‌جگم | Yarın mektebe gideceğim | Yarın okula gideceğim
اسكی اوڭ قاپوسی قاپالی ایدی | Eski evin kapısı kapalı idi`},
{id:"atasozu",ad:"Atasözleri",sv:1,kaynak:"Anonim; imlası bu modül için düzenlendi.",g:{"sükût":"susma"},s:`
طاملایه طاملایه گول اولور | Damlaya damlaya göl olur
صاقلا صمانی گلیر زمانی | Sakla samanı gelir zamanı
آغاج یاش ایكن اگیلیر | Ağaç yaş iken eğilir
بر الڭ نه‌سی وار ایكی الڭ سسی وار | Bir elin nesi var iki elin sesi var
دوست قاره گونده بللی اولور | Dost kara günde belli olur
سوز گموش ایسه سكوت آلتوندر | Söz gümüş ise sükût altındır
عجله ایشه شیطان قاریشیر | Acele işe şeytan karışır
یالڭز طاش دیوار اولماز | Yalnız taş duvar olmaz
بیڭ بیلسه‌ڭ ده بر بیلنه طانیش | Bin bilsen de bir bilene danış`},
{id:"kazan",ad:"Nasreddin Hoca ve kazan",sv:1,kaynak:"Anonim fıkra; bu modül için yeniden yazıldı.",g:{"memnun":"hoşnut"},s:`
خواجه قومشوسندن بر قزان ایسته‌مش | Hoca komşusundan bir kazan istemiş
ایشی بیتنجه ایچنه كوچوك بر تنجره قویوب گری ویرمش | İşi bitince içine küçük bir tencere koyup geri vermiş
قومشوسی بو ندر دییه صورمش | Komşusu bu nedir diye sormuş
خواجه قزانڭز طوغوردی دیمش | Hoca kazanınız doğurdu demiş
قومشو پك ممنون اولمش | Komşu pek memnun olmuş
بر زمان صوڭره خواجه قزانی ینه ایسته‌مش فقط گری ویرمه‌مش | Bir zaman sonra Hoca kazanı yine istemiş fakat geri vermemiş
قومشوسی گلوب صورنجه خواجه باشڭز صاغ اولسون قزان اولدی دیمش | Komşusu gelip sorunca Hoca başınız sağ olsun kazan öldü demiş
هیچ قزان اولور می دیینجه ده | Hiç kazan ölür mü deyince de
طوغوردیغنه اینانیرسڭ ده اولدیگنه نیچون اینانمازسڭ دیمش | Doğurduğuna inanırsın da öldüğüne niçin inanmazsın demiş`},
{id:"nutuk",ad:"Nutuk'un açılışı",sv:2,kaynak:"Mustafa Kemal, Nutuk (1927). Metin: UD Ottoman Turkish-BOUN derlemi. Seçme cümleler, yer yer kısaltıldı; açık dizgi hataları düzeltildi, گ/ڭ ayrımı eklendi.",g:{"zedelenmiş":"zarar görmüş","şerâiti":"şartları","mütârekenâme":"ateşkes belgesi","sevk":"sürme","firâr":"kaçma","ahkâmına":"hükümlerine","riâyete":"uymaya","ecnebî":"yabancı","zâbit":"subay","husûsî":"özel","esliha":"silahlar","cebhânesi":"cephanesi"},s:`
۱۳۳۵ سنه‌سی مایسنڭ ۱۹ نجی گونی صامسونه چیقدم | 1335 senesi Mayısının 19 uncu günü Samsun'a çıktım | 1919 yılı Mayıs'ının 19'uncu günü Samsun'a çıktım.
وضعیت و منظرۀ عمومیه | Vaziyet ve manzara-i umûmiyye | Genel durum ve görünüş:
عثمانلی اردوسی هر طرفده زده‌لنمش | Osmanlı ordusu her tarafta zedelenmiş | Osmanlı ordusu her yerde yıpranmış,
شرائطی آغیر بر متاركه‌نامه امضالانمش | şerâiti ağır bir mütârekenâme imzalanmış | şartları ağır bir ateşkes imzalanmış.
بویوك حربڭ اوزون سنه‌لری ظرفنده ملت یورغون و فقیر بر حالده | Büyük harbin uzun seneleri zarfında millet yorgun ve fakir bir hâlde | Büyük savaşın uzun yılları içinde millet yorgun ve yoksul durumda.
ملت و مملكتی حرب عمومی‌یه سوق ایدنلر | Millet ve memleketi Harb-i Umûmî'ye sevk edenler | Milleti ve ülkeyi Dünya Savaşı'na sürükleyenler,
كندی حیاتلری اندیشه‌سنه دوشه‌رك مملكتدن فرار ایتمشلر | kendi hayatları endîşesine düşerek memleketten firâr etmişler | kendi hayatlarının kaygısına düşerek ülkeden kaçmışlar.
اردونڭ الندن اسلحه و جبخانه‌سی آلنمش و آلنمقده | Ordunun elinden esliha ve cebhânesi alınmış ve alınmakta | Ordunun elinden silahları ve cephanesi alınmış, alınıyor.
ائتلاف دولتلری متاركه احكامنه رعایته لزوم گورمیورلر | İtilâf Devletleri mütâreke ahkâmına riâyete lüzûm görmüyorlar | İtilaf Devletleri ateşkes hükümlerine uymaya gerek görmüyorlar.
هر طرفده اجنبی ضابط و مأمورلری و خصوصی آدملری فعالیتده | Her tarafta ecnebî zâbit ve memurları ve husûsî adamları faâliyette | Her yerde yabancı subay ve memurlar ile özel adamları çalışıyor.`},
{id:"hitabe",ad:"Gençliğe Hitabe",sv:2,kaynak:"Mustafa Kemal, Nutuk'un sonu (1927). Metin: UD Ottoman Turkish-BOUN derlemi. Bazı cümleler atlandı; dizgi hataları düzeltildi.",g:{"ilelebed":"sonsuza dek","muhâfaza":"koruma","müdâfaa":"savunma","dâhilî":"iç","hâricî":"dış","bedhâhların":"kötülüğünü isteyenlerin","şerâit":"şartlar","tezâhür":"belirme","mâhiyette":"nitelikte","fakr":"yoksulluk","zarûret":"sıkıntı","bîtâb":"bitkin","ahvâl":"hâller","kudret":"güç"},s:`
ای تورك گنجلگی | Ey Türk gençliği
برنجی وظیفه‌ڭ تورك استقلالنی تورك جمهوریتنی الی‌الابد محافظه و مدافعه ایتمكدر | Birinci vazîfen Türk istiklâlini Türk cumhûriyyetini ilelebed muhâfaza ve müdâfaa etmektir | Birinci görevin Türk bağımsızlığını, Türk cumhuriyetini sonsuza dek korumak ve savunmaktır.
موجودیتڭڭ و استقبالڭڭ یگانه تملی بودر | Mevcûdiyyetinin ve istikbâlinin yegâne temeli budur | Varlığının ve geleceğinin tek temeli budur.
بو تمل سنڭ اڭ قیمتلی خزینه‌ڭدر | Bu temel senin en kıymetli hazînendir
استقبالده دخی سنی بو خزینه‌دن محروم ایتمك ایسته‌یه‌جك داخلی و خارجی بدخواهلرڭ اوله‌جقدر | İstikbâlde dahi seni bu hazîneden mahrûm etmek isteyecek dâhilî ve hâricî bedhâhların olacaktır | Gelecekte de seni bu hazineden yoksun bırakmak isteyecek iç ve dış düşmanların olacaktır.
بو امكان و شرائط چوق نامساعد بر ماهیتده تظاهر ایده‌بیلیر | Bu imkân ve şerâit çok nâmüsâid bir mâhiyette tezâhür edebilir | Bu imkân ve şartlar çok elverişsiz bir nitelikte belirebilir.
ملت فقر و ضرورت ایچنده خراب و بیتاب دوشمش اوله‌بیلیر | Millet fakr u zarûret içinde harâb ve bîtâb düşmüş olabilir | Millet yoksulluk ve sıkıntı içinde perişan ve bitkin düşmüş olabilir.
ای تورك استقبالنڭ اولادی | Ey Türk istikbâlinin evlâdı | Ey Türk geleceğinin evladı!
ایشته بو احوال و شرائط ایچنده دخی وظیفه‌ڭ | İşte bu ahvâl ve şerâit içinde dahi vazîfen | İşte bu durum ve şartlar içinde bile görevin,
تورك استقلال و جمهوریتنی قورتارمقدر | Türk istiklâl ve cumhûriyyetini kurtarmaktır
محتاج اولدیغڭ قدرت طمرلرڭده‌كی اصیل قانده موجوددر | Muhtâc olduğun kudret damarlarındaki asîl kanda mevcûddur | Gereksindiğin güç, damarlarındaki asil kanda vardır!`},
{id:"marş",ad:"İstiklâl Marşı, ilk iki kıta",sv:2,kaynak:"Mehmed Âkif (1921). Eski harfli yazım bu modülde dönemin imlasına göre dizildi.",g:{"şafaklarda":"tan kızıllığında","al":"kırmızı","hilâl":"yeni ay; bayraktaki ay","celâl":"öfke, azamet","Hakk'a":"Allah'a"},s:`
قورقما سونمز بو شفقلرده یوزن آل سنجاق | Korkma sönmez bu şafaklarda yüzen al sancak
سونمه‌دن یوردمڭ اوستنده توتن اڭ صوڭ اوجاق | Sönmeden yurdumun üstünde tüten en son ocak
او بنم ملتمڭ ییلدیزیدر پارلایه‌جق | O benim milletimin yıldızıdır parlayacak
او بنمدر او بنم ملتمڭدر آنجق | O benimdir o benim milletimindir ancak
چاتمه قربان اولایم چهره‌ڭی ای نازلی هلال | Çatma kurbân olayım çehreni ey nazlı hilâl
قهرمان عرقمه بر گول نه بو شدت بو جلال | Kahraman ırkıma bir gül ne bu şiddet bu celâl
سڭا اولماز دوكولن قانلریمز صوڭره حلال | Sana olmaz dökülen kanlarımız sonra helâl
حقیدر حقه طاپان ملتمڭ استقلال | Hakkıdır Hakk'a tapan milletimin istiklâl`},
{id:"hasim",ad:"Müslüman Saati'nden",sv:3,kaynak:"Ahmet Haşim, \"Müslüman Saati\" (deneme). Metin: UD Ottoman Turkish-BOUN derlemi. Seçme cümleler; dizgi hataları düzeltildi.",g:{"istîlâların":"istilaların","bizzât":"kendisi","fecrin":"tan ağarmasının","tecellîlerindendir":"görünüşlerindendir","ziyâ":"ışık","ma'bedler":"ibadet yerleri","heyhât":"ne yazık","kasdımız":"demek istediğimiz","gâib":"kayıp"},s:`
استانبولی یڭیلشدیرن و یرلیسنی شاشیرتان استیلالرڭ اڭ گیزلیسی | İstanbul'u yenileştiren ve yerlisini şaşırtan istîlâların en gizlisi | İstanbul'u yenileştiren, yerlisini şaşırtan istilaların en gizlisi
و اڭ تأثیرلیسی یبانجی ساعتلرڭ حیاتمزه گیریشی اولدی | ve en te'sîrlisi yabancı saatlerin hayâtımıza girişi oldu
ساعتدن قصدیمز زمانی اولچن آلت دكل فقط بالذات زماندر | Saatten kasdımız zamânı ölçen âlet değil fakat bizzât zamândır | Saat derken zamanı ölçen aleti değil, zamanın kendisini kastediyoruz.
مسلمان یوزی قوش سسلری و چیچك قوقولری گبی | Müslüman yüzü kuş sesleri ve çiçek kokuları gibi
فجرڭ اڭ گوزل تجلیلرندندر | fecrin en güzel tecellîlerindendir | sabahın en güzel görünüşlerindendir.
بوتون معبدلر ایچنده گونشدن ایلك ضیا آلان جامعدر | Bütün ma'bedler içinde güneşten ilk ziyâ alan câmi'dir | Bütün tapınaklar içinde güneşten ilk ışığı alan camidir.
باقیر اوقلی مناره‌لر گونشی اڭ اول گورمك ایچون هوالرده یوكسلیر | Bakır oklu minâreler güneşi en evvel görmek için havâlarda yükselir | Bakır oklu minareler güneşi en önce görmek için havalarda yükselir.
شیمدی هیهات اسكی ساعتله برابر آقشام ده فجر ده بیتدی | Şimdi heyhât eski saatle berâber akşam da fecir de bitti | Şimdi ne yazık ki eski saatle birlikte akşam da sabah da bitti.
آرتق گچ اویانیورز | Artık geç uyanıyoruz
چولده یولنی شاشیرانلر گبی بز شیمدی زمان ایچنده غائب اولمش كیمسه‌لرز | Çölde yolunu şaşıranlar gibi biz şimdi zaman içinde gâib olmuş kimseleriz | Çölde yolunu şaşıranlar gibi, şimdi zaman içinde kaybolmuş kimseleriz.`},
{id:"kanun",ad:"Kanûn-ı Esâsî, ilk maddeler",sv:3,kaynak:"1876 Anayasası, m. 1, 2, 3, 8. Metin: T. Grallert'in açık TEI yayını (GitHub, kanun-i-esasi); dizgi hataları düzeltildi.",g:{"memâlik":"ülkeler","kıtaât-ı":"parçalar, topraklar","hâzırayı":"mevcut (olan)ı","eyâlât-ı":"eyaletler","mümtâzeyi":"ayrıcalıklı (olan)ı","muhtevî":"içeren","yek-vücûd":"tek beden","tefrîk":"ayırma","pây-ı":"ayak","mezkûrun":"anılanın","bilâd-ı":"şehirler","gûne":"türlü","mu'âfiyyeti":"bağışıklığı","seniyye-i":"yüce","kübrâ-yı":"en büyük","hâ'iz":"taşıyan","sülâle-i":"soy","vechile":"üzere","ekber":"en büyük","tâbi'iyyetinde":"uyrukluğunda","efrâdın":"fertlerin","bilâ":"-sız","ta'bîr":"adlandırma"},s:`
دولت عثمانیه ممالك و قطعات حاضره‌یی و ایالات ممتازه‌یی محتوی | Devlet-i Osmâniyye memâlik ve kıtaât-ı hâzırayı ve eyâlât-ı mümtâzeyi muhtevî | Osmanlı Devleti mevcut ülke ve toprakları ve ayrıcalıklı eyaletleri kapsayan
و یكوجود اولمغله هیچ بر زمانده هیچ بر سببله تفریق قبول ایتمز | ve yek-vücûd olmağla hiç bir zamânda hiç bir sebeble tefrîk kabûl etmez | bir bütün olduğundan hiçbir zaman, hiçbir nedenle bölünme kabul etmez.
دولت عثمانیه‌نڭ پای تختی استانبول شهریدر | Devlet-i Osmâniyye'nin pây-ı tahtı İstanbul şehridir | Osmanlı Devleti'nin başkenti İstanbul'dur
و شهر مذكورڭ سائر بلاد عثمانیه‌دن آیرو اوله‌رق بر گونه امتیاز و معافیتی یوقدر | ve şehr-i mezkûrun sâir bilâd-ı Osmâniyye'den ayrı olarak bir gûne imtiyâz ve mu'âfiyyeti yoktur | ve anılan şehrin öteki Osmanlı şehirlerinden ayrı bir ayrıcalığı ve bağışıklığı yoktur.
سلطنت سنیۀ عثمانیه خلافت كبرای اسلامیه‌یی حائز اوله‌رق | Saltanat-ı seniyye-i Osmâniyye hilâfet-i kübrâ-yı İslâmiyye'yi hâ'iz olarak | Yüce Osmanlı saltanatı büyük İslam halifeliğini taşıyarak
سلالۀ آل عثماندن اصول قدیمه‌سی وجهله اكبر اولاده عائددر | sülâle-i Âl-i Osmân'dan usûl-i kadîmesi vechile ekber evlâda âiddir | eski usul gereği Osmanlı hanedanının en büyük evladına aittir.
دولت عثمانیه تابعیتنده بولنان افرادڭ جمله‌سنه | Devlet-i Osmâniyye tâbi'iyyetinde bulunan efrâdın cümlesine | Osmanlı uyruğundaki bireylerin tümüne,
هر قنغی دین و مذهبدن اولور ایسه اولسون بلا استثنا عثمانلی تعبیر اولنور | her kangı dîn ve mezhebden olur ise olsun bilâ istisnâ Osmanlı ta'bîr olunur | hangi din ve mezhepten olursa olsun ayrımsız Osmanlı denir.`},
{id:"divan",ad:"Divan ve tekke şiirinden",sv:3,kaynak:"Yunus Emre, Muhibbî (Kanunî), Fuzûlî, Bâkî, Şeyh Galib. Yaygın bilinen okunuşlar esas alındı; nüshalarda küçük farklar bulunur.",g:{"mu'teber":"itibarlı","nesne":"şey","devlet":"(1. mısra) iktidar; (2.) mutluluk","cefâdan":"eziyetten","felekler":"gökler","şem'i":"mumu","âvâzeyi":"sesi, ünü","sadâ":"ses","zâtına":"kendine","kim":"ki","zübde-i":"özü","merdüm-i":"göz bebeği","dîde-i":"göz","ekvân":"varlıklar","nice":"nasıl"},s:`
علم علم بیلمكدر علم كندین بیلمكدر | İlim ilim bilmektir ilim kendin bilmektir | Yunus Emre: İlim, asıl kendini bilmektir;
سن كندینی بیلمزسین یا نیجه اوقومقدر | sen kendini bilmezsin ya nice okumaktır | kendini bilmiyorsan bu nasıl okumaktır?
خلق ایچنده معتبر بر نسنه یوق دولت گبی | Halk içinde mu'teber bir nesne yok devlet gibi | Muhibbî (Kanunî): Halk arasında iktidar kadar itibarlı bir şey yok;
اولمایه دولت جهانده بر نفس صحت گبی | olmaya devlet cihânda bir nefes sıhhat gibi | oysa dünyada bir nefeslik sağlık gibi mutluluk olmaz.
بنی جاندن اوصاندردی جفادن یار اوصانماز می | Beni cândan usandırdı cefâdan yâr usanmaz mı | Fuzûlî: Sevgili beni canımdan bezdirdi, eziyet etmekten bıkmaz mı?
فلكلر یاندی آهمدن مرادم شمعی یانماز می | felekler yandı âhımdan murâdım şem'i yanmaz mı | Âhımla gökler tutuştu, dileğimin mumu hâlâ yanmaz mı?
آوازه‌یی بو عالمه داود گبی صال | Âvâzeyi bu âleme Dâvûd gibi sal | Bâkî: Sesini bu dünyaya Hz. Davud gibi yay;
باقی قالان بو قبه‌ده بر خوش صدا ایمش | bâkî kalan bu kubbede bir hoş sadâ imiş | bu gök kubbede kalıcı olan, hoş bir sesmiş.
خوشجه باق ذاتڭه كیم زبدۀ عالمسین سن | Hoşça bak zâtına kim zübde-i âlemsin sen | Şeyh Galib: Kendine hoş bak, çünkü sen âlemin özüsün;
مردم دیدۀ اكوان اولان آدمسین سن | merdüm-i dîde-i ekvân olan âdemsin sen | varlıkların göz bebeği olan insansın.`},
{id:"arzuhal",ad:"Arzuhal örneği",sv:3,kaynak:"Kurgudur: gerçek arzuhal kalıplarıyla bu modül için yazıldı, bir arşiv belgesi değildir.",g:{"ma'rûz-ı":"arzı, sunuşu","çâker-i":"kul","kemîneleridir":"en aşağılarıdır (tevazu)","nefer":"kişi","iyâlim":"bakmakla yükümlü olduklarım","dûçâr":"uğramış","bâbında":"hususunda","men":"o kimse ki","lehü":"onun","bende":"kul (imza)"},s:`
معروض چاكر كمینه‌لریدر كه | Ma'rûz-ı çâker-i kemîneleridir ki | Naçiz kulunuzun arzıdır ki:
قوللری استانبول اهالیسندن اولوب طقوز نفر عیالم واردر | kulları İstanbul ahâlîsinden olup dokuz nefer iyâlim vardır | Ben İstanbul halkındanım, bakmakla yükümlü olduğum dokuz kişi var.
بو سنه فقر و ضرورته دوچار اولدم | Bu sene fakr u zarûrete dûçâr oldum | Bu yıl yoksulluğa ve darlığa düştüm.
مناسب بر خدمته تعیینم خصوصنه مساعده بیورلمق بابنده | Münâsib bir hizmete ta'yînim husûsuna müsâade buyurulmak bâbında | Uygun bir işe atanmama izin verilmesi konusunda
امر و فرمان حضرت من له الامرڭدر | emr ü fermân hazret-i men lehü 'l-emrindir | emir ve ferman, emir sahibi olan zatındır.
فی ۱۵ مارت سنه ۳۲۵ | Fî 15 Mart sene 325 | 15 Mart [1]325 (28 Mart 1909)
بنده محمد | Bende Mehmed | Kulunuz Mehmed`},
];
