// Ulusal kanalların akşam kuşağı (prime time) yayın akışını Türksat Kablo'nun herkese açık EPG dosyasından alır,
// gunun-sayfasi/tv-akisi.json dosyasına yazar. Uygulama bu dosyayı okur (tarayıcıdan doğrudan erişim CORS yüzünden olmaz).
// Kaynak: https://www.turksatkablo.com.tr/userUpload/EPG/<ayın günü>.json  (resmi, belgelenmiş bir API değil)
// Çalıştırma (Node 18+):  node gunun-sayfasi/araclar/tv-akisi-guncelle.mjs
// Yedek kaynak: epgshare01.online Türkiye XMLTV dosyası (Türksat'a ulaşılamazsa)
// Deneme için yerel dosya:  ... --dosya ornek.json 2026-12-13   ya da   ... --xmltv ornek.xml
import {readFileSync, writeFileSync} from "node:fs";
import {fileURLToPath} from "node:url";
import path from "node:path";
import {gunzipSync} from "node:zlib";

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


// Bağlantı hatalarında asıl nedeni (DNS, TLS, zaman aşımı…) da yaz
const hataYazi=e=>[e.message,e.cause&&(e.cause.code||e.cause.message)].filter(Boolean).join(" / ");
async function getir(url,ikili){
  const r=await fetch(url,{headers:{"User-Agent":"Mozilla/5.0 (gunun-sayfasi; kisisel kullanim)"},signal:AbortSignal.timeout(60000)});
  if(!r.ok) throw new Error("HTTP "+r.status);
  return ikili?await r.arrayBuffer():await r.text();
}
const xmlCoz=s=>s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,"$1").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&apos;|&#39;/g,"'").replace(/&amp;/g,"&").trim();
// XMLTV'yi Türksat biçimine çevirir: {"2026-12-13": {k:[{n:kanal adı, p:[{b,c,d}]}]}} (saatler Türkiye saati)
function xmltvGunler(xml){
  const ad={};
  for(const m of xml.matchAll(/<channel id="([^"]+)"[^>]*>([\s\S]*?)<\/channel>/g)){
    const d=/<display-name[^>]*>([\s\S]*?)<\/display-name>/.exec(m[2]);
    // "ATV HD", "Kanal D TR" gibi adlardan ek kısımları at
    if(d) ad[m[1]]=xmlCoz(d[1]).replace(/\s*\b(hd|sd|tr|türkiye|turkiye)\b\.?/giu,"").trim();
  }
  const zaman=s=>{const m=/^(\d{4})(\d\d)(\d\d)(\d\d)(\d\d)\d*\s*([+-]\d{4})?/.exec(s); if(!m) return null;
    const o=m[6]?(m[6][0]==="-"?-1:1)*(+m[6].slice(1,3)*60+ +m[6].slice(3)):0;
    return Date.UTC(+m[1],m[2]-1,+m[3],+m[4],+m[5])-o*60000};
  const tr=new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Istanbul",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
  const parca=t=>{const p=Object.fromEntries(tr.formatToParts(new Date(t)).map(x=>[x.type,x.value]));return [`${p.year}-${p.month}-${p.day}`,`${p.hour}:${p.minute}`]};
  const gunler={};
  for(const m of xml.matchAll(/<programme\b([^>]*)>([\s\S]*?)<\/programme>/g)){
    const at=k=>(new RegExp(k+'="([^"]*)"').exec(m[1])||[])[1];
    const bas=zaman(at("start")||""), bit=zaman(at("stop")||""), kanal=ad[at("channel")];
    const b=/<title[^>]*>([\s\S]*?)<\/title>/.exec(m[2]);
    if(bas==null||bit==null||!kanal||!b) continue;
    const [gun,c]=parca(bas), [,d]=parca(bit);
    const G=gunler[gun]||(gunler[gun]={k:[]});
    let K=G.k.find(x=>x.n===kanal); if(!K) G.k.push(K={n:kanal,p:[]});
    // Aynı kanalın SD/HD kopyaları aynı adı taşır: aynı saatteki aynı programı bir kez ekle
    const t=xmlCoz(b[1]); if(!K.p.some(x=>x.c===c&&x.b===t)) K.p.push({b:t,c,d});
  }
  return gunler;
}

// Türkiye saatine göre bugün ve yarın
const trGun=ofs=>new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Istanbul"}).format(new Date(Date.now()+ofs*86400000));

const arg=process.argv.slice(2);
let eski={}; try{eski=JSON.parse(readFileSync(CIKTI,"utf8"))}catch(e){}
const gunler={}, kaynaklar=new Set();
if(arg[0]==="--dosya"){
  gunler[arg[2]||trGun(0)]=ayikla(JSON.parse(readFileSync(arg[1],"utf8")));
}else if(arg[0]==="--xmltv"){
  for(const [g,v] of Object.entries(xmltvGunler(readFileSync(arg[1],"utf8")))) gunler[g]=ayikla(v);
}else{
  const ekle=(gun,a,kaynak)=>{
    if(a.filter(x=>x.p.length).length>=3){gunler[gun]=a; kaynaklar.add(kaynak); return true}
    console.warn(gun,kaynak,": yeterli kanal bulunamadı"); return false;
  };
  const eksik=[];
  // 1) Türksat Kablo (Türkiye'den güvenilir; yurt dışı IP'lerini engelleyebilir)
  for(const ofs of [0,1]){
    const gun=trGun(ofs), url=`https://www.turksatkablo.com.tr/userUpload/EPG/${gun.slice(8)}.json?_=${Date.now()}`;
    try{ if(!ekle(gun,ayikla(JSON.parse(await getir(url))),"Türksat Kablo")) eksik.push(gun); }
    catch(e){ console.warn(gun,"Türksat Kablo alınamadı:",hataYazi(e)); eksik.push(gun); }
  }
  // 2) Yedek: epgshare01.online Türkiye XMLTV dosyası (topluluk derlemesi, yurt dışından erişilebilir)
  if(eksik.length){
    try{
      const xml=gunzipSync(Buffer.from(await getir("https://epgshare01.online/epgshare01/epg_ripper_TR1.xml.gz",true))).toString("utf8");
      const g=xmltvGunler(xml);
      for(const gun of eksik) if(g[gun]) ekle(gun,ayikla(g[gun]),"epgshare01");
    }catch(e){ console.warn("epgshare01 alınamadı:",hataYazi(e)); }
  }
}
if(!Object.keys(gunler).length){ console.warn("Hiç akış alınamadı. Dosya değiştirilmedi."); process.exit(0); }
// Eski dosyadaki, bugünden yeni olup bu çalışmada alınamamış günleri koru
const bugun=trGun(0);
for(const [g,v] of Object.entries(eski.gunler||{})) if(g>=bugun&&!gunler[g]) gunler[g]=v;
const sirali=Object.fromEntries(Object.entries(gunler).sort());
writeFileSync(CIKTI,JSON.stringify({zaman:new Date().toISOString(),kaynak:[...kaynaklar].join(", ")||eski.kaynak||"",gunler:sirali})+"\n");
for(const [g,v] of Object.entries(sirali)) console.log(g,v.map(x=>`${x.kanal}: ${x.p.map(p=>p.s+" "+p.b).join(", ")||"—"}`).join(" | "));
