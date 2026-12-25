/* Museum of Fridge Art

   fittings.js   frames, sample drawings, notes and valuations: plain lists, easy to change
   museum.js     this file: saving and loading, and the fridge door
   gallery.js    the museum itself: the trip, the room, a closer look, the audio guide
   desk.js       hanging a new drawing
   moving.js     the moving box: drawings hung on the public page go along to a copy
   flatten.js    straightens photos of paper
   keepsakes.js  postcards, invitations, posters, prints, and packing a copy of everything */
(function () {
  "use strict";
  const M = window.Museum = {};
  const F = window.Fittings;
  const SITE = !!window.MUSEUM_SITE;       // on an ordinary website, outside Claude

  /* ==================== small tools ==================== */

  const $ = s => document.querySelector(s);
  const $$ = (s, from) => Array.from((from || document).querySelectorAll(s));
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const px = v => Math.round(v * 10) / 10 + "px";
  const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const plural = (n, one) => n + " " + one;                 // Turkish needs no plural after a number
  /* Serhat’ın, İpek’in, Ece’nin, Juno’nun: the ending follows the last vowel */
  const possessive = name => {
    const low = String(name).toLocaleLowerCase("tr"), v = low.match(/[aâeıiîoöuûü](?=[^aâeıiîoöuûü]*$)/), h = { a: "ı", "â": "ı", "ı": "ı", e: "i", i: "i", "î": "i", o: "u", u: "u", "û": "u", "ö": "ü", "ü": "ü" };
    return name + "’" + (/[aâeıiîoöuûü]$/.test(low) ? "n" : "") + (v ? h[v[0]] : "i") + "n";
  };
  const number = n => n ? "No. " + String(n).padStart(4, "0") : "Numarasız";
  const newId = () => "w" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  /* tidy up a line of text and keep it to a length */
  function cut(s, n) {
    s = String(s == null ? "" : s).replace(/\s+/g, " ").trim();
    return s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s;
  }
  /* the same number for the same text, every time: used for each paper's own little tilt */
  function hash(s) {
    let x = 7;
    for (const c of String(s)) x = (x * 31 + c.codePointAt(0)) >>> 0;
    return x;
  }
  /* build an element. Text always goes in as text, never as markup. */
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    for (const k in attrs || {}) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k === "class") el.className = v;
      else if (k === "text") el.textContent = v;
      else if (k === "style") el.style.cssText = v;
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? "" : v);
    }
    kids.flat().forEach(c => { if (c != null && c !== false) el.append(c); });
    return el;
  }
  /* fill a list again without losing the keyboard's place in it. If the pressed thing is gone, "otherwise" takes over. */
  function rebuild(box, kids, otherwise) {
    const had = box.contains(document.activeElement) ? document.activeElement : null, name = b => b.id || b.dataset.key || b.textContent, key = had && name(had);
    box.replaceChildren(...kids);
    if (had) ($$("button, input", box).find(b => name(b) === key) || otherwise).focus({ preventScroll: true });
  }
  /* give up on something that never answers */
  function within(promise, ms, otherwise) {
    return Promise.race([Promise.resolve(promise), wait(ms).then(() => otherwise)]);
  }
  /* a shuffled pack of lines: every one is dealt before any comes around again */
  function deck(lines) {
    let left = [];
    return (skip) => {
      if (!left.length) left = lines.map((l, i) => [Math.random(), i]).sort((a, b) => a[0] - b[0]).map(p => p[1]);
      let at = left.findIndex(i => !(skip && skip(lines[i])));
      if (at < 0) at = 0;
      return lines[left.splice(at, 1)[0]];
    };
  }

  /* ==================== where are we? ==================== */

  /* The public page and somebody's copy behave differently. Every artifact has its own web address,
     so the page can tell which one it is. On the public page nothing is saved to a shared collection:
     what a visitor hangs stays in that visitor's browser. */
  const ORIGINAL = "ddcdc5dc-f36b-430a-9e4a-ddd01a75175b";
  const host = String(window.MUSEUM_HOST || location.hostname);
  const place = host.startsWith(ORIGINAL) ? "original" : /^[0-9a-f]{8}-[0-9a-f-]{27}\./.test(host) ? "copy" : "unknown";

  const S = M.state = {
    place,
    role: place === "original" ? "visitor" : "waiting",      // visitor, owner, guest, or waiting to find out
    status: place === "original" ? "ready" : "loading",      // loading, ready, failed, or closed (signed out)
    local: [], cloud: [],                                    // works in this browser, works in the collection
    settings: { name: "", samples: false },
    only: "",                                                // one child's drawings, "samples", or everyone's
    year: 0,                                                 // one year's drawings, or all of them
    flags: {},                                               // small things this browser remembers
    caps: {}                                                 // what claude.ai offers on this page
  };

  /* ==================== the works ==================== */

  const YEAR = new Date().getFullYear();
  const SAMPLES = F.samples.map(s => Object.assign({ origin: "sample", year: YEAR, src: "img/s/" + s.id + ".webp", thumb: "img/s/" + s.id + "-s.webp", audio: "audio/tr-" + s.id + ".mp3" }, s, { id: "s-" + s.id }));
  const KEPT = ["artist", "age", "title", "medium", "year", "frame", "said", "note", "appraisal", "desc", "ar", "at", "n", "removedAt"];

  /* whatever was saved, read it back safely */
  function tidy(d, id) {
    const at = +d.at || 0;
    return {
      id,
      artist: cut(d.artist, 60) || "Anonim",
      age: clamp(Math.round(+d.age || 0), 0, 17) || null,
      title: cut(d.title, 160) || "Adsız",
      medium: cut(d.medium, 90),
      year: Math.round(+d.year) || (at && new Date(at).getFullYear()) || YEAR,
      frame: Object.prototype.hasOwnProperty.call(F.frames, d.frame) ? d.frame : "gold",
      said: cut(d.said, 200),
      note: String(d.note || "").slice(0, 600).trim(),
      appraisal: cut(d.appraisal, 90),
      desc: cut(d.desc, 300),
      ar: clamp(+d.ar || 1.3, .25, 4),
      at, n: +d.n || 0, removedAt: +d.removedAt || 0
    };
  }
  function kept(w) {
    const o = {};
    KEPT.forEach(k => { if (w[k] != null && w[k] !== "" && w[k] !== 0) o[k] = w[k]; });
    return o;
  }
  const newest = (a, b) => b.at - a.at || b.n - a.n;
  const everything = () => S.cloud.concat(S.local);
  const own = () => everything().filter(w => !w.removedAt).sort(newest);
  const stored = () => everything().filter(w => w.removedAt).sort((a, b) => b.removedAt - a.removedAt);
  const find = id => everything().concat(SAMPLES).find(w => w.id === id) || null;
  const nextNumber = () => everything().reduce((m, w) => Math.max(m, w.n), 0) + 1;
  const showSamples = () => S.role === "visitor" || (S.role !== "waiting" && S.settings.samples);
  const owner = () => S.role === "owner";
  const mayChange = w => w.origin === "local" || (w.origin === "cloud" && owner());

  /* the drawing from the desk drawer: it is nobody's child */
  const borrowed = w => w.artist === F.borrow.artist && w.title === F.borrow.title;

  /* hung in a browser that keeps no pictures, such as a private window: it is here until the page closes */
  const brief = w => !!(w.row && w.row.loose);

  /* one group per child, in the order they joined the museum */
  const kidKey = name => String(name || "Anonim").trim().toLocaleLowerCase("tr");
  function groups() {
    const by = new Map();
    own().reverse().forEach(w => {
      const k = kidKey(w.artist);
      if (!by.has(k)) by.set(k, { key: k, name: w.artist, works: [] });
      by.get(k).works.unshift(w);
    });
    return [...by.values()];
  }
  const currentKid = () => S.only && S.only !== "samples" ? groups().find(g => g.key === S.only) || null : null;

  /* what hangs on the door, in reading order. The museum's arrows follow the same order. */
  function order() {
    const kid = currentKid();
    if (S.only === "samples") return SAMPLES;
    const mine = (kid ? kid.works : own()).filter(ofYear);
    return kid || S.year ? mine : mine.concat(showSamples() ? SAMPLES : []);
  }
  /* a museum that has been open for more than a year can be walked one year at a time */
  const ofYear = w => !S.year || w.year === S.year;
  const yearsOf = works => [...new Set(works.map(w => w.year))].sort((a, b) => b - a);

  /* ---------- names ---------- */

  /* the museum's name as it was typed, and without the "müzesi" at the end */
  const typedName = () => String(S.typing != null ? S.typing : S.settings.name || (window.MUSEUM_SETTINGS || {}).name || "");
  const ownerName = () => cut(typedName().replace(/\s*(buzdolabı sanatı )?(müzesi|müze)\s*$/iu, ""), 40);
  /* Güven Ailesi stays as it is, and so does Ece’nin. Ece becomes Ece’nin. */
  function doorName() {
    const n = ownerName(), family = /(^|\s)(ailesi|evi|hanesi|sınıfı|okulu|anaokulu|kreşi|çocukları|torunları)$/iu.test(n), whose = /['’]n?[ıiuü]n(\s|$)/iu.test(n) || /(^|\s)(benim|bizim)$/iu.test(n);
    return !n ? "" : family || whose ? n : possessive(n);
  }
  function whose() {
    const kid = currentKid();
    return kid ? possessive(cut(kid.name, 40)) : doorName();
  }
  const museumName = () => (whose() ? whose() + " " : "") + "Buzdolabı Sanatı Müzesi";
  const byline = w => w.artist + (w.age ? ", " + w.age + " yaşında" : "");

  /* Leaving a child's name out of a text, however it is written there: ECE, Ece’nin, ecenin.
     What was typed under Artist can hold more than one name, and words that are nobody's name: Ali ve Ece, Bebek Can, İkizler, 2B Sınıfı. */
  const SMALL_TR = s => String(s).toLocaleLowerCase("tr");
  const NOBODY = /^(the|my|our|a|an|and|or|of|baby|the|class|bebek|bebiş|minik|küçük|büyük|ve|ile|veya|bir|bizim|benim|bizimkiler|ailem|aile|ailesi|sınıf|sınıfı|okul|okulu|anaokulu|kreş|grup|grubu|takım|takımı|masa|ev|evi|herkes|hepimiz|hepsi|biri|hiç|kimse|anonim|bilinmiyor|çocuk|çocuklar|çocuğum|çocuklarım|kızım|oğlum|kız|oğlan|kızlar|oğlanlar|ikiz|ikizler|üçüzler|kardeş|kardeşi|kardeşler|kardeşim|abla|ablası|ablam|abi|abisi|abim|ağabey|kuzen|kuzenler|kuzenim|yeğen|yeğenim|yeğenler|arkadaş|arkadaşım|arkadaşlar|anne|annem|annesi|baba|babam|babası|nine|babaanne|anneanne|dede|dedem|teyze|teyzem|hala|halam|amca|amcam|dayı|dayım|sanatçı|ressam|bay|bayan|bey|hanım|öğretmen|prenses|prens|kaptan)$/;
  /* Names that are ordinary words too. In small letters they are left alone: deniz the sea, not Deniz the artist. */
  const WORDS = /^(deniz|güneş|yağmur|bulut|toprak|çiçek|gül|lale|papatya|menekşe|yasemin|nergis|defne|çınar|ada|adacık|su|nehir|ırmak|derya|okyanus|dalga|rüzgar|rüzgâr|fırtına|kar|kartal|doğan|şahin|aslan|ay|ayaz|yıldız|gökçe|gök|mavi|pembe|bahar|yaz|eylül|nisan|kasım|umut|sevgi|barış|savaş|zafer|ışık|ışıl|pırıl|inci|elmas|yakut|zümrüt|altın|ipek|masal|öykü|şiir|ezgi|melodi|neşe|mutlu|can|ömer|arı|ceylan|kuzey|güney|doğu|batı|ateş|alev|duman|taş|demir|çelik|ege|poyraz|atlas|güven|yaprak|bal|fidan|orman|tuna|duru|ece|peri|melek|kaya|er|eren|mert|ali|kerem|çağ|onur|cesur|yiğit|mercan|fındık|fıstık|şeker|tatlı|pamuk|robin|lily|rose|sky|juno|will|may|mark)$/;
  const JOINED = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Thai}\p{Script=Lao}\p{Script=Khmer}\p{Script=Myanmar}]/u;      // written without spaces
  function namesIn(artist) {
    const full = cut(artist, 80), bare = p => p.replace(/['’]\p{L}*$/u, "").replace(/^[^\p{L}]+|[^\p{L}\p{M}]+$/gu, "");
    const parts = full.split(/[\s,;&+/|()]+|-/).map(bare).filter(p => p && !NOBODY.test(SMALL_TR(p)) && !/\d/.test(p) && (p.length > 1 || JOINED.test(p)));
    if (!parts.length && !/\d/.test(full)) return [];      // İkizler, Ailem, Anne: there is no name in it
    return [full].concat(parts).filter((n, i, a) => a.findIndex(x => SMALL_TR(x) === SMALL_TR(n)) === i);
  }
  /* The ending a Turkish word takes, carried over from the name to "sanatçı": Ece’nin, sanatçının; Can’a, sanatçıya. */
  const ENDINGS = [[/^n?[ıiuü]n$/, "nın", "ın"], [/^y?[ea]$/, "ya", "a"], [/^y?[ıiuü]$/, "yı", "ı"], [/^[dt][ea]n$/, "dan", "dan"], [/^[dt][ea]$/, "da", "da"], [/^y?l[ea]$/, "yla", "la"]];
  function nameless(text, artist) {
    const names = namesIn(artist).map(n => n.normalize("NFC")), many = names.length > 2 && /[,&+/]|\s(ve|ile|and)\s/i.test(names[0]);
    const plain = s => SMALL_TR(s).normalize("NFD").replace(/\p{M}/gu, "").replace(/ı/g, "i");
    const out = names.reduce((s, n, i) => {
      const joined = JOINED.test(n), word = WORDS.test(SMALL_TR(n)), small = n === SMALL_TR(n);
      const letters = Array.from(n).map(c => {
        if (/\s/.test(c)) return "\\s+";
        if (/['’]/.test(c)) return "['’]";
        const alike = { c: "cçCÇ", g: "gğGĞ", i: "iıİI", o: "oöOÖ", s: "sşSŞ", u: "uüUÜ", a: "aâAÂ" }[plain(c)];
        return alike ? "[" + alike + "]" : c.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
      }).join("");
      const tail = joined ? "()" : n.length > 2 ? "(['’]\\p{L}+|n?[ıiuü]n)?" : "(['’]\\p{L}+)?";
      return s.replace(new RegExp((joined ? "()" : "(^|[^\\p{L}\\p{N}])") + "(" + letters + ")" + tail + (joined ? "" : "(?![\\p{L}\\p{N}])"), "giu"), (all, before, found, end, at) => {
        const head = s.slice(0, at + before.length), rest = s.slice(at + all.length), low = found[0] === SMALL_TR(found[0]);
        if (word && low && !small) return all;                                      // the sea, not Deniz
        if (low && SMALL_TR(found) !== SMALL_TR(n)) return all;                     // sen is you, not Şen
        if (!end && /^\s+(ailesi|evi|hanesi|müzesi|kardeşler)(?!\p{L})/iu.test(rest)) return before.replace(/\s$/, "");
        const first = /^["“‘'(\s]*$/.test(head) || /[.!?”]\s*$/.test(head);
        if (first && n.length < 4 && plain(found) === plain(n) && SMALL_TR(found) !== SMALL_TR(n)) return all;
        const e = SMALL_TR((end || "").replace(/^['’]/, "")), kind = e && ENDINGS.find(k => k[0].test(e)), group = i === 0 && many;
        return before + (first ? "S" : "s") + "anatçı" + (group ? "lar" : "") + (kind ? kind[group ? 2 : 1] : "");
      });
    }, String(text || "").normalize("NFC"));
    if (!names.length) return out;
    const more = { "nın": "ın", "ya": "a", "yı": "ı", "dan": "dan", "da": "da", "yla": "la" };
    return out.replace(/(s)anatçı(?:(?:, | ve | ile | & )sanatçı)+(nın|yla|ya|yı|dan|da)?(?!\p{L})/giu, (all, s, end) => s + "anatçılar" + (end ? more[end] : "")).replace(/^\s+/, "");
  }

  /* ---------- house notes ---------- */
  const isThing = label => F.media.some(m => m.thing && m.label === label);
  const dealAny = deck(F.notes.any.map(t => ({ t })).concat(F.notes.wall.map(t => ({ t, not: "thing" })), F.notes.thing.map(t => ({ t, not: "wall" }))));
  const dealValue = deck(F.values);
  /* {a} stands for the artist's name, and {a}’s for Ece’nin or Serhat’ın */
  function sign(text, artist) {
    const name = artist || "sanatçı";
    return text.replace(/(^|[.!?”]\s+)?\{a\}(['’]s)?/g, (all, start, own, at) => {
      const n = !own ? name : artist ? possessive(name) : "sanatçının";
      return (start || "") + (start || at === 0 ? n[0].toLocaleUpperCase("tr") + n.slice(1) : n);
    });
  }
  /* The other way around: put {a} back where the name is, so that a corrected name can be corrected there too. */
  function unsign(text, artist) {
    const name = String(artist || "").trim(), house = F.notes.any.concat(F.notes.wall, F.notes.thing).find(l => sign(l, name) === text);
    if (house || !name) return house || text;
    const plain = [name, name[0].toLocaleUpperCase("tr") + name.slice(1)].map(n => n.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")).join("|");
    return text.replace(new RegExp("(^|[^\\p{L}\\p{N}])(?:" + plain + ")(['’]n?[ıiuü]n)?(?![\\p{L}\\p{N}])", "gu"),
      (all, before, own) => before + "{a}" + (own ? "’s" : ""));
  }
  /* a line for this kind of work that is not on any wall yet. {a} stands for the artist's name. */
  function dealNote(medium) {
    const kind = isThing(medium) ? "thing" : "wall", all = everything();
    return dealAny(l => l.not === kind || all.some(w => w.note === sign(l.t, w.artist))).t;
  }
  const wallOnly = line => F.notes.wall.includes(line), thingOnly = line => F.notes.thing.includes(line);

  /* ==================== this browser's storeroom ==================== */

  const Box = (() => {
    let db = null;
    /* open a database. With no version number, one that does not exist is left alone. */
    const open = (name, version, make) => new Promise(done => {
      let made = false, r;
      const clock = setTimeout(() => done(null), 5000);
      const answer = v => { clearTimeout(clock); done(v); };
      try { r = version ? indexedDB.open(name, version) : indexedDB.open(name); } catch (e) { return answer(null); }
      r.onupgradeneeded = () => { if (make) make(r.result); else { made = true; r.transaction.abort(); } };
      r.onsuccess = () => answer(made ? null : r.result);
      r.onerror = e => { e.preventDefault(); answer(null); };
      r.onblocked = () => answer(null);
    });
    function use(from, store, mode, job) {
      return new Promise((done, fail) => {
        if (!from) return fail(new Error("Bu tarayıcı sayfa saklamıyor."));
        const t = from.transaction(store, mode), r = job(t.objectStore(store));
        const clock = setTimeout(() => fail(new Error("Depolama çok uzun sürdü.")), 5000);
        t.oncomplete = () => { clearTimeout(clock); done(r && r.result); };
        t.onerror = t.onabort = () => { clearTimeout(clock); fail(t.error || new Error("Depolama başarısız oldu.")); };
      });
    }
    /* An earlier version of this page kept its drawings under a shorter name.
       Carry them over once, and only then let the old box go. */
    async function carryOver() {
      const old = await open("mofa");
      if (!old) return;
      try {
        const rows = old.objectStoreNames.contains("works") ? await use(old, "works", "readonly", s => s.getAll()) : [];
        for (const row of rows) await use(db, "works", "readwrite", s => s.put(row));
        old.close();
        indexedDB.deleteDatabase("mofa");
        indexedDB.deleteDatabase("mofa-prefs");
      } catch (e) { try { old.close(); } catch (x) {} }
    }
    const ready = open("museum-of-fridge-art", 1, d => { d.createObjectStore("works", { keyPath: "id" }); d.createObjectStore("drawer"); })
      .then(async d => { db = d; if (d) await carryOver(); });
    return {
      ready,
      works: () => ready.then(() => use(db, "works", "readonly", s => s.getAll())),
      one: id => ready.then(() => use(db, "works", "readonly", s => s.get(id))),
      put: row => ready.then(() => use(db, "works", "readwrite", s => s.put(row))),
      remove: id => ready.then(() => use(db, "works", "readwrite", s => s.delete(id))),
      read: key => ready.then(() => use(db, "drawer", "readonly", s => s.get(key))),
      write: (key, v) => ready.then(() => use(db, "drawer", "readwrite", s => v == null ? s.delete(key) : s.put(v, key)))
    };
  })();

  function remember(key, value) {
    if (S.flags[key] === value) return;
    S.flags[key] = value;
    Box.write("flags", S.flags).catch(() => {});
  }
  /* Pictures shown from memory, with the file behind each address: a page may show such an address and still not be allowed to read it. */
  const held = new Map();
  function hold(blob) { const url = URL.createObjectURL(blob); held.set(url, blob); return url; }
  function fromBox(row) {
    const w = tidy(row, row.id);
    w.origin = "local"; w.row = row;
    w.src = hold(row.blob);
    w.thumb = row.small ? hold(row.small) : w.src;
    return w;
  }

  /* ==================== the collection (a copy's own database) ==================== */

  const fresh = {};    // pictures just uploaded from here: shown from memory instead of loading them again
  function fromCloud(doc) {
    const d = doc.data() || {}, w = tidy(d, doc.id), f = fresh[doc.id] || {};
    w.origin = "cloud"; w.asset = d.asset; w.door = d.door;
    w.src = f.asset === d.asset && f.src ? f.src : "/_blob/" + d.asset;
    w.thumb = f.asset === d.asset && f.thumb ? f.thumb : "/_blob/" + (d.door || d.asset);
    return w;
  }

  let hangUp = [];     // stops listening
  async function connect() {
    const claude = window.claude;
    const use = name => claude && claude.use ? Promise.resolve().then(() => claude.use(name)).catch(() => null) : Promise.resolve(null);
    ["sample", "tts", "downloads"].forEach(name => use(name).then(c => { S.caps[name] = c; paint(); }));
    if (place === "original" || !claude) return settle("visitor", "ready");

    /* may this person change things? null means that claude.ai could not say */
    const ask = () => Promise.resolve().then(() => claude.use("user")).then(u => u ? u.canEdit() : false).then(v => !!v, () => null), can = ask();
    const db = use("db"), assets = use("assets").then(a => { S.caps.assets = a; return a; });
    if (place === "unknown") {
      /* no telling which page this is: open as the public one unless there is a museum here already */
      const mine = await within(can, 1500, false);
      const d = await within(db, 1500, null);
      const any = d ? await within(d.collection("works").get().then(s => s.docs.length > 0, () => false), 1500, false) : false;
      if (!mine && !any) return settle("visitor", "ready");
    }
    const turn = ++tries, latest = () => turn === tries, enter = found => { S.caps.db = found; listen(found); };
    const [mine, d] = await Promise.all([within(can, 10000, false), within(db, 10000, undefined), within(assets, 10000, null)]);
    if (!latest()) return;
    /* an answer that comes late still counts, and where there was none, ask again */
    can.then(async yes => {
      for (const ms of [2000, 8000, 30000]) if (yes === null && latest()) { await wait(ms); yes = await ask(); }
      if (yes && latest() && S.role === "guest") { S.role = "owner"; if (S.status === "closed") S.status = "failed"; paint(); }
    });
    S.role = mine ? "owner" : "guest";
    if (d) return enter(d);
    settle(S.role, d === null && !mine ? "closed" : "failed");
    if (d === undefined) db.then(late => { if (!latest()) return; if (late) enter(late); else if (S.role === "guest") settle("guest", "closed"); });
    else if (mine) again();
  }
  /* the connection came back, or somebody pressed "Try again" */
  let tries = 0, pauses = [6000, 20000, 60000], retry = 0;
  function reconnect() {
    clearTimeout(retry);
    if (S.status !== "failed") return;
    S.status = "loading";
    paint(); connect();
  }
  /* try a few times without being asked, a little later each time */
  function again() {
    clearTimeout(retry);
    if (pauses.length) retry = setTimeout(reconnect, pauses.shift());
  }
  function settle(role, status) {
    S.role = role; S.status = status;
    if (status === "ready" && role !== "visitor" && own().length) remember("seen", true);
    paint(); follow();
  }
  function listen(db) {
    hangUp.forEach(f => { try { f(); } catch (e) {} });
    S.status = "loading"; paint();
    const lost = () => { clearTimeout(clock); settle(S.role, "failed"); again(); };
    const clock = setTimeout(() => { if (S.status === "loading") lost(); }, 10000);
    const works = db.collection("works"), main = db.doc("museum/main");
    const gotWorks = snap => {
      const sure = !(snap.metadata && snap.metadata.fromCache);
      S.cloud = (snap.docs || []).map(fromCloud).filter(w => w.asset);
      if (sure) { clearTimeout(clock); clearTimeout(retry); pauses = [6000, 20000, 60000]; settle(S.role, "ready"); } else if (S.cloud.length) paint();
    };
    const gotMain = s => {
      const d = s.exists ? s.data() || {} : {};
      S.settings = { name: cut(d.name, 60), samples: d.samples === true || d.founding === true, exists: !!s.exists };
      paint();
    };
    if (works.onSnapshot) hangUp = [works.onSnapshot(gotWorks, lost), main.onSnapshot(gotMain, () => {})];
    else { works.get().then(gotWorks, lost); main.get().then(gotMain, () => {}); }
  }
  /* wait a moment for the collection to answer. True once it is safe to save. */
  async function storeroom(ms) {
    if (S.status === "failed") reconnect();
    const until = Date.now() + (ms || 3000);
    while (S.role === "waiting" || S.status === "loading") {
      if (Date.now() > until) return false;
      await wait(100);
    }
    return S.role === "visitor" || (S.role === "owner" && S.status === "ready");
  }

  /* ---------- saving, changing, taking down ---------- */

  /* rec: the label. pics: { big, small } as JPEG blobs. already: uploads that worked on an earlier try. */
  async function hang(rec, pics, already) {
    already = already || {};
    let n = already.n || nextNumber();
    /* this page may be open twice: what the other one has hung counts too */
    if (!owner()) (await within(Box.works().catch(() => []), 800, [])).forEach(r => { n = Math.max(n, (+r.n || 0) + 1); });
    const w = tidy(Object.assign({ at: Date.now() }, rec, { n }), rec.id || newId());
    if (owner()) {
      if (!S.caps.assets) throw { code: "unavailable" };
      if (!already.asset) already.asset = (await S.caps.assets.upload(pics.big)).id;
      if (!already.door) already.door = await S.caps.assets.upload(pics.small).then(a => a.id, () => "");
      const doc = Object.assign(kept(w), { asset: already.asset });
      if (already.door) doc.door = already.door;
      fresh[w.id] = { asset: already.asset, src: hold(pics.big), thumb: hold(pics.small) };
      await S.caps.db.collection("works").doc(w.id).set(doc);
      if (!S.cloud.some(x => x.id === w.id)) S.cloud.push(fromCloud({ id: w.id, data: () => doc }));
      return { work: find(w.id), saved: true };
    }
    const row = Object.assign(kept(w), { id: w.id, blob: pics.big, small: pics.small });
    const saved = await Box.put(row).then(() => true, () => false);
    if (!saved) row.loose = true;                      // a private window keeps no pictures: this one lives until the page closes
    S.local.push(fromBox(row));
    return { work: find(w.id), saved };
  }

  /* change only what changed, and leave everything else in the record alone */
  async function change(w, changes, pics) {
    const next = tidy(Object.assign({}, w, changes), w.id), set = {};
    Object.keys(changes).forEach(k => { set[k] = next[k] == null ? "" : next[k]; });
    if (w.origin === "cloud") {
      const old = [w.asset, w.door];
      if (pics) {
        set.asset = (await S.caps.assets.upload(pics.big)).id;
        set.door = await S.caps.assets.upload(pics.small).then(a => a.id, () => "");
        fresh[w.id] = { asset: set.asset, src: hold(pics.big), thumb: hold(pics.small) };
      }
      await S.caps.db.collection("works").doc(w.id).update(set);
      if (pics) old.forEach(id => { if (id) S.caps.assets.delete(id).catch(() => {}); });
      const now = S.cloud.find(x => x.id === w.id);
      if (now) { Object.assign(now, next, { origin: "cloud" }); if (pics) Object.assign(now, { asset: set.asset, door: set.door, src: fresh[w.id].src, thumb: fresh[w.id].thumb }); }
      return now || w;
    }
    /* this page may be open twice: start from what is stored now, not from what this one remembers */
    const now0 = w.row.loose ? null : await within(Box.one(w.id).catch(() => null), 1500, null);
    const row = Object.assign({}, now0 || w.row, set, pics ? { blob: pics.big, small: pics.small } : null);
    await Box.put(row).catch(e => { if (!row.loose) throw e; });
    const now = fromBox(row);
    S.local = S.local.map(x => x.id === w.id ? now : x);
    return now;
  }
  const takeDown = w => change(w, { removedAt: Date.now() }).then(paint);
  const hangAgain = w => change(w, { removedAt: 0 }).then(paint);
  async function forget(w) {
    if (w.origin === "local") { await Box.remove(w.id).catch(e => { if (!w.row.loose) throw e; }); S.local = S.local.filter(x => x.id !== w.id); return paint(); }
    await S.caps.db.collection("works").doc(w.id).delete();
    S.cloud = S.cloud.filter(x => x.id !== w.id);
    [w.asset, w.door].forEach(id => { if (id) S.caps.assets.delete(id).catch(() => {}); });
    paint();
  }

  /* drawings hung before the collection could be reached: move them in, one at a time */
  let moving = false;
  async function moveIn() {
    if (moving || !owner() || S.status !== "ready") return;
    moving = true;
    const list = S.local.slice().sort((a, b) => a.at - b.at);
    let done = 0;
    try {
      for (const w of list) {
        toast(list.length + " resimden " + (done + 1) + ". koleksiyona taşınıyor…", { ms: 60000 });
        if (!S.cloud.some(x => x.id === w.id)) await hang(Object.assign({}, w), { big: w.row.blob, small: w.row.small || w.row.blob }, { n: S.cloud.reduce((m, x) => Math.max(m, x.n), 0) + 1 });
        await Box.remove(w.id).catch(e => { if (!w.row.loose) throw e; });
        S.local = S.local.filter(x => x.id !== w.id);
        done++;
      }
      toast(plural(done, "resim") + " artık koleksiyonda.");
    } catch (e) { toast(trouble(e)); }
    moving = false;
    paint();
  }

  /* say what went wrong in plain words */
  function trouble(e) {
    const c = String((e && (e.code || e.name)) || "");
    if (/quota|exhausted|too_large/i.test(c)) return owner() ? "Müzende yer kalmadı. Bir resmi indir, ofiste “Kalıcı olarak sil”i seç, sonra yeniden dene." : "Bu tarayıcıda başka resme yer kalmadı.";
    if (/not.?found/i.test(c)) return "Bu resim başka bir cihazda silinmiş.";
    if (/permission|revoked|forbidden/i.test(c)) return "Bunu yalnızca müzenin müdürü değiştirebilir.";
    if (/unavailable|network|timeout|offline/i.test(c) || !navigator.onLine) return "Müzeye şu anda ulaşılamıyor. Bağlantını kontrol edip yeniden dene.";
    return "Kaydedilemedi. Lütfen yeniden dene.";
  }

  /* ==================== messages ==================== */

  let toastClock = 0;
  function toast(text, o) {
    o = o || {};
    const el = $("#toast"), open = $$("dialog[open]").pop();
    if (el.parentNode !== (open || document.body)) (open || document.body).append(el);
    el.replaceChildren(h("span", { text }));
    if (o.action) el.append(h("button", { class: "btn small light", type: "button", text: o.action, onclick() { quiet(); o.run(); } }));
    el.hidden = false;
    /* it does not leave while somebody is on it */
    const leave = ms => { clearTimeout(toastClock); toastClock = setTimeout(() => { if (el.contains(document.activeElement) || (matchMedia("(hover: hover)").matches && el.matches(":hover"))) leave(1500); else quiet(); }, ms); };
    leave(o.ms || Math.max(4200, text.length * 75));
  }
  function quiet() { clearTimeout(toastClock); $("#toast").hidden = true; }
  /* a line only screen readers hear */
  function say(text) {
    const line = $$("dialog[open] .say").pop() || $("#say");
    line.textContent = "";
    setTimeout(() => { line.textContent = text; }, 60);
  }

  /* ==================== the kitchen ==================== */

  /* two photographs of one fridge, measured in their own pixels: the top of the fridge, and its doors */
  const KITCHEN = {
    one: { src: "img/nb/home_P.webp", w: 900, h: 1600, top: 278, doors: [[16, 888]] },
    two: { src: "img/nb/home_L.webp", w: 1920, h: 1080, top: 291, doors: [[128, 850], [1072, 1794]] }
  };
  /* the cat's picture: where the body starts and ends, the edge it lies on, and the hanging paw */
  const CAT = { w: 900, h: 506, left: 75, right: 860, ledge: 323, paw: 340 };
  let lay = null;

  function kitchen() {
    const root = document.documentElement, K = $("#kitchen"), vw = K.clientWidth || innerWidth, vh = K.clientHeight || innerHeight;
    const two = vw / vh >= 1.05 && vw >= 560, c = two ? KITCHEN.two : KITCHEN.one;
    /* how much of the cupboard shows above the fridge: less on short screens, so the drawings start higher */
    const above = two ? Math.max(60, vh * .28 - Math.max(0, 720 - vh) * .13) : Math.max(58, vh * .174 - Math.max(0, 800 - vh) * .17);
    let s = Math.max(vw / c.w, vh / c.h), top = Math.min(c.top * s, above);
    s = Math.max(s, (vh - top) / (c.h - c.top));
    top = Math.round(Math.min(c.top * s, above));
    const x = v => v * s + (vw - c.w * s) / 2;
    K.style.backgroundImage = "url(" + c.src + ")";
    K.style.backgroundSize = px(c.w * s) + " " + px(c.h * s);
    K.style.backgroundPosition = px(x(0)) + " " + px(top - c.top * s);
    root.classList.toggle("two", two); root.classList.toggle("one", !two);
    root.style.setProperty("--top", top + "px");

    let doors, catW, catX;
    if (two) {
      const a = Math.max(0, x(c.doors[0][0])) + 14, b = Math.min(vw, x(c.doors[1][1])) - 14;
      const w = Math.min(x(c.doors[0][1]) - a, b - x(c.doors[1][0]));
      doors = [{ x: x(c.doors[0][1]) - w, w }, { x: x(c.doors[1][0]), w }];
      catW = Math.min(vw * .36, (top - 8) * 3.52, 560);
      catX = x(c.doors[0][1]) - 26 - catW * (CAT.paw - CAT.left) / (CAT.right - CAT.left);
    } else {
      const pad = Math.max(14, x(c.doors[0][0]) + 12, vw - x(c.doors[0][1]) + 12);
      doors = [{ x: pad, w: vw - 2 * pad }];
      catW = Math.min(vw * .6, (top - 8) * 3.52, 420);
      catX = (vw - catW) / 2;
    }
    const q = catW / (CAT.right - CAT.left), cat = $("#cat");
    cat.style.cssText = "width:" + px(CAT.w * q) + ";left:" + px(catX - CAT.left * q) + ";top:" + px(top - CAT.ledge * q + 1);

    /* the header hangs on the first door, clear of the paw */
    const head = $("#head"), d = doors[0];
    const logo = two ? clamp(Math.min(d.w * .7, vh * .42), 150, 440) : clamp(312 - (844 - vh) * .53, 166, Math.min(vw * .8, 360));
    head.style.left = px(d.x); head.style.width = px(d.w);
    head.style.paddingTop = px(two ? clamp(vh * .035, 16, 34) : catW * .1236 + 10);
    root.style.setProperty("--logo", px(logo));
    const edge = two ? vw - doors[1].x - doors[1].w : 0;
    root.style.setProperty("--bar-right", px(edge));

    const n = two ? clamp(Math.round(d.w / 240), 2, 3) : vw < 560 ? 2 : vw < 900 ? 3 : 4, gap = two ? 20 : vw < 560 ? 14 : 22;
    lay = { two, doors, n, gap, vw, vh, edge, colW: (d.w - gap * (n - 1)) / n };
    return lay;
  }

  /* ==================== the fridge door ==================== */

  /* the photographed magnet is red. These turn it blue, yellow, green and purple. */
  const MAGNETS = ["hue-rotate(8deg) saturate(.9) brightness(1.25)", "hue-rotate(222deg) saturate(.8) brightness(1.6)", "grayscale(1) brightness(3) contrast(.8) sepia(1) saturate(4.5) hue-rotate(-2deg)", "hue-rotate(150deg) saturate(.8) brightness(1.6)", "hue-rotate(275deg) saturate(.8) brightness(1.5)"];
  const magnet = i => MAGNETS[i % MAGNETS.length];
  const magnetEl = i => h("i", { class: "mag", "aria-hidden": "true", style: "filter:" + magnet(i) });

  let parts = [];              // what is on the door now, in reading order
  const known = new Map();     // elements that can be used again, so pictures do not blink

  const makers = {
    paper(p) {
      const w = p.work, seed = hash(w.id), at = 34 + (seed >>> 5) % 33;
      const img = h("img", { src: w.thumb, alt: "", draggable: "false", decoding: "async", loading: p.i > 7 ? "lazy" : null });
      img.addEventListener("error", () => {
        if (img.dataset.again) { leaf.classList.add("missing"); return; }
        img.dataset.again = "1"; setTimeout(() => { img.src = w.src; }, 900);
      });
      const leaf = h("span", { class: "leaf" }, img, h("span", { class: "gone", text: "Temizliğe gönderildi" }));
      const el = h("button", { class: "pp", type: "button", "data-id": w.id, "aria-label": "“" + w.title + "”, " + byline(w) + "." + (w.desc ? " " + w.desc.replace(/([^.!?…])$/, "$1.") : "") + " Müzede gör.",
        onclick() { M.visit(w.id); } }, leaf, h("i", { class: "mag", "aria-hidden": "true", style: "left:" + at + "%;filter:" + magnet(p.i) }));
      ["pointerdown", "pointerenter", "focus"].forEach(n => el.addEventListener(n, () => M.warm && M.warm(w), { passive: true }));
      p.r = ((seed % 97) / 97 * 9 - 4.5);
      p.shrink = .93 + (seed >>> 9) % 8 / 100;
      return el;
    },
    blank(p) {
      p.r = [-2.4, 1.8, 2.6, -1.5, -3, 2][p.i % 6]; p.shrink = .96;
      return h("span", { class: "pp blank", "aria-hidden": "true" }, h("span", { class: "leaf" }), h("i", { class: "mag", style: "left:50%;filter:" + magnet(p.i) }));
    },
    vacancy(p) {
      p.r = 0; p.shrink = 1;
      return h("button", { class: "vacancy", type: "button", "aria-label": p.words + ". Resim as.", onclick() { M.openDesk(); } });
    },
    band: p => h("h2", { class: "tape strip" }, p.title, p.sub && h("small", { text: p.sub })),
    note: p => h("div", { class: "note" }, magnetEl(p.i + 1), p.inside()),
    card: p => h("div", { class: "note big" }, magnetEl(1), p.inside())
  };

  const bit = (text, cls) => h("p", { text, class: cls || null });
  const button = (text, run, cls) => h("button", { class: "btn small " + (cls || "dark"), type: "button", text, onclick: run });

  function listDoor() {
    const list = [], mine = own(), kid = currentKid(), add = (kind, key, more) => list.push(Object.assign({ kind, key }, more));
    const papers = ws => ws.forEach(w => add("paper", w.id, { work: w, ar: w.ar }));
    const stuck = () => add("card", "stuck", { inside: () => [bit("Müzenin kapısı sıkıştı.", "lead"), bit("Resimler güvende ama şu anda onlara ulaşılamıyor."), button("Yeniden dene", reconnect)] });
    const note = (at, key, words, action, run) => list.splice(Math.min(at, list.length), 0, { kind: "note", key, ar: 1, inside: () => [bit(words), action && button(action, run)] });

    if (S.status === "closed") {
      add("card", "closed", { inside: () => [bit("Burası bir ailenin müzesi.", "lead"), bit("Bu sayfanın üstünden Claude’a giriş yap, resimler burada olacak.")] });
      return list;
    }
    if (S.status === "loading" && !mine.length) {
      for (let i = 0; i < 6; i++) add("blank", "blank" + i, { ar: i % 3 === 1 ? 3 / 4 : 4 / 3 });
      return list;
    }
    if (S.status === "failed") stuck();
    if (S.status === "failed" && !mine.length) return list;

    if (S.only === "samples" && showSamples()) {
      add("band", "band-samples", { title: "Örnek resimler", sub: "Uydurduğumuz üç sanatçıdan" });
      papers(SAMPLES);
      return list;
    }
    if (kid) {
      const shown = kid.works.filter(ofYear), ages = shown.map(w => w.age).filter(Boolean), lo = Math.min(...ages), hi = Math.max(...ages);
      const age = ages.length ? (lo === hi ? ", " + lo + " yaş" : ", " + lo + "-" + hi + " yaş") : "";
      add("band", "band-" + kid.key, { title: possessive(kid.name) + " bölümü" + (S.year ? ", " + S.year : ""), sub: plural(shown.length, "eser") + age });
      papers(shown);
      return list;
    }
    if (S.year) {
      const shown = mine.filter(ofYear);
      add("band", "band-year", { title: S.year + " koleksiyonu", sub: plural(shown.length, "eser") });
      papers(shown);
      return list;
    }

    const samples = showSamples() ? SAMPLES : [];
    if (owner() && !mine.length && S.status === "ready" && !stored().length) add("card", "welcome", { inside: welcome });
    else if (!mine.length && !samples.length) add("card", "bare", { inside: () => [bit("Kapı bomboş.", "lead"), bit(S.role === "guest" ? "Müdürün mıknatıs aradığı tahmin ediliyor." : "Müze beklemeye razı, ama pek mutlu değil.")] });
    papers(mine);
    if (mine.length && samples.length) add("band", "band-samples", { title: "Örnek resimler", sub: "Uydurduğumuz üç sanatçıdan" });
    papers(samples);

    /* an empty frame near the front, for whatever comes home from school next */
    if (S.role !== "guest" && mine.length < 3) {
      const first = mine.length ? Math.min(1, mine.length) : owner() ? list.length : 1;
      list.splice(first, 0, { kind: "vacancy", key: "vacancy", big: !list.some(p => p.kind === "paper"), words: mine.length ? "Bir tane daha sığar" : "Seninki buraya", ar: 1 });
    }
    /* a sticky note or two among the drawings. The offer at the top of the door steps aside for a note that makes the same one. */
    const here = S.local.filter(w => !w.removedAt).length, at = mine.length ? Math.min(mine.length + 1, 3) : 2;
    const one = mine.length === 1, gone = mine.filter(brief).length;
    if (SITE) { if (mine.length) note(1, "temporary" + one + gone, gone ? "Bu gizli pencere kapanınca resimler silinir. Asıllarını sakla." : (one ? "Bu resim" : "Bu resimler") + " yalnızca bu cihazda duruyor. Yedeğini ofisten indirebilirsin.", gone ? null : "Ofise git", openOffice); }
    else if (S.role === "visitor" && gone) note(1, "temporary" + one + gone, "Sayfa kapanınca bu tarayıcı " + (one ? "bunu" : gone < mine.length ? "bunların hepsini" : "bunları") + " saklamayacak. Kalıcı olması için kendi müzene as.", "Nasıl yapılır?", openCopy);
    else if (S.role === "visitor" && mine.length) note(1, "temporary" + one, one ? "Bu resim yalnızca bu tarayıcıda duruyor. Saklamak için kendi müzene as." : "Bunlar yalnızca bu tarayıcıda duruyor. Saklamak için kendi müzene as.", "Nasıl yapılır?", openCopy);
    else if (S.role === "visitor" && !(lay && lay.two)) note(99, "yours", "Bu müze senin olabilir, kapısında da çocuğunun adı yazar.", "Nasıl yapılır?", openCopy);
    if (S.role === "guest") note(2, "guest", "Hoş geldiniz, değerli misafir. İltifatlar telefonla iletilebilir.");
    if (owner() && here) note(at, "movein" + here, plural(here, "resim") + " yalnızca bu tarayıcıda.", "Koleksiyona taşı", moveIn);
    else if (owner() && mine.length && !S.flags.invited) note(at, "invite", "Büyükanneyle büyükbabayı davet et. Bu sayfanın üstündeki Share (Paylaş) düğmesine bas. Claude’a giriş yapıp gezerler. Resmi yalnızca sen asabilirsin.", "Anladım", () => { remember("invited", true); paint(); $("#hangbtn").focus({ preventScroll: true }); });
    return list;
  }

  /* the first thing the owner of a new copy sees */
  function welcome() {
    const input = h("input", { id: "whoseName", maxlength: "40", placeholder: "Güven Ailesi", autocomplete: "off", value: ownerName() || null });
    /* the name goes up over the door while it is being typed */
    const show = () => { paintHead(); arrange(); };
    input.addEventListener("input", () => { S.typing = input.value; show(); });
    input.addEventListener("change", () => {
      const name = cut(input.value, 40);
      saveSettings({ name }).then(() => { S.typing = null; show(); }, e => toast(trouble(e)));
    });
    input.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); input.blur(); } });
    return [
      bit("Hoş geldin müdür.", "lead"),
      bit("Kapı temiz, bekçi uykuda."),
      h("label", { for: "whoseName", text: "Müze kimin?" }), input,
      h("button", { class: "btn", type: "button", text: "İlk resmi as", onclick: () => M.openDesk() }),
      h("button", { class: "btn small quiet", id: "unpackbtn", type: "button", text: "Taşıma kutusunu aç", onclick: () => M.openUnpack() })
    ];
  }
  /* Settings are saved one after another, and each save looks first: a second one must not wipe the first. */
  let line = Promise.resolve();
  function saveSettings(set) {
    const mine = line.then(async () => {
      const doc = S.caps.db.doc("museum/main");
      if ((await doc.get()).exists) await doc.update(set); else await doc.set(set);
      Object.assign(S.settings, set, { exists: true });
    });
    line = mine.catch(() => {});
    return mine;
  }

  function paintHead() {
    const who = whose(), g = groups(), samples = showSamples() ? 1 : 0, kids = $("#kids");
    if (S.only === "samples" ? !showSamples() && S.role !== "waiting" : S.only && !currentKid() && S.status === "ready") S.only = "";
    const years = yearsOf(currentKid() ? currentKid().works : own());
    if (S.year && (S.only === "samples" || !years.includes(S.year)) && S.status === "ready") S.year = 0;
    document.title = museumName();
    $("#whose").hidden = !who; $("#whose").textContent = who;
    $("#promise").hidden = !!(who || own().length || S.role !== "visitor");
    $("#foot .tiny").hidden = !samples; $("#rules").hidden = S.status === "closed";
    const chip = (key, name, i) => h("button", { class: "kid", type: "button", "aria-pressed": S.only === key ? "true" : "false", "data-kid": key, onclick() { showOnly(key); } },
      i == null ? null : h("i", { "aria-hidden": "true", style: "filter:" + magnet(i) }), h("span", { text: name }));
    kids.hidden = g.length + samples < 2;
    const had = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.kid : null;
    kids.replaceChildren(...(kids.hidden ? [] : [chip("", "Herkes")].concat(g.map((k, i) => chip(k.key, k.name, i)), samples && g.length ? [chip("samples", "Örnekler")] : [])));
    const shelf = $("#years"), tab = y => h("button", { class: "kid year", type: "button", "aria-pressed": S.year === y ? "true" : "false", "data-key": "y" + y, onclick() { S.year = y; paint(); } }, h("span", { text: y ? String(y) : "Tüm yıllar" }));
    shelf.hidden = years.length < 2 || S.only === "samples";
    rebuild(shelf, shelf.hidden ? [] : [0].concat(years).map(tab), $("#fridge"));
    if (had != null) { const b = $$(".kid", kids).find(x => x.dataset.kid === had); if (b) b.focus({ preventScroll: true }); }
  }

  let warmed = false;
  function paintDoor() {
    const list = listDoor(), door = $("#door"), first = !door.children.length, kids = groups();
    parts = list.map((p, i) => {
      p.i = i;
      const mark = p.kind + "|" + (p.work ? [p.work.title, p.work.artist, p.work.age, p.work.desc, p.work.thumb, p.work.ar].join("|") : [p.title, p.sub, p.words].join("|")), old = known.get(p.key);
      if (old && old.mark === mark && !old.el.querySelector(".missing")) { p.el = old.el; p.r = old.r; p.shrink = old.shrink; }
      else p.el = makers[p.kind](p);
      known.set(p.key, { mark, el: p.el, r: p.r, shrink: p.shrink });
      /* with two children or more, a magnet has the color of the one on the child's name */
      const child = p.kind === "paper" && kids.length > 1 && p.work.origin !== "sample" ? kids.findIndex(k => k.key === kidKey(p.work.artist)) : -1;
      if (child >= 0) p.el.querySelector(".mag").style.filter = magnet(child);
      return p;
    });
    /* put them on the door in reading order, touching only what moved */
    let at = door.firstChild;
    parts.forEach(p => { if (p.el === at) at = at.nextSibling; else door.insertBefore(p.el, at); });
    while (at) { const next = at.nextSibling; at.remove(); at = next; }
    /* until the first trip, a small tag on the first drawing says what to do */
    $$(".flag", door).forEach(f => f.remove());
    const lead = parts.find(p => p.kind === "paper");
    if (lead && !S.flags.tripped) lead.el.querySelector(".leaf").append(h("span", { class: "flag", "aria-hidden": "true", text: "Dokun bana" }));
    /* fetch the gallery in good time, so the first trip does not end in the dark */
    if (lead && !warmed) { warmed = true; setTimeout(() => M.warm(lead.work), 1500); }
    if (first && !still()) parts.slice(0, 10).forEach((p, i) => p.el.animate([{ opacity: 0, translate: "0 -14px" }, { opacity: 1, translate: "0 0" }], { duration: 300, delay: i * 38, easing: "cubic-bezier(.2,.8,.3,1.2)", fill: "backwards" }));
  }

  /* The buttons float over the foot of the door. Would they hide a part of this note, or just the button on it, before anybody scrolls? */
  function covered(note, whole) {
    const b = note.querySelector(".btn"), left = note.offsetLeft + (whole ? 0 : b.offsetLeft), top = $("#fridge").getBoundingClientRect().top + note.offsetTop + (whole ? 0 : b.offsetTop);
    const right = left + (whole ? note : b).offsetWidth, bottom = top + (whole ? note : b).offsetHeight;
    return $$("#bar > *").some(e => { const r = e.getBoundingClientRect(); return r.width && left < r.right + 6 && right > r.left - 6 && top < r.bottom + 6 && bottom > r.top - 6; });
  }
  function arrange() {
    if (!lay) return;
    setOut(parts);
    const at = parts.findIndex(p => p.kind === "note" && p.el.querySelector(".btn"));
    if (at < 0 || !covered(parts[at].el, true)) return;
    /* then the note changes places with a neighbor. If it is in the way everywhere, its button at least should not be. */
    for (const whole of covered(parts[at].el) ? [true, false] : [true]) for (const to of [at - 1, at - 2, at + 1, at + 2]) {
      const between = parts.slice(Math.max(0, Math.min(at, to)), Math.max(at, to) + 1);
      if (to < 1 || to >= parts.length || !between.every(p => p.kind === "paper" || p.kind === "vacancy" || p === parts[at])) continue;
      const list = parts.slice();
      list.splice(to, 0, list.splice(at, 1)[0]);
      setOut(list);
      if (!covered(parts[at].el, whole)) return;
    }
    setOut(parts);
  }
  /* Every piece goes to whichever column is shortest, so the door reads from newest to oldest. */
  function setOut(list) {
    const head = $("#head"), snug = !lay.two && lay.vh < 640, start = head.offsetHeight + (lay.two ? 26 : snug ? 17 : 22), cols = [];
    lay.doors.forEach((d, k) => { for (let i = 0; i < lay.n; i++) cols.push({ x: d.x + i * (lay.colW + lay.gap), w: lay.colW, y: lay.two && k ? 30 : start + (i % 2) * 8 }); });
    const low = () => Math.max(...cols.map(c => c.y)), GAP = snug ? 26 : lay.colW < 190 ? 31 : 38;
    list.forEach(p => {
      const el = p.el;
      if (p.kind === "band") {
        const d = lay.doors[0], top = $("#fridge").getBoundingClientRect().top;
        let y = p.i ? low() + 4 : start;
        el.style.cssText = "left:" + px(d.x) + ";top:" + px(y) + ";max-width:" + px(d.w);
        if (!lay.two) {
          el.style.left = px(d.x + (d.w - el.offsetWidth) / 2);
          /* half hidden behind the buttons is worse than a little further down */
          if (p.i && top + y < lay.vh && top + y + el.offsetHeight > $("#bar").getBoundingClientRect().top + 4) el.style.top = px(y = lay.vh - top + 4);
        }
        cols.forEach((c, i) => { if (p.i || !lay.two || i < lay.n) c.y = y + el.offsetHeight + 34 + (i % 2) * 8; });
        return;
      }
      if (p.kind === "card") {
        const d = lay.doors[lay.two ? 1 : 0], w = Math.min(d.w, 380), mine = cols.filter(c => c.x >= d.x - 1 && c.x < d.x + d.w), y = Math.max(...mine.map(c => c.y)) + 8;
        el.style.cssText = "left:" + px(d.x + (d.w - w) / 2) + ";top:" + px(y) + ";width:" + px(w);
        mine.forEach(c => { c.y = y + el.offsetHeight + GAP; });
        return;
      }
      if (p.big) {                                   // the empty frame of a new museum
        const d = lay.doors[0], w = Math.min(d.w * .84, 330), mine = cols.slice(0, lay.n), y = Math.max(...mine.map(c => c.y)) + 4, hh = M.emptyFrame(el, w, p.words);
        el.style.cssText = "left:" + px(d.x + (d.w - w) / 2) + ";top:" + px(y) + ";width:" + px(w) + ";height:" + px(hh);
        mine.forEach(c => { c.y = y + hh + GAP; });
        return;
      }
      let c = cols[0];
      cols.forEach(k => { if (k.y < c.y - 1) c = k; });
      let w = c.w * (p.shrink || 1), hh;
      if (p.kind === "note") {
        w = c.w;
        el.style.cssText = "left:" + px(c.x) + ";top:" + px(c.y) + ";width:" + px(w);
        hh = el.offsetHeight;
      } else if (p.kind === "vacancy") {
        hh = M.emptyFrame(el, w, p.words);
        el.style.cssText = "left:" + px(c.x + (c.w - w) / 2) + ";top:" + px(c.y - 6) + ";width:" + px(w) + ";height:" + px(hh);
      } else {
        const tall = c.w * 1.42;
        hh = w / p.ar;
        if (hh > tall) { hh = tall; w = hh * p.ar; }
        el.style.cssText = "left:" + px(c.x + (c.w - w) / 2) + ";top:" + px(c.y) + ";width:" + px(w) + ";height:" + px(hh) + ";--r:" + p.r.toFixed(2) + "deg";
        p.w = w; p.h = hh;
      }
      c.y += hh + GAP;
    });
    const foot = $("#foot"), d = lay.doors[0], y = lay.two ? Math.max(...cols.slice(0, lay.n).map(c => c.y)) : low();
    foot.style.cssText = "left:" + px(d.x) + ";width:" + px(d.w) + ";top:" + px(y);
    $("#sheet").style.height = px(Math.max(low(), y + foot.offsetHeight) + 100);
  }

  function paintBar() {
    const guest = S.role === "guest" || S.status === "closed", welcome = parts.some(p => p.key === "welcome");
    /* a new museum's welcome note has its own button, and nobody is offered one before we know who they are */
    $("#hangbtn").hidden = guest || S.role === "waiting" || welcome;
    $("#hangbtn").textContent = own().length ? "Bir tane daha as" : "Resim as";
    /* a museum of your own is on offer from the first moment. Nobody should have to scroll for it. */
    $("#ownbtn").hidden = SITE || S.role !== "visitor" || parts.some(p => /^temporary/.test(p.key));
    $("#tourbtn").hidden = welcome || order().length < 2;
    $("#hangbtn").classList.toggle("lone", $("#tourbtn").hidden);
    /* a visitor has no business in the office until something is in the storeroom */
    $("#officebtn").hidden = welcome || (guest ? !S.local.length : !(owner() || stored().length || (SITE && own().length)));
    $("#bar").classList.toggle("few", $("#hangbtn").hidden && $("#tourbtn").hidden);
    fitBar();
  }
  /* What fits side by side at the foot of the door, the most important first. If the gift shop has to go,
     it is at the end of the door instead, and behind every drawing. */
  function fitBar() {
    if (!lay) return;
    const bar = $("#bar"), tour = $("#tourbtn"), shop = $("#shopbtn"), stock = order().length > 0, look = getComputedStyle(bar);
    const sides = parseFloat(look.paddingLeft) + parseFloat(look.paddingRight), right = lay.two && lay.doors[1];
    const most = right ? Math.max(330, right.x + right.w - lay.doors[0].x - lay.doors[0].w) : lay.vw;
    const wide = () => { const on = Array.from(bar.children).filter(b => !b.hidden); return sides + parseFloat(look.columnGap) * (on.length - 1) + on.reduce((sum, b) => sum + b.offsetWidth, 0); };
    let need = 0;
    const tries = [["Turu başlat", 1], ["Tur", 1], ["", 1], ["Tur", 0], ["", 0]];
    tries.some(([long, withShop]) => {
      tour.querySelector("span").textContent = long; tour.classList.toggle("bare", !long);
      shop.hidden = !(stock && withShop);
      return (need = wide()) <= most;
    });
    document.documentElement.style.setProperty("--bar-left", px(right ? Math.min(right.x, lay.vw - lay.edge - Math.max(need, 330)) : 0));
    $("#exitbtn").hidden = !(stock && shop.hidden);
  }

  /* redraw the whole door. While a drawing is in the air, wait until it lands. */
  let late = false;
  function paint() {
    if (M.flying) { late = true; return; }
    late = false;
    kitchen(); paintHead(); paintDoor(); paintBar(); arrange();
    document.documentElement.classList.add("painted");
    if ($("#office").open) paintOffice();
    if (M.painted) M.painted();
    if (M.roomChanged) M.roomChanged();
  }
  const landed = () => { if (late) paint(); follow(); };

  const paperOf = id => { const p = parts.find(x => x.kind === "paper" && x.work.id === id); return p ? p.el : null; };
  /* bring a paper into view on the door */
  function reveal(el, smooth) {
    const f = $("#fridge"), r = el.getBoundingClientRect(), v = f.getBoundingClientRect();
    if (r.top > v.top + 12 && r.bottom < v.bottom - 70) return;
    f.scrollTo({ top: f.scrollTop + r.top - v.top - Math.max(16, (v.height - 70 - r.height) / 2), behavior: smooth && !still() ? "smooth" : "auto" });
  }

  function showOnly(key) {
    S.only = key;
    if (key === "samples") S.year = 0;
    setLink("");
    paint();
    const b = $$(".kid").find(x => x.dataset.kid === key);
    if (b && b.scrollIntoView) b.scrollIntoView({ block: "nearest", inline: "nearest" });
  }

  /* ==================== links to one drawing or one child ==================== */

  /* claude.ai passes only a plain word after the # between its address bar and this page */
  let pending = null, mark = null, boxed = false;      // boxed: this browser's own drawings have been read
  const kidToken = name => "kid-" + (String(name).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || hash(name).toString(36));
  const address = t => t ? "#" + t : location.pathname + location.search;
  const doorLink = () => { const kid = currentKid(); return kid ? kidToken(kid.name) : ""; };
  function setLink(token) {
    mark = token || doorLink();
    try { history.replaceState(history.state, "", address(mark)); dispatchEvent(new HashChangeEvent("hashchange")); } catch (e) {}
  }

  /* The browser's own Back (on an iPhone, a swipe from the edge) puts away what is on top: a sheet, the closer look, the wall.
     For that, one step is added to its history while something is open. Never a second one, so that Back at the door still leaves. */
  let extra = false;
  const layers = [];           // what is open, in the order it was opened
  function addStep() {
    $$("dialog").forEach(d => { const i = layers.indexOf(d); if (d.open && i < 0) layers.push(d); else if (!d.open && i >= 0) layers.splice(i, 1); });
    if (extra || !layers.length) return;
    try {
      history.replaceState(null, "", address(doorLink()));
      history.pushState({ museum: true }, "", address(mark));
      extra = true;
    } catch (e) {}
  }
  function wentBack(e) {
    extra = !!(e.state && e.state.museum);
    const top = layers[layers.length - 1];
    if (extra || !top || /^#(s-|w)/.test(location.hash)) return;
    const away = tries => { if (M.flying && tries) { M.hurry(); setTimeout(away, 40, tries - 1); } else if (top.open) top.close(); };
    away(25);
  }
  function readLink() {
    let t = "";
    try { t = decodeURIComponent(location.hash.slice(1)); } catch (e) {}
    if (t === mark) return;
    mark = t; pending = null;
    if (/^(s-|w)[a-z0-9-]+$/.test(t)) pending = { work: t };
    else if (t.startsWith("kid-")) pending = { kid: t };
    else if (/(^|&)(work|kid)=/.test(t)) {          // links made by the earlier version
      const old = new URLSearchParams(t);
      pending = { work: old.get("work"), kid: old.get("kid") ? kidToken(old.get("kid")) : null };
    }
    follow();
  }
  function follow() {
    if (!pending || M.flying || $$("dialog[open]").some(d => d.id !== "room")) return;
    if (pending.kid) {
      const g = groups().find(k => kidToken(k.name) === pending.kid);
      if (g) { S.only = g.key; if (!pending.work) { pending = null; paint(); return; } paint(); }
    }
    const w = pending.work && find(pending.work);
    if (w && !w.removedAt) { pending = null; if (!order().includes(w)) { S.only = ""; S.year = 0; paint(); } M.visit(w.id, "link"); }
    else if (S.status === "ready" && boxed) pending = null;      // it is not here. If the connection failed, keep looking.
  }

  /* ==================== the director's office ==================== */

  function paintOffice() {
    const box = $("#officein"), away = stored(), rows = [], packed = $("#packsaid");      // a finished pack stays on the table
    const typed = $("#oname") && document.activeElement === $("#oname") ? $("#oname").value : null;
    if (owner()) {
      const name = h("input", { id: "oname", maxlength: "40", placeholder: "Güven Ailesi", autocomplete: "off", value: typed == null ? S.settings.name : typed });
      const check = h("input", { type: "checkbox", id: "osamples" });
      check.checked = !!S.settings.samples;
      name.addEventListener("change", () => office(saveSettings({ name: cut(name.value, 40) })));
      check.addEventListener("change", () => office(saveSettings({ samples: check.checked })));
      rows.push(h("section", null, h("label", { class: "field", for: "oname" }, "Müze kimin?", name), h("label", { class: "check" }, check, "On iki örnek resmi kapıda göster")));
      rows.push(h("section", { class: "plate" }, h("h3", { text: "Burayı kimler görebilir?" }), bit("Sen paylaşana kadar yalnızca sen. Birilerini davet etmek için sayfanın üstündeki Share (Paylaş) düğmesine bas. Claude’a giriş yapmaları gerekir. Gezebilirler ama resmi yalnızca sen asabilirsin.")));
      const k = S.local.filter(w => !w.removedAt).length;
      if (k) rows.push(h("section", { class: "plate" }, h("h3", { text: plural(k, "resim") + " yalnızca bu tarayıcıda" }), button("Koleksiyona taşı", moveIn)));
    }
    if (owner() && S.status === "ready") rows.push(h("section", { class: "plate" }, h("h3", { text: "Taşınıyor musun?" }), bit("Herkese açık müze sayfasına asılan resimler buraya bir taşıma kutusuyla gelebilir."), button("Taşıma kutusunu aç", () => M.openUnpack())));
    if (own().length) {
      const s = h("section", null, h("h3", { text: "Her şeyin bir kopyasını paketle" }));
      if (S.caps.downloads || SITE) s.append(bit("Bütün resimler ve etiketler, saklamak üzere indirmen için."), button("Paketle", () => M.pack(), "dark"));
      else s.append(bit(S.role === "visitor" ? "Kendi müzende tek bir düğme, indirmen için bütün resimleri ve etiketleri paketler." : "İndirme paketi hazırlamak için bu sayfayı bir tarayıcıda aç."));
      s.append(packed || h("p", { class: "status", id: "packsaid", role: "status" }));
      rows.push(s);
    }
    rows.push(h("section", null, h("h3", { text: "Depoda" }),
      away.length ? h("ul", { class: "storage" }, away.map(w => {
        const li = h("li", null, h("img", { src: w.thumb, alt: "" }), h("span", null, h("b", { text: w.title }), byline(w)));
        /* The first press asks. A double press is not an answer, and the question stays until somebody goes elsewhere. */
        let asked = 0;
        const bin = button("Kalıcı olarak sil", () => {
          if (!asked) { asked = Date.now(); bin.textContent = "Gerçekten silinsin mi?"; bin.focus({ preventScroll: true }); say("“" + w.title + "” kalıcı olarak silinsin istiyorsan yeniden bas."); }
          else if (Date.now() - asked > 1000) office(forget(w), "Silindi.");
        }, "quiet red"), back = button("Yeniden as", () => office(hangAgain(w), "Yeniden kapıda."));
        bin.addEventListener("blur", () => { asked = 0; bin.textContent = "Kalıcı olarak sil"; });
        bin.dataset.key = "bin-" + w.id; back.dataset.key = "back-" + w.id;
        li.append(h("div", { class: "row" }, back, bin));
        return li;
      })) : bit("Henüz bir şey yok. İndirdiğin resimler, sen geri isteyene kadar burada bekler.")));
    rebuild(box, rows, $("#otitle"));
    if (typed != null) $("#oname").setSelectionRange(typed.length, typed.length);
  }
  function office(job, done) {
    const said = $("#osaid");
    said.textContent = "";
    Promise.resolve(job).then(() => { said.textContent = done || "Kaydedildi."; paint(); }, e => { said.textContent = trouble(e); });
  }
  function openOffice() {
    /* a finished pack waits until it is saved, as long as nothing has been hung or changed since */
    const pack = $("#packsaid"), ready = pack && pack.dataset.of === contents() && $$("button", pack).some(b => b.textContent !== "Kaydedildi");
    $("#osaid").textContent = ""; $("#officein").replaceChildren(ready ? pack : "");
    $("#otitle").textContent = owner() ? "Müdürün odası" : "Ofis";
    paintOffice(); $("#office").showModal();
  }
  /* what a pack made now would hold */
  const contents = () => hash(JSON.stringify(own().concat(stored()).map(w => [w.id, w.title, w.artist, w.age, w.note, w.said, w.appraisal, w.medium, w.year, w.desc, w.frame, w.removedAt, w.asset]))) + "";

  /* ==================== a museum of your own ==================== */

  function openCopy() {
    const g = groups().filter(k => !k.works.every(borrowed)), mine = own().filter(w => !borrowed(w)), name = S.role === "visitor" && g.length === 1 ? possessive(cut(g[0].name, 30)) : "";
    $("#ctitle").textContent = (name ? name + " müzesini kur" : "Kendi müzeni kur");
    $("#cmove").hidden = !mine.length;
    $("#copy").classList.toggle("moving", mine.length > 0);
    $("#cthird").textContent = mine.length ? "“Taşıma kutusunu aç” düğmesine bas ve yapıştır. " + (mine.length > 1 ? "Resimlerin" : "Resim") + " doğrudan kapıya asılır." : "İlk resmi as.";
    M.packBox(mine);
    /* a look at what it could be: their own name over their own drawing */
    const paper = (w, i) => h("span", { class: "pp", style: "--r:" + [-2.5, 2, -1.5, 2.5][i] + "deg;aspect-ratio:" + clamp(w.ar, .7, 1.45).toFixed(3) }, h("span", { class: "leaf" }, h("img", { src: w.thumb, alt: "" })), h("i", { class: "mag", style: "left:50%;filter:" + magnet(i + 1) }));
    $("#copypic").replaceChildren(h("span", { class: "sign" }, h("span", { class: "tape", text: name || "Güven Ailesi" }), h("img", { src: "img/nb/logo.webp", alt: "" })), ...mine.concat(SAMPLES).slice(0, 4).map(paper));
    quiet();
    $("#copy").showModal();
    $("#copy .body").scrollTop = 0;
  }

  /* ==================== doors, bells and the cat ==================== */

  let pats = 0, nap = 0;
  function wakeCat(ms) {
    const img = $("#cat img");
    img.src = "img/nb/cat_top_awake.webp";
    clearTimeout(nap);
    nap = setTimeout(() => { img.src = "img/nb/cat_top_sleep.webp"; }, ms || 1600);
  }

  function start() {
    $("#hangbtn").addEventListener("click", () => M.openDesk());
    $("#ownbtn").addEventListener("click", openCopy);
    $("#shopbtn").addEventListener("click", () => M.openShop());
    $("#tourbtn").addEventListener("click", () => M.startTour());
    $("#exitbtn").addEventListener("click", () => M.openShop());
    $("#officebtn").addEventListener("click", openOffice);
    $("#cat").addEventListener("click", () => { wakeCat(); if (++pats === 3) toast("Bekçi Bade ilgini not aldı."); else say("Bade iki gözünü de açıyor, sonra yeniden kapatıyor."); });
    $$("[data-close]").forEach(b => b.addEventListener("click", () => b.closest("dialog").close()));
    /* A double tap must not press what has just appeared under the finger. The place is remembered with
       what was open at the time; if that changed before a quick second tap, the second one does not count. */
    const scene = () => $$("dialog[open]").map(d => d.id + (d.dataset.step || "")).join();
    let last = { at: -1e4, x: 0, y: 0, scene: "" };
    addEventListener("click", e => {
      if (!e.isTrusted || !e.detail) return;           // the keyboard, or the page itself
      const now = performance.now();
      if (now - last.at < 450 && Math.hypot(e.clientX - last.x, e.clientY - last.y) < 30 && scene() !== last.scene) { last.at = now; e.preventDefault(); e.stopImmediatePropagation(); return; }
      last = { at: now, x: e.clientX, y: e.clientY, scene: scene() };
    }, true);
    /* the browser is happy with half a name in view. The keyboard deserves all of it. */
    addEventListener("focusin", e => { if (e.target.matches && e.target.matches(".kid:focus-visible, .thumb:focus-visible")) e.target.scrollIntoView({ block: "nearest", inline: "nearest" }); });
    /* the door scrolls inside the page, so before anything has been chosen the scroll keys have to be passed on to it */
    addEventListener("keydown", e => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || document.activeElement !== document.body || $("dialog[open]")) return;
      const door = $("#fridge"), page = door.clientHeight * .85, end = door.scrollHeight;
      const by = { ArrowDown: 70, ArrowUp: -70, PageDown: page, PageUp: -page, " ": e.shiftKey ? -page : page, Home: -end, End: end }[e.key];
      if (!by) return;
      e.preventDefault();
      door.scrollBy({ top: by, behavior: e.repeat || still() ? "auto" : "smooth" });
    });
    /* a press outside a sheet closes it, but only if the press began there */
    $$("dialog.sheet").forEach(d => {
      let from = null;
      d.addEventListener("pointerdown", e => { from = e.target; });
      d.addEventListener("click", e => { if (e.target === d && from === d) d.close(); });
    });
    /* drop a photo anywhere on the fridge */
    const carries = e => e.dataTransfer && Array.from(e.dataTransfer.types || []).includes("Files");
    addEventListener("dragover", e => { if (carries(e)) { e.preventDefault(); document.documentElement.classList.add("dropping"); } });
    addEventListener("dragleave", e => { if (!e.relatedTarget) document.documentElement.classList.remove("dropping"); });
    addEventListener("drop", e => { if (!carries(e)) return; e.preventDefault(); document.documentElement.classList.remove("dropping"); M.openDesk({ files: e.dataTransfer.files }); });

    let frame = 0;
    const settleIn = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(() => { if (M.flying) { late = true; return; } kitchen(); fitBar(); arrange(); }); };
    addEventListener("resize", settleIn);
    if (window.ResizeObserver) new ResizeObserver(settleIn).observe($("#head"));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(settleIn);
    addEventListener("hashchange", readLink);
    addEventListener("popstate", wentBack);
    try { extra = !!(history.state && history.state.museum); } catch (e) {}
    const opened = new MutationObserver(addStep);
    $$("dialog").forEach(d => { opened.observe(d, { attributes: true, attributeFilter: ["open"] }); d.addEventListener("close", () => setTimeout(follow)); });
    addEventListener("online", () => { reconnect(); if ($("#door .missing")) paint(); });
    document.addEventListener("visibilitychange", () => { if (!document.hidden) reconnect(); });

    if (SITE && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});      // ask the browser not to clear the drawings
    kitchen();
    document.documentElement.classList.add("ready");
    /* returning visitors: look in this browser first, but never keep anyone waiting for it */
    const looked = Promise.all([
      Box.read("flags").then(f => { S.flags = Object.assign({}, f, S.flags); }).catch(() => {}),
      Box.works().then(rows => { S.local = rows.filter(r => r.blob).map(fromBox); }).catch(() => {})
    ]).then(() => { boxed = true; });
    within(looked, 300, 0).then(() => { paint(); readLink(); connect(); return looked; }).then(() => { paint(); follow(); });
  }

  Object.assign(M, {
    $, $$, h, px, clamp, wait, within, still, plural, possessive, number, cut, hash, deck, rebuild, YEAR, SAMPLES,
    own, stored, find, yearsOf, groups, currentKid, order, owner, mayChange, showSamples, everything,
    museumName, ownerName, doorName, whose, byline, nameless, borrowed, brief, contents, isThing, dealNote, sign, unsign, wallOnly, thingOnly, dealValue, kidKey, newId,
    hang, change, takeDown, hangAgain, trouble, storeroom, Box, remember, inMemory: url => held.get(url),
    toast, quiet, say, paint, landed, paperOf, reveal, setLink, openCopy, wakeCat, layout: () => lay
  });
  document.addEventListener("DOMContentLoaded", start);
})();
