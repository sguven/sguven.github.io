{
const $=(s,k=document)=>k.querySelector(s), $$=(s,k=document)=>[...k.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const kar=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const main=$('#main');

/* ---- Veri ---- */
let konu='';
const SOZ=SOZLUK_HAM.split('\n').flatMap(l=>{l=l.trim();if(!l)return[];if(l[0]==='#'){konu=l.slice(2);return[]}const[o,l1,a,k]=l.split('=');return[{o,l:l1,a,k,konu,id:o+'|'+l1}]});
const KONULAR=[...new Set(SOZ.map(s=>s.konu))];
const KOKEN={T:'Türkçe',A:'Arapça',F:'Farsça',B:'Batı dilleri'};
DERSLER.forEach((d,i)=>{d.no=i+1;d.kel=d.m.split('\n').filter(l=>l.startsWith('+ ')).flatMap(l=>l.slice(2).split('; ').map(x=>{const[o,l,a]=x.split('=');return{o,l,a:a||'',id:o+'|'+l}})).filter(k=>!k.o.includes(' كتاب '))});
const MT=Object.fromEntries(METINLER.map(m=>{m.sat=m.s.trim().split('\n').map(l=>l.split(' | ').map(x=>x.trim()));return[m.id,m]}));

/* ---- Kayıt: tarayıcı + (varsa) kişiye özel bulut kopyası ---- */
const BOS={ders:{},srs:{},gun:{},el:{},matbu:false};
let S={...BOS},belge=null,yazT;
try{S={...BOS,...JSON.parse(localStorage.getItem('osm1')||'{}')}}catch{}
const bugun=()=>{const d=new Date;return Math.floor((d-d.getTimezoneOffset()*6e4)/864e5)};
const kaydet=()=>{try{localStorage.setItem('osm1',JSON.stringify(S))}catch{}clearTimeout(yazT);if(belge)yazT=setTimeout(()=>belge.set({veri:JSON.stringify({ders:S.ders,srs:S.srs,gun:S.gun,el:S.el})}).catch(()=>{}),1500)};
const birles=v=>{for(const k in v.ders||{})S.ders[k]=Math.max(S.ders[k]||0,v.ders[k]);
  for(const k in v.srs||{})if(!S.srs[k]||v.srs[k][2]>S.srs[k][2])S.srs[k]=v.srs[k];
  for(const k in v.el||{})S.el[k]=Math.max(S.el[k]||0,+v.el[k]||0);
  for(const k in v.gun||{})S.gun[k]=Math.max(S.gun[k]||0,v.gun[k])};
(async()=>{try{if(!window.claude?.use)return;const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;
  const id=await user.id();if(!id)return;const b=db.collection('data/users/'+id).doc('ilerleme');const s=await b.get();
  if(s.exists)birles(JSON.parse(s.data().veri));else if(s.metadata?.fromCache)return;
  belge=b;kaydet();if(!yer||yer==='ana')ciz()}catch{}})();
/* tekrar aralıkları (gün), kutu 0–5 */
const ARA=[0,1,3,7,16,35];
const tekrar=(id,ok)=>{const k=S.srs[id]?.[0]??0,y=ok?Math.min(5,k+1):Math.max(0,k-2);S.srs[id]=[y,bugun()+ARA[y],Date.now()];S.gun[bugun()]=(S.gun[bugun()]||0)+1;kaydet()};
const vadeli=()=>TUM.filter(k=>S.srs[k.id]&&S.srs[k.id][1]<=bugun());
const seri=()=>{let g=bugun(),n=0;if(!S.gun[g])g--;while(S.gun[g]){n++;g--}return n};
const TUM=[...new Map([...SOZ,...DERSLER.flatMap(d=>d.kel)].map(k=>[k.id,k])).values()].filter(k=>k.l);

/* ---- Osmanlıca yardımcıları ---- */
const gor=s=>S.matbu?s.replace(/[گڭ]/g,'ك'):s;
const O=(s,c='')=>`<span class="o ${c}" lang="ota" dir="rtl">${esc(gor(s))}</span>`;
const sade=s=>s.normalize('NFC').replace(/[\u064b-\u0652\u0640\u200c\u200d\s]/g,'').replace(/[گڭکڪ]/g,'ك').replace(/[يى]/g,'ی').replace(/[أإآٱ]/g,'ا').replace(/ؤ/g,'و').replace(/ئ/g,'ی').replace(/[ةۀھہ]/g,'ه').replace(/ء/g,'');
const latin=s=>s.toLocaleLowerCase('tr').replace(/[âā]/g,'a').replace(/[îī]/g,'i').replace(/[ûū]/g,'u').replace(/[^a-zçğıöşü]/g,'');
const KOPUK='اآأإٱدذرزژوؤء',ZWJ='\u200d',ZW='\u200c';
const AD=Object.fromEntries(HARFLER.map(h=>[h[0],h]));
const taban={'آ':'ا','أ':'ا','إ':'ا','ؤ':'و','ئ':'ی','ي':'ی','ى':'ی','ۀ':'ه','ة':'ه','ک':'ك'};
function harflere(w){const c=[...w.normalize('NFC')].filter(x=>!/[\u064b-\u0652\u0640]/.test(x)),r=[];
  for(let i=0;i<c.length;i++){const h=c[i];if(h===ZW||/\s/.test(h))continue;
    const on=i>0&&c[i-1]!==ZW&&!/\s/.test(c[i-1])&&!KOPUK.includes(c[i-1])&&h!=='ء', son=!KOPUK.includes(h)&&c[i+1]&&c[i+1]!==ZW&&!/\s/.test(c[i+1])&&c[i+1]!=='ء';
    const b=AD[h]||AD[taban[h]];
    r.push({s:(on?ZWJ:'')+h+(son?ZWJ:''),ad:h==='آ'?'medli elif':h==='ۀ'?'he + hemze':h==='ة'?'yuvarlak te':b?b[1]:h==='ء'?'hemze':'',ses:h==='آ'?'a, â':b?b[2]:'',yer:on?(son?'ortada':'sonda'):(son?'başta':'yalın')})}
  return r}
const satir=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\{([^}]+)\}/g,(m,x)=>`<span class="o" lang="ota" dir="rtl">${x}</span>`);
const kartlar=a=>`<div class="kart">${a.map(k=>`<div>${O(k.o)}<b>${esc(k.l)}</b>${k.a&&k.a!==k.l?`<small>${esc(k.a)}</small>`:''}</div>`).join('')}</div>`;
function govde(m){let h='',t=[],u=[];
  const bos=()=>{if(t.length){const[b,...r]=t;h+=`<div class="scroll tab"><table><thead><tr>${b.map(c=>`<th>${satir(c)}</th>`).join('')}</tr></thead><tbody>${r.map(x=>`<tr>${x.map(c=>`<td>${satir(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;t=[]}
    if(u.length){h+=`<ul>${u.map(x=>`<li>${satir(x)}</li>`).join('')}</ul>`;u=[]}};
  for(const l of m.trim().split('\n')){const p=l.slice(0,2),r=l.slice(2);
    if(p==='| '){if(u.length)bos();t.push(r.split(' | ').map(x=>x.trim()));continue}
    if(p==='- '){if(t.length)bos();u.push(r);continue}
    bos();
    if(p==='##')h+=`<h3>${satir(l.slice(3))}</h3>`;
    else if(p==='! ')h+=`<div class="uyari">${satir(r)}</div>`;
    else if(p==='~ ')h+=`<div class="uc"><div>${O(r)}Nesih</div><div class="rika">${O(r)}Rik'a</div><div class="talik">${O(r)}Ta'lik</div></div>`;
    else if(p==='+ ')h+=kartlar(r.split('; ').map(x=>{const[o,l,a]=x.split('=');return{o,l,a}}));
    else if(l)h+=`<p>${satir(l)}</p>`}
  bos();return h}

/* ---- Kelime çözücü ---- */
const ORNEK=[['دڭز','deniz'],['مكتب','mektep'],['چیچك','çiçek'],['استانبول','İstanbul'],['گونش','güneş'],['حریت','hürriyet']];
const cozHTML=`<div class="coz"><div class="buyuk" lang="ota"></div><p class="ok2"></p><div class="kutu"></div><div class="sat">${ORNEK.map(([o,l])=>`<button data-w="${o}">${l}</button>`).join('')}<input id="cozin" aria-label="Kendi kelimeni yaz" placeholder="kelime yaz" autocomplete="off"></div></div>`;
function cozKur(){const k=$('.coz');if(!k)return;
  const g=(w,l)=>{const b=$('.buyuk',k);b.textContent=gor(w);b.classList.toggle('uz',w.length>7);$('.ok2',k).textContent=l??(SOZ.find(s=>sade(s.o)===sade(w))?.l||'');
    $('.kutu',k).innerHTML=harflere(w).map(h=>`<div>${O(h.s)}<b>${esc(h.ad)}</b>${esc(h.ses)}<br>${h.yer}</div>`).join('')};
  $$('[data-w]',k).forEach(b=>b.onclick=()=>g(b.dataset.w,b.textContent));
  $('#cozin').oninput=e=>{const v=e.target.value.trim();if(v)g(v.slice(0,24))};
  g(...ORNEK[0])}
const LALE=`<svg class="lale" viewBox="0 0 520 330" aria-hidden="true"><g fill="none" stroke="#7fd6d6" stroke-width="7" stroke-linecap="round"><path d="M110 330C120 240 90 190 110 130M250 330C240 230 280 180 262 90M400 330C390 260 420 220 405 170"/></g><g fill="#7fd6d6"><path d="M112 330C40 290 20 220 34 150C70 200 104 250 112 330ZM252 330C300 280 350 260 372 200C310 210 262 250 252 330ZM402 330C450 300 480 260 486 210C440 230 408 270 402 330ZM248 330C200 300 176 250 172 200C214 226 244 270 248 330Z"/></g><g fill="#ff7a63"><path d="M110 134C62 118 66 60 84 20C94 44 100 50 110 10C122 50 128 44 138 20C156 60 158 118 110 134Z"/><path d="M405 174C365 160 368 112 383 78C392 98 397 102 405 70C414 102 419 98 428 78C443 112 446 160 405 174Z"/></g><g fill="#fff"><circle cx="262" cy="70" r="24"/><circle cx="262" cy="24" r="21"/><circle cx="306" cy="54" r="21"/><circle cx="290" cy="106" r="21"/><circle cx="234" cy="106" r="21"/><circle cx="218" cy="54" r="21"/></g><circle cx="262" cy="70" r="13" fill="#ff7a63"/></svg>`;

/* ---- Sayfalar ---- */
const NAV=[['dersler','Dersler'],['elifba','Elifba'],['alistirma','Alıştırma'],['yazi','Yazı'],['metinler','Metinler'],['sozluk','Sözlük'],['araclar','Araçlar']];
const biten=()=>DERSLER.filter(d=>(S.ders[d.no]||0)>=70).length;
const sonraki=()=>DERSLER.find(d=>(S.ders[d.no]||0)<70);
const uniteler=()=>UNITELER.map((u,i)=>`<section class="unite"><h2>${u}</h2><ol>${DERSLER.filter(d=>d.u===i).map(d=>`<li><a href="#ders-${d.no}"><b>${d.no}</b><span>${d.t}</span>${S.ders[d.no]!=null?`<em>%${S.ders[d.no]}</em>`:''}</a></li>`).join('')}</ol></section>`).join('');
const P={
ana(){const n=sonraki(),v=vadeli().length,b=biten(),sr=seri();
  main.innerHTML=`<div class="kapak band">${LALE}<div class="ic"><div><h1>Osmanlıca oku, harften belgeye</h1><p class="dim" style="margin-top:14px">${DERSLER.length} ders, ${TUM.length} kelime, ${METINLER.length} okuma metni. Bir kelime seç ya da yaz, harflerine nasıl ayrıldığını gör.</p>
  <div class="cub" role="img" aria-label="${DERSLER.length} dersten ${b} tanesi bitti"><i style="width:${b/DERSLER.length*100}%"></i></div>
  <div class="sat">${n?`<a class="btn ana" href="#ders-${n.no}">${b||S.ders[1]!=null?'Devam et':'Başla'}: ${n.t}</a>`:`<a class="btn ana" href="#alistirma">Bütün dersler bitti, tekrar yap</a>`}</div>
  <p class="dim" style="margin:16px 0 0">${b} / ${DERSLER.length} ders bitti${v?` · bugün ${v} kelime tekrar bekliyor`:''}${sr?` · ${sr} gündür aralıksız`:''}</p></div>${cozHTML}</div></div>
  <div class="band"><div>${uniteler()}</div></div>`;cozKur()},
dersler(){main.innerHTML=`<div class="band"><div><h1>Dersler</h1><p class="dim" style="margin:12px 0 20px">Sırayla git. Ders sonu sorularında %70 alınca ders bitmiş sayılır; istediğin derse atlayabilirsin.</p>${uniteler()}<div class="sat"><a class="btn ana" href="#sinav">Genel sınav: 25 soru</a></div></div></div>`},
ders(no){const d=DERSLER[no-1];if(!d)return P.dersler();const hav=d.kel.filter(k=>k.l);
  main.innerHTML=`<div class="band"><div class="ders"><p class="dim">${UNITELER[d.u]} · ders ${d.no}</p><h1 style="margin-bottom:22px">${d.t}</h1>${govde(d.m)}<div class="soru" id="soru"></div>
  ${hav.length?`<div class="sat" style="margin-top:30px"><a class="btn" href="#yazi" id="elle">Bu dersin kelimelerini elle yaz</a></div>`:''}<div class="sat" style="margin-top:34px;justify-content:space-between">${d.no>1?`<a class="btn" href="#ders-${d.no-1}">Önceki ders</a>`:'<span></span>'}${d.no<DERSLER.length?`<a class="btn" href="#ders-${d.no+1}">Sonraki: ${DERSLER[d.no].t}</a>`:'<a class="btn" href="#sinav">Genel sınav</a>'}</div></div></div>`;
  if($('#elle'))$('#elle').onclick=()=>{ayar.ytur='kelime';ayar.yset='d'+d.no;ayar.yi=0};
  const ek=kar(hav).slice(0,Math.min(7,hav.length)).map((k,i)=>soruYap(k,i%3===2&&k.a&&k.a!==k.l?'anlam':'oku',hav.length>7?hav:TUM));
  sinav($('#soru'),'Ders sonu soruları',[...d.q.map(hazir),...ek],p=>{S.ders[d.no]=Math.max(S.ders[d.no]||0,p);S.gun[bugun()]=(S.gun[bugun()]||0)+1;hav.forEach(k=>{if(!S.srs[k.id])S.srs[k.id]=[0,bugun(),Date.now()]});kaydet();return p>=70?(hav.length?`Ders bitti. ${hav.length} kelimesi tekrar kartlarına eklendi.`:'Ders bitti.'):'%70 için bir kez daha dene; yanlışların açıklamasına bak.'})},
sinav(){main.innerHTML=`<div class="band"><div class="ders"><h1>Genel sınav</h1><div class="soru" id="soru"></div></div></div>`;
  const s=[...kar(DERSLER.flatMap(d=>d.q)).slice(0,13).map(hazir),...kar(TUM).slice(0,12).map((k,i)=>soruYap(k,['oku','yaz4','anlam'][i%3]))];
  sinav($('#soru'),'25 soru, bütün üniteler',kar(s),p=>p>=85?'Matbu metin okumaya hazırsın: Metinler bölümünde 3. düzeye geç.':p>=60?'İyi. Yanlış yaptığın konuların derslerine dön.':'Temel oturmamış; ilk iki üniteyi yeniden çalış.')},
elifba(){main.innerHTML=`<div class="band"><div><h1 style="margin-bottom:20px">Elifba</h1><div class="elif"><div><div class="harfler">${HARFLER.map((h,i)=>`<button data-i="${i}" aria-pressed="false"><span class="o" lang="ota">${h[0]}</span>${h[1].split(' ')[0]}</button>`).join('')}</div><p class="dim" style="margin-top:14px">31 temel harf ile kef'ten ayrılan {گ} ve {ڭ}. Sıra sağdan sola ilerler.</p></div><div class="yan" id="harf"></div></div></div></div>`.replace(/\{([^}]+)\}/g,(m,x)=>`<span class="o">${x}</span>`);
  $$('.harfler button').forEach(b=>b.onclick=()=>{harfGoster(+b.dataset.i);if(innerWidth<900)$('#harf').scrollIntoView()});harfGoster(0)},
alistirma(){const v=vadeli();
  main.innerHTML=`<div class="band"><div class="sahne"><h1 style="margin-bottom:18px">Alıştırma</h1>
  <div class="sat"><select id="amod" aria-label="Alıştırma türü"><option value="oku">Oku: doğru okunuşu seç</option><option value="oku2">Oku: okunuşu kendin yaz</option><option value="yaz">Yaz: Osmanlıca klavyeyle</option><option value="anlam">Anlamını seç</option></select>
  <select id="akonu" aria-label="Kelime grubu"><option value="tekrar">Bugünün tekrarı (${v.length})</option><option value="hepsi">Bütün kelimeler (${TUM.length})</option>${KONULAR.map((k,i)=>`<option value="${i}">${k}</option>`).join('')}</select>
  <select id="ayazi" aria-label="Yazı türü"><option value="">Nesih</option><option value="rika">Rik'a</option><option value="talik">Ta'lik</option></select></div><div id="kart" style="margin-top:20px"></div></div></div>`;
  if(!v.length)$('#akonu').value='hepsi';
  ['amod','akonu','ayazi'].forEach(i=>{const e=$('#'+i);if(ayar[i]!=null&&!(i==='akonu'&&ayar[i]==='tekrar'&&!v.length))e.value=ayar[i];e.onchange=()=>{ayar[i]=e.value;alistir()}});alistir()},
yazi(){yaziKur()},
metinler(){main.innerHTML=`<div class="band"><div><h1>Metinler</h1><p class="dim" style="margin:12px 0 24px">Kelimeye dokun, okunuşunu gör. Kolaydan zora üç düzey.</p>${[1,2,3].map(d=>`<h2 style="margin-top:28px">${['','Başlangıç','Orta: yeni Osmanlıca nesir','İleri: ağır dil, şiir, belge'][d]}</h2><div class="mlist">${METINLER.filter(m=>m.sv===d).map(m=>`<a href="#metin-${METINLER.indexOf(m)+1}"><b>${esc(m.ad)}</b>${O(m.sat[0][0])}<span class="dim kck">${m.sat.length} satır</span></a>`).join('')}</div>`).join('')}</div></div>`},
metin(i){const m=METINLER[i-1];if(!m)return P.metinler();
  main.innerHTML=`<div class="band"><div><h1>${esc(m.ad)}</h1><p class="dim kck" style="margin:10px 0 18px;max-width:75ch">${satir(m.kaynak)}</p>
  <div class="sat"><button data-k="lt" aria-pressed="false">Okunuş</button><button data-k="tr" aria-pressed="false">Bugünkü Türkçe</button><select id="myazi" aria-label="Yazı türü"><option value="">Nesih</option><option value="rika">Rik'a</option><option value="talik">Ta'lik</option></select></div>
  <div class="oku" id="oku">${m.sat.map(s=>{const o=s[0].split(/\s+/),l=s[1].split(/\s+/);return`<div class="sr"><span class="o" lang="ota" dir="rtl">${o.map((w,j)=>`<span role="button" tabindex="0" data-l="${esc(l[j])}" data-o="${esc(w)}">${esc(gor(w))}</span>`).join(' ')}</span><p class="lt" hidden>${esc(s[1])}</p>${s[2]?`<p class="tr dim" hidden>${esc(s[2])}</p>`:''}</div>`}).join('')}
  <div class="ipu" id="ipu" aria-live="polite">Bir kelimeye dokun.</div></div></div></div>`;
  $$('[data-k]').forEach(b=>b.onclick=()=>{const y=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',y);$$('.sr .'+b.dataset.k).forEach(p=>p.hidden=!y)});
  $('#myazi').onchange=e=>$('#oku').className='oku '+e.target.value;
  const gl=Object.fromEntries(Object.entries(m.g).map(([k,v])=>[k.toLocaleLowerCase('tr'),v]));
  const ac=e=>{const t=e.target.closest('[data-l]');if(!t||e.key&&e.key!=='Enter'&&e.key!==' ')return;e.preventDefault();$$('.s').forEach(x=>x.classList.remove('s'));t.classList.add('s');
    const l=t.dataset.l,a=gl[l.toLocaleLowerCase('tr')]||SOZ.find(s=>sade(s.o)===sade(t.dataset.o)&&latin(s.l)===latin(l))?.a||'';$('#ipu').innerHTML=`${O(t.dataset.o)}<b>${esc(l)}</b><span>${a&&latin(a)!==latin(l)?esc(a):''}</span><span>${harflere(t.dataset.o).filter(h=>h.ad).map(h=>esc(h.ad==='medli elif'?h.ad:h.ad.split(' ')[0])).join(', ')}</span>`};
  $('#oku').onclick=ac;$('#oku').onkeydown=ac},
sozluk(){main.innerHTML=`<div class="band"><div><h1 style="margin-bottom:16px">Sözlük</h1><div class="sat"><input id="ara" type="search" placeholder="Latin ya da Osmanlıca ara" style="width:320px"><select id="skok" aria-label="Köken"><option value="">Her köken</option>${Object.entries(KOKEN).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select><span class="dim" id="say"></span></div><div class="kart" id="sl" style="margin-top:18px"></div></div></div>`;
  const f=()=>{const q=$('#ara').value.trim(),k=$('#skok').value,ar=/[\u0600-\u06ff]/.test(q),n=ar?sade(q):latin(q);
    const r=TUM.filter(s=>(!k||s.k===k)&&(!n||(ar?sade(s.o).includes(n):latin(s.l).includes(n)||latin(s.a).includes(n))));if(n)r.sort((a,b)=>(ar?sade(b.o)===n:latin(b.l)===n)-(ar?sade(a.o)===n:latin(a.l)===n));
    $('#say').textContent=r.length+' kelime';$('#sl').innerHTML=r.map(s=>`<div>${O(s.o)}<b>${esc(s.l)}</b><small>${esc(s.a&&s.a!==s.l?s.a:'')}${s.k?`${s.a!==s.l?' · ':''}${KOKEN[s.k]}`:''}</small></div>`).join('')||'<p>Bu listede yok. Kef\'i g ya da n olarak dene, eki çıkarıp ara.</p>'};
  $('#ara').oninput=f;$('#skok').onchange=f;f()},
araclar(){main.innerHTML=`<div class="band"><div><h1 style="margin-bottom:28px">Araçlar</h1><div class="arac">
  <section class="gen"><h2>Vezin tezgâhı</h2><p>Bir kök seç, türevlerini kalıplarıyla gör.</p><div class="sat" id="kokler">${KOKLER.map((k,i)=>`<button data-i="${i}" aria-pressed="false">${O(k[0])}</button>`).join('')}</div><div id="kokson"></div></section>
  <section><h2>Tarih çevirici</h2><div class="sat"><select id="ttur" aria-label="Takvim"><option value="r">Rûmî</option><option value="h">Hicrî</option><option value="m">Miladî</option></select><input id="tg" aria-label="Gün" inputmode="numeric" style="width:64px" value="31"><select id="ta" aria-label="Ay"></select><input id="ty" aria-label="Yıl" inputmode="numeric" style="width:88px" value="1325"></div><div id="tson" style="margin-top:14px"></div><p class="dim kck">Hicrî sonuçlar hesaba dayalıdır, belgedeki tarihle ±1 gün oynayabilir. 1582'den önceki miladî tarihler Jülyen takvimindedir. Rûmî takvim Mart 1256 (1840) sonrası için hesaplanır.</p></section>
  <section><h2>Ebced hesaplayıcı</h2><input id="eb" class="yaz" value="لاله" aria-label="Osmanlıca kelime ya da mısra"><p class="son" id="ebs" style="margin:10px 0 2px"></p><p id="eba"></p><label class="sat" style="font-weight:400"><input type="checkbox" id="eb4" style="min-height:0;width:20px;height:20px">Yuvarlak te ({ة}) 400 sayılsın (yoksa 5)</label><p class="dim kck">Şedde tek harf, medli elif 1 sayılır.</p></section>
  <section class="gen"><h2>Osmanlıca klavye</h2><textarea id="kt" class="yaz" rows="3" aria-label="Osmanlıca metin"></textarea><div id="kk"></div><div class="sat" style="margin-top:12px"><button id="kop">Kopyala</button><button id="sil">Temizle</button><span id="kd" class="dim" aria-live="polite"></span></div></section>
  ${window.OSM_PWA?`<section class="gen"><h2>İlerlemeyi başka cihaza taşı</h2><p>İlerlemen yalnız bu cihazda durur. Burada kodu kopyala, öteki cihazda aynı kutuya yapıştırıp Yükle'ye bas; iki ilerleme birleşir, hiçbiri silinmez.</p><textarea id="ik" rows="3" style="width:100%" aria-label="İlerleme kodu" autocapitalize="off" spellcheck="false"></textarea><div class="sat" style="margin-top:10px"><button id="ial">Kodu kopyala</button><button id="iyuk">Yükle</button><span id="id" class="dim" aria-live="polite"></span></div></section>`:''}
  <section class="gen" id="hoca" hidden><h2>Hocaya sor</h2><p>Bir cümle yapıştır ya da soru sor; Claude okunuşunu, ek ve tamlamalarını açıklasın. Yanılabilir: özel adları ve tarihleri kaynaktan doğrula.</p><textarea id="hs" rows="3" style="width:100%" aria-label="Sorun ya da metnin" placeholder="Örnek: بو خصوصده مساعده بیورلمق رجا اولنور cümlesini çöz"></textarea><div class="sat" style="margin-top:10px"><button class="ana" id="hb">Sor</button></div><div class="cevap" id="hc" hidden></div></section>
  </div></div></div>`.replace('{ة}',O('ة'));aracKur()}
};

/* ---- Harf paneli ve yazma tahtası ---- */
function harfGoster(i){const h=HARFLER[i],[o,l]=h[6].split('='),b=h[3]==='1';
  $$('.harfler button').forEach((x,j)=>x.setAttribute('aria-pressed',i===j));
  $('#harf').innerHTML=`<h2>${h[1]}</h2><p><b>Ses:</b> ${h[2]} · <b>Ebced:</b> ${h[4]} · ${b?'iki yana bağlanır':'sola bağlanmaz'}</p>
  <div class="bicim">${[['yalın',h[0]],['başta',b?h[0]+ZWJ:h[0]],['ortada',b?ZWJ+h[0]+ZWJ:ZWJ+h[0]],['sonda',ZWJ+h[0]]].map(([a,x])=>`<div><span class="o" lang="ota">${x}</span>${a}</div>`).join('')}</div>
  <p style="margin-top:14px">${satir(h[5])} Örnek: ${O(o)} ${esc(l)}.</p>
  <canvas id="tahta" aria-label="Harfin üstünden çizme alanı"></canvas><div class="sat" style="margin-top:10px"><button id="tsil">Temizle</button><button id="tyazi" aria-pressed="false">Rik'a biçimi</button><span id="tpuan" class="sonuc" aria-live="polite">Gri harfin üstünden çiz.</span></div><p style="margin-top:10px"><a href="#yazi" id="hy">Bu harfi dört biçimiyle elle çalış</a></p>`;$('#hy').onclick=()=>{ayar.ytur='harf';ayar.yi=i*4};
  const c=$('#tahta'),x=c.getContext('2d'),w=c.width=480,H=c.height=360;let riq=false,iz=[],cz=false;
  const harf=(k,renk)=>{k.save();k.fillStyle=renk;k.textAlign='center';k.textBaseline='alphabetic';k.font=`210px ${riq&&h[0]!=='ڭ'?"'Aref Ruqaa'":"'Amiri'"}`;const m=k.measureText(h[0]);const yk=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent;k.fillText(h[0],w/2,H/2+yk/2-m.actualBoundingBoxDescent);k.restore()};
  const cizgi=(k,renk)=>{k.strokeStyle=renk;k.lineWidth=20;k.lineCap=k.lineJoin='round';for(const s of iz){k.beginPath();s.forEach((p,j)=>j?k.lineTo(...p):k.moveTo(...p));if(s.length===1)k.lineTo(s[0][0]+.1,s[0][1]);k.stroke()}};
  const cs=getComputedStyle(document.body);
  const boya=()=>{x.clearRect(0,0,w,H);x.globalAlpha=.24;harf(x,cs.color);x.globalAlpha=1;cizgi(x,getComputedStyle($('#harf .bicim .o')).color)};
  const puan=()=>{const mk=f=>{const k=document.createElement('canvas');k.width=w;k.height=H;const y=k.getContext('2d');f(y);return y.getImageData(0,0,w,H).data};const a=mk(k=>harf(k,'#000')),b2=mk(k=>cizgi(k,'#000'));let g=0,o=0,t=0;for(let j=3;j<a.length;j+=16){const A=a[j]>90,B=b2[j]>90;g+=A;t+=B;o+=A&&B}const kap=o/g,dis=(t-o)/Math.max(t,1);return[kap,dis]};
  const yer=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*w/r.width,(e.clientY-r.top)*H/r.height]};
  c.onpointerdown=e=>{cz=true;c.setPointerCapture(e.pointerId);iz.push([yer(e)]);boya()};c.onpointermove=e=>{if(cz){iz.at(-1).push(yer(e));boya()}};
  c.onpointerup=c.onpointercancel=()=>{if(!cz)return;cz=false;const[k,d]=puan();$('#tpuan').textContent=k<.8?`Harfin %${Math.round(k*100)}'i kaplandı.`:d>.6?'Harf tamam, ama çizgi çok taşmış.':'Güzel. Şimdi gri harfe bakmadan yazmayı dene.'};
  $('#tsil').onclick=()=>{iz=[];boya();$('#tpuan').textContent=''};$('#tyazi').onclick=e=>{riq=!riq;e.target.setAttribute('aria-pressed',riq);iz=[];yukle()};
  const yukle=()=>{boya();document.fonts?.load(`210px '${riq?'Aref Ruqaa':'Amiri'}'`,h[0]).then(()=>{if(c.isConnected)boya()}).catch(()=>{})};yukle()}

/* ---- Sorular ---- */
const hazir=q=>({s:satir(q[0]),d:satir(q[1]),y:q.slice(2,5).map(satir),a:satir(q[5]||'')});
function celdir(k,al,havuz=TUM){const d=al(k),say=x=>{const a=latin(x.l),b=latin(k.l);return(a[0]===b[0]?2:0)+(Math.abs(a.length-b.length)<2?1:0)+(a.at(-1)===b.at(-1)?1:0)+Math.random()};
  const ay=new Set([d]),r=[];for(const h of[havuz,TUM])for(const x of h.filter(x=>x.id!==k.id&&al(x)&&sade(x.o)!==sade(k.o)).sort((a,b)=>say(b)-say(a))){const v=al(x);if(r.length<3&&!ay.has(v)){ay.add(v);r.push(v)}}return r}
function soruYap(k,tur,havuz){const buy=O(k.o),an=k.a&&k.a!==k.l?` (${k.a})`:'';
  if(tur==='yaz4')return{s:`<b>${esc(k.l)}</b>${esc(an)} nasıl yazılır?`,d:O(k.o),y:celdir(k,x=>x.o).map(x=>O(x)),a:`${buy} = ${esc(k.l)}`,k};
  if(tur==='anlam')return{s:`${buy} ne demektir?`,d:esc(k.a),y:celdir(k,x=>x.a).map(esc),a:`${buy} ${esc(k.l)}: ${esc(k.a)}`,k};
  return{s:`${buy} nasıl okunur?`,d:esc(k.l),y:celdir(k,x=>x.l,havuz).map(esc),a:`${buy} ${esc(k.l)}${esc(an)}`,k}}
function siklar(kap,q,son){const s=kar([[q.d,1],...q.y.map(y=>[y,0])]);kap.innerHTML=`<div class="sik">${s.map(x=>`<button>${x[0]}</button>`).join('')}</div>`;
  const b=$$('button',kap);b.forEach((e,i)=>e.onclick=()=>{b.forEach((t,j)=>{t.disabled=true;if(s[j][1])t.classList.add('d')});if(!s[i][1])e.classList.add('y');son(!!s[i][1])})}
function sinav(kap,ad,sorular,bitti){let i=0,dg=0;
  const c=()=>{const q=sorular[i];kap.innerHTML=`<h2>${ad}</h2><p class="dim">${i+1} / ${sorular.length}</p><p style="font-size:20px;margin:0">${q.s}</p><div class="sk"></div><div class="sonuc" aria-live="polite"></div>`;
    siklar($('.sk',kap),q,ok=>{dg+=ok;if(q.k)tekrar(q.k.id,ok);$('.sonuc',kap).innerHTML=`<p style="font-weight:400">${ok?'<b>Doğru.</b>':'<b>Yanlış.</b>'} ${q.a}</p>`;const b=document.createElement('button');b.className='ana';b.textContent=i+1<sorular.length?'Sonraki soru':'Sonucu gör';b.onclick=()=>{i++;i<sorular.length?c():son()};$('.sonuc',kap).append(b);b.focus({preventScroll:true})})};
  const son=()=>{const p=Math.round(dg/sorular.length*100),m=bitti(p);kap.innerHTML=`<h2>${ad}</h2><p class="son">%${p}</p><p>${sorular.length} sorudan ${dg} doğru. ${m}</p><button class="ana">Yeniden çöz</button>`;$('button',kap).onclick=()=>{i=dg=0;sorular=kar(sorular);c()}};
  c()}

/* ---- Alıştırma ---- */
const ayar={};let sonK='';
function alistir(){const mod=$('#amod').value,g=$('#akonu').value,kap=$('#kart');kap.className=$('#ayazi').value;
  let h=g==='tekrar'?vadeli():g==='hepsi'?TUM:SOZ.filter(s=>s.konu===KONULAR[+g]);if(mod==='anlam')h=h.filter(k=>k.a&&k.a!==k.l);
  if(!h.length){kap.innerHTML=`<p>${g==='tekrar'?'Bugünlük tekrar bitti. Yeni kelime için üstten bir grup seç.':'Bu grupta anlamı okunuşundan farklı kelime yok; "Oku" türünü dene.'}</p>`;return}
  const ag=k=>{const s=S.srs[k.id];return(s?6-s[0]:4)*Math.random()+(k.id===sonK?-9:0)};const k=[...h].map(x=>[ag(x),x]).sort((a,b)=>b[0]-a[0])[0][1];sonK=k.id;
  const an=k.a&&k.a!==k.l?`: ${k.a}`:'';
  kap.innerHTML=`<div class="dev ${mod==='yaz'?'l':''}">${mod==='yaz'?esc(k.l)+(an?`<div class="dim" style="font-size:18px;font-weight:400">${esc(k.a)}</div>`:''):O(k.o).replace('class="o','style="font-size:1em" class="o')}</div><div id="cv"></div><div class="sonuc" id="sn" aria-live="polite"></div>`;
  const bit=(ok,ek='')=>{tekrar(k.id,ok);$('#sn').innerHTML=`<p>${ok?'Doğru':'Yanlış'}: ${O(k.o)} ${esc(k.l)}${esc(an)} ${ek}</p><button class="ana" id="ileri">Sonraki</button>`;$('#ileri').onclick=alistir;$('#ileri').focus({preventScroll:true})};
  if(mod==='oku'||mod==='anlam')siklar($('#cv'),soruYap(k,mod),bit);
  else if(mod==='oku2'){$('#cv').innerHTML=`<form class="sat" style="justify-content:center"><input id="yt" aria-label="Okunuşu" autocomplete="off" autocapitalize="off" placeholder="okunuşu"><button class="ana">Kontrol et</button></form>`;$('#yt').focus({preventScroll:true});
    $('form',kap).onsubmit=e=>{e.preventDefault();const v=latin($('#yt').value);if(!v)return;$('#yt').disabled=$('form button',kap).disabled=true;const hep=TUM.filter(x=>sade(x.o)===sade(k.o)).flatMap(x=>x.l.split('/').map(latin));const kn=k.l.split('/').map(latin).includes(v),bs=!kn&&hep.includes(v);bit(kn||bs,bs?'(senin okuyuşun da bu yazımla mümkün)':'')}}
  else{$('#cv').innerHTML=`<input id="yt" class="yaz" aria-label="Osmanlıca yazılışı" autocomplete="off"><div id="kk"></div><div class="sat" style="margin:12px 0"><button class="ana" id="kn">Kontrol et</button><button id="ip">İlk harfi göster</button></div>`;klavye($('#kk'),$('#yt'));
    let y=0;$('#ip').onclick=()=>{y=1;$('#yt').value=k.o[0]};$('#yt').onkeydown=e=>{if(e.key==='Enter')$('#kn').click()};
    $('#kn').onclick=()=>{const v=$('#yt').value;if(!v.trim())return;$('#kn').disabled=$('#ip').disabled=true;const hep=TUM.filter(x=>latin(x.l)===latin(k.l)).map(x=>sade(x.o));bit(hep.includes(sade(v))&&!y,y?'(ipucuyla)':'')}}}

/* ---- Elle yazma: harf, kelime, cümle, defter ---- */
const TARIF=[['ا','Yukarıdan aşağı tek çizgi. Sağdan bağlanınca aşağıdan yukarı çıkar.'],['بپتث','Sağdan başla, sığ tekneyi sola çek, ucu hafif kaldır. Noktalar en son.'],['جچحخ','Üstteki kısa başı soldan sağa çiz, sonra karnı sola ve aşağı doğru büyük bir yayla dön.'],['دذ','Yukarıdan sola kırılan kısa bir köşe. Satırın üstünde kalır.'],['رزژ','Kısa bir yay: satırdan başlar, sola aşağı kayar.'],['سش','Sağdan sola iki küçük diş, ardından derin çanak. Rik\'ada dişler tek düz çizgi olur.'],['صض','Önce yatık halka, sonra küçük diş, sonra çanak.'],['طظ','Önce yatık halka, dik çizgi sonra yukarıdan iner.'],['عغ','Küçük c gibi bir ağız, altına büyük kuyruk. Ortada ağız kapanıp üçgene döner.'],['ف','Küçük halka, sonra satır boyunca sola uzun tekne.'],['ق','Küçük halka, sonra satırın altına inen derin çanak.'],['كگڭ','Dik gövde ve satırda sola giden taban. Üst çizgi ya da içteki küçük işaret en son.'],['ل','Yukarıdan in, satırın altında sola çanak yap.'],['م','Küçük halkayı doldurur gibi dön, kuyruğu aşağı indir.'],['ن','Satırın altına inen derin çanak, nokta ortasının üstünde.'],['و','Küçük halka, ardından re gibi sola inen kuyruk.'],['ه','Yalın hâli kapalı bir damla. Başta iki gözlü, ortada altlı üstlü kıvrım.'],['ی','Baş sağa kıvrılır, sonra geniş tekne sola döner. Sonda nokta konmaz.']];
const NOKTA=/[بپتثجچخذزژشضظغفقنڭةۀ]|ی(?=.)/;
const BIC=['yalın','başta','ortada','sonda'];
const HF=HARFLER.flatMap(h=>BIC.map((b,j)=>{const k=h[3]==='1';return{o:j===0||(j===1&&!k)?h[0]:j===1?h[0]+'ـ':j===2&&k?'ـ'+h[0]+'ـ':'ـ'+h[0],l:h[1],a:b,id:'h:'+h[0]+j,h:h[0],harf:1}}));
const CUM=METINLER.flatMap(m=>m.sat.map((x,i)=>({o:x[0],l:x[1],a:m.ad,id:'c:'+m.id+i}))).filter(x=>x.o.split(/\s+/).length<=6);
let defter=null;
const YT=['ytur','yad','yyazi','yuc','ykal','yset'];try{const o=JSON.parse(localStorage.getItem('osm-yazi')||'{}');for(const k of YT)if(o[k]!=null)ayar[k]=o[k]}catch{}
const yaziSakla=()=>{try{localStorage.setItem('osm-yazi',JSON.stringify(Object.fromEntries(YT.map(k=>[k,ayar[k]]))));if(defter)localStorage.setItem('osm-defter',JSON.stringify(defter))}catch{}};
addEventListener('pagehide',yaziSakla);document.addEventListener('visibilitychange',()=>{if(document.hidden)yaziSakla()});
const defterOku=()=>{if(defter)return;try{defter=JSON.parse(localStorage.getItem('osm-defter'))}catch{}if(!Array.isArray(defter)||!defter.length)defter=[[]]};

/* Çizim yüzeyi. Noktalar tuvalin genişliğine göre 0–2000 arası tam sayı; [x,y,basınç(1–20)] düz dizi. */
function yuzey(c,{ciz,bitti}){const x=c.getContext('2d');let iz=[],su=null,kalem=false,silgi=false,W=1,H=1;
  const olc=()=>{const r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);if(!r.width)return;W=c.width=Math.round(r.width*d);H=c.height=Math.round(r.height*d);boya()};
  const parca=(k,s,i,renk,ol)=>{const z=W/2000*ol,b=(ayar.yuc==='kamis'?22:13)*z*(ayar.ykal||1);k.strokeStyle=k.fillStyle=renk;k.lineCap=k.lineJoin='round';const p=j=>[s[j]*W/2000,s[j+1]*W/2000,s[j+2]/10],B=p(i),A=i?p(i-3):B;
    if(ayar.yuc==='kamis'){const nx=b*.42,ny=b*.36;k.lineWidth=Math.max(1,b*.16);k.beginPath();k.moveTo(A[0]-nx,A[1]-ny);k.lineTo(A[0]+nx,A[1]+ny);k.lineTo(B[0]+nx,B[1]+ny);k.lineTo(B[0]-nx,B[1]-ny);k.closePath();k.fill();k.stroke()}
    else{k.lineWidth=b*(.35+.65*(A[2]+B[2])/2);k.beginPath();k.moveTo(A[0],A[1]);k.lineTo(B[0]+(i?0:.1),B[1]);k.stroke()}};
  const renk=()=>getComputedStyle(c).color;
  const boya=()=>{x.clearRect(0,0,W,H);ciz(x,W,H);const r=renk();for(const s of iz)for(let i=0;i<s.length;i+=3)parca(x,s,i,r,1)};
  const nok=e=>{const r=c.getBoundingClientRect();return[Math.round((e.clientX-r.left)/r.width*2000),Math.round((e.clientY-r.top)/r.width*2000),e.pointerType==='pen'?Math.max(2,Math.min(20,Math.round((e.pressure||.5)*20))):10]};
  const sil=p=>{const n=iz.length;iz=iz.filter(s=>{for(let i=0;i<s.length;i+=3){const j=Math.max(0,i-3),dx=s[i]-s[j],dy=s[i+1]-s[j+1],u=Math.max(0,Math.min(1,((p[0]-s[j])*dx+(p[1]-s[j+1])*dy)/(dx*dx+dy*dy||1)));if((s[j]+u*dx-p[0])**2+(s[j+1]+u*dy-p[1])**2<900)return false}return true});if(iz.length!==n)boya()};
  let pid=null;
  c.onpointerdown=e=>{if(e.pointerType==='pen'&&!kalem){kalem=true;if(pid!==null){su&&iz.pop();pid=su=null;boya()}}
    if(kalem&&e.pointerType==='touch'||pid!==null||e.button>0&&e.button!==5)return;e.preventDefault();pid=e.pointerId;try{c.setPointerCapture(pid)}catch{}
    const p=nok(e);if(silgi||e.button===5){su=null;sil(p);return}su=[...p];iz.push(su);parca(x,su,0,renk(),1)};
  c.onpointermove=e=>{if(e.pointerId!==pid)return;const r=renk(),l=e.getCoalescedEvents?.()||[];for(const q of l.length?l:[e]){const p=nok(q);if(!su){sil(p);continue}const n=su.length;if((p[0]-su[n-3])**2+(p[1]-su[n-2])**2<9)continue;su.push(...p);parca(x,su,n,r,1)}};
  c.onpointerup=c.onpointercancel=e=>{if(e.pointerId!==pid)return;if(e.type==='pointercancel'&&su){iz.pop();boya()}pid=su=null;bitti?.(iz)};
  c.oncontextmenu=e=>e.preventDefault();
  const ro=new ResizeObserver(()=>{if(!c.isConnected)return ro.disconnect();olc()});ro.observe(c);
  return{boya,al:()=>iz,koy:v=>{iz=v;boya()},geri(){iz.pop();boya();bitti?.(iz)},temizle(){iz=[];boya();bitti?.(iz)},silgi:v=>silgi=v,olcu:()=>[W,H]}}

const yfont=()=>ayar.yyazi==='rika'?'Aref Ruqaa':ayar.yyazi==='talik'?'Noto Nastaliq Urdu':'Amiri';
/* Aref Ruqaa ve Noto Nastaliq'te ڭ yok; el yazısında da işaretsiz yazılır */
const ymet=o=>{const t=gor(o);return ayar.yyazi&&ayar.yyazi!=='nesih'?t.replace(/ڭ/g,'ك'):t};
function yerles(k,t,W,H){k.font=`200px '${yfont()}'`;k.direction='rtl';k.textAlign='center';k.textBaseline='alphabetic';const m=k.measureText(t),w=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,a=m.actualBoundingBoxAscent,d=m.actualBoundingBoxDescent;
  const f=Math.min(W*.86/w,H*.7/(a+d),H*.0036);return{f:200*f,x:W/2+(m.actualBoundingBoxLeft-m.actualBoundingBoxRight)*f/2,y:H/2+(a-d)*f/2}}
function ornekCiz(k,t,W,H,renk,al=1){const p=yerles(k,t,W,H);k.save();k.globalAlpha=al;k.fillStyle=renk;k.font=`${p.f}px '${yfont()}'`;k.fillText(t,p.x,p.y);k.restore();return p}
/* Benzerlik 0–100: örneğin ne kadarı kaplandı ve çizginin ne kadarı örneğe yakın. Ezberde konum ve boy farkı düzeltilir. */
function benzer(iz,t,oran,sabit){const W=400,H=Math.round(W*oran),mk=f=>{const c=document.createElement('canvas');c.width=W;c.height=H;const k=c.getContext('2d',{willReadFrequently:true});f(k);return k.getImageData(0,0,W,H).data};
  let p;const T=mk(k=>{p=ornekCiz(k,t,W,H,'#000')}),kut=D=>{let a=W,b=H,c=0,d=0;for(let i=3,n=0;i<D.length;i+=4,n++)if(D[i]>90){const x=n%W,y=n/W|0;a=Math.min(a,x);c=Math.max(c,x);b=Math.min(b,y);d=Math.max(d,y)}return[a,b,c,d]};
  const TB=kut(T);let n=iz.map(s=>{const r=[];for(let i=0;i<s.length;i+=3)r.push([s[i]*W/2000,s[i+1]*W/2000]);return r}),q=n.flat();
  if(!sabit&&q.length){const X=q.map(a=>a[0]),Y=q.map(a=>a[1]),mn=A=>A.reduce((a,b)=>Math.min(a,b)),mx=A=>A.reduce((a,b)=>Math.max(a,b)),a=mn(X),b=mn(Y),c=mx(X),d=mx(Y),s=Math.min(4,Math.max(TB[2]-TB[0],TB[3]-TB[1])/Math.max(c-a,d-b,4));n=n.map(z=>z.map(([x,y])=>[(x-(a+c)/2)*s+(TB[0]+TB[2])/2,(y-(b+d)/2)*s+(TB[1]+TB[3])/2]))}
  const R=Math.max(5,p.f*(sabit?.06:.085)),yol=(k,w)=>{k.lineWidth=w;k.lineCap=k.lineJoin='round';for(const z of n){k.beginPath();z.forEach((a,i)=>i?k.lineTo(...a):k.moveTo(...a));if(z.length===1)k.lineTo(z[0][0]+.1,z[0][1]);k.stroke()}};
  const kal=mk(k=>yol(k,2*R)),ince=mk(k=>yol(k,2)),gen=mk(k=>{ornekCiz(k,t,W,H,'#000');k.font=`${p.f}px '${yfont()}'`;k.lineWidth=2*R;k.lineJoin='round';k.strokeText(t,p.x,p.y)});
  let t0=0,t1=0,i0=0,i1=0;for(let i=3;i<T.length;i+=4){if(T[i]>90){t0++;t1+=kal[i]>90}if(ince[i]>90){i0++;i1+=gen[i]>90}}const K=t1/(t0||1),D=i1/(i0||1);return Math.round(100*2*K*D/(K+D||1))}

function yaziKur(){ayar.ytur??='harf';ayar.yad??='ust';ayar.yyazi??='nesih';ayar.yuc??='kalem';ayar.ykal??=1;ayar.yi??=0;
  const T=[['harf','Harf'],['kelime','Kelime'],['cumle','Cümle'],['defter','Serbest defter']];
  main.innerHTML=`<div class="band yz"><div><h1 style="margin-bottom:16px">Yazı</h1><div class="sat" id="ytur">${T.map(([k,t])=>`<button data-t="${k}" aria-pressed="${ayar.ytur===k}">${t}</button>`).join('')}</div><div id="yg"></div></div></div>`;
  $$('#ytur button').forEach(b=>b.onclick=()=>{ayar.ytur=b.dataset.t;ayar.yi=0;yaziKur()});
  ayar.ytur==='defter'?defterKur():calisKur()}
const uclar=()=>`<select id="yuc" aria-label="Uç"><option value="kalem">Kalem</option><option value="kamis">Kamış uç</option></select><select id="ykal" aria-label="Kalınlık"><option value=".6">İnce</option><option value="1">Orta</option><option value="1.7">Kalın</option></select>`;
const ucKur=Y=>{for(const i of['yuc','ykal']){const e=$('#'+i);e.value=String(ayar[i]).replace(/^0/,'');e.onchange=()=>{ayar[i]=i==='ykal'?+e.value:e.value;Y.boya()}}};
const YAZILAR=`<select id="yyazi" aria-label="Yazı türü"><option value="nesih">Nesih</option><option value="rika">Rik'a</option><option value="talik">Ta'lik</option></select>`;

function calisKur(){const tur=ayar.ytur,v=vadeli();
  const set=()=>{if(tur==='harf')return HF;if(tur==='cumle')return CUM;const g=ayar.yset??='k0';return g==='tekrar'?v:g[0]==='d'?DERSLER[g.slice(1)-1].kel.filter(k=>k.l):SOZ.filter(s=>s.konu===KONULAR[+g.slice(1)])};
  if(tur==='kelime'&&ayar.yset==='tekrar'&&!v.length)ayar.yset='k0';
  const L=set();if(ayar.yi>=L.length||ayar.yi<0)ayar.yi=0;const e=L[ayar.yi];
  const AS=[['ust','Üstünden yaz'],['bak','Bakarak yaz'],['ezber','Ezberden yaz']];
  $('#yg').innerHTML=`<div class="sat" style="margin:12px 0">${tur==='kelime'?`<select id="yset" aria-label="Kelime grubu">${v.length?`<option value="tekrar">Bugünün tekrarı (${v.length})</option>`:''}${KONULAR.map((k,i)=>`<option value="k${i}">${k}</option>`).join('')}${DERSLER.filter(d=>d.kel.some(k=>k.l)).map(d=>`<option value="d${d.no}">Ders ${d.no}: ${d.t}</option>`).join('')}</select>`:tur==='harf'?`<select id="yhar" aria-label="Harf">${HARFLER.map((h,i)=>`<option value="${i}">${h[1]}${BIC.every((_,j)=>S.el['h:'+h[0]+j])?' ✓':''}</option>`).join('')}</select>`:''}<select id="yad" aria-label="Aşama">${AS.map(([k,t])=>`<option value="${k}">${t}</option>`).join('')}</select>${YAZILAR}${uclar()}</div>
  <div class="yust"><div id="yor" class="${ayar.yyazi}">${ayar.yad==='bak'?O(ymet(e.o)):''}</div><div><b>${esc(e.l)}</b>${e.a&&e.a!==e.l?` <span class="dim">${esc(e.a)}</span>`:''}<br><span class="dim kck">${ayar.yi+1} / ${L.length}</span></div></div>
  <canvas id="yt2" class="ytahta ${tur}" aria-label="Elle yazma alanı"></canvas>
  <div class="sat" style="margin-top:12px"><button id="yger">Geri al</button><button id="ytem">Temizle</button><button class="ana" id="ykon">Kontrol et</button><span style="flex:1"></span><button id="yon">Önceki</button><button id="yso">Sonraki</button></div>
  <div class="sonuc" id="ysn" aria-live="polite" style="margin-top:12px;font-weight:400">${tur==='harf'?`<p>${esc(TARIF.find(t=>t[0].includes(e.h))?.[1]||'')}</p>`:tur==='kelime'?'<p>Önce kelimenin gövdesini hiç kaldırmadan yaz, noktaları en son koy.</p>':'<p>Sağdan başla, harfleri çizgiye oturt.</p>'}</div>`;
  const git=n=>{ayar.yi=(ayar.yi+n+L.length)%L.length;calisKur()};
  let goster=ayar.yad==='ust';const t=ymet(e.o),c=$('#yt2');
  const Y=yuzey(c,{ciz:(k,W,H)=>{const cs=getComputedStyle(document.body),p=yerles(k,t,W,H);k.save();k.globalAlpha=.35;k.strokeStyle=cs.color;k.lineWidth=1;k.setLineDash([6,6]);k.beginPath();k.moveTo(W*.03,p.y);k.lineTo(W*.97,p.y);k.stroke();k.restore();if(goster)ornekCiz(k,t,W,H,goster==='son'?getComputedStyle($('#ykon')).backgroundColor:cs.color,goster==='son'?.45:.2)}});
  document.fonts?.load(`200px '${yfont()}'`,t).then(()=>{if(c.isConnected)Y.boya()}).catch(()=>{});
  ucKur(Y);const sec=(i,f)=>{const s=$('#'+i);if(s){s.value=f==='yhar'?String(ayar.yi>>2):ayar[i];s.onchange=()=>{if(f==='yhar')ayar.yi=s.value*4;else{ayar[i]=s.value;if(i==='yset')ayar.yi=0}calisKur()}}};
  sec('yset');sec('yhar','yhar');sec('yad');sec('yyazi');
  $('#yger').onclick=()=>Y.geri();$('#ytem').onclick=()=>{goster=ayar.yad==='ust';Y.temizle()};$('#yon').onclick=()=>git(-1);$('#yso').onclick=()=>git(1);
  $('#ykon').onclick=()=>{const iz=Y.al(),sn=$('#ysn');if(!iz.length){sn.innerHTML='<p>Önce tahtaya yaz.</p>';return}
    const[W,H]=Y.olcu(),p=benzer(iz,t,H/W,ayar.yad==='ust'),kisa=iz.some(s=>{const X=s.filter((_,i)=>i%3===0),Z=s.filter((_,i)=>i%3===1);return Math.max(...X)-Math.min(...X)<90&&Math.max(...Z)-Math.min(...Z)<90});goster='son';Y.boya();
    const nk=NOKTA.test(t.replace(/[ـ\u200c]/g,''))&&!kisa&&iz.length>0;
    sn.innerHTML=`<p><b>Örneğe benzerlik %${p}.</b> ${p>=75?'Çok yakın.':p>=50?'Tanınıyor; kırmızı örnekle farkına bak.':'Kırmızı örnekle karşılaştır, sonra bir daha dene.'}${nk?' Noktaları unutmuş olabilirsin.':''} <span class="dim">Ölçü yazı tipine göredir; okunaklı ama farklı bir el düşük puan alabilir. Kararı sen ver:</span></p><div class="sat"><button class="ana" id="yev">Oldu, sıradaki</button><button id="yha">Bir daha yaz</button></div>`;
    $('#yev').onclick=()=>{if(e.harf){S.el[e.id]=(S.el[e.id]||0)+1;S.gun[bugun()]=(S.gun[bugun()]||0)+1;kaydet()}else if(tur==='kelime'&&ayar.yad==='ezber')tekrar(e.id,true);else{S.gun[bugun()]=(S.gun[bugun()]||0)+1;kaydet()}
      const kalan=tur==='kelime'&&ayar.yset==='tekrar'&&ayar.yad==='ezber';kalan?calisKur():git(1)};
    $('#yha').onclick=()=>{if(tur==='kelime'&&ayar.yad==='ezber')tekrar(e.id,false);goster=ayar.yad==='ust';Y.temizle();sn.innerHTML=''}};
}

function defterKur(){defterOku();let s=Math.min(ayar.ysay||0,defter.length-1);ayar.ymet??='';ayar.ysat??=0;
  $('#yg').innerHTML=`<div class="sat" style="margin:12px 0"><select id="ymet" aria-label="Kopyalanacak metin"><option value="">Örnek metin yok</option>${METINLER.map(m=>`<option value="${m.id}">${esc(m.ad)}</option>`).join('')}</select>${YAZILAR}${uclar()}</div><div id="yorn"></div>
  <canvas id="yt2" class="ytahta defter" aria-label="Serbest yazma sayfası"></canvas>
  <div class="sat" style="margin-top:12px"><button id="yger">Geri al</button><button id="ysil" aria-pressed="false">Silgi</button><button id="ytem">Sayfayı temizle</button><span style="flex:1"></span><button id="yon">Önceki sayfa</button><span id="yno"></span><button id="yso"></button></div><p class="dim kck" id="ydu" aria-live="polite" style="margin-top:10px">Sayfalar bu cihazda saklanır.</p>`;
  let zam;const sakla=iz=>{defter[s]=iz;clearTimeout(zam);zam=setTimeout(yazD,400)},yazD=()=>{try{localStorage.setItem('osm-defter',JSON.stringify(defter));return true}catch{if($('#ydu'))$('#ydu').textContent='Yer doldu, son yazdıkların saklanamadı. Eski sayfalardan birini temizle.'}};
  const Y=yuzey($('#yt2'),{ciz:(k,W,H)=>{k.save();k.globalAlpha=.3;k.strokeStyle=getComputedStyle(document.body).color;k.lineWidth=1;const a=W*.095;for(let y=a;y<H-4;y+=a){k.beginPath();k.moveTo(W*.02,y);k.lineTo(W*.98,y);k.stroke()}k.restore()},bitti:sakla});
  const sayfa=n=>{ayar.ysay=s=n;Y.koy(defter[s]);$('#yno').textContent=`${s+1} / ${defter.length}`;$('#yon').disabled=!s;$('#yso').textContent=s+1<defter.length?'Sonraki sayfa':'Yeni sayfa';$('#yso').disabled=s+1===defter.length&&!defter[s].length};
  const eski=Y.al;$('#yt2').addEventListener('pointerup',()=>setTimeout(()=>{$('#yso')&&($('#yso').disabled=s+1===defter.length&&!eski().length)}));
  $('#yon').onclick=()=>sayfa(s-1);$('#yso').onclick=()=>{if(s+1===defter.length)defter.push([]);sayfa(s+1);yazD()};
  $('#yger').onclick=()=>Y.geri();$('#ysil').onclick=e=>{const v=e.target.getAttribute('aria-pressed')!=='true';e.target.setAttribute('aria-pressed',v);Y.silgi(v)};
  let em=0;$('#ytem').onclick=e=>{if(!em&&Y.al().length){em=setTimeout(()=>{em=0;if(e.target.isConnected)e.target.textContent='Sayfayı temizle'},3000);e.target.textContent='Emin misin? Temizle';return}clearTimeout(em);em=0;e.target.textContent='Sayfayı temizle';Y.temizle()};
  const orn=()=>{const m=MT[ayar.ymet],k=$('#yorn');if(!m){k.innerHTML='';return}ayar.ysat=Math.min(ayar.ysat,m.sat.length-1);const x=m.sat[ayar.ysat];k.innerHTML=`<div class="yust"><div class="${ayar.yyazi}">${O(ymet(x[0]))}</div><div>${esc(x[1])}</div><div class="sat"><button id="yo1" ${ayar.ysat?'':'disabled'}>Önceki satır</button><button id="yo2" ${ayar.ysat+1<m.sat.length?'':'disabled'}>Sonraki satır</button></div></div>`;$('#yo1').onclick=()=>{ayar.ysat--;orn()};$('#yo2').onclick=()=>{ayar.ysat++;orn()}};
  $('#ymet').value=ayar.ymet;$('#ymet').onchange=e=>{ayar.ymet=e.target.value;ayar.ysat=0;orn()};$('#yyazi').value=ayar.yyazi;$('#yyazi').onchange=e=>{ayar.yyazi=e.target.value;orn()};
  ucKur(Y);orn();sayfa(s)}

/* ---- Klavye ---- */
const TUS=['ض ص ث ق ف غ ع ه خ ح','ش س ی ب ل ا ت ن م ك','ظ ط ژ ز ر ذ د پ و ج','چ گ ڭ آ أ ئ ؤ ء ة ۀ'];
function klavye(kap,hd){const ek=s=>{const a=hd.selectionStart??hd.value.length,b=hd.selectionEnd??a;hd.setRangeText(s,a,b,'end');hd.dispatchEvent(new Event('input'))};
  kap.innerHTML=`<div class="kl">${TUS.map(r=>`<div>${r.split(' ').map(h=>`<button type="button" data-h="${h}">${h}</button>`).join('')}</div>`).join('')}<div><button type="button" class="gn" data-h=" ">boşluk</button><button type="button" class="gn" data-h="${ZW}">ayır (yarım boşluk)</button><button type="button" class="gn" data-sil>geri sil</button></div></div>`;
  kap.onclick=e=>{const b=e.target.closest('button');if(!b)return;if('sil'in b.dataset){const a=hd.selectionStart,s=hd.selectionEnd;hd.setRangeText('',a===s?Math.max(0,a-1):a,s,'end');hd.dispatchEvent(new Event('input'))}else ek(b.dataset.h)}}

/* ---- Takvim: Jülyen gün sayısı (JDN) üzerinden ---- */
const jul=(y,m,d)=>{const a=(14-m)/12|0,Y=y+4800-a,M=m+12*a-3;return d+((153*M+2)/5|0)+365*Y+Math.floor(Y/4)-32083};
const greg=(y,m,d)=>{const a=(14-m)/12|0,Y=y+4800-a,M=m+12*a-3;return d+((153*M+2)/5|0)+365*Y+Math.floor(Y/4)-Math.floor(Y/100)+Math.floor(Y/400)-32045};
const coz=(c,e=0)=>{const d=Math.floor((4*c+3)/1461),f=c-Math.floor(1461*d/4),m=Math.floor((5*f+2)/153);return[100*e+d-4800+Math.floor(m/10),m+3-12*Math.floor(m/10),f-Math.floor((153*m+2)/5)+1]};
const julT=j=>coz(j+32082),gregT=j=>{const a=j+32044,b=Math.floor((4*a+3)/146097);return coz(a-Math.floor(146097*b/4),b)};
const REF=2299161,milJ=(y,m,d)=>{const g=greg(y,m,d);return g>=REF?g:jul(y,m,d)},milT=j=>j>=REF?gregT(j):julT(j);
const hicJ=(y,m,d)=>d+Math.ceil(29.5*(m-1))+(y-1)*354+Math.floor((3+11*y)/30)+1948439;
const hicT=j=>{const y=Math.floor((30*(j-1948440)+10646)/10631),m=Math.min(12,Math.ceil((j-29-hicJ(y,1,1))/29.5)+1);return[y,Math.max(1,m),j-hicJ(y,Math.max(1,m),1)+1]};
const G17=greg(1917,3,1),R0=jul(1840,3,1);
const rumJ=(y,m,d)=>y<=1332?jul(y+584+(m<3),m,d):greg(y+584,m,d);
const rumT=j=>{if(j<R0||j>greg(1925,12,31))return null;if(j>=G17){const t=gregT(j);return[t[0]-584,t[1],t[2]]}const t=julT(j);return[t[0]-584-(t[1]<3),t[1],t[2]]};
const RAY='Kânûn-ı sânî (Ocak),Şubat,Mart,Nisan,Mayıs,Haziran,Temmuz,Ağustos,Eylül,Teşrîn-i evvel (Ekim),Teşrîn-i sânî (Kasım),Kânûn-ı evvel (Aralık)'.split(','),MAY='Ocak,Şubat,Mart,Nisan,Mayıs,Haziran,Temmuz,Ağustos,Eylül,Ekim,Kasım,Aralık'.split(','),HAY='Muharrem,Safer,Rebîülevvel,Rebîülâhir,Cemâziyelevvel,Cemâziyelâhir,Receb,Şaban,Ramazan,Şevval,Zilkade,Zilhicce'.split(','),HK='م ص را ر جا ج ب ش ن ل ذا ذ'.split(' '),GUN='Pazartesi,Salı,Çarşamba,Perşembe,Cuma,Cumartesi,Pazar'.split(',');
const rk=n=>String(n).replace(/\d/g,c=>'٠١٢٣٤٥٦٧٨٩'[c]);
window.OSM_TEST={hicJ,hicT,rumJ,rumT,milJ,milT,harflere,TUM,sade};

function aracKur(){
  const kg=i=>{$$('#kokler button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));const k=KOKLER[i];$('#kokson').innerHTML=`<p style="margin:16px 0 0">Kök anlamı: <b>${k[1]}</b></p><div class="kart">${k[2].map(x=>{const[o,l,a,v]=x.split('=');return`<div>${O(o)}<b>${esc(l)}</b><small>${esc(a)}<br><i>${esc(v)}</i></small></div>`}).join('')}</div>`};
  $$('#kokler button').forEach((b,i)=>b.onclick=()=>kg(i));kg(0);
  const ay=()=>{const t=$('#ttur').value;$('#ta').innerHTML=(t==='h'?HAY:t==='r'?RAY:MAY).map((a,i)=>`<option value="${i+1}">${a}</option>`).join('')};
  const tc=()=>{const t=$('#ttur').value,g=+$('#tg').value,a=+$('#ta').value,y=+$('#ty').value,s=$('#tson');
    const ge=x=>x&&x[0]===y&&x[1]===a&&x[2]===g,ta=Number.isInteger(g)&&Number.isInteger(y)&&g>0&&g<32&&y>0&&y<3000;
    const j=ta?(t==='h'?hicJ:t==='r'?rumJ:milJ)(y,a,g):0;
    if(!ta||!ge((t==='h'?hicT:t==='r'?rumT:milT)(j))&&!(t==='h'&&g===30)){s.innerHTML='<p>Böyle bir gün yok ya da takvimin kapsamı dışında.</p>';return}
    const m=milT(j),h=hicT(j),r=rumT(j);
    s.innerHTML=`<p class="son" style="font-size:28px;margin:0 0 6px">${m[2]} ${MAY[m[1]-1]} ${m[0]}, ${GUN[j%7]}</p><p style="margin:0">Hicrî: ${h[2]} ${HAY[h[1]-1]} ${h[0]} · belgede ${O(rk(h[2])+' '+HK[h[1]-1]+' '+rk(h[0]),'tut')}</p><p>Rûmî: ${r?`${r[2]} ${RAY[r[1]-1]} ${r[0]}`:'bu tarih için kullanılmaz'}</p>`};
  $('#ttur').onchange=()=>{ay();tc()};['tg','ta','ty'].forEach(i=>$('#'+i).oninput=tc);ay();$('#ta').value=3;tc();
  const eb=()=>{const d=[...$('#eb').value.normalize('NFC')].flatMap(c=>{if(c==='ة')return[[c,$('#eb4').checked?400:5]];const h=AD[c]||AD[taban[c]];return h?[[c,h[4]]]:[]});$('#ebs').textContent=d.reduce((a,x)=>a+x[1],0);$('#eba').innerHTML=d.map(x=>O(x[0])+' '+x[1]).join(' + ')};
  $('#eb').oninput=eb;$('#eb4').onchange=eb;eb();
  const kt=$('#kt');kt.value=ayar.kt||'';kt.oninput=()=>ayar.kt=kt.value;klavye($('#kk'),kt);$('#sil').onclick=()=>{kt.value=ayar.kt='';kt.focus()};
  $('#kop').onclick=async()=>{try{await navigator.clipboard.writeText(kt.value);$('#kd').textContent='Kopyalandı.'}catch{kt.select();$('#kd').textContent='Kopyalanamadı; metin seçildi, elle kopyala.'}};
  if($('#ial')){const ik=$('#ik'),d=$('#id');
    $('#ial').onclick=async()=>{ik.value=btoa(JSON.stringify({ders:S.ders,srs:S.srs,gun:S.gun,el:S.el}).replace(/[\u0080-\uffff]/g,c=>'\\u'+c.charCodeAt(0).toString(16).padStart(4,'0')));ik.select();try{await navigator.clipboard.writeText(ik.value);d.textContent='Kopyalandı.'}catch{d.textContent='Kodu elle kopyala.'}};
    $('#iyuk').onclick=()=>{try{const v=JSON.parse(atob(ik.value.trim())),t=(o,f)=>Object.values(o||{}).every(f),n=Number.isFinite;if(!v||!v.ders||!v.srs||!t(v.ders,n)||!t(v.gun,n)||!t(v.srs,x=>Array.isArray(x)&&x.length===3&&x.every(n)))throw 0;birles(v);kaydet();d.textContent=`Yüklendi: ${biten()} ders bitmiş.`}catch{d.textContent='Bu kod okunamadı. Tamamını kopyaladığından emin ol.'}}}
  hocaKur()}
async function hocaKur(){let sor=null;try{sor=window.claude?.use?await claude.use('sample'):null}catch{}const b=$('#hb');if(!sor||!b)return;$('#hoca').hidden=false;
  $('#hs').value=ayar.hs||'';$('#hs').oninput=e=>ayar.hs=e.target.value;
  b.onclick=async()=>{const q=$('#hs').value.trim();if(!q)return;const c=$('#hc');c.hidden=false;c.textContent='Bakıyorum…';b.disabled=true;
    try{const r=await sor('Sen dikkatli bir Osmanlı Türkçesi hocasısın. Türkçe ve kısa cevap ver, düz metin kullan (markdown yok). Osmanlıca metin verilirse sırayla: 1) okunuşu, 2) bugünkü Türkçesi, 3) önemli kelime, ek, vezin ve tamlamalar. Emin olmadığın okumayı açıkça belirt, uydurma. Öğrencinin metni:\n\n'+q,{onText:({text})=>c.textContent=text});c.textContent=r.text}
    catch(e){c.textContent=e?.code==='rate_limited'?'Şu an sınır doldu, birazdan yeniden dene.':'Cevap alınamadı. Yeniden denemek için Sor\'a bas.'}b.disabled=false}}

/* ---- Yönlendirme ---- */
let yer='';
function ciz(){yer=location.hash.slice(1)||'ana';const[a,n]=yer.split('-');(Object.hasOwn(P,a)?P[a]:P.ana)(+n||0);
  const s=a==='ders'||a==='sinav'?'dersler':a==='metin'?'metinler':a;
  $('#nav').innerHTML=NAV.map(([h,t])=>`<a href="#${h}"${h===s?' aria-current="page"':''}>${t}</a>`).join('');$('#nav [aria-current]')?.scrollIntoView({block:'nearest',inline:'center'})}
const mb=$('#matbu'),mbC=()=>mb.setAttribute('aria-pressed',S.matbu);
mb.onclick=()=>{S.matbu=!S.matbu;mbC();kaydet();const y=scrollY;ciz();scrollTo(0,y)};mbC();
addEventListener('hashchange',()=>{ciz();scrollTo(0,0);main.focus({preventScroll:true})});
ciz();
window.claude?.hot?.snapshot?.(()=>({ayar}));window.claude?.hot?.ready?.(d=>{if(d?.ayar){Object.assign(ayar,d.ayar);if(/alistirma|araclar|yazi/.test(yer))ciz()}});
}
