/* The gift shop: postcards, invitations, prints for real frames, wall labels and posters.
   Everything is drawn on this device. At the end of the file: packing a copy of everything. */
(function () {
  "use strict";
  const M = window.Museum, F = window.Fittings, S = M.state;
  const { $, $$, h, cut, clamp } = M;

  const INK = "#231a12", SOFT = "#5f5546", BLUE = "#1f3f8f", CREAM = "#f6ecd2", BOARD = "#f6f0e0";
  const ui = (weight, size) => weight + " " + size + 'px "National Park", system-ui, sans-serif';
  const serif = (size, italic) => (italic ? "italic " : "") + "400 " + size + 'px "Libre Caslon Text", Georgia, serif';
  const hand = size => "400 " + size + 'px "Patrick Hand", "Comic Sans MS", cursive';
  /* wait for the lettering, but not forever */
  const lettering = () => document.fonts && document.fonts.load
    ? M.within(Promise.all([ui(500, 30), ui(600, 30), ui(700, 30), serif(30), serif(30, true), hand(30)].map(f => document.fonts.load(f, "açğıöşüİĞŞ"))).catch(() => {}), 5000) : Promise.resolve();

  /* ==================== setting type ==================== */

  /* break text to fit a width. A word that is too long by itself is broken too, with a hyphen where the alphabet has one. */
  const HYPHENS = /[\p{Script=Latin}\p{Script=Cyrillic}\p{Script=Greek}]$/u, LATIN = /^[\p{Script=Latin}\p{N}\p{P}\p{Zs}]*$/u, BACK = /^[^\p{L}]*[\p{Script=Arabic}\p{Script=Hebrew}]/u;
  /* Chinese, Japanese and Thai put no spaces between words. There, a full stop stays with the word before it. */
  const SPACELESS = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}\p{Script=Lao}\p{Script=Khmer}\p{Script=Myanmar}]/u;
  const CLOSES = /^[\p{Pe}\p{Pf}\p{Po}ー々]/u, OPENS = /[\p{Ps}\p{Pi}]$/u;
  const snip = (text, by) => { try { return Array.from(new Intl.Segmenter(undefined, { granularity: by }).segment(text), x => x.segment); } catch (e) { return Array.from(text); } };
  function parts(word) {
    if (!SPACELESS.test(word)) return [word];
    const out = [];
    snip(word, "word").forEach(bit => { const k = out.length - 1; if (k >= 0 && (CLOSES.test(bit) || OPENS.test(out[k]))) out[k] += bit; else out.push(bit); });
    return out;
  }
  function lines(g, text, width) {
    const out = [], wide = s => g.measureText(s).width;
    let l = "";
    String(text).split(/\s+/).filter(Boolean).forEach(word => parts(word).forEach((bit, i) => {
      if (wide(bit) > width) {                          // longer than a whole line
        if (l) { out.push(l); l = ""; }
        let letters = snip(bit, "grapheme");
        while (letters.length > 2 && wide(letters.join("")) > width) {
          let n = letters.length - 1;
          while (n > 1 && wide(letters.slice(0, n).join("") + "-") > width) n--;
          const some = letters.slice(0, n).join("");
          out.push(some + (HYPHENS.test(some) ? "-" : ""));
          letters = letters.slice(n);
        }
        bit = letters.join("");
      }
      const longer = l ? l + (i ? "" : " ") + bit : bit;
      if (l && wide(longer) > width) { out.push(l); l = bit; } else l = longer;
    }));
    if (l) out.push(l);
    return out;
  }
  /* the largest size at which the text fits in so many lines. Two lines are balanced. */
  function fitted(g, font, text, width, most, big, small) {
    let size = big, ls;
    for (;;) { g.font = font(size); ls = lines(g, text, width); if (ls.length <= most || size <= small) break; size -= 2; }
    if (ls.length > most) {
      const end = /”$/.test(text) ? "…”" : "…";        // a title in quotation marks keeps its closing one
      let last = ls.slice(most - 1).join(" ").replace(/”$/, "");
      ls = ls.slice(0, most - 1);
      while (last.length > 2 && g.measureText(last + end).width > width) last = Array.from(last).slice(0, -1).join("");
      ls.push(last.replace(/[\s,.;:]+$/, "") + end);
    } else if (ls.length === 2) {
      const words = text.trim().split(/\s+/), long = a => g.measureText(a).width;
      let best = Math.max(long(ls[0]), long(ls[1]));
      for (let i = 1; i < words.length; i++) {
        const a = words.slice(0, i).join(" "), b = words.slice(i).join(" "), m = Math.max(long(a), long(b));
        if (m < best) { best = m; ls = [a, b]; }
      }
    }
    return { size, ls };
  }
  /* a stack of text: measured first, drawn second. Each block: { ls, font, lh, color, gap }, and w: how wide it is,
     so that Arabic and Hebrew can start at the right edge */
  const height = blocks => blocks.reduce((s, b) => s + (b.gap || 0) + b.ls.length * b.lh, 0);
  function stack(g, blocks, x, y) {
    g.textBaseline = "middle";
    const align = g.textAlign;
    blocks.forEach(b => {
      const back = b.w && BACK.test(b.ls.join(" "));
      y += b.gap || 0; g.font = b.font; g.fillStyle = b.color || INK;
      if (back) { g.textAlign = "right"; g.direction = "rtl"; }
      b.ls.forEach(l => { g.fillText(l, back ? x + b.w : x, y + b.lh * .54); y += b.lh; });
      if (back) { g.textAlign = align; g.direction = "ltr"; }
    });
    return y;
  }
  /* shadows ignore the size of the drawing, so they are scaled here. k: how large this copy is being drawn. */
  function shade(g, k, blur, down, color) { g.shadowColor = color; g.shadowBlur = blur * k; g.shadowOffsetX = 0; g.shadowOffsetY = down * k; }

  /* ==================== names ==================== */

  /* With the name switched off, it leaves the label, the title, the note, the artist's words and the museum's own name. */
  function words(w, named) {
    const hide = t => named ? t : M.nameless(t, w.artist);
    return { who: named ? M.byline(w) : "Gelecek vadeden genç bir sanatçı", title: hide(w.title), med: hide(w.medium), note: named ? w.note : hide(M.sign(M.unsign(w.note, w.artist), "")), said: hide(w.said), worth: hide(w.appraisal) };
  }
  /* Güven Ailesi Buzdolabı Sanatı Müzesi, or just Buzdolabı Sanatı Müzesi */
  const owners = named => named ? M.doorName() : "";
  const house = named => (owners(named) ? owners(named) + " " : "") + "Buzdolabı Sanatı Müzesi";
  const inside = named => house(named) + "’nde";
  const listed = names => names.length < 2 ? names.join("") : names.slice(0, -1).join(", ") + " ve " + names[names.length - 1];

  /* ==================== pictures ==================== */

  /* drawings are not kept in memory after use: a poster can need two dozen */
  function load(src) {
    return new Promise((done, fail) => { const i = new Image(); i.onload = () => done(i); i.onerror = () => fail(new Error("Could not load " + src)); i.src = src; });
  }
  const shape = i => i.naturalWidth / i.naturalHeight;
  async function hanging(w, small) {
    const art = await load(small ? w.thumb : w.src).catch(() => load(small ? w.src : w.thumb)), q = M.fit(w.frame, shape(art));
    return { w, art, q, frame: await M.picture(q.src) };
  }
  /* a framed drawing on a wall. x, y: the top left corner of its frame. u: the size of one frame unit. */
  function hang(g, k, piece, x, y, u, soft) {
    const { q, art } = piece, rim = M.paintFrame(piece.frame, q, u * k), c = M.clear(q), long = Math.max(q.W, q.H) * u;
    const put = () => g.drawImage(rim, x - c[0] * u, y - c[1] * u, (q.W + c[0] + c[2]) * u, (q.H + c[1] + c[3]) * u);
    g.save(); shade(g, k, long * .045, long * .027, soft ? "rgba(40,20,10,.42)" : "rgba(0,0,0,.6)"); put(); g.restore();
    const t = .008, mx = x + (q.T[0] - t) * u, my = y + (q.T[1] - t) * u, mw = (q.ow + 2 * t) * u, mh = (q.oh + 2 * t) * u, aw = q.artW * u, ah = q.artH * u;
    g.fillStyle = q.card; g.fillRect(mx, my, mw, mh);
    g.save(); shade(g, k, long * .008, long * .002, "rgba(0,0,0,.4)"); g.fillStyle = "#fff"; g.fillRect(mx + (mw - aw) / 2, my + (mh - ah) / 2, aw, ah); g.restore();
    g.drawImage(art, mx + (mw - aw) / 2, my + (mh - ah) / 2, aw, ah);
    put();
  }
  function glow(g, x, y, r, a) {
    const l = g.createRadialGradient(x, y, r * .08, x, y, r);
    l.addColorStop(0, "rgba(255,226,170," + a + ")"); l.addColorStop(1, "rgba(255,226,170,0)");
    g.fillStyle = l; g.fillRect(x - r, y - r, 2 * r, 2 * r);
  }

  /* The gallery, cropped. Views are measured in the pixels of the original photographs. */
  const ROOMS = {
    wide: { src: "img/nb/card_room.webp", x: 505, y: 215, w: 1020, h: 682 },
    tall: { src: "img/nb/hall_P.webp", x: 0, y: 0, w: 900, h: 1600 }
  };
  function room(g, img, which, x0, y0, wide, X, Y, W, H) {
    const r = ROOMS[which], fx = img.naturalWidth / r.w, fy = img.naturalHeight / r.h;
    g.imageSmoothingQuality = "high";
    g.drawImage(img, (x0 - r.x) * fx, (y0 - r.y) * fy, wide * fx, wide * H / W * fy, X, Y, W, H);
  }

  /* the wall label, as large as it can be read within a height */
  function labelBlocks(g, w, t, width, most, sizes) {
    const z = sizes || { who: 36, title: 58, small: 36, med: 29, note: 38, least: 27, said: 1.25 };
    const who = fitted(g, s => ui(700, s), t.who, width, 2, z.who, z.who * .7), title = fitted(g, s => serif(s, true), t.title, width, 3, z.title, z.small);
    const med = fitted(g, s => ui(500, s), (t.med || "Malzeme bilinmiyor") + ", " + w.year, width, 2, z.med, z.med * .85);
    const build = (size, note, said, worth) => {
      const b = [{ ls: who.ls, font: ui(700, who.size), lh: who.size * 1.22 }, { ls: title.ls, font: serif(title.size, true), lh: title.size * 1.14, gap: z.who * .22 }, { ls: med.ls, font: ui(500, med.size), lh: med.size * 1.3, gap: z.med * .42, color: SOFT }];
      if (note) { g.font = serif(size); b.push({ w: width, ls: lines(g, note, width), font: g.font, lh: size * 1.42, gap: size * .5 }); }
      if (said) { g.font = hand(Math.round(size * z.said)); b.push({ w: width, ls: lines(g, "“" + said + "”", width), font: g.font, lh: size * z.said * 1.06, gap: size * .62, color: BLUE }); }
      if (worth) { g.font = ui(500, z.med); b.push({ w: width, ls: lines(g, "Biçilen değer: " + worth, width), font: g.font, lh: z.med * 1.3, gap: size * .56, color: SOFT }); }
      return b;
    };
    const fits = b => height(b) <= most ? b : null;
    let b;
    if (t.worth) for (let s = z.note; s >= z.note * .86; s--) if ((b = fits(build(s, t.note, t.said, t.worth)))) return b;
    for (let s = z.note; s >= z.least; s--) if ((b = fits(build(s, t.note, t.said)))) return b;
    /* Still too long. The museum's note gives way first, a sentence at a time, then a word at a time. The child's words stay. */
    const parts = String(t.note).match(/[^.!?]+[.!?]+[”"]?\s*/g) || [String(t.note)];
    while (parts.length > 1) { parts.pop(); if ((b = fits(build(z.least, parts.join("").trim(), t.said)))) return b; }
    const some = parts[0].trim().split(/\s+/);
    while (some.length > 5) { some.pop(); if ((b = fits(build(z.least, some.join(" ").replace(/[\s,.;:]+$/, "") + "…", t.said)))) return b; }
    return fits(build(z.least, "", t.said)) || build(z.least, "", "");
  }

  /* ==================== the postcard ==================== */

  function postcard(g, k, it) {
    const W = 1800, H = 1200, B = 46, iw = W - 2 * B, ih = H - 2 * B, q = it.piece.q, t = it.t;
    g.fillStyle = "#fbf8f0"; g.fillRect(0, 0, W, H);
    g.save(); g.beginPath(); g.rect(B, B, iw, ih); g.clip();
    room(g, it.room, "wide", 505, 232, 1020, B, B, iw, ih);
    const u = Math.min(1010 / q.W, 878 / q.H), fw = q.W * u, fh = q.H * u, lw = 588, gap = 36, x = B + (iw - fw - gap - lw) / 2, y = 535 - fh / 2;
    glow(g, x + fw / 2 + 120, 430, 820, .26);
    hang(g, k, it.piece, x, y, u);
    /* the label, clear of the cat */
    const pad = 32, top = clamp(y + fh * .08, 100, 260), b = labelBlocks(g, it.w, t, lw - 2 * pad, 832 - top - 2 * pad), tall = height(b) + 2 * pad, lx = x + fw + gap;
    g.save(); shade(g, k, 20, 10, "rgba(0,0,0,.5)"); g.fillStyle = BOARD; g.fillRect(lx, top, lw, tall); g.restore();
    stack(g, b, lx + pad, top + pad - 4);
    plate(g, k, house(it.named), x + fw / 2, Math.min(y + fh + 22, H - B - 66), Math.max(fw, 620));
    g.restore();
  }
  /* a small brass plate with the museum's name on it */
  function plate(g, k, text, cx, y, most) {
    const caps = text.toLocaleUpperCase("tr");
    let s = 27;
    const across = () => { g.font = ui(700, s); return Array.from(caps).reduce((a, c) => a + g.measureText(c).width + s * .12, 0); };
    while (across() > most - 54 && s > 16) s--;
    const w = across() + 52, x = cx - w / 2, brass = g.createLinearGradient(0, y, 0, y + 52);
    brass.addColorStop(0, "#e9cf8c"); brass.addColorStop(.5, "#c9a457"); brass.addColorStop(1, "#a37f38");
    g.save(); shade(g, k, 9, 5, "rgba(0,0,0,.55)"); g.fillStyle = brass; g.fillRect(x, y, w, 52); g.restore();
    g.fillStyle = "#3a2710"; g.textBaseline = "middle";
    /* letters are only spaced out where that is done. Arabic, Hindi and Thai fall apart. */
    if (!LATIN.test(caps)) { g.textAlign = "center"; g.fillText(caps, cx, y + 27.5); g.textAlign = "left"; return; }
    let at = x + 27;
    Array.from(caps).forEach(c => { g.fillText(c, at, y + 27.5); at += g.measureText(c).width + s * .12; });
  }
  /* the family's name on a strip from a label maker. x, y: its middle. */
  function tape(g, text, x, y, most, big) {
    const f = fitted(g, s => ui(600, s), text, most, 1, big || 30, 18), k = f.size / 30, wide = (g.font = ui(600, f.size), g.measureText(f.ls[0]).width) + 26 * k;
    g.save(); g.translate(x, y); g.rotate(-.014); g.fillStyle = "#1f1d1a"; g.fillRect(-wide / 2, -23 * k, wide, 46 * k);
    g.fillStyle = "#f8f4eb"; g.textBaseline = "middle"; g.textAlign = "center"; g.fillText(f.ls[0], 0, 1.5 * k); g.restore();
  }

  /* ==================== the invitation ==================== */

  /* photo: how much of the height is the room. view: which part of the room. The frame keeps clear of the cat. */
  const INVITES = {
    tall: { photo: 880, room: "wide", x: 713, y: 223, w: 812, land: [44, 34, 900, 706], up: [40, 26, 690, 828] },
    square: { photo: 700, room: "wide", x: 504.5, y: 223, w: 1020, land: [44, 24, 752, 652], up: [44, 20, 752, 660] },
    story: { photo: 1240, room: "tall", x: 0, y: 290, w: 900, land: [60, 220, 960, 830], up: [60, 215, 960, 840] }
  };
  function invitation(g, k, it, W, H) {
    const v = INVITES[it.shape.key], q = it.piece.q, t = it.t, story = it.shape.key === "story";
    room(g, it.room, v.room, v.x, v.y, v.w, 0, 0, W, v.photo);
    const b = q.W / q.H > 1.02 ? v.land : v.up, u = Math.min(b[2] / q.W, b[3] / q.H), x = b[0] + (b[2] - q.W * u) / 2, y = b[1] + (b[3] - q.H * u) / 2;
    if (story) { const d = g.createLinearGradient(0, 0, 0, 220); d.addColorStop(0, "rgba(20,8,6,.55)"); d.addColorStop(1, "rgba(20,8,6,0)"); g.fillStyle = d; g.fillRect(0, 0, W, 220); }
    glow(g, x + q.W * u / 2, y + q.H * u / 2, Math.max(q.W, q.H) * u * .85, .3);
    hang(g, k, it.piece, x, y, u);
    /* the card itself */
    g.save(); shade(g, k, 26, -8, "rgba(0,0,0,.5)"); g.fillStyle = "#faf6ea"; g.fillRect(0, v.photo, W, H - v.photo); g.restore();
    const square = it.shape.key === "square", left = 60, wide = W - 120, low = story ? 1690 : H - 46, top = v.photo + (story ? 62 : 42), lw = story ? 330 : square ? (owners(it.named) ? 234 : 270) : 300, lh = lw * it.logo.naturalHeight / it.logo.naturalWidth;
    const lead = { ls: ["Sergi açılışına davetlisiniz"], font: ui(600, 37), lh: 48, color: SOFT };
    const fine = width => {
      const ls = ["Giriş ücretsiz. Lütfen eserlere dokunmayın.", "Hâlâ biraz yapış yapış."];
      let s = 31;
      while (s > 22 && (g.font = ui(500, s), g.measureText(ls[0]).width > width)) s--;
      return { ls, font: ui(500, s), lh: s * 1.29, color: SOFT, gap: 14 };
    };
    const who = it.named ? t.who : "Gelecek vadeden genç bir sanatçıdan";
    /* The logo stands in the lower right corner, with the family's name on a tape above it. Nothing may run into either. */
    const name = owners(it.named), ly = (story ? 1700 : H - 40) - lh, start = blocks => top + Math.max(0, Math.min(story ? 60 : 24, (low - top - height(blocks)) / 2));
    /* The largest size at which the words fit. A line of the title that reaches down to the logo has to end before it.
       The words stand a little lower than they have to, and may move up before they get smaller. */
    const title = "“" + t.title + "”", narrow = wide - lw - 14, roof = ly - (name ? 66 : 14), most = square ? 2 : 3;
    let blocks, at = top;
    const attempt = (size, room, most, cut) => {
      g.font = serif(size, true);
      if (!cut && lines(g, title, room).length > most) return false;
      const ls = fitted(g, z => serif(z, true), title, room, most, size, size).ls, by = fitted(g, z => ui(700, z), who, wide - lw - 40, 2, 42, 32);
      blocks = [lead, { ls, font: serif(size, true), lh: size * 1.16, gap: 6 }, { ls: by.ls, font: ui(700, by.size), lh: by.size * 1.25, gap: 14 }];
      if (story && t.said) { const said = fitted(g, hand, "“" + t.said + "”", wide - lw - 40, 3, Math.min(58, Math.round(size * .8)), 38); blocks.push({ ls: said.ls, font: hand(said.size), lh: said.size * 1.08, gap: 26, color: BLUE }); }
      blocks.push(fine(wide - lw - 40));
      g.font = serif(size, true);
      const clear = y => ls.every((l, i) => y + lead.lh + 6 + (i * 1.16 + 1) * size <= roof || g.measureText(l).width <= narrow);
      at = [start(blocks), top].find(clear) || top;
      return height(blocks) <= low - top && clear(at);
    };
    let size = story ? 96 : 84;
    while (size > 34 && !attempt(size, wide, 2) && !attempt(size, narrow, most)) size -= 2;
    if (size <= 34) attempt(34, narrow, most, true);
    stack(g, blocks, left, at);
    /* signed by the museum */
    g.save(); shade(g, k, 7, 4, "rgba(0,0,0,.35)"); g.drawImage(it.logo, W - 52 - lw, ly, lw, lh); g.restore();
    if (name) tape(g, name, W - 52 - lw / 2, ly - 30, lw - 24);
  }
  const invite = (w, named) => { const t = words(w, named); return "Sergi açılışına davetlisiniz: “" + t.title + "”. Sanatçı: " + (named ? t.who : "gelecek vadeden genç bir yetenek") + ". Eser şimdi " + inside(named) + " sergileniyor. Giriş ücretsiz. Lütfen eserlere dokunmayın. Hâlâ biraz yapış yapış."; };

  /* ==================== a print for a real frame ==================== */

  function print(g, k, it, W, H) {
    const art = it.piece.art, ar = shape(art), t = it.t, edge = Math.min(W, H) * .075, foot = it.caption ? Math.min(W, H) * .125 : 0;
    g.fillStyle = "#fff"; g.fillRect(0, 0, W, H);
    const aw = Math.min(W - 2 * edge, (H - 2 * edge - foot) * ar), ah = aw / ar, x = (W - aw) / 2, y = edge + (H - 2 * edge - foot - ah) / 2;
    g.drawImage(art, x, y, aw, ah);
    it.sharp = Math.max(art.naturalWidth, art.naturalHeight) / (Math.max(aw, ah) / 300);       // dots of the drawing on an inch of paper
    if (it.shape.cut) {                                // where to cut it out of a larger sheet. The lip of the frame hides these.
      g.strokeStyle = "#b9b3a6"; g.lineWidth = 3; g.beginPath();
      [[0, 0, 1, 1], [W, 0, -1, 1], [W, H, -1, -1], [0, H, 1, -1]].forEach(([a, b, i, j]) => { g.moveTo(a + i * 36, b + j * 1.5); g.lineTo(a + i * 1.5, b + j * 1.5); g.lineTo(a + i * 1.5, b + j * 36); });
      g.stroke();
    }
    if (!it.caption) return;
    const m = Math.min(W, H) / 1000, title = fitted(g, s => serif(s * m, true), t.title, W * .8, 1, 36, 20);
    const line = fitted(g, s => ui(500, s * m), (it.named ? t.who + ". " : "") + it.w.year + ". " + house(it.named), W * .86, 1, 19, 13);
    g.textAlign = "center";
    stack(g, [{ ls: title.ls, font: serif(title.size * m, true), lh: 48 * m }, { ls: line.ls, font: ui(500, line.size * m), lh: 30 * m, color: SOFT }], W / 2, y + ah + 26 * m);
    g.textAlign = "left";
  }

  /* ==================== a label to cut out ==================== */

  function cutout(g, k, it, W, H) {
    const x = 130, y = 110, w = W - 260, t = H - 220, pad = 70;
    g.fillStyle = "#fff"; g.fillRect(0, 0, W, H);
    g.strokeStyle = "#8d8778"; g.lineWidth = 3; g.beginPath();
    [[x, y, -1, -1], [x + w, y, 1, -1], [x + w, y + t, 1, 1], [x, y + t, -1, 1]].forEach(([a, b, i, j]) => { g.moveTo(a + i * 18, b); g.lineTo(a + i * 84, b); g.moveTo(a, b + j * 18); g.lineTo(a, b + j * 76); });
    g.stroke();
    const lw = 330, lh = lw * it.logo.naturalHeight / it.logo.naturalWidth, name = owners(it.named), lx = x + w - pad + 22 - lw, ly = y + t - pad + 26 - lh;
    const b = labelBlocks(g, it.w, it.t, w - 2 * pad, t - 2 * pad - lh * .74 - (name ? 48 : 0), { who: 54, title: 92, small: 56, med: 42, note: 50, least: 34, said: 1.3 });
    stack(g, b, x + pad, y + pad - 8);
    g.save(); shade(g, k, 6, 4, "rgba(0,0,0,.3)"); g.drawImage(it.logo, lx, ly, lw, lh); g.restore();
    if (name) tape(g, name, lx + lw / 2, ly - 32, lw - 10, 33);
    const n = it.w.origin === "sample" ? "" : M.number(it.w.n);
    g.font = ui(500, 36); g.fillStyle = SOFT; g.textBaseline = "middle";
    g.fillText(n, x + pad, y + t - pad + 4);
  }

  /* ==================== the poster ==================== */

  /* hang everything in rows, as large as the wall allows */
  function salon(ratios, W, H, gap) {
    const n = ratios.length, all = ratios.reduce((a, b) => a + b, 0);
    let best = null;
    for (let count = 1; count <= Math.min(n, 8); count++) {
      const rows = [];
      let i = 0, used = 0;
      for (let r = 0; r < count; r++) {
        const row = [], goal = all * (r + 1) / count;
        while (i < n - (count - r - 1) && (!row.length || r === count - 1 || used + ratios[i] / 2 <= goal)) { row.push(i); used += ratios[i]; i++; }
        rows.push(row);
      }
      const sum = row => row.reduce((a, j) => a + ratios[j], 0);
      let tall = rows.map(row => (W - gap * (row.length - 1)) / sum(row));
      const cap = Math.min(...tall) * 1.3;
      tall = tall.map(v => Math.min(v, cap));
      const room = H - gap * (count - 1), k = Math.min(1, room / tall.reduce((a, b) => a + b, 0));
      tall = tall.map(v => v * k);
      const area = rows.reduce((a, row, r) => a + sum(row) * tall[r] * tall[r], 0);
      if (!best || area > best.area) best = { area, rows, tall };
    }
    const spots = [];
    let y = (H - best.tall.reduce((a, b) => a + b, 0) - gap * (best.rows.length - 1)) / 2;
    best.rows.forEach((row, r) => {
      const t = best.tall[r];
      let x = (W - row.reduce((a, j) => a + ratios[j] * t, 0) - gap * (row.length - 1)) / 2;
      row.forEach(j => { spots[j] = { x, y, w: ratios[j] * t, h: t }; x += ratios[j] * t + gap; });
      y += t + gap;
    });
    return spots;
  }
  function poster(g, k, it, W0, H0) {
    const W = 3300, H = W * H0 / W0, z = W0 / W, red = !it.white, ink = red ? CREAM : INK, soft = red ? "#ecd9b4" : SOFT, n = it.pieces.length;
    g.save(); g.scale(z, z); k *= z;
    if (red) {
      const a = shape(it.wall), w = Math.max(W, H * a);
      g.drawImage(it.wall, (W - w) / 2, 0, w, w / a);
      const d = g.createLinearGradient(0, 0, 0, H);
      d.addColorStop(0, "rgba(38,6,8,.62)"); d.addColorStop(.32, "rgba(38,6,8,.34)"); d.addColorStop(.72, "rgba(38,6,8,.28)"); d.addColorStop(1, "rgba(30,5,6,.74)");
      g.fillStyle = d; g.fillRect(0, 0, W, H);
      glow(g, W / 2, H * .56, W * .62, .2);
    } else {
      g.fillStyle = "#fff"; g.fillRect(0, 0, W, H);
    }
    const lw = 1500, lh = lw * it.logo.naturalHeight / it.logo.naturalWidth;
    g.save(); shade(g, k, 26, 16, red ? "rgba(0,0,0,.6)" : "rgba(0,0,0,.35)"); g.drawImage(it.logo, (W - lw) / 2, 150, lw, lh); g.restore();
    /* who is showing */
    const names = [...new Map(it.pieces.map(p => [M.kidKey(p.w.artist), p.w.artist])).values()];
    const count = ["", "", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz"][names.length] || String(names.length);
    const by = it.named ? (names.length > 5 ? count + " sanatçıdan" : listed(names)) : names.length === 1 ? "gelecek vadeden genç bir sanatçıdan" : "gelecek vadeden " + count + " genç sanatçıdan";
    g.textAlign = "center";
    const who = fitted(g, s => serif(s), by, W - 420, 2, 132, 84);
    const head = [{ ls: [it.year ? it.year + " Eserleri" : "İlk Eserler"], font: serif(330, true), lh: 350, color: ink }, { ls: who.ls, font: serif(who.size), lh: who.size * 1.2, gap: 8, color: ink }];
    const y = stack(g, head, W / 2, 150 + lh + 92);
    /* the wall */
    const top = y + 112, foot = H - 430, side = 210, gap = n > 12 ? 84 : 120;
    salon(it.pieces.map(p => p.q.W / p.q.H), W - 2 * side, foot - top, gap).forEach((p, i) => {
      const piece = it.pieces[i], s = n > 3 ? 1 - (i * 7 % 3) * .035 : 1, u = p.w / piece.q.W * s;
      hang(g, k, piece, side + p.x + p.w * (1 - s) / 2, top + p.y + p.h * (1 - s) / 2, u, !red);
    });
    const line = (n === 1 ? "Bir resim." : n + " resim.") + " Şimdi " + (owners(it.named) ? inside(true) : "buzdolabının kapısında") + ".";
    const l1 = fitted(g, s => ui(600, s), line, W - 420, 1, 78, 46);
    stack(g, [{ ls: l1.ls, font: ui(600, l1.size), lh: 104, color: ink }, { ls: ["Giriş ücretsiz. Kendiniz yapmadıysanız lütfen eserlere dokunmayın."], font: ui(500, 64), lh: 88, color: soft }], W / 2, H - 350);
    g.textAlign = "left";
    g.restore();
  }

  /* ==================== then and now ==================== */

  /* The earliest drawing of a child beside a later one: the one that was picked, or else the latest. */
  const older = (a, b) => (a.age && b.age ? a.age - b.age : 0) || a.year - b.year || a.at - b.at;
  function pairOf(w) {
    const all = showing().filter(x => (x.origin === "sample") === (w.origin === "sample") && M.kidKey(x.artist) === M.kidKey(w.artist)).sort(older);
    const first = all[0], last = all[all.length - 1], grown = x => !!x && (x.year !== first.year || !!(x.age && first.age && x.age !== first.age));
    return grown(w) ? [first, w] : grown(last) ? [first, last] : null;
  }
  function growth(g, k, it, W0, H0) {
    const W = 3000, z = W0 / W, H = H0 / z, t = it.t, wide = 1290, xs = [150, W - 150 - wide], sq = H > 2600;
    g.save(); g.scale(z, z); k *= z;
    const a = shape(it.wall), w = Math.max(W, H * a);
    g.drawImage(it.wall, (W - w) / 2, 0, w, w / a);
    const d = g.createLinearGradient(0, 0, 0, H);
    d.addColorStop(0, "rgba(38,6,8,.6)"); d.addColorStop(.4, "rgba(38,6,8,.3)"); d.addColorStop(1, "rgba(30,5,6,.72)");
    g.fillStyle = d; g.fillRect(0, 0, W, H);
    g.textAlign = "center";
    const who = fitted(g, s => serif(s), it.named ? it.w.artist : "Gelecek vadeden genç bir sanatçı", W - 500, 1, 118, 64);
    const top = stack(g, [{ ls: ["Dün ve bugün"], font: serif(250, true), lh: 280, color: CREAM }, { ls: who.ls, font: serif(who.size), lh: who.size * 1.25, color: "#ecd9b4" }], W / 2, sq ? 190 : 110) + 80;
    const lw = 560, lh = lw * it.logo.naturalHeight / it.logo.naturalWidth, foot = H - lh - 90, label = 330, space = foot - top - label - 80;
    const both = it.pair.map(p => Math.min(wide / p.q.W, space / p.q.H)), base = top + Math.max(...it.pair.map((p, i) => p.q.H * both[i]));
    const drop = Math.max(0, (foot - label - 60 - base) / 2);
    it.pair.forEach((p, i) => {
      const u = both[i], x = xs[i] + (wide - p.q.W * u) / 2, y = base + drop - p.q.H * u, cx = xs[i] + wide / 2, x2 = words(p.w, it.named);
      glow(g, cx, y + p.q.H * u / 2, wide * .8, .26);
      hang(g, k, p, x, y, u);
      const title = fitted(g, s => serif(s, true), x2.title, wide - 60, 2, 76, 48);
      stack(g, [{ ls: [[p.w.age ? p.w.age + " yaş" : "", p.w.year].filter(Boolean).join(", ")], font: hand(116), lh: 124, color: "#ffe9a8" }, { ls: title.ls, font: serif(title.size, true), lh: title.size * 1.2, gap: 8, color: CREAM }], cx, base + drop + 62);
    });
    g.textAlign = "left";
    g.save(); shade(g, k, 18, 10, "rgba(0,0,0,.6)"); g.drawImage(it.logo, (W - lw) / 2, H - lh - 70, lw, lh); g.restore();
    g.restore();
  }

  /* ==================== what the shop sells ==================== */

  /* paper: how many dots go on an inch. cut: it comes with marks to cut along. */
  const INCH = "Gerçek boyutta yazdır, kâğıt daha büyükse köşe işaretlerinden kes.";
  const WARES = [
    { id: "postcard", name: "Kartpostal", line: "Resim müze salonunda, 10 × 15 cm", draw: postcard, named: true, room: true, small: true, paper: 300,
      shapes: [{ key: "card", name: "4 × 6", W: 1800, H: 1200, tip: "10 × 15 cm (4 × 6 inç) boyutunda net basılır." }] },
    { id: "invitation", name: "Davetiye", line: "Aile grubuna atmak için", draw: invitation, named: false, room: true, logo: true, words: true, small: true,
      shapes: [{ key: "tall", name: "Dikey", W: 1080, H: 1350 }, { key: "square", name: "Kare", W: 1080, H: 1080 }, { key: "story", name: "Tam ekran", W: 1080, H: 1920 }] },
    { id: "print", name: "Çerçevelik baskı", line: "8 × 10, 5 × 7, Letter ya da A4", draw: print, named: true, turns: true, caption: true, paper: 300,
      shapes: [{ key: "8x10", name: "8 × 10", W: 2400, H: 3000, cut: true, tip: "20 × 25 cm (8 × 10 inç) çerçeve için. " + INCH }, { key: "5x7", name: "5 × 7", W: 1500, H: 2100, cut: true, tip: "13 × 18 cm (5 × 7 inç) çerçeve için. " + INCH }, { key: "letter", name: "Letter", W: 2550, H: 3300, tip: "ABD Letter kâğıdı için, 8½ × 11 inç." }, { key: "a4", name: "A4", W: 2480, H: 3508, tip: "A4 kâğıt için." }] },
    { id: "label", name: "Duvar etiketi", line: "Kes, resmin aslının yanına bantla", draw: cutout, named: true, logo: true, paper: 300,
      shapes: [{ key: "card", name: "4 × 6", W: 1800, H: 1200, tip: "10 × 15 cm (4 × 6 inç) yazdır, sonra köşe işaretlerinden kes." }] },
    { id: "growth", name: "Dün ve bugün", line: "İlk resim, sonraki bir resmin yanında", draw: growth, named: true, pair: true, logo: true, wall: true, small: true, paper: 300,
      shapes: [{ key: "10x8", name: "10 × 8", W: 3000, H: 2400, tip: "25 × 20 cm (10 × 8 inç) boyutunda net basılır." }, { key: "square", name: "Kare", W: 1600, H: 1600, tip: "Aile grubuna atmak için." }] },
    { id: "poster", name: "Afiş", line: "Hepsi tek duvarda, en fazla 24 resim", draw: poster, named: true, all: true, logo: true, wall: true, paper: 300,
      shapes: [{ key: "11x14", name: "11 × 14", W: 3300, H: 4200, tip: "28 × 36 cm (11 × 14 inç) boyutunda net basılır. Çoğu fotoğrafçı basabilir." }, { key: "letter", name: "Letter", W: 2550, H: 3300, tip: "ABD Letter kâğıdı için, 8½ × 11 inç." }, { key: "a4", name: "A4", W: 2480, H: 3508, tip: "A4 kâğıt için." }] }
  ];
  const MOST = 24;                         // drawings on one poster

  const showing = () => M.own().concat(M.showSamples() ? M.SAMPLES : []);
  let chosen = null;                       // the drawing being made into things
  /* everything a ware needs before it can be drawn */
  async function gather(ware, o, mini) {
    const w = chosen, it = { w, named: o.named, caption: o.caption, white: o.white, shape: o.shape, t: words(w, o.named) };
    const jobs = [lettering()];
    if (ware.all) {
      const own = M.own(), all = (own.length ? own : M.SAMPLES).filter(x => (!o.kid || M.kidKey(x.artist) === o.kid) && (!o.year || x.year === o.year)), list = all.slice(0, MOST);
      if (all.length > MOST) it.left = all.length + " resmin en yeni " + MOST + " tanesi.";
      const get = x => hanging(x, mini || list.length > 8);
      jobs.push(Promise.all(list.map(x => get(x).catch(e => { if (mini) throw e; return M.wait(900).then(() => get(x)); }).catch(() => null))).then(p => {
        it.pieces = p.filter(Boolean); it.lost = list.length - it.pieces.length;
        if (!it.pieces.length) throw new Error("Resim yok.");
      }));
    } else if (ware.pair) jobs.push(Promise.all(pairOf(w).map(x => hanging(x, mini))).then(p => { it.pair = p; }));
    else jobs.push(hanging(w, mini).then(p => { it.piece = p; }));
    if (ware.room) jobs.push(M.picture(ROOMS[o.shape.key === "story" ? "tall" : "wide"].src).then(i => { it.room = i; }));
    if (ware.logo) jobs.push(M.picture(ware.wall && !mini ? "img/nb/logo_poster.webp" : "img/nb/logo.webp").then(i => { it.logo = i; }));
    it.year = o.year;
    if (ware.wall && !o.white) jobs.push(load("img/nb/damask.webp").then(i => { it.wall = i; }));
    await Promise.all(jobs);
    return it;
  }
  /* k: 1 for the real thing, less for the little ones on the counter */
  function produce(ware, it, k) {
    let { W, H } = it.shape;
    if (ware.turns && shape(it.piece.art) > 1) [W, H] = [H, W];
    const cv = document.createElement("canvas");
    cv.width = Math.round(W * k); cv.height = Math.round(H * k);
    const g = cv.getContext("2d");
    if (!g) throw new Error("Çizecek yer yok.");
    g.scale(k, k);
    g.imageSmoothingQuality = "high";
    ware.draw(g, k, it, W, H);
    return cv;
  }

  /* ---------- the counter ---------- */

  let turn = 0;
  function openShop(w) {
    const list = showing(), shop = $("#shop");
    if (!list.length) return M.toast("Dükkân, duvara bir şey asılınca açılır.");
    chosen = w || (chosen && list.find(x => x.id === chosen.id)) || list[0];
    $("#pickrow").replaceChildren(...list.map(x => h("button", { class: "thumb", type: "button", "data-id": x.id, "aria-pressed": x.id === chosen.id ? "true" : "false", "aria-label": "“" + x.title + "”, " + M.byline(x), onclick() { choose(x); } }, h("img", { src: x.thumb, alt: "", loading: "lazy" }))));
    $("#pickrow").hidden = list.length < 2;
    $("#shopcopy").hidden = !!window.MUSEUM_SITE || S.role !== "visitor";
    if (!shop.open) { M.quiet(); shop.showModal(); shop.querySelector(".body").scrollTop = 0; }
    const on = $("#pickrow [aria-pressed=true]");
    if (on) $("#pickrow").scrollLeft = on.offsetLeft - $("#pickrow").clientWidth / 2 + 31;
    counter();
  }
  function choose(w) {
    chosen = w;
    $$("#pickrow .thumb").forEach(b => b.setAttribute("aria-pressed", b.dataset.id === w.id ? "true" : "false"));
    counter();
  }
  function counter() {
    const mine = ++turn, box = $("#counter"), dense = Math.min(window.devicePixelRatio || 1, 2);
    if (!box.children.length) box.replaceChildren(...WARES.map(ware => h("button", { class: "ware" + (ware.all ? " grand" : ware.pair ? " wide" : ""), type: "button", "data-id": ware.id, onclick() { openPrint(ware); } }, h("canvas", { width: 10, height: 10, "aria-hidden": "true" }), h("b", { text: ware.name }), h("span", { text: ware.line }))));
    const pair = pairOf(chosen);
    box.querySelector('[data-id="growth"]').hidden = !pair;
    box.classList.toggle("more", !!pair);
    (async () => {
      for (const ware of WARES) {
        if (ware.pair && !pair) continue;
        try {
          const it = await gather(ware, { named: ware.named, caption: true, white: false, shape: ware.shapes[0] }, true);
          if (mine !== turn) return;
          const lying = ware.turns && shape(it.piece.art) > 1, W = lying ? it.shape.H : it.shape.W, H = lying ? it.shape.W : it.shape.H, s = Math.min((ware.all ? 238 : ware.pair ? 290 : 168) / W, (ware.all ? 300 : ware.pair ? 200 : 138) / H);
          const cv = produce(ware, it, s * dense);
          cv.setAttribute("aria-hidden", "true");
          cv.style.width = W * s + "px"; cv.style.height = H * s + "px";
          const old = box.querySelector('[data-id="' + ware.id + '"] canvas');
          if (old) old.replaceWith(cv);
        } catch (e) {}
      }
    })();
  }

  /* ---------- one thing, full size ---------- */

  const P = { ware: null, o: null, blob: null, canvas: null, url: "", name: "", lost: "", hidden: null };   // hidden: the words before the name was taken out
  function openPrint(ware) {
    P.ware = ware;
    P.o = { named: ware.named, caption: true, white: false, shape: ware.shapes[0], kid: "", year: 0 };
    P.said = P.lost = ""; P.hidden = null;
    $("#ptitle").textContent = ware.name;
    if (ware.words) $("#pcaption").value = invite(chosen, P.o.named);
    paintChoices();
    $("#ppic").hidden = true; $("#ppic").removeAttribute("src");
    $("#psaid").textContent = "";
    $("#print").showModal(); fitWords();
    $("#print .body").scrollTop = 0;
    render();
  }
  function paintChoices() {
    const { ware, o } = P, chip = (text, on, run) => h("button", { class: "chip", type: "button", "aria-pressed": on ? "true" : "false", text, onclick() { run(); paintChoices(); render(); } });
    $("#pshapes").hidden = ware.shapes.length < 2;
    M.rebuild($("#pshapes"), ware.shapes.map(s => chip(s.name, s === o.shape, () => { o.shape = s; })), $("#ptitle"));
    const tick = (key, text, on) => { const i = h("input", { type: "checkbox", "data-key": key }); i.checked = on; i.addEventListener("change", () => { o[key] = i.checked; if (key === "named") rename(); paintChoices(); render(); }); return h("label", { class: "check" }, i, text); };
    const kids = ware.all ? M.groups() : [], rows = [];
    if (kids.length > 1) rows.push(h("div", { class: "chips", role: "group", "aria-label": "Kimin eserleri" }, chip("Herkes", !o.kid, () => { o.kid = ""; }), kids.map(k => chip(k.name, o.kid === k.key, () => { o.kid = k.key; }))));
    const years = ware.all ? M.yearsOf(M.own().filter(x => !o.kid || M.kidKey(x.artist) === o.kid)) : [];
    if (!years.includes(o.year)) o.year = 0;
    if (years.length > 1) rows.push(h("div", { class: "chips", role: "group", "aria-label": "Hangi yıl" }, chip("Tüm yıllar", !o.year, () => { o.year = 0; }), years.map(y => chip(String(y), o.year === y, () => { o.year = y; }))));
    if (ware.caption) rows.push(tick("caption", "Resmin altında başlık olsun", o.caption));
    if (!ware.caption || o.caption) rows.push(tick("named", ware.all && !o.kid && kids.length !== 1 ? "Sanatçıların adını göster" : "Sanatçının adını göster", o.named));
    if (ware.all) rows.push(tick("white", "Beyaz duvar (daha az mürekkep harcar)", o.white));
    M.rebuild($("#pchecks"), rows, $("#ptitle"));
    $("#pwords").hidden = !ware.words;
    /* an invitation is no use without the way in */
    $("#pinvite").textContent = S.role === "owner" ? "İçeri girebilmeleri için bu sayfanın üstündeki Share (Paylaş) düğmesine bas, sonra bağlantıyı bu yazının arkasına yapıştır. Claude’a giriş yapmaları gerekir."
      : !window.MUSEUM_SITE && S.role === "visitor" && chosen.origin === "local" ? "Buradaki resmi yalnızca sen görebilirsin. Başkaları da gezsin istiyorsan kendi müzeni kur." : "";
    $("#psave").hidden = !canSave();
    $("#pcopy").hidden = !((ware.small || !canSave()) && window.ClipboardItem && navigator.clipboard && navigator.clipboard.write);
    $("#print footer").hidden = $("#psave").hidden && $("#pcopy").hidden && !ware.words;
    help(); fitWords();
  }
  /* the box is as tall as the words in it, so the last line is never cut */
  function fitWords() {
    const box = $("#pcaption");
    if (!box.offsetWidth) return;
    box.style.height = "auto";
    box.style.height = box.scrollHeight + box.offsetHeight - box.clientHeight + "px";
  }
  const canSave = () => !!S.caps.downloads || !window.claude;
  const byHand = () => matchMedia("(hover: none)").matches ? "resme basılı tut ve Kaydet’i seç" : "resme sağ tıkla ve Resmi kaydet’i seç";
  function help() {
    $("#plost").textContent = P.lost;
    $("#phelp").textContent = [canSave() ? "" : "Saklamak için " + byHand() + ".", P.o.shape.tip, P.said, canSave() || S.role !== "visitor" ? "" : "Kendi müzende bir Kaydet düğmesi var."].filter(Boolean).join(" ");
  }
  /* The name was switched on or off. The words to send follow, and whatever was typed around them stays.
     Off means off: a name in the typed words goes too, and comes back with the switch if nothing was changed since. */
  function rename() {
    const box = $("#pcaption"), { ware, o } = P, was = invite(chosen, !o.named), now = invite(chosen, o.named);
    if (!ware.words) return;
    if (o.named && P.hidden && box.value === P.hidden.text) { box.value = P.hidden.from; return; }
    const from = box.value;
    if (from.includes(was)) box.value = from.replace(was, () => now);
    if (o.named) return;
    box.value = M.nameless(box.value, chosen.artist);
    P.hidden = { from, text: box.value };
  }
  /* A picture file can say how many dots go on an inch. The browser leaves that blank, and then a printer has to guess the size. */
  async function measured(blob, dots) {
    const b = new Uint8Array(await blob.arrayBuffer());
    if (b[3] !== 0xE0 || b[6] !== 0x4A) return blob;   // not the usual beginning: leave it alone
    b[13] = 1; b[14] = b[16] = dots >> 8; b[15] = b[17] = dots & 255;
    return new Blob([b], { type: "image/jpeg" });
  }
  let run = 0;
  async function render() {
    const mine = ++run, { ware, o } = P, pic = $("#ppic"), said = $("#pwait");
    $("#psave").disabled = $("#pcopy").disabled = true;
    pic.classList.add("old"); said.textContent = "Bir saniye…";
    try {
      const it = await gather(ware, o, false);
      if (mine !== run) return;
      await new Promise(r => setTimeout(r, 20));
      let blob = null, cv = null;
      for (const k of [1, .66, .4]) {                  // a smaller size for devices short on memory
        try { cv = produce(ware, it, k); blob = await new Promise(r => cv.toBlob(r, "image/jpeg", ware.small ? .92 : .9)); } catch (e) { blob = null; }
        if (blob && blob.size > 5000) { if (ware.paper) blob = await measured(blob, Math.round(ware.paper * k)); break; }
      }
      if (mine !== run) return;
      if (!blob) throw new Error("Resim çıkmadı.");
      if (P.url) URL.revokeObjectURL(P.url);
      P.blob = blob; P.canvas = $("#pcopy").hidden ? null : cv; P.url = URL.createObjectURL(blob);
      P.name = [ware.all ? "buzdolabi-sanati-muzesi" : slug(it.t.title), ware.id, ware.shapes.length > 1 ? o.shape.key : ""].filter(Boolean).join("-") + ".jpg";
      pic.alt = ware.name + (ware.all ? ", " + M.plural(it.pieces.length, "resim") : ": “" + it.t.title + "”");
      pic.src = P.url;
      if (pic.decode) await pic.decode().catch(() => {});
      P.lost = !it.lost ? "" : it.lost === 1 ? "Bunda bir resim eksik, çünkü görüntüsü yüklenmedi. Bağlantını kontrol et, sonra bunu kapatıp yeniden dene." : "Bunda " + it.lost + " resim eksik, çünkü görüntüleri yüklenmedi. Bağlantını kontrol et, sonra bunu kapatıp yeniden dene.";
      P.said = [it.left, it.sharp < 120 ? "Bu görüntü küçük, bu boyutta biraz bulanık görünür. Kartpostal ona daha çok yakışır." : ""].filter(Boolean).join(" ");
      help();
      pic.hidden = false; pic.classList.remove("old"); said.textContent = "";
      $("#psave").disabled = $("#pcopy").disabled = false;
    } catch (e) { if (mine === run) said.textContent = "Olmadı. Bağlantını kontrol et, sonra bunu kapatıp yeniden dene."; }
  }
  const slug = t => (String(t).replace(/ı/g, "i").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 44).replace(/-+$/, "")) || "resim";

  /* give a file to the visitor. Resolves to a line saying what happened. */
  async function save(blob, name) {
    if (S.caps.downloads) {
      try { await S.caps.downloads.save({ filename: name, data: blob }); return "Kaydedildi."; }
      catch (e) {
        const c = e && e.code;
        return c === "declined" ? "Kaydedilmedi." : c === "rate_limited" ? "Bir saniye bekle, sonra yeniden dene." : c === "too_large" ? "Bu, burada kaydedilemeyecek kadar büyük." :
          c === "host_unavailable" ? "Kaydetme bu uygulamada henüz çalışmıyor. Bu sayfayı bir tarayıcıda aç." : "Burada kaydedilemedi. Onun yerine " + byHand() + ".";
      }
    }
    const a = h("a", { href: URL.createObjectURL(blob), download: name });
    document.body.append(a); a.click(); a.remove();
    return "Kaydedildi.";
  }

  /* ==================== pack a copy of everything ==================== */

  /* A zip file without compression, because photos don't get any smaller. */
  const TABLE = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc(bytes) { let c = 0xFFFFFFFF; for (let i = 0; i < bytes.length; i++) c = TABLE[(c ^ bytes[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function zip(files) {
    const now = new Date(), time = now.getHours() << 11 | now.getMinutes() << 5 | now.getSeconds() >> 1, day = (now.getFullYear() - 1980) << 9 | (now.getMonth() + 1) << 5 | now.getDate();
    const out = [], index = [], text = new TextEncoder();
    let at = 0;
    const head = (sign, numbers) => { const b = new Uint8Array(4 + numbers.reduce((s, n) => s + n[1], 0)), v = new DataView(b.buffer); v.setUint32(0, sign, true); let p = 4; numbers.forEach(([n, size]) => { size === 2 ? v.setUint16(p, n, true) : v.setUint32(p, n, true); p += size; }); return b; };
    files.forEach(f => {
      const name = text.encode(f.name), sum = crc(f.bytes), n = f.bytes.length;
      const common = [[0x0800, 2], [0, 2], [time, 2], [day, 2], [sum, 4], [n, 4], [n, 4], [name.length, 2], [0, 2]];
      out.push(head(0x04034b50, [[20, 2]].concat(common)), name, f.bytes);
      index.push(head(0x02014b50, [[20, 2], [20, 2]].concat(common, [[0, 2], [0, 2], [0, 2], [0, 4], [at, 4]])), name);
      at += 30 + name.length + n;
    });
    const size = index.reduce((s, b) => s + b.length, 0);
    return new Blob(out.concat(index, head(0x06054b50, [[0, 2], [0, 2], [files.length, 2], [files.length, 2], [size, 4], [at, 4], [0, 2]])), { type: "application/zip" });
  }
  const html = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  /* quotes for a spreadsheet cell. A leading = or + is defused, so nothing runs when it is opened. */
  const cell = t => { let s = String(t == null ? "" : t); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
  const longDay = at => at ? new Date(at).toLocaleDateString("tr-TR", { year: "numeric", month: "long", day: "numeric" }) : "";
  const day = at => { if (!at) return ""; const d = new Date(at), two = n => String(n).padStart(2, "0"); return d.getFullYear() + "-" + two(d.getMonth() + 1) + "-" + two(d.getDate()); };
  /* the album: one page that opens from the disk in any browser, with every drawing in its frame on the red wall */
  const STYLE = "body{margin:0;background:#6b1f22;color:#231a12;font:17px/1.5 Georgia,serif}header{padding:44px 20px 6px;text-align:center;color:#f6ecd2;font:500 16px/1.5 system-ui,sans-serif}h1{margin:0 0 14px;font:400 34px/1.2 Georgia,serif}h1 img{width:min(420px,82vw);height:auto;filter:drop-shadow(0 7px 8px rgb(0 0 0/.5))}h1 span{display:table;margin:0 auto 14px;padding:.4em .8em;border-radius:3px;background:#1f1d1a;color:#f8f4eb;font:600 20px/1.2 system-ui,sans-serif;transform:rotate(-.8deg)}" +
    "main{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:26px 30px;max-width:1280px;margin:0 auto;padding:22px 16px 80px;align-items:start}figure{margin:0;break-inside:avoid}figure img{display:block;max-width:100%;max-height:78vh;margin:0 auto}figcaption{max-width:430px;margin:2px auto 0;padding:15px 18px 17px;background:#f6f0e0;box-shadow:0 8px 16px rgb(20 4 4/.45);box-sizing:border-box}figcaption b{font:700 16px/1.3 system-ui,sans-serif}h2{margin:2px 0 4px;font:italic 400 24px/1.2 Georgia,serif}small{display:block;font:500 14px/1.45 system-ui,sans-serif;color:#5f5546}figcaption p{margin:10px 0}.said{color:#1f3f8f;font-style:italic;font-size:19px}@media print{body{background:#fff}header{color:#231a12}figcaption{box-shadow:none;border:1px solid #cfc6b0}}";
  function album(rows, which, logo) {
    const name = M.doorName(), one = ({ w, file, wall }) => "<figure><a href=\"" + html(encodeURI(file)) + "\"><img src=\"" + html(encodeURI(wall || file)) + "\" alt=\"" + html(w.desc || "Resim") + "\"></a><figcaption><b>" + html(M.byline(w)) + "</b><h2>" + html(w.title) + "</h2><small>" + html((w.medium || "Malzeme bilinmiyor") + ", " + w.year) + "</small>" +
      (w.note ? "<p>" + html(w.note) + "</p>" : "") + (w.said ? "<p class=\"said\">“" + html(w.said) + "”</p>" : "") + (w.appraisal ? "<small><b>Biçilen değer:</b> " + html(w.appraisal) + "</small>" : "") + "<small>" + html([M.number(w.n), w.at ? longDay(w.at) + " tarihinde asıldı" : "", w.removedAt ? "şimdi depoda" : ""].filter(Boolean).join(", ")) + "</small></figcaption></figure>";
    return "<!doctype html>\n<html lang=\"tr\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>" + html(house(true)) + "</title>\n<style>" + STYLE + "</style></head><body>\n<header><h1>" + (logo ? (name ? "<span>" + html(name) + "</span>" : "") + "<img src=\"album/logo.png\" alt=\"Buzdolabı Sanatı Müzesi\">" : html(house(true))) + "</h1>" + html([which, M.plural(rows.length, "resim"), longDay(Date.now()) + " tarihinde paketlendi"].filter(Boolean).join(", ")) + ". Çerçevesiz görmek için bir resme dokun.</header>\n<main>\n" + rows.map(one).join("\n") + "\n</main></body></html>\n";
  }
  const list = rows => "\ufeff" + [["Resim", "Numara", "Sanatçı", "Yaş", "Başlık", "Malzeme", "Yıl", "Sanatçının sözleri", "Müzenin notu", "Biçilen değer", "Açıklama", "Çerçeve", "Asıldığı tarih", "Yeri"]]
    .concat(rows.map(({ w, file }) => [file, M.number(w.n), w.artist, w.age, w.title, w.medium, w.year, w.said, w.note, w.appraisal, w.desc, (F.frames[w.frame] || {}).name, day(w.at), w.removedAt ? "Depoda" : "Kapıda"])).map(r => r.map(cell).join(",")).join("\r\n") + "\r\n";
  const picture = (cv, type, q) => new Promise((done, fail) => cv.toBlob(b => b ? b.arrayBuffer().then(a => done(new Uint8Array(a)), fail) : fail(new Error("empty")), type, q));
  function sheet(W, H) { const cv = document.createElement("canvas"); cv.width = Math.round(W); cv.height = Math.round(H); const g = cv.getContext("2d"); g.imageSmoothingQuality = "high"; return [cv, g]; }
  async function onTheWall(w) {
    const piece = await hanging(w, true), q = piece.q, u = 780 / Math.max(q.W, q.H), m = 42, [cv, g] = sheet(q.W * u + 2 * m, q.H * u + 2 * m);
    g.fillStyle = "#6b1f22"; g.fillRect(0, 0, cv.width, cv.height);
    hang(g, 1, piece, m, m - 8, u);
    return picture(cv, "image/jpeg", .84);
  }
  /* a drawing as a file: from memory, from the museum's storage, or copied off the screen when it can only be looked at */
  async function fileOf(w) {
    const kept = M.inMemory(w.src);
    if (kept) return kept;
    try {
      const r = await fetch(w.src);
      if (r.ok) return await r.blob();
    } catch (e) {}
    const i = await M.picture(w.src), [cv, g] = sheet(i.naturalWidth, i.naturalHeight);
    g.drawImage(i, 0, 0, cv.width, cv.height);
    return new Promise((done, fail) => cv.toBlob(b => b ? done(b) : fail(new Error("empty")), "image/jpeg", .95));
  }
  let packing = false;
  async function pack() {
    if (packing || !$("#packsaid")) return;
    packing = true;
    const works = M.own().concat(M.stored()), made = M.contents(), text = new TextEncoder(), lost = [], used = new Set(), parts = [];
    const tell = t => { const el = $("#packsaid"); if (el) el.textContent = t; };
    try {
      const logo = await M.picture("img/nb/logo.webp").then(i => { const [cv, g] = sheet(840, 840 * i.naturalHeight / i.naturalWidth); g.drawImage(i, 0, 0, cv.width, cv.height); return picture(cv, "image/png"); }).catch(() => null);
      for (let i = 0; i < works.length; i++) {
        const w = works[i];
        tell(works.length + " resimden " + (i + 1) + ". paketleniyor…");
        try {
          const b = await fileOf(w), own = new Uint8Array(await b.arrayBuffer()), wall = await onTheWall(w).catch(() => null);
          const plain = String(w.n || 0).padStart(4, "0") + "-" + slug(w.artist + " " + w.title);
          let name = plain, n = 1;
          while (used.has(name)) name = plain + "-" + ++n;
          used.add(name);
          const file = "pictures/" + name + (/png/.test(b.type) ? ".png" : /webp/.test(b.type) ? ".webp" : ".jpg"), weight = own.length + (wall ? wall.length : 0);
          let p = parts[parts.length - 1];
          if (!p || p.weight + weight > 45e6) parts.push(p = { weight: 0, files: [], rows: [] });
          p.weight += weight;
          p.files.push({ name: file, bytes: own });
          if (wall) p.files.push({ name: "album/" + name + ".jpg", bytes: wall });
          p.rows.push({ w, file, wall: wall ? "album/" + name + ".jpg" : "" });
        } catch (e) { lost.push(w.title); }
      }
      if (!parts.length) throw new Error("nothing");
      /* every part is an album of its own, and all of them can also be unpacked into one folder */
      parts.forEach((p, i) => {
        const some = parts.length > 1, tail = some ? "-part-" + (i + 1) : "";
        p.files.unshift({ name: "album" + tail + ".html", bytes: text.encode(album(p.rows, some ? "Bölüm " + (i + 1) + " / " + parts.length : "", !!logo)) }, { name: "labels" + tail + ".csv", bytes: text.encode(list(p.rows)) });
        if (logo) p.files.push({ name: "album/logo.png", bytes: logo });
      });
      /* ready: each part is saved by its own press of a button */
      const el = $("#packsaid"), all = parts.reduce((n, p) => n + p.rows.length, 0);
      if (!el) return;
      el.dataset.of = made;
      el.replaceChildren(h("span", { text: M.plural(all, "resim") + " paketlendi." + (lost.length ? " Görüntüsüne ulaşılamadığı için dahil edilmeyenler: " + lost.join(", ") + "." : "") + (parts.length > 1 ? " Bütün bölümleri kaydet. Her biri tek başına açılır." : "") }),
        ...parts.map((p, i) => {
          const blob = zip(p.files), b = h("button", { class: "btn small dark", type: "button", text: (parts.length > 1 ? (i + 1) + ". bölümü kaydet" : "Kaydet") + " (" + Math.max(1, Math.round(blob.size / 1e6)) + " MB)" });
          let busy = false;
          b.addEventListener("click", async () => {
            if (busy) return;
            busy = true;
            const t = await save(blob, "buzdolabi-sanati-muzesi-" + day(Date.now()) + (parts.length > 1 ? "-part-" + (i + 1) : "") + ".zip");
            busy = false;
            if (t === "Kaydedildi.") { b.textContent = "Kaydedildi"; M.say("Kaydedildi."); } else M.toast(t);
          });
          return b;
        }));
      if (!$("#office").open) M.toast("Her şeyin kopyası paketlendi. Ofiste seni bekliyor.", { ms: 9000, action: "Oraya git", run: () => $("#officebtn").click() });
    } catch (e) { tell("Resimler paketlenemedi. Bağlantını kontrol edip yeniden dene."); }
    finally { packing = false; }
  }

  document.addEventListener("DOMContentLoaded", () => {
    let saving = false;
    $("#psave").addEventListener("click", async () => { if (!P.blob || saving) return; saving = true; $("#psaid").textContent = await save(P.blob, P.name); saving = false; });
    $("#pcopy").addEventListener("click", async () => {
      const said = $("#psaid"), cv = P.canvas;
      if (!cv) return;
      try { await navigator.clipboard.write([new ClipboardItem({ "image/png": new Promise((ok, no) => cv.toBlob(b => b ? ok(b) : no(new Error("empty")), "image/png")) })]); said.textContent = "Kopyalandı. Bir mesaja yapıştır."; }
      catch (e) { said.textContent = "Burada kopyalamaya izin verilmiyor. Onun yerine " + byHand() + "."; }
    });
    $("#pcopywords").addEventListener("click", async () => {
      const t = $("#pcaption"), said = $("#psaid");
      try { await navigator.clipboard.writeText(t.value); said.textContent = "Yazı kopyalandı."; }
      catch (e) { t.focus(); t.select(); said.textContent = "Burada kopyalamaya izin verilmiyor ama yazı seçili."; }
    });
    $("#pcaption").addEventListener("input", e => { if (e.target.scrollHeight > e.target.clientHeight) fitWords(); });
    addEventListener("resize", () => { if ($("#print").open) fitWords(); });
    $("#shopcopybtn").addEventListener("click", () => { $("#shop").close(); M.openCopy(); });
    $("#print").addEventListener("close", () => { run++; P.canvas = null; });
    $("#shop").addEventListener("close", () => { turn++; });
  });

  Object.assign(M, { openShop, pack, wares: WARES, words, make: async (id, o) => { const ware = WARES.find(x => x.id === id); chosen = o.work || chosen || showing()[0]; const it = await gather(ware, Object.assign({ named: ware.named, caption: true, white: false, kid: "", year: 0 }, o, { shape: ware.shapes.find(s => s.key === o.shape) || ware.shapes[0] }), false); return produce(ware, it, o.scale || 1); } });
})();
