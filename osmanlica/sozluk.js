// Kelime hazinesi. Satır: osmanlıca=latin=anlam=köken(T/A/F/B)   # başlık = konu
// گ (g) ve ڭ (nazal n) öğretim için ayrıldı; "matbu" görünümde ikisi de ك olur.
const SOZLUK_HAM = `
# İnsan ve aile
آنا=ana=anne=T
آننه=anne=anne=T
بابا=baba=baba=T
قرداش=kardeş=kardeş=T
قیز=kız=kız=T
اوغل=oğul=erkek evlat=T
چوجوق=çocuk=çocuk=T
قادین=kadın=kadın=T
آدم=adam=adam, insan=A
اركك=erkek=erkek=T
انسان=insan=insan=A
خلق=halk=halk=A
دوست=dost=dost=F
دشمن=düşman=düşman=F
قومشو=komşu=komşu=T
آرقداش=arkadaş=arkadaş=T
خسته=hasta=hasta=F
اختیار=ihtiyar=yaşlı; seçme=A
# Tabiat
صو=su=su=T
آتش=ateş=ateş=F
طوپراق=toprak=toprak=T
هوا=hava=hava=A
یر=yer=yer=T
گوك=gök=gökyüzü=T
گونش=güneş=güneş=T
آی=ay=ay=T
ییلدیز=yıldız=yıldız=T
دڭز=deniz=deniz=T
طاغ=dağ=dağ=T
طاش=taş=taş=T
آغاج=ağaç=ağaç=T
چیچك=çiçek=çiçek=T
یاغمور=yağmur=yağmur=T
قار=kar=kar=T
روزگار=rüzgâr=rüzgâr; zaman=F
اورمان=orman=orman=T
گل=gül=gül=F
یول=yol=yol=T
باغچه=bahçe=bahçe=F
قوش=kuş=kuş=T
آت=at=at=T
بالیق=balık=balık=T
آرسلان=arslan=aslan=T
كوپك=köpek=köpek=T
كدی=kedi=kedi=T
# Ev ve yiyecek
او=ev=ev=T
قاپو=kapı=kapı=T
پنجره=pencere=pencere=F
اوطه=oda=oda=T
ماصه=masa=masa=B
كتاب=kitap=kitap=A
قلم=kalem=kalem=A
دفتر=defter=defter=A
كاغد=kâğıt=kâğıt=F
مكتوب=mektup=mektup; yazılmış=A
ساعت=saat=saat=A
آینه=ayna=ayna=F
آناختار=anahtar=anahtar=B
اكمك=ekmek=ekmek; ekmek (fiil)=T
سوت=süt=süt=T
ات=et=et=T
طوز=tuz=tuz=T
شكر=şeker=şeker=F
قهوه=kahve=kahve=A
چای=çay=çay=F
یومورطه=yumurta=yumurta=T
پینیر=peynir=peynir=F
الما=elma=elma=T
اوزوم=üzüm=üzüm=T
دیوار=duvar=duvar=F
# Vücut
باش=baş=baş=T
گوز=göz=göz=T
قولاق=kulak=kulak=T
آغز=ağız=ağız=T
ال=el=el=T
آیاق=ayak=ayak=T
صاچ=saç=saç=T
یوز=yüz=yüz; 100=T
دیل=dil=dil=T
قان=kan=kan=T
بورون=burun=burun=T
دیش=diş=diş=T
پارمق=parmak=parmak=T
یورك=yürek=yürek=T
قلب=kalp=kalp=A
# Zaman
گون=gün=gün=T
گیجه=gece=gece=T
گوندوز=gündüz=gündüz=T
ییل=yıl=yıl=T
سنه=sene=yıl=A
هفته=hafta=hafta=F
یارین=yarın=yarın=T
دون=dün=dün=T
صباح=sabah=sabah=A
آقشام=akşam=akşam=T
قیش=kış=kış=T
یاز=yaz=yaz=T
بهار=bahar=bahar=F
وقت=vakit=vakit=A
زمان=zaman=zaman=A
شیمدی=şimdi=şimdi=T
# Sayılar
بر=bir=1=T
ایكی=iki=2=T
اوچ=üç=3=T
درت=dört=4=T
بش=beş=5=T
آلتی=altı=6=T
یدی=yedi=7=T
سكز=sekiz=8=T
طقوز=dokuz=9=T
اون=on=10=T
یگرمی=yirmi=20=T
اوتوز=otuz=30=T
قرق=kırk=40=T
اللی=elli=50=T
آلتمش=altmış=60=T
یتمش=yetmiş=70=T
سكسان=seksen=80=T
طقسان=doksan=90=T
بیڭ=bin=1000=T
# Sıfat ve renk
قاره=kara=siyah=T
قرمزی=kırmızı=kırmızı=A
یشیل=yeşil=yeşil=T
ماوی=mavi=mavi=A
صاری=sarı=sarı=T
بیاض=beyaz=beyaz=A
سیاه=siyah=siyah=F
بویوك=büyük=büyük=T
كوچوك=küçük=küçük=T
گوزل=güzel=güzel=T
یڭی=yeni=yeni=T
اسكی=eski=eski=T
اوزون=uzun=uzun=T
قیصه=kısa=kısa=T
آز=az=az=T
چوق=çok=çok=T
ایی=iyi=iyi=T
فنا=fena=kötü; yok olma=A
صیجاق=sıcak=sıcak=T
صوغوق=soğuk=soğuk=T
آجی=acı=acı=T
طاتلی=tatlı=tatlı=T
آغیر=ağır=ağır=T
قولای=kolay=kolay=T
طوغری=doğru=doğru=T
یاڭلیش=yanlış=yanlış=T
قالین=kalın=kalın=T
اینجه=ince=ince=T
زنگین=zengin=zengin=F
فقیر=fakir=fakir=A
# Fiiller
گلمك=gelmek=gelmek=T
گیتمك=gitmek=gitmek=T
اولمق=olmak=olmak=T
ایتمك=etmek=etmek=T
یاپمق=yapmak=yapmak=T
ویرمك=vermek=vermek=T
آلمق=almak=almak=T
گورمك=görmek=görmek=T
بیلمك=bilmek=bilmek=T
اوقومق=okumak=okumak=T
یازمق=yazmak=yazmak=T
سویله‌مك=söylemek=söylemek=T
دیمك=demek=demek=T
ایسته‌مك=istemek=istemek=T
ایچمك=içmek=içmek=T
باقمق=bakmak=bakmak=T
بولمق=bulmak=bulmak=T
چیقمق=çıkmak=çıkmak=T
گیرمك=girmek=girmek=T
دوشمك=düşmek=düşmek=T
قالمق=kalmak=kalmak=T
اوتورمق=oturmak=oturmak=T
یورومك=yürümek=yürümek=T
قوشمق=koşmak=koşmak=T
سومك=sevmek=sevmek=T
اولمك=ölmek=ölmek=T
طوغمق=doğmak=doğmak=T
آچمق=açmak=açmak=T
صاتمق=satmak=satmak=T
چالیشمق=çalışmak=çalışmak=T
اویومق=uyumak=uyumak=T
گولمك=gülmek=gülmek=T
آغلامق=ağlamak=ağlamak=T
دوشونمك=düşünmek=düşünmek=T
باشلامق=başlamak=başlamak=T
بكله‌مك=beklemek=beklemek=T
گوسترمك=göstermek=göstermek=T
بیتمك=bitmek=bitmek=T
طورمق=durmak=durmak=T
كسمك=kesmek=kesmek=T
# Kalıp kelimeler
بن=ben=ben=T
سن=sen=sen=T
بز=biz=biz=T
سز=siz=siz=T
بو=bu=bu=T
شو=şu=şu=T
اونلر=onlar=onlar=T
بونلر=bunlar=bunlar=T
ایله=ile=ile=T
ایچون=için=için=T
گبی=gibi=gibi=T
قدر=kadar=kadar; kader, değer=A
صوڭره=sonra=sonra=T
اول=evvel=önce=A
دها=daha=daha=T
اڭ=en=en (üstünlük)=T
پك=pek=pek, çok=T
هر=her=her=F
هیچ=hiç=hiç=F
وار=var=var=T
یوق=yok=yok=T
دكل=değil=değil=T
كیم=kim=kim=T
نیچون=niçin=niçin=T
ناصل=nasıl=nasıl=T
قاچ=kaç=kaç=T
فقط=fakat=fakat=A
چونكه=çünkü=çünkü=F
بلكه=belki=belki=F
ایشته=işte=işte=T
اوت=evet=evet=T
خیر=hayır=hayır; iyilik=A
كندی=kendi=kendi=T
بشقه=başka=başka=T
بوتون=bütün=bütün=T
بعض=bazı=bazı=A
شی=şey=şey=A
یالڭز=yalnız=yalnız=T
# Devlet ve toplum
دولت=devlet=devlet; baht, talih=A
ملت=millet=millet=A
مملكت=memleket=memleket=A
وطن=vatan=vatan=A
استقلال=istiklâl=bağımsızlık=A
حریت=hürriyet=özgürlük=A
عدالت=adalet=adalet=A
قانون=kanun=yasa=A
نظام=nizam=düzen=A
امر=emir=emir; iş=A
مأمور=memur=memur, görevlendirilmiş=A
رئیس=reis=başkan=A
مجلس=meclis=meclis=A
وكیل=vekil=vekil, bakan=A
والی=vali=vali=A
ولایت=vilâyet=il=A
قضا=kaza=ilçe; kaza=A
قریه=karye=köy=A
محله=mahalle=mahalle=A
شهر=şehir=şehir (şehr: ay)=F
جامع=cami=cami; toplayan=A
مدرسه=medrese=medrese=A
سرای=saray=saray=F
خزینه=hazine=hazine=A
خدمت=hizmet=hizmet=A
تجارت=ticaret=ticaret=A
صنعت=sanat=sanat, zanaat=A
معارف=maarif=eğitim, bilgiler=A
اردو=ordu=ordu=T
عسكر=asker=asker=A
حكومت=hükûmet=hükûmet=A
محكمه=mahkeme=mahkeme=A
پادشاه=padişah=padişah=F
پای تخت=payitaht=başkent=F
حرب=harb=savaş=A
صلح=sulh=barış=A
# İlim ve edebiyat
تاریخ=tarih=tarih=A
ادبیات=edebiyat=edebiyat=A
شعر=şiir=şiir=A
شاعر=şair=şair=A
لسان=lisan=dil=A
كلمه=kelime=kelime=A
حرف=harf=harf=A
معنی=mana=anlam=A
سؤال=sual=soru=A
جواب=cevap=cevap=A
درس=ders=ders=A
امتحان=imtihan=sınav=A
مكتب=mektep=okul=A
معلم=muallim=öğretmen=A
طلبه=talebe=öğrenci(ler)=A
علم=ilim=bilim=A
عالم=âlem / âlim=dünya / bilgin=A
مسئله=mesele=mesele, sorun=A
سبب=sebep=sebep=A
نتیجه=netice=sonuç=A
مقصد=maksat=amaç=A
فكر=fikir=düşünce=A
عقل=akıl=akıl=A
غزته=gazete=gazete=B
# Duygu ve hayat
حیات=hayat=hayat=A
موت=mevt=ölüm=A
صحت=sıhhat=sağlık; doğruluk=A
سعادت=saadet=mutluluk=A
محبت=muhabbet=sevgi=A
عشق=aşk=aşk=A
حقیقت=hakikat=gerçek=A
خیال=hayal=hayal=A
رؤیا=rüya=rüya=A
روح=ruh=ruh=A
قدرت=kudret=güç=A
قوت=kuvvet=kuvvet=A
امید=ümit=umut=F
غیرت=gayret=gayret=A
خوش=hoş=hoş=F
جان=can=can, ruh=F
درد=dert=dert=F
جهان=cihan=dünya=F
آب=âb=su=F
شب=şeb=gece=F
روز=rûz=gün=F
دل=dil=gönül=F
سر=ser=baş=F
چشم=çeşm=göz=F
یار=yâr=sevgili, dost=F
# Belge dili
فرمان=ferman=padişah buyruğu=F
برات=berat=atama/imtiyaz belgesi=A
تذكره=tezkire=resmî pusula; biyografi=A
عرضحال=arzuhal=dilekçe=A
حجت=hüccet=kadı belgesi, delil=A
اعلام=ilam=mahkeme kararı=A
وقف=vakıf=vakıf=A
طغرا=tuğra=padişah nişanı=T
مهر=mühür=mühür=F
امضا=imza=imza=A
مذكور=mezkûr=adı geçen=A
مرقوم=merkum=yazılı, anılan (alt mertebe)=A
مسطور=mestur=satıra geçmiş, yazılı=A
معروض=maruz=arz edilen=A
موجب=mucib=gereği, gerektiren=A
صورت=suret=kopya; biçim=A
غره=gurre=ayın ilk günü=A
سلخ=selh=ayın son günü=A
اوائل=evâil=ayın ilk on günü=A
اواسط=evâsıt=ayın ikinci on günü=A
اواخر=evâhir=ayın son on günü=A
بنده=bende=kul, köle (imza öncesi)=F
`;
