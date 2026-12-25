/* The museum's fittings: frames, sample drawings, house notes and valuations.
   Everything here is a plain list. If you want to change what the museum says or
   which frames it offers, this is the file to edit. */
window.Fittings = {

  /* ---------- the thirteen frames ----------
     a: width divided by height of the frame picture (an upright frame).
     o: clear margin around the frame in its file: left, top, right, bottom.
     i: thickness of the frame on each side, measured inside that margin: left, top, right, bottom.
     keep: how much of the top right corner is never stretched, across and down, because something hangs over it.
     mat: the color of the card behind the drawing.  by: "museum", or "artist" for the ones a child might make.
     The order here is also the order of the small pictures in img/frames_thumb.webp. Keep the two in step. */
  frames: {
    gold:      { name: "Eski Usta",   by: "museum", a: .7396, i: [.176, .1338, .1754, .1334] },
    silver:    { name: "Aile Yadigârı",     by: "museum", a: .7391, o: [.0364, .0327, .0364, .0264], i: [.1752, .1343, .1752, .1333] },
    black:     { name: "Modern",       by: "museum", a: .7507, i: [.0919, .0699, .0919, .0695], mat: "#fbfaf6" },
    white:     { name: "Minimalist",   by: "museum", a: .7386, o: [.0497, .0427, .0497, .0427], i: [.1669, .1252, .1669, .1243], mat: "#ece8e3" },
    oak:       { name: "Açık Meşe",    by: "museum", a: .7475, o: [.0497, .0482, .0497, .0482], i: [.1642, .1207, .1642, .1197], mat: "#ece8dc" },
    ribbon:    { name: "Birincilik",  by: "museum", a: .755, o: [.0461, .0509, .0461, .0473], i: [.1375, .1069, .1375, .1048], keep: [.29, .355], mat: "#e8e2d2",
      /* lying down, this one has a picture of its own, so the rosette stays at the top right. Here a is height divided by width. */
      flat: { src: "img/frame_ribbon_L.webp", a: .717, o: [.0455, .0679, .0455, .063], i: [.104, .1478, .104, .1437], keep: [.218, .47] } },
    craft:     { name: "Makarna",     by: "artist", a: .7582, i: [.1918, .1454, .1889, .1454], mat: "#f4cf47" },
    sticks:    { name: "Dil Çubuğu",  by: "artist", a: .7686, o: [.0558, .0664, .0545, .0655], i: [.1798, .1414, .1798, .1414], mat: "#fbfaf6" },
    crayon:    { name: "Pastel Kutusu",   by: "artist", a: .7523, o: [.1115, .1118, .1115, .1136], i: [.181, .1397, .181, .1362], mat: "#fbfaf6" },
    cardboard: { name: "Karton",    by: "artist", a: .7437, o: [.1079, .1064, .1079, .1027], i: [.1855, .1448, .1855, .146], mat: "#fbfaf6" },
    pipe:      { name: "Şönil", by: "artist", a: .7584, o: [.103, .1073, .1018, .1064], i: [.1784, .1364, .1799, .1364], mat: "#fbfaf6" },
    paper:     { name: "Kâğıt Zincir",  by: "artist", a: .786, o: [.04, .0627, .0339, .0536], i: [.212, .1708, .216, .1687], mat: "#fbfaf6" },
    rainbow:   { name: "Gökkuşağı",      by: "artist", a: .7309, o: [.0473, .0355, .0473, .0355], i: [.1687, .1262, .1687, .1252], mat: "#fbfaf6" }
  },

  /* ---------- what it is made with ----------
     The first word is the button, the second is what the wall label says.
     thing: true means it is an object, so the photo is not straightened like a sheet of paper. */
  media: [
    { name: "Pastel", label: "Yazıcı kâğıdına pastel boya" },
    { name: "Keçeli", label: "Kâğıda keçeli kalem" },
    { name: "Kurşun kalem", label: "Kâğıda kurşun kalem" },
    { name: "Boya", label: "Kâğıda boya" },
    { name: "Parmak boyası", label: "Kâğıda (ve kazağın koluna) parmak boyası" },
    { name: "Suluboya", label: "Suluboya, bol keseden" },
    { name: "Karışık", label: "Karışık teknik: yapıştırıcı, sim, azim" },
    { name: "Kolaj", label: "Kesilmiş kâğıt ve bolca yapıştırıcı" },
    { name: "Kil", label: "Kil, tamamen elde şekillendirilmiş", thing: true },
    { name: "Bloklar", label: "Bloklar, bant ve kararlılık", thing: true },
    { name: "Başka", label: "" }
  ],

  /* ---------- the sample drawings ----------
     Twelve drawings by three artists we made up. Each has a Turkish recording in the audio folder, "secs" seconds long. If you change a text here, its recording has to be made again. */
  samples: [
    { id: "dog-horse", secs: 28, artist: "Mateo", age: 6, title: "Köpek, Belki de At", medium: "Yazıcı kâğıdına pastel boya", ar: 4 / 3, frame: "gold",
      note: "Eser kahvaltıda ilk kez gösterildiğinden beri modelin hangi hayvan olduğu tartışılıyor. Beşinci bacak genellikle hareket olarak yorumlanıyor. Sanatçı açıklama yapmayı reddediyor.",
      said: "Adı Kevin.", appraisal: "Fazladan bir tatlı, pazarlıksız",
      desc: "Pastel boyayla çizilmiş, beş bacaklı, gülümseyen kahverengi bir köpek; sarı bir güneşin altında, karalanmış yeşil çimenlerin üzerinde duruyor." },
    { id: "family", secs: 29, artist: "Juno", age: 4, title: "Ailem (Uzun Olan Babam)", medium: "Kâğıda keçeli kalem", ar: 4 / 3, frame: "crayon",
      note: "Sanatçının imzası haline gelen üslupta bir grup portresi: Zamandan kazanmak için kollar doğrudan kafadan çıkıyor. Kedi en son eklendi ve ailenin gözdesi olduğuna inanılıyor.",
      said: "Patron kedi.", appraisal: "Paha biçilemez. Bir kurabiyeye sigortalı.",
      desc: "Keçeli kalemle çizilmiş, kolları yuvarlak kafalarından çıkan dört gülümseyen insan; biri diğerlerinden çok daha uzun. Yanlarında küçük turuncu bir kedi var." },
    { id: "everything", secs: 23, artist: "Wren", age: 2, title: "İsimsiz (Her Şey)", medium: "Kâğıda, masaya ve bir duvara pastel boya", ar: 4 / 3, frame: "rainbow",
      note: "Sanatçının erken dönem eseri ve en iddialısı. Ne çizdiği sorulduğunda Wren bütün odayı gösterdi. Müze bunu olduğu gibi kabul ediyor.",
      said: "Daha.", appraisal: "İki uyku masalı, son fiyat",
      desc: "Sayfanın büyük bölümünü kaplayan kırmızı, mavi, yeşil ve mor pastel halkalar ve karalamalar." },
    { id: "mom", secs: 25, artist: "Juno", age: 4, title: "Annemin Kahveden Önceki Portresi", medium: "Kâğıda keçeli kalem", ar: 3 / 4, frame: "oak",
      note: "Canlı modelden, hiçbir şeyi saklamayan bir portre. Model, saçının normalde böyle olmadığının belirtilmesini istedi. Müze belirtiyor.",
      said: "Hayır, hep böyle.", appraisal: "Satılık değil. Modele de sormayın.",
      desc: "Keçeli kalemle bir kadın portresi: kocaman açılmış gözler, pembe yanaklar ve her yöne dağılmış bol miktarda kahverengi saç." },
    { id: "trex", secs: 20, artist: "Mateo", age: 6, title: "Yanardağ Yiyen T. Rex", medium: "Kuru boya ve pastel", ar: 4 / 3, frame: "cardboard",
      note: "Sanatçının uzun soluklu dinozor serisinden. Jeologlar bu sahneyi pek olası bulmuyor. Sanatçı da jeologları sıkıcı buluyor.",
      said: "Acıymış.", appraisal: "Üç çıkartma ve bir çak",
      desc: "Kuru boyayla çizilmiş, patlayan bir yanardağın tepesini ısıran yeşil bir T. rex." },
    { id: "angry-sun", secs: 23, artist: "Wren", age: 3, title: "Güneş (Kızgın)", medium: "Kâğıda (ve kazağın koluna) parmak boyası", ar: 3 / 4, frame: "black",
      note: "Kelimenin tam anlamıyla elle yapıldı. Güneşin neden böyle olduğu bilinmiyor. O gün yağmur yağıyordu, bununla ilgisi olabilir.",
      said: "Uykusu gelmiş.", appraisal: "Bir televizyon, kumandası dahil",
      desc: "Kalın sarı parmak boyasıyla yapılmış, kaşları çatık, etrafı tombul ışınlarla çevrili bir güneş." },
    { id: "rainbow-house", secs: 24, artist: "Juno", age: 4, title: "Çok Büyük Bir Çiçeği Olan Ev", medium: "Kâğıda keçeli kalem", ar: 4 / 3, frame: "paper",
      note: "Çiçeğin boyu evi geçiyor; sanatçı bu kararının arkasında. Gökkuşağı on saniyeden kısa sürede tamamlandı ve müze rekoru kırdı.",
      said: "Çiçekler yapabilir.", appraisal: "Bir sırtta taşıma, hemen kullanılabilir",
      desc: "Keçeli kalemle çizilmiş, gökkuşağının altında kırmızı çatılı küçük mavi bir ev ve yanında evden uzun pembe bir çiçek." },
    { id: "rocket", secs: 26, artist: "Mateo", age: 6, title: "Peynir Almak İçin Ay’a Giden Roket", medium: "Kâğıda keçeli kalem", ar: 3 / 4, frame: "ribbon",
      note: "Bilimsel iyimserlik ürünü bir eser. Görevin amacı başlıkta açıkça belirtiliyor ve Ay da iş birliği yapıyor gibi görünüyor.",
      said: "Krakerleri zaten var.", appraisal: "Yarım sandviç, kenarları kesilmiş",
      desc: "Keçeli kalemle çizilmiş kırmızı mavi bir roket; yıldızların ve halkalı bir gezegenin yanından, delik deşik kocaman sarı bir aya doğru uçuyor." },
    { id: "cat-potato", secs: 22, artist: "Juno", age: 4, title: "Aynı Zamanda Patates Olan Kedi", medium: "Yazıcı kâğıdına pastel boya", ar: 4 / 3, frame: "pipe",
      note: "Sanatçı, bir şeyin yalnızca tek bir şey olması gerektiği fikrini reddediyor. Bıyıklar cömertçe ve simetri gözetilmeden eklendi.",
      said: "İkisi de.", appraisal: "Yedi dakika fazladan ekran süresi",
      desc: "Pastel boyayla çizilmiş, kuyruğu çizgili, gövdesi patates biçiminde turuncu bir kedi." },
    { id: "handprints", secs: 18, artist: "Wren", age: 3, title: "El İzleri, Çoğu Benim", medium: "Kâğıda guaj boya", ar: 4 / 3, frame: "sticks",
      note: "Ortak bir çalışma, ama ortaklara danışılmadı. Daha sonra köpeğin üzerinde birkaç iz daha bulundu.",
      said: "Köpek yardım etti.", appraisal: "Paha biçilemez, üstelik hâlâ biraz ıslak",
      desc: "Kırmızı, mavi, sarı ve yeşil boyayla üst üste binmiş on el izi." },
    { id: "monster", secs: 25, artist: "Mateo", age: 6, title: "On İki Gözlü Dost Canavar", medium: "Yazıcı kâğıdına pastel boya", ar: 3 / 4, frame: "craft",
      note: "Göz sayısı sanatçı tarafından iki kez, yüksek sesle doğrulandı. Canavar dost canlısı. Bu konu tartışmaya kapalı.",
      said: "Saklambaçta hep o kazanıyor.", appraisal: "İyi atıştırmalıklardan koca bir paket",
      desc: "Pastel boyayla çizilmiş, on iki gözlü, iki boynuzlu, seyrek dişleriyle sırıtan tüylü mor bir canavar; bir elini sallıyor." },
    { id: "fish-meeting", secs: 23, artist: "Juno", age: 5, title: "Toplantı Yapan Balıklar", medium: "Suluboya, bol keseden", ar: 4 / 3, frame: "silver",
      note: "Beş balık acil bir konu için toplanmış. Gündem bilinmiyor. Eser koleksiyona girdiğinde kâğıt hâlâ nemliydi.",
      said: "Özel konu.", appraisal: "On bir dakika geç yatmak",
      desc: "Suluboyayla yapılmış turuncu, sarı, mor, mavi ve yeşil beş balık; kabarcıkların ve yosunların arasında hepsi ortaya bakıyor." }
  ],

  /* ---------- the drawing to borrow ----------
     For visitors with nothing at hand: a photo to try the desk with (img/borrow.jpg), and what its artist told us. */
  borrow: { artist: "Hugo", age: 5, title: "Dinozor ve En Yakın Arkadaşı Ağaç", medium: "Yazıcı kâğıdına pastel boya",
    said: "Ağacın daha haberi yok.",
    desc: "Pastel boyayla çizilmiş, dişlerini göstererek gülümseyen mor bir dinozor; sarı bir güneşin altında, yüksek bir ağacın yanında, yeşil çimenlerde duruyor." },

  /* ---------- house notes ----------
     Written on the label when nobody has typed one. {a} becomes the artist's name, and {a}’s the name with its Turkish ending (Ece’nin).
     wall: notes that only make sense for something flat.  thing: notes for clay, blocks and other objects. */
  notes: {
    any: [
      "Sanatçıya eserin bitip bitmediği soruldu, bitti dedi. Müze itiraz etmek için bir neden bulamadı.",
      "Birkaç müze bu eseri ödünç almak istedi. Kendilerine nazikçe hayır dendi.",
      "Uzmanlara danışıldı. {a} başka resim yapmış mı diye sordular.",
      "Bu eser bir zamanlar kalabalık bir mutfakta, hiçbir güvenlik önlemi olmadan yaşıyordu. Müze o günden sonra bir kedi işe aldı.",
      "Bekçiden bu esere göz kulak olması istendi. Bir gözünü açık tutmayı kabul etti.",
      "Lütfen buraya fazladan zaman ayırın. Ziyaretçilerin çoğu dönüp bir daha bakıyor.",
      "Müzede bunun bir benzeri yok. Başka hiçbir yerde de yok.",
      "Müdür bu eserin önünde bir süre durdu, sonra da bir toplantısını iptal etti.",
      "Bu eserin önündeki kordon yetişkinler için.",
      "Sanatçı hızlı çalıştı ve dönüp arkasına bakmadı. Müze birkaç kez dönüp baktı.",
      "Müzede gözde eser seçmek kesinlikle yasak. Bu kural gözden geçiriliyor.",
      "Birçok yetişkin bu eseri birbirine açıkladı. Doğrusunu {a} biliyor.",
      "Müzeye “bu senin için” denerek verildi. Müze hâlâ kendine gelemedi.",
      "Işıklar dört kez ayarlandı. İlkinde de iyiydi. Personel biraz daha kalmak istedi.",
      "Hediyelik eşya dükkânı bir kopyasını yapmayı denedi. Bu konunun açılmamasını rica ediyorlar.",
      "Müze aynısından bir tane daha istedi. {a} öyle bir şey olmadığını açıkladı.",
      "Eser geldiğinde bütün personel görmeye çıktı. Onları kimse çağırmamıştı.",
      "Bu eserin ziyaretçi defteri doldu. Bir sayfada yalnızca “bir daha” yazıyor.",
      "{a} buradaki her kararı tek başına verdi ve hepsinin arkasında duruyor.",
      "Buradaki eserlerin çoğu bir mevsim sergilenir. Buna dört mevsim ayrıldı."
    ],
    wall: [
      "Göz hizasına asıldı. Kimin göz hizası olduğu hâlâ tartışılıyor.",
      "Kısa ve tek taraflı bir pazarlığın ardından bir buzdolabı kapısından alındı. Mıknatıs dahil değildi.",
      "Yanında duvarda bir yer boş bırakıldı. Belki {a} yine havasında olur.",
      "Bu eserin arkasındaki duvar, ona yakışana kadar iki kez boyandı."
    ],
    thing: [
      "Kediden üzerine oturmaması rica edildi. Düşünüyor.",
      "En güzel tarafından sergileniyor. {a} her tarafının en güzel tarafı olduğunu söylüyor.",
      "Ne kadar isteseniz de lütfen elinize almayın. Müze de almak istiyor.",
      "Müze eseri ölçtü, tarttı ve kediden etrafında bir tur atmasını istedi.",
      "İnşaat mühendisleri görmeye geldi. Not ala ala, sessizce ayrıldılar."
    ]
  },

  /* ---------- valuations ---------- */
  values: [
    "İki uyku masalı, son fiyat", "Paha biçilemez. Bir kurabiyeye sigortalı.", "Üç çıkartma ve bir çak",
    "Fazladan bir tatlı, pazarlıksız", "Bir televizyon, kumandası dahil", "Yarım sandviç, kenarları kesilmiş",
    "Bir sırtta taşıma, hemen kullanılabilir", "On bir dakika geç yatmak", "İyi atıştırmalıklardan koca bir paket",
    "Buzdolabından daha pahalı", "Bir müze, az kullanılmış", "Yedi dinozor, ya da en iyi teklif",
    "Kanepenin arasındaki bütün para", "Yüksek sesle söylenemeyecek kadar büyük bir sayı"
  ]
};
