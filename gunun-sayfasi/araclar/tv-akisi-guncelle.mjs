// Ulusal kanalların akşam kuşağı (prime time) yayın akışını Türksat Kablo'nun herkese açık EPG dosyasından alır,
// gunun-sayfasi/tv-akisi.json dosyasına yazar. Uygulama bu dosyayı okur (tarayıcıdan doğrudan erişim CORS yüzünden olmaz).
// Kaynak: https://www.turksatkablo.com.tr/userUpload/EPG/<ayın günü>.json  (resmi, belgelenmiş bir API değil)
// Çalıştırma (Node 18+):  node gunun-sayfasi/araclar/tv-akisi-guncelle.mjs
// Deneme için yerel dosya:  node gunun-sayfasi/araclar/tv-akisi-guncelle.mjs --dosya ornek.json 2026-12-13
import {readFileSync, writeFileSync} from "node:fs";
import {fileURLToPath} from "node:url";
import path from "node:path";

const kok=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const CIKTI=path.join(kok,"tv-akisi.json");

// Görünen ad → Türksat'taki kanal adları (aynı kanalın SD/HD kopyaları olabilir; programı olan ilki alınır)
const KANALLAR=[
  ["ATV",["atv"]],
  ["Kanal D",["kanal d"]],
  ["Show TV",["show","show tv"]],
  ["Star TV",["star","star tv"]],
  ["NOW",["now","now tv","fox"]],
  ["TRT 1",["trt 1","trt1"]],
  ["TV8",["tv 8","tv8"]],
];
// Akşam kuşağı: 19:45 ile 23:00 arasında başlayan, en az 40 dakikalık yayınlar; haber ve kuşak dolguları hariç
const BAS=19*60+45, SON=23*60, EN_AZ=40;
const ELE=/haber|hava durumu|reklam|kuşak|tanıtım|^\s*-?\s*$/iu;

const kucuk=s=>String(s||"").toLocaleLowerCase("tr").replace(/\s+/g," ").trim();
const dk=s=>{const m=/^(\d{1,2}):(\d{2})/.exec(s||"");return m?+m[1]*60+ +m[2]:null};

function ayikla(veri){
  const kanallar=Array.isArray(veri?.k)?veri.k:[];
  const sonuc=[];
  for(const [ad,adlar] of KANALLAR){
    const adaylar=kanallar.filter(k=>adlar.includes(kucuk(k.n))&&Array.isArray(k.p)&&k.p.length);
    let secilen=null;
    for(const k of adaylar){
      const p=k.p.map(x=>({b:String(x.b||"").trim(),s:dk(x.c),e:dk(x.d)}))
        .filter(x=>x.s!=null&&x.e!=null)
        .map(x=>({...x,sure:(x.e-x.s+1440)%1440||1440}))
        .filter(x=>x.s>=BAS&&x.s<SON&&x.sure>=EN_AZ&&!ELE.test(x.b));
      if(p.length){secilen=p;break}
    }
    const iki=n=>String(n).padStart(2,"0"), saat=m=>iki(Math.floor(m/60)%24)+":"+iki(m%60);
    sonuc.push({kanal:ad,p:(secilen||[]).map(x=>({s:saat(x.s),e:saat(x.e),b:x.b}))});
  }
  return sonuc;
}

// Türkiye saatine göre bugün ve yarın
const trGun=ofs=>new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Istanbul"}).format(new Date(Date.now()+ofs*86400000));

const arg=process.argv.slice(2);
let eski={}; try{eski=JSON.parse(readFileSync(CIKTI,"utf8"))}catch(e){}
const gunler={};
if(arg[0]==="--dosya"){
  gunler[arg[2]||trGun(0)]=ayikla(JSON.parse(readFileSync(arg[1],"utf8")));
}else{
  for(const ofs of [0,1]){
    const gun=trGun(ofs), url=`https://www.turksatkablo.com.tr/userUpload/EPG/${gun.slice(8)}.json?_=${Date.now()}`;
    try{
      const r=await fetch(url,{headers:{"User-Agent":"gunun-sayfasi/1.0 (kisisel kullanim)"},signal:AbortSignal.timeout(60000)});
      if(!r.ok) throw new Error("HTTP "+r.status);
      const a=ayikla(await r.json());
      if(a.filter(x=>x.p.length).length>=3) gunler[gun]=a; else console.warn(gun,"yeterli kanal bulunamadı");
    }catch(e){ console.warn(gun,"alınamadı:",e.message); }
  }
}
if(!Object.keys(gunler).length){ console.warn("Hiç akış alınamadı. Dosya değiştirilmedi."); process.exit(0); }
// Eski dosyadaki, bugünden yeni olup bu çalışmada alınamamış günleri koru
const bugun=trGun(0);
for(const [g,v] of Object.entries(eski.gunler||{})) if(g>=bugun&&!gunler[g]) gunler[g]=v;
const sirali=Object.fromEntries(Object.entries(gunler).sort());
writeFileSync(CIKTI,JSON.stringify({zaman:new Date().toISOString(),kaynak:"Türksat Kablo yayın akışı",gunler:sirali})+"\n");
for(const [g,v] of Object.entries(sirali)) console.log(g,v.map(x=>`${x.kanal}: ${x.p.map(p=>p.s+" "+p.b).join(", ")||"—"}`).join(" | "));
