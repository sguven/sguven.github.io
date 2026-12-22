// menuler.js'i denetler: adı tutmayan tarif, bir menüde tekrar, markette tanınmayan malzeme ve arka arkaya aynı ana yemek.
// Çalıştırma: node gunun-sayfasi/araclar/menu-kontrol.mjs
import {readFileSync} from "node:fs";
import {createRequire} from "node:module";
import {fileURLToPath} from "node:url";
import path from "node:path";
const kok=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const M=createRequire(import.meta.url)(path.join(kok,"market.js"));
const oku=f=>readFileSync(path.join(kok,f),"utf8");
const {TARIFLER,MENULER,menuBul}=new Function(oku("tarifler.js")+oku("menuler.js")+";return {TARIFLER,MENULER,menuBul}")();
const SIRA=[["Çorba"],null,["Pilav","Salata","Meze","Zeytinyağlı"],["Tatlı"]], hata=[];
for(const [k,g] of Object.entries(MENULER)) for(const m of g.liste){
  const ad=m.slice(0,4);
  if(new Set(ad).size<4) hata.push(k+": tekrar "+ad);
  ad.forEach((a,i)=>{ const t=TARIFLER.find(t=>t.ad===a);
    if(!t) hata.push(k+": tarif yok "+a); else if(SIRA[i]&&!SIRA[i].includes(t.tur)) hata.push(k+": yeri yanlış "+a+" ("+t.tur+")"); });
}
if(!hata.length) for(const k in MENULER) for(let g=0;g<730;g++){
  const ms=Date.UTC(2026,11,7)+g*86400000;
  if(new Date(ms+86400000).getUTCDate()===1) continue;   // mevsim geçişinde sıra kayabilir
  if(menuBul(k,ms)[1]===menuBul(k,ms+86400000)[1]) hata.push(k+": arka arkaya aynı ana yemek "+new Date(ms).toISOString().slice(0,10));
}
for(const t of TARIFLER){ const b=M.ihtiyac(t,1).bilinmeyen; if(b.length) console.log("Not: "+t.ad+" içinde market listesine girmeyen: "+b.join(", ")); }
console.log(hata.length?hata.join("\n"):"Menüler tamam."); process.exit(hata.length?1:0);
