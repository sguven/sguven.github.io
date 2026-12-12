// Tariflerde geçen tüm malzemeler için BİM, A101, ŞOK ve Migros fiyatlarını marketfiyati.org.tr'den alır,
// gunun-sayfasi/market-fiyatlar.json dosyasına yazar. Uygulama önce bu dosyayı kullanır.
// Çalıştırma (Node 18+):  node gunun-sayfasi/araclar/market-fiyat-guncelle.mjs [şehir]
// marketfiyati yurt dışı IP'leri engelleyebilir: GitHub'da çalışmazsa kendi bilgisayarından çalıştırıp dosyayı gönder.
import {readFileSync, writeFileSync} from "node:fs";
import {createRequire} from "node:module";
import {fileURLToPath} from "node:url";
import path from "node:path";

const kok=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const M=createRequire(import.meta.url)(path.join(kok,"market.js"));
const TARIFLER=new Function(readFileSync(path.join(kok,"tarifler.js"),"utf8")+";return TARIFLER")();
const SEHIRLER={"Aliağa":[38.7996,26.9707],"Ankara":[39.9334,32.8597],"Kırıkkale":[39.8468,33.5153],"Köprüköy":[39.571,33.432]};
const sehir=process.argv[2]||"Aliağa", [lat,lon]=SEHIRLER[sehir]||SEHIRLER["Aliağa"];
const bekle=ms=>new Promise(r=>setTimeout(r,ms));
const f=(url,o)=>fetch(url,{...o,headers:{...o.headers,"User-Agent":"gunun-sayfasi/1.0 (kisisel kullanim)"}});

const anahtarlar=[...new Set(TARIFLER.flatMap(t=>M.ihtiyac(t,1).liste.map(x=>x.u.k)))];
let depolar;
try{ depolar=await M.yakinDepolar(lat,lon,f); }
catch(e){ console.warn("marketfiyati.org.tr'ye ulaşılamadı ("+e.message+"). Dosya değiştirilmedi."); process.exit(0); }
if(!depolar.length){ console.warn("Yakında market bulunamadı. Dosya değiştirilmedi."); process.exit(0); }

const urunler={}; let hata=0;
for(const k of anahtarlar){
  try{ const r=await M.ara(M.KAT[k],{lat,lon,depolar},f); urunler[k]=Object.keys(r).length?r:null; }
  catch(e){ hata++; console.warn(k,e.message); }
  await bekle(1000);
}
if(hata>anahtarlar.length/2){ console.warn("Çok fazla hata ("+hata+"). Dosya değiştirilmedi."); process.exit(0); }
const bulunan=Object.values(urunler).filter(Boolean).length;
writeFileSync(path.join(kok,"market-fiyatlar.json"),JSON.stringify({zaman:new Date().toISOString(),konum:sehir,depolar,kaynak:"marketfiyati.org.tr",urunler})+"\n");
const say=Object.fromEntries(M.MARKETLER.map(([m,ad])=>[ad,Object.values(urunler).filter(x=>x&&x[m]).length]));
console.log(`${anahtarlar.length} malzeme, ${hata} hata. Bulunan:`,say);
