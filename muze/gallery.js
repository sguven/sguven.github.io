/* The museum itself: frames that take the shape of each drawing, the trip from the fridge
   to the wall, the room, a closer look, and the audio guide. */
(function () {
  "use strict";
  const M = window.Museum, F = window.Fittings, S = M.state;
  const { $, $$, h, px, clamp, wait, still, byline } = M;

  /* ==================== frames ==================== */

  /* A frame is a photograph of a standing 3:4 frame. To fit any drawing, the corners keep their size
     and only the straight sides stretch. All sizes here are in units of the frame's own long side. */
  const MAT = .055;                                   // the card border, as a share of the drawing's short side
  const LAP = .022;                                   // fuzz and glue may reach this far into the opening
  function fit(key, ar) {
    const f = F.frames[key] || F.frames.gold, land = ar > 1, flat = land && f.flat ? f.flat : null, src = flat || f;
    const i = src.i, a = src.a, o = src.o || [0, 0, 0, 0];
    /* thickness of each side as it hangs: left, top, right, bottom */
    const T = flat ? [i[0], i[1] * a, i[2], i[3] * a] : land ? [i[3], i[0] * a, i[1], i[2] * a] : [i[0] * a, i[1], i[2] * a, i[3]];
    const half = (land ? 1 : a) - T[0] - T[2] + (land ? a : 1) - T[1] - T[3];
    const k = land ? 1 : ar, q = (ar + 2 * MAT * k) / (1 + 2 * MAT * k), oh = half / (1 + q), ow = q * oh, artH = oh / (1 + 2 * MAT * k);
    /* the picture of the frame, in its own upright directions: clear margins, thickness, and where to cut it */
    const fw = 1 / (1 - o[0] - o[2]), fh = 1 / (1 - o[1] - o[3]), nw = flat ? 1 : a, nh = flat ? a : 1;
    const margin = [o[0] * fw * nw, o[1] * fh * nh, o[2] * fw * nw, o[3] * fh * nh], lx = LAP / (fw * nw), ly = LAP / (fh * nh);
    return {
      key, ar, T, ow, oh, W: ow + T[0] + T[2], H: oh + T[1] + T[3], artH, artW: artH * ar,
      card: f.mat || "#f3ecdc", src: flat ? flat.src : "img/frame_" + (F.frames[key] ? key : "gold") + ".webp", turned: land && !flat,
      margin, side: [margin[0] + i[0] * nw + LAP, margin[1] + i[1] * nh + LAP, margin[2] + i[2] * nw + LAP, margin[3] + i[3] * nh + LAP],
      cut: [o[0] + i[0] / fw + lx, o[1] + i[1] / fh + ly, o[2] + i[2] / fw + lx, o[3] + i[3] / fh + ly],
      keep: src.keep ? { x: src.keep[0], y: src.keep[1], w: src.keep[0] * fw * nw, h: src.keep[1] * fh * nh } : null
    };
  }
  /* clear space around the hung frame: left, top, right, bottom */
  const clear = g => g.turned ? [g.margin[3], g.margin[0], g.margin[1], g.margin[2]] : g.margin;

  /* paint the frame in pieces, on whole pixels, so no seams show */
  function paintFrame(img, g, u) {
    const R = Math.round, m = g.margin, b = g.side, c = g.cut, iw = img.naturalWidth, ih = img.naturalHeight;
    const w = R(((g.turned ? g.H : g.W) + m[0] + m[2]) * u), t = R(((g.turned ? g.W : g.H) + m[1] + m[3]) * u);
    const X = [0, R(b[0] * u), w - R(b[2] * u), w], Y = [0, R(b[1] * u), t - R(b[3] * u), t];
    const SX = [0, c[0] * iw, (1 - c[2]) * iw, iw], SY = [0, c[1] * ih, (1 - c[3]) * ih, ih];
    const cv = document.createElement("canvas");
    cv.width = Math.max(1, g.turned ? t : w); cv.height = Math.max(1, g.turned ? w : t);
    const p = cv.getContext("2d");
    p.imageSmoothingQuality = "high";
    if (g.turned) { p.translate(t, 0); p.rotate(Math.PI / 2); }
    const piece = (sx, sy, sx2, sy2, x, y, x2, y2) => { if (x2 > x && y2 > y) p.drawImage(img, sx, sy, sx2 - sx, sy2 - sy, x, y, x2 - x, y2 - y); };
    /* a rosette hangs over the top right corner: that whole corner is one piece, so the ribbon is never stretched */
    const k = g.keep, kx = k ? w - R(k.w * u) : X[2], ky = k ? R(k.h * u) : Y[1], skx = k ? (1 - k.x) * iw : SX[2], sky = k ? k.y * ih : SY[1];
    /* next to the ribbon there may be little room left. Squeezing the side would smear it,
       so its two ends are laid over each other and one fades into the other. */
    const short = (sx, sy, sx2, sy2, x, y, x2, y2, down) => {
      const W = x2 - x, H = y2 - y, run = k ? (down ? H * sky / ky : W * (iw - skx) / (w - kx)) : Infinity;
      if (run >= (down ? sy2 - sy : sx2 - sx)) return piece(sx, sy, sx2, sy2, x, y, x2, y2);
      if (W < 1 || H < 1) return;
      const end = document.createElement("canvas"), e = end.getContext("2d");
      end.width = W; end.height = H;
      if (down) e.drawImage(img, sx, sy2 - run, sx2 - sx, run, 0, 0, W, H); else e.drawImage(img, sx2 - run, sy, run, sy2 - sy, 0, 0, W, H);
      const fade = e.createLinearGradient(0, 0, down ? 0 : W, down ? H : 0);
      fade.addColorStop(0, "transparent"); fade.addColorStop(1, "#000");
      e.globalCompositeOperation = "destination-in"; e.fillStyle = fade; e.fillRect(0, 0, W, H);
      if (down) piece(sx, sy, sx2, sy + run, x, y, x2, y2); else piece(sx, sy, sx + run, sy2, x, y, x2, y2);
      p.drawImage(end, x, y);
    };
    piece(0, 0, SX[1], SY[1], 0, 0, X[1], Y[1]);
    short(SX[1], 0, skx, SY[1], X[1], 0, kx, Y[1], false);
    short(SX[2], sky, iw, SY[2], X[2], ky, w, Y[2], true);
    for (let i = 0; i < 3; i++) piece(SX[i], SY[2], SX[i + 1], ih, X[i], Y[2], X[i + 1], t);
    piece(0, SY[1], SX[1], SY[2], 0, Y[1], X[1], Y[2]);
    piece(skx, 0, iw, sky, kx, 0, w, ky);
    return cv;
  }

  const pictures = new Map();
  function picture(src) {
    if (!pictures.has(src)) {
      const p = new Promise((ok, no) => {
        const i = new Image();
        i.onload = () => (i.decode ? i.decode().catch(() => {}) : Promise.resolve()).then(() => ok(i));
        i.onerror = () => { pictures.delete(src); no(new Error("Could not load " + src)); };
        i.src = src;
      });
      p.catch(() => {});
      pictures.set(src, p);
    }
    return pictures.get(src);
  }

  /* a framed picture for the page. u: size of one unit in pixels. inner: what goes in the frame. */
  function framed(key, ar, u, inner) {
    const g = fit(key, ar), tuck = .008, el = h("div", { class: "fr", style: "width:" + px(g.W * u) + ";height:" + px(g.H * u) });
    inner.style.width = px(g.artW * u); inner.style.height = px(g.artH * u);
    el.append(h("div", { class: "mat", style: "left:" + px((g.T[0] - tuck) * u) + ";top:" + px((g.T[1] - tuck) * u) + ";width:" + px((g.ow + 2 * tuck) * u) + ";height:" + px((g.oh + 2 * tuck) * u) + ";background:" + g.card }, inner));
    const done = picture(g.src).then(img => {
      const sharp = Math.min(window.devicePixelRatio || 1, 2.5, 2400 / (Math.max(g.W, g.H) * u)), rim = paintFrame(img, g, u * sharp), c = clear(g);
      rim.className = "rim";
      rim.setAttribute("aria-hidden", "true");
      rim.style.cssText = "left:" + px(-c[0] * u) + ";top:" + px(-c[1] * u) + ";width:" + px((g.W + c[0] + c[2]) * u) + ";height:" + px((g.H + c[1] + c[3]) * u);
      el.append(rim);
    }).catch(() => el.classList.add("plain"));
    return { el, inner, g, u, done };
  }

  /* the empty gold frame on the door. Returns its height. */
  function emptyFrame(el, w, words) {
    const g = fit("gold", 1.22), u = w / g.W;
    if (el.dataset.w !== String(Math.round(w))) {
      el.dataset.w = Math.round(w);
      el.replaceChildren(framed("gold", 1.22, u, h("span", { class: "words", style: "font-size:" + px(clamp(w * .125, 17, 34)) }, words)).el);
    }
    return g.H * u;
  }

  /* fetch what a visit needs a moment before it is needed */
  function warm(w) { picture(fit(w.frame, w.ar).src); picture(hallOf().src); if (w.src !== w.thumb) picture(w.src); }

  /* ==================== movement ==================== */

  /* every animation of a trip is kept here, so one touch can finish them all */
  const moves = {
    on: new Set(), timers: new Set(), fast: false,
    run(el, frames, o) {
      const a = el.animate(frames, Object.assign({ fill: "both" }, o));
      this.on.add(a);
      if (this.fast) a.finish();
      return a.finished.catch(() => {});
    },
    pause(ms) {
      if (this.fast) return Promise.resolve();
      return new Promise(done => { const t = { done, id: setTimeout(() => { this.timers.delete(t); done(); }, ms) }; this.timers.add(t); });
    },
    hurry() {
      this.fast = true;
      this.on.forEach(a => { try { a.finish(); } catch (e) {} });
      this.timers.forEach(t => { clearTimeout(t.id); t.done(); });
      this.timers.clear();
    },
    clear() { this.on.forEach(a => a.cancel()); this.on.clear(); this.fast = false; }
  };

  /* ==================== the room ==================== */

  /* two photographs of one gallery, measured in their own pixels: the end wall, and the guard on duty */
  const HALL = {
    tall: { src: "img/nb/hall_P.webp", w: 900, h: 1600, wall: [66, 374, 834, 1068], cat: [608, 1205, 828, 1322] },
    wide: { src: "img/nb/hall_L.webp", w: 1920, h: 1080, wall: [490, 218, 1430, 696], cat: [1272, 795, 1442, 878] }
  };
  const isSide = () => innerWidth / innerHeight >= 1.05 && innerWidth >= 560;
  const hallOf = () => isSide() ? HALL.wide : HALL.tall;
  const R = M.room = { open: false, w: null, bay: null, plan: null };

  /* where the photograph, the frame and the label go on this screen */
  function plan() {
    const vw = innerWidth, vh = innerHeight, side = isSide(), short = side && vh < 500, c = hallOf(), wall = c.wall, wallH = wall[3] - wall[1];
    const midX = (wall[0] + wall[2]) / 2, midY = (wall[1] + wall[3]) / 2, cover = Math.max(vw / c.w, vh / c.h), hold = (v, lo) => clamp(v, lo, 0);
    const safe = parseFloat(getComputedStyle($("#topbar")).paddingTop) || 0, bar = 52 + safe, shelf = $("#shelf").offsetHeight || 66;
    const tight = !side && vh < 760;                   // an upright phone with bars above and below the page
    const p = { vw, vh, side, short, tight, shelf, c };
    let s, ox, oy;
    if (side) {
      const snug = p.snug = !short && vw < 1000, lw = clamp((short ? .34 : vw < 900 ? .35 : .27) * vw, 220, snug ? 270 : 380), gap = short ? 18 : clamp(vw * .028, 22, 48), edge = vw >= 900 ? 84 : short ? 22 : 30;
      const boxH = short ? vh - bar - 14 : Math.min(.62 * vh, vh - shelf - 96);
      p.box = { w: Math.min(.56 * vw, vw - lw - gap - 2 * edge), h: Math.max(120, boxH) };
      s = Math.max(cover, p.box.h / ((short ? .86 : .96) * wallH));
      ox = hold(vw / 2 - midX * s, vw - c.w * s);
      oy = short ? hold(bar + p.box.h / 2 - midY * s, vh - c.h * s) : hold(vh - (c.cat[3] + 24) * s, vh - c.h * s);
      p.midY = short ? bar + p.box.h / 2 : clamp(midY * s + oy, p.box.h / 2 + 64, Math.max(p.box.h / 2 + 64, vh - shelf - p.box.h / 2 - 8));
      p.label = { w: lw, gap, max: short ? vh - bar - shelf - 12 : vh - shelf - 76 };
    } else {
      const most = Math.min(.945 * vw / .75, vh - bar - shelf - 96, .5 * vh);
      p.box = { w: Math.min(.945 * vw, 780), h: Math.max(180, most) };
      p.top = bar + (tight ? 4 : 12);
      s = Math.max(cover, p.box.h / (.86 * wallH));
      ox = hold(vw / 2 - midX * s, vw - c.w * s);
      oy = hold(p.top - (.06 * wallH + wall[1]) * s, vh - c.h * s);
      p.label = { w: Math.min(vw - 24, 480), gap: tight ? 13 : 22 };
    }
    /* the wide view a visitor arrives on, as a transform of the close one */
    const oxW = hold(Math.min(vw / 2 - midX * cover, vw - 6 - c.cat[2] * cover), vw - c.w * cover), oyW = hold(Math.min((vh - c.h * cover) / 2, vh - 10 - c.cat[3] * cover), vh - c.h * cover);
    p.k = cover / s; p.ax = oxW - p.k * ox; p.ay = oyW - p.k * oy;
    p.far = "translate(" + px(p.ax) + "," + px(p.ay) + ") scale(" + p.k.toFixed(4) + ")";
    p.photo = { x: ox, y: oy, w: c.w * s, h: c.h * s };
    return p;
  }

  /* the words on a wall label, in order. The desk shows the same thing while it is being written. */
  function labelText(w, guide, number) {
    return [
      h("div", { class: "first" }, h("p", { class: "who", text: byline(w) }), guide),
      h("h2", { text: w.title, class: w.title.length > 60 ? "long" : null }),
      h("p", { class: "med", text: (w.medium || "Malzeme bilinmiyor") + ", " + w.year }),
      w.note && h("p", { class: "nt", text: w.note }),
      w.said && h("blockquote", { class: "said" }, h("span", { class: "unseen", text: "Sanatçının kendi sözleriyle: " }), "“" + w.said + "”"),
      w.appraisal && h("p", { class: "val" }, h("b", { text: "Biçilen değer: " }), w.appraisal),
      number && h("p", { class: "acc", text: number })
    ];
  }
  function labelFor(w) {
    const canSpeak = w.audio || S.caps.tts || "speechSynthesis" in window;
    const guide = canSpeak && h("button", { class: "guide", type: "button", onclick() { Guide.toggle(w, guide); } }, h("i", { "aria-hidden": "true" }), h("span", { text: "Sesli rehber" }));
    if (guide && w.audio) ["pointerenter", "pointerdown"].forEach(n => guide.addEventListener(n, () => Guide.fetch(w), { once: true, passive: true }));
    const el = h("article", { class: "label" }, labelText(w, guide, w.origin === "sample" ? "Örnek resim" : M.number(w.n) + (w.origin === "local" && S.role !== "visitor" ? ", yalnızca bu tarayıcıda" : "")));
    if (M.mayChange(w)) el.append(h("div", { class: "row change" },
      h("button", { class: "btn small quiet", type: "button", text: "Etiketi düzenle", onclick: () => M.openDesk({ edit: w }) }),
      h("button", { class: "btn small quiet", type: "button", text: "İndir", onclick: () => takeDown(w) })));
    if (!window.MUSEUM_SITE && S.role === "visitor" && w.origin === "local") el.append(h("aside", { class: "keep" },
      h("p", { text: M.possessive(w.artist) + " sergisi geçici. " + (M.brief(w) ? "Sayfa kapanınca bu tarayıcı onu saklamayacak" : "Yalnızca bu tarayıcıda duruyor") + ", o yüzden aslını sakla. Kendi müzen onu saklar, seninle birlikte oraya taşınabilir." })));
    return el;
  }

  /* one drawing on the wall: its frame and its label */
  function makeBay(w) {
    const P = R.plan, g = fit(w.frame, w.ar), u = Math.min(P.box.w / g.W, P.box.h / g.H);
    const art = h("img", { class: "art", src: w.src, alt: "", draggable: "false", decoding: "async", style: "background:#fff url(\"" + w.thumb + "\") center/100% 100%" });
    art.addEventListener("error", () => { if (art.src !== w.thumb && !art.dataset.again) { art.dataset.again = "1"; art.src = w.thumb; } });
    const f = framed(w.frame, w.ar, u, art), label = labelFor(w);
    const open = h("button", { class: "hangs", type: "button", "aria-label": "Yakından bak: “" + w.title + "”." + (w.desc ? " " + w.desc : ""), onclick: () => closer(w) }, f.el);
    return { w, el: h("section", { class: "bay", "aria-label": "“" + w.title + "”, " + byline(w) }, open, label), open, frame: f.el, art, label, g, u, W: g.W * u, H: g.H * u, done: f.done };
  }
  function place(bay) {
    const P = R.plan, L = bay.label;
    let x, y;
    if (P.side) {
      const all = bay.W + P.label.gap + P.label.w;
      x = (P.vw - all) / 2; y = P.midY - bay.H / 2;
      L.style.cssText = "width:" + px(P.label.w) + ";max-height:" + px(P.label.max) + ";left:" + px(x + bay.W + P.label.gap);
      const lh = L.offsetHeight, lo = P.short ? 58 : 60;
      L.style.top = px(clamp(P.short ? lo : P.midY - lh / 2, lo, Math.max(lo, P.vh - P.shelf - lh - 6)));
      /* on a phone lying down, the buttons sit under the label */
      const shelf = $("#shelf").style;
      shelf.left = P.short ? px(x + bay.W + P.label.gap - 12) : ""; shelf.width = P.short ? px(P.label.w + 24) : "";
      /* a long label scrolls, so the keyboard has to be able to reach it */
      const more = L.scrollHeight > L.clientHeight + 2;
      L.classList.toggle("more", more);
      if (more) L.tabIndex = 0;
      bay.height = P.vh;
    } else {
      x = (P.vw - bay.W) / 2; y = P.top;
      $("#shelf").style.left = $("#shelf").style.width = "";
      /* on a tablet the label hangs a little to the left, so that the guard keeps his face */
      const mid = (P.vw - P.label.w) / 2, guard = P.photo.x + P.c.cat[0] * P.photo.w / P.c.w;
      L.style.cssText = "width:" + px(P.label.w) + ";left:" + px(P.vw < 700 ? mid : clamp(guard - 18 - P.label.w, 20, mid)) + ";top:" + px(y + bay.H + P.label.gap);
      bay.height = Math.max(P.vh, y + bay.H + P.label.gap + L.offsetHeight + P.shelf + 26);
    }
    bay.open.style.cssText = "left:" + px(x) + ";top:" + px(y) + ";width:" + px(bay.W) + ";height:" + px(bay.H);
    bay.cx = x + (bay.g.T[0] + bay.g.ow / 2) * bay.u;
    bay.cy = y + (bay.g.T[1] + bay.g.oh / 2) * bay.u;
    bay.artW = bay.g.artW * bay.u;
  }
  function lightOn(bay) {
    const r = Math.max(bay.W, bay.H) * .86;
    $("#light").style.cssText = "left:" + px(bay.cx - r) + ";top:" + px(bay.cy - r * .94) + ";width:" + px(2 * r) + ";height:" + px(2 * r);
  }
  function paintHall() {
    const P = R.plan = plan(), q = P.photo;
    $("#room").classList.toggle("side", P.side); $("#room").classList.toggle("short", P.short); $("#room").classList.toggle("tight", P.tight); $("#room").classList.toggle("snug", !!P.snug);
    $("#photo").style.cssText = "background-image:url(" + P.c.src + ");left:" + px(q.x) + ";top:" + px(q.y) + ";width:" + px(q.w) + ";height:" + px(q.h);
  }
  /* If the keyboard was on something in the old section, it goes to the same thing in the new one.
     Left behind on a part that is gone, it would stop working in the whole room. */
  function handOver(from, to) {
    const had = from.contains(document.activeElement) ? document.activeElement : null, name = b => b.className + b.textContent;
    from.remove();
    if (!had) return;
    const same = $$("button", to).find(b => name(b) === name(had)) || (had.classList.contains("guide") && to.querySelector(".guide"));
    (same || $("#wall")).focus({ preventScroll: true });
  }
  /* put a drawing on the wall with no ceremony */
  function hangBay(w) {
    const old = R.bay, playing = Guide.btn && old && old.w.id === w.id && old.el.contains(Guide.btn);
    R.w = w;
    R.bay = makeBay(w);
    $("#scene").append(R.bay.el);
    place(R.bay); lightOn(R.bay);
    if (playing) Guide.moveTo(R.bay.el.querySelector(".guide")); else Guide.stop();      // turning the phone does not stop the guide
    if (old) handOver(old.el, R.bay.el);
    $("#span").style.height = px(R.bay.height);
    around(w);
    return R.bay;
  }
  /* the buttons, the count, and the pictures next door */
  function around(w) {
    const list = M.order(), i = list.findIndex(x => x.id === w.id), many = list.length > (i < 0 ? 0 : 1);
    if (i >= 0) R.at = i;
    $("#prev").hidden = $("#next").hidden = !many; $("#count").hidden = !many || i < 0;
    $("#count").textContent = many && i >= 0 ? i + 1 + " / " + list.length : "";
    const bits = [], b = (text, run, cls) => bits.push(h("button", { class: "btn small " + (cls || "glass"), type: "button", text, onclick: run }));
    if (Tour.on) {
      b("Turu durdur", () => Tour.stop(), "light");
      M.rebuild($("#acts"), bits, $("#wall"));
      M.setLink(w.id);
      if (many && i >= 0) warm(list[(i + 1) % list.length]);
      return;
    }
    if (w.origin === "sample" && S.role !== "guest") b(M.owner() ? "Resim as" : R.plan && R.plan.short || innerWidth < 480 ? "Seninkini as" : "Çocuğunun resmini as", () => { shut(); M.openDesk(); }, "red");
    if (!window.MUSEUM_SITE && w.origin === "local" && S.role === "visitor") b(R.plan && R.plan.short || innerWidth < 480 ? "Kendi müzen" : "Kendi müzeni kur", () => M.openCopy(), "red");
    if (many && i >= 0) b(R.plan && R.plan.short || innerWidth < 480 ? "Tur" : "Turu başlat", () => Tour.start(), "glass play");
    b(innerWidth < 480 ? "Dükkân" : "Hediyelik dükkânı", () => M.openShop(w));
    M.rebuild($("#acts"), bits, $("#wall"));
    M.setLink(w.id);
    if (many && i >= 0) setTimeout(() => { if (R.w === w) [1, -1].forEach(d => warm(list[(i + d + list.length) % list.length])); }, 500);
  }

  /* ---------- the trip ---------- */

  const leafBox = el => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: el.offsetWidth, h: el.offsetHeight, r: parseFloat(el.style.getPropertyValue("--r")) || 0 }; };
  const boxStyle = b => "display:block;left:" + px(b.x - b.w / 2) + ";top:" + px(b.y - b.h / 2) + ";width:" + px(b.w) + ";height:" + px(b.h);

  /* whatever goes wrong on the way, nobody is left standing in the dark */
  const visit = (id, how) => trip(id, how).catch(e => { console.error(e); M.flying = false; shut(); });
  async function trip(id, how) {
    const w = M.find(id), room = $("#room");
    if (!w) return;
    if (R.open) { if (!M.flying && R.w !== w) { moves.clear(); hangBay(w); } return; }
    const paper = how === "link" ? null : M.paperOf(w.id), first = !S.flags.tripped, calm = still() || !room.animate;
    const hall = $("#hall"), scene = $("#scene"), veil = $("#veil"), fly = $("#fly"), dusk = $("#dusk"), light = $("#light"), run = moves.run.bind(moves);
    R.open = true; M.flying = true; moves.clear(); M.quiet();
    hall.style.opacity = 0;
    room.showModal();
    $("#wall").scrollTop = 0;
    around(w); paintHall();
    const bay = hangBay(w), P = R.plan;
    const begin = () => { hall.style.opacity = 1; };

    if (calm) begin();
    else if (!paper) {                                 // by link: arrive in the room, then walk up
      begin();
      run(hall, [{ opacity: 0 }, { opacity: 1 }], { duration: 260 });
      run(light, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: 200 });
      await run(scene, [{ transform: P.far }, { transform: P.far, offset: .25, easing: "cubic-bezier(.5,0,.15,1)" }, { transform: "none" }], { duration: 1300 });
    } else {
      const from = leafBox(paper), pace = first ? 1 : .62, up = "translateY(-12px) rotate(" + (from.r * .4).toFixed(2) + "deg) scale(1.09)";
      fly.replaceChildren(h("img", { src: w.thumb, alt: "" }));
      fly.style.cssText = boxStyle(from);
      paper.classList.add("away");
      bay.art.style.visibility = "hidden"; bay.label.style.opacity = 0; light.style.opacity = 0;
      scene.style.transform = P.far;
      /* lift off: the magnet hops off the front and drops, the kitchen dims */
      const mag = paper.querySelector(".mag"), spot = mag.getBoundingClientRect(), hop = mag.cloneNode();
      hop.style.cssText += ";margin:0;z-index:7;left:" + px(spot.left + spot.width / 2 - mag.offsetWidth / 2) + ";top:" + px(spot.top + spot.height / 2 - mag.offsetHeight / 2);
      room.append(hop);
      run(hop, [{ transform: "none", opacity: 1 }, { transform: "translateY(-16px) scale(1.15)", opacity: 1, offset: .35 }, { transform: "translateY(34px) rotate(40deg) scale(.95)", opacity: 0 }], { duration: 420, easing: "cubic-bezier(.3,.1,.5,1)" }).then(() => hop.remove());
      run(fly, [{ transform: "rotate(" + from.r + "deg)" }, { transform: up }], { duration: 210 * pace, easing: "cubic-bezier(.2,.8,.3,1)" });
      run(veil, [{ opacity: 0 }, { opacity: .5 }], { duration: 260 * pace, delay: 60 * pace });
      await Promise.all([moves.pause(210 * pace), Promise.race([bay.done, moves.pause(600)])]);
      /* the room arrives, with an empty frame waiting and the lights still low */
      begin();
      run(hall, [{ opacity: 0 }, { opacity: 1 }], { duration: 380 * pace, easing: "ease-out" });
      run(dusk, [{ opacity: 1 }, { opacity: 1 }], { duration: 1 });
      const tx = P.ax + P.k * bay.cx - from.x, ty = P.ay + P.k * bay.cy - from.y, k = bay.artW * P.k / from.w;
      await run(fly, [{ transform: up, easing: "cubic-bezier(.35,0,.25,1)" },
        { offset: .6, transform: "translate(" + px(tx * .72) + "," + px(ty * .66 - 46) + ") rotate(" + (-from.r * .55).toFixed(2) + "deg) scale(" + Math.max(1.3, k * 1.5).toFixed(3) + ")", easing: "cubic-bezier(.55,0,.75,.55)" },
        { transform: "translate(" + px(tx) + "," + px(ty) + ") rotate(0deg) scale(" + k.toFixed(4) + ")" }], { duration: 680 * pace });
      /* it lands, the frame sways, the lights come up, and the visitor walks closer */
      bay.art.style.visibility = ""; fly.style.display = "none";
      bay.label.style.opacity = ""; light.style.opacity = "";
      run(bay.frame, [{ transform: "rotate(0deg)" }, { transform: "rotate(.8deg)", offset: .22 }, { transform: "rotate(-.45deg)", offset: .52 }, { transform: "rotate(.18deg)", offset: .78 }, { transform: "rotate(0deg)" }], { duration: 620, easing: "ease-in-out" });
      run(light, [{ opacity: 0 }, { opacity: 1 }], { duration: 420, easing: "ease-out" });
      run(dusk, [{ opacity: 1 }, { opacity: 0 }], { duration: 520, easing: "ease-out" });
      run(bay.label, [{ opacity: 0, translate: "0 16px" }, { opacity: 1, translate: "0 0" }], { duration: 360, delay: 260 * pace, easing: "cubic-bezier(.2,.8,.3,1)" });
      await run(scene, [{ transform: P.far }, { transform: "none" }], { duration: first ? 1050 : 640, delay: first ? 120 : 0, easing: "cubic-bezier(.5,0,.15,1)" });
    }
    if (!R.open) return;                               // closed on the way
    scene.style.transform = "";
    moves.clear();
    M.flying = false;
    measureAgain();
    if (!S.flags.tripped) { M.remember("tripped", true); $$(".flag").forEach(f => f.remove()); }
    M.say("“" + w.title + "”, " + byline(w) + ($("#count").textContent ? ". " + $("#count").textContent : ""));
    M.landed();
  }

  /* back to the kitchen: the drawing returns to its own place on the door */
  async function leave() {
    if (!R.open) return;
    if (M.flying) return moves.hurry();
    Tour.stop(true);
    Guide.stop();
    const room = $("#room"), w = R.w, bay = R.bay, paper = M.paperOf(w.id);
    if (!paper || still() || !room.animate) return shut();
    M.flying = true; moves.clear();
    $$(".pp.away").forEach(p => p.classList.remove("away"));      // after a walk, the drawing that was tapped first is back too
    paper.classList.add("away");
    M.reveal(paper);
    const run = moves.run.bind(moves), fly = $("#fly"), art = bay.art.getBoundingClientRect(), to = leafBox(paper);
    const tx = art.left + art.width / 2 - to.x, ty = art.top + art.height / 2 - to.y;
    fly.replaceChildren(h("img", { src: w.thumb, alt: "" }));
    fly.style.cssText = boxStyle(to);
    bay.art.style.visibility = "hidden";
    run($("#veil"), [{ opacity: .5 }, { opacity: 0 }], { duration: 420 });
    run($("#hall"), [{ opacity: 1 }, { opacity: 0 }], { duration: 300, delay: 50, easing: "ease-in" });
    await run(fly, [{ transform: "translate(" + px(tx) + "," + px(ty) + ") scale(" + (art.width / to.w).toFixed(4) + ")", easing: "cubic-bezier(.3,0,.3,1)" }, { transform: "rotate(" + to.r + "deg)" }], { duration: 460 });
    paper.classList.remove("away");
    fly.style.display = "none";
    run(paper.querySelector(".mag"), [{ transform: "translateY(-10px) scale(1.4)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 150, easing: "cubic-bezier(.4,0,1,.6)" });
    shut();
  }
  function shut() { if ($("#room").open) $("#room").close(); }
  function closed() {
    const w = R.w;
    Tour.stop(true);
    Guide.stop();
    R.open = false; M.flying = false;
    $("#fly").style.display = "none"; $("#hall").style.opacity = 0; $("#scene").style.transform = "";
    if (R.bay) { R.bay.el.remove(); R.bay = null; }
    $$(".pp.away").forEach(p => p.classList.remove("away"));
    setTimeout(() => { if (!R.open) moves.clear(); }, 170);
    M.setLink("");
    M.landed();
    const paper = w && M.paperOf(w.id), open = document.querySelector("dialog[open]");
    if (paper && !open) paper.focus({ preventScroll: true });
    if (R.news && !open) M.toast(R.news);
    R.news = "";
  }
  async function takeDown(w) {
    shut();
    try {
      await M.takeDown(w);
      $("#hangbtn").focus({ preventScroll: true });
      M.toast("“" + M.cut(w.title, 40) + "” depoya kaldırıldı.", { action: "Geri al", ms: 9000, run: () => M.hangAgain(M.find(w.id)).then(() => { const p = M.paperOf(w.id); if (p) p.focus({ preventScroll: true }); }, e => M.toast(M.trouble(e))) });
    } catch (e) { M.toast(M.trouble(e)); }
  }
  /* a label or frame was changed while its drawing was on the wall */
  function refresh(w) { if (R.open && !M.flying) { Guide.stop(); hangBay(w); $("#wall").scrollTop = 0; } }
  /* the screen changed shape while something was moving */
  function measureAgain() { if (R.open && (R.plan.vw !== innerWidth || R.plan.vh !== innerHeight)) { paintHall(); hangBay(R.w); } }

  /* ---------- walking along the wall ---------- */

  function neighbor(dir) {
    const list = M.order(), n = list.length, i = list.findIndex(x => x.id === R.w.id);
    if (i >= 0) return n < 2 ? null : list[(i + dir + n) % n];
    /* the one on the wall was taken away on another phone: go on from where it hung */
    return n ? list[(Math.min(R.at || 0, n) + (dir > 0 ? 0 : -1) + n) % n] : null;
  }
  async function step(dir, drag) {
    if (M.flying) return moves.hurry();
    const w = drag ? drag.bay.w : neighbor(dir);
    if (!w) return;
    Guide.stop();
    const old = R.bay, span = R.plan.vw + 40, dx = drag ? drag.dx : 0, scene = $("#scene");
    if (still() || !old.el.animate) { hangBay(w); $("#wall").scrollTop = 0; if (Tour.on) Tour.play(); else M.say("“" + w.title + "”, " + byline(w)); return; }
    M.flying = true;
    const bay = drag ? drag.bay : makeBay(w);
    if (!drag) { scene.append(bay.el); place(bay); }
    $("#wall").scrollTo({ top: 0, behavior: "smooth" });
    const o = { duration: drag ? 260 : 340, easing: "cubic-bezier(.3,.1,.2,1)" }, at = v => "translateX(" + px(v) + ")";
    R.w = w; around(w); lightOn(bay);
    moves.run(old.el, [{ transform: at(dx) }, { transform: at(-dir * span) }], o);
    await moves.run(bay.el, [{ transform: at(dir * span + dx) }, { transform: "none" }], o);
    handOver(old.el, bay.el);
    R.bay = bay; bay.el.style.transform = "";
    $("#span").style.height = px(bay.height);
    moves.clear(); M.flying = false;
    measureAgain();
    if (Tour.on) Tour.play(); else M.say("“" + w.title + "”, " + byline(w) + ". " + $("#count").textContent);
    M.landed();
  }

  /* the wall follows a finger */
  function swiping() {
    const wall = $("#wall");
    let t = null;
    const slide = dx => { t.dx = dx; R.bay.el.style.transform = "translateX(" + px(dx) + ")"; if (t.bay) t.bay.el.style.transform = "translateX(" + px(dx + t.dir * (R.plan.vw + 40)) + ")"; };
    const drop = () => { if (t && t.bay) t.bay.el.remove(); if (R.bay) R.bay.el.style.transform = ""; t = null; };
    wall.addEventListener("pointerdown", e => { if (M.flying || e.pointerType === "mouse" || !e.isPrimary) return; t = { id: e.pointerId, x: e.clientX, y: e.clientY, at: performance.now(), dx: 0 }; });
    wall.addEventListener("pointermove", e => {
      if (!t || e.pointerId !== t.id) return;
      const dx = e.clientX - t.x, dy = e.clientY - t.y;
      if (!t.going) {
        if (Math.abs(dx) < 9 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
        if (!neighbor(1)) { t = null; return; }
        t.going = true;
        try { wall.setPointerCapture(e.pointerId); } catch (x) {}
      }
      const dir = dx < 0 ? 1 : -1;
      if (t.dir !== dir) { if (t.bay) t.bay.el.remove(); t.dir = dir; t.bay = makeBay(neighbor(dir)); $("#scene").append(t.bay.el); place(t.bay); }
      slide(dx);
    });
    const end = e => {
      if (!t || e.pointerId !== t.id) return;
      if (!t.going) { t = null; return; }
      wall.dataset.swiped = Date.now();                // so the lift of a swipe is not taken for a tap
      const far = Math.abs(t.dx) > R.plan.vw * .25, quick = Math.abs(t.dx) > 30 && Math.abs(t.dx) / (performance.now() - t.at) > .45;
      if (e.type === "pointerup" && t.bay && (far || quick)) { const d = t; t = null; step(d.dir, d); return; }
      const d = t; t = null;
      const back = [{ transform: "translateX(" + px(d.dx) + ")" }, { transform: "none" }], o = { duration: 200, easing: "ease-out" };
      if (d.bay) d.bay.el.remove();
      R.bay.el.style.transform = "";
      if (!still()) R.bay.el.animate(back, o);
    };
    wall.addEventListener("pointerup", end);
    wall.addEventListener("pointercancel", end);
    wall.addEventListener("click", e => { if (Date.now() - (+wall.dataset.swiped || 0) < 350) { e.preventDefault(); e.stopPropagation(); } }, true);
    return drop;
  }

  /* ==================== a closer look ==================== */

  const Look = { k: 1, x: 0, y: 0, base: null, max: 4 };
  /* w: a work, or just { src, ar, title, by, desc } */
  function closer(w) {
    const d = $("#closer"), img = $("#lookimg");
    Tour.stop();
    img.src = w.src; img.alt = w.desc || "“" + w.title + "”";
    $("#looktitle").textContent = w.title; $("#lookby").textContent = w.by || byline(w);
    d.showModal();
    Look.w = w; frameLook();
    if (!still() && R.bay && R.bay.w === w) {          // the drawing grows out of its frame
      const a = R.bay.art.getBoundingClientRect(), b = Look.base;
      img.animate([{ transform: "translate(" + px(a.left - b.x) + "," + px(a.top - b.y) + ") scale(" + (a.width / b.w).toFixed(4) + ")" }, { transform: "none" }], { duration: 320, easing: "cubic-bezier(.3,0,.2,1)" });
      d.animate([{ backgroundColor: "rgb(20 8 7 / 0)" }, { backgroundColor: "rgb(20 8 7)" }], { duration: 260 });
    }
  }
  function frameLook() {
    const vw = innerWidth, vh = innerHeight, ar = Look.w.ar, foot = vh < 460 ? 0 : 84;
    const w = Math.min(vw, (vh - foot) * ar), t = w / ar, img = $("#lookimg");
    Look.base = { x: (vw - w) / 2, y: Math.max(0, (vh - foot - t) / 2), w, h: t };
    Look.max = Math.max(3, Math.min(8, (img.naturalWidth || 1600) * 1.6 / (w * (window.devicePixelRatio || 1))));
    img.style.cssText = "left:" + px(Look.base.x) + ";top:" + px(Look.base.y) + ";width:" + px(w) + ";height:" + px(t);
    /* on a phone lying down, the caption goes beside the picture, if there is room */
    const cap = $("#lookcap"), beside = foot ? 0 : Look.base.x - 10;
    cap.classList.toggle("beside", !foot);
    cap.style.cssText = foot ? "" : beside < 110 ? "display:none" : "padding-right:10px;right:auto;width:" + px(beside);
    Look.k = 1; Look.x = Look.y = 0; showLook();
  }
  function showLook() {
    const b = Look.base, W = b.w * Look.k, H = b.h * Look.k, vw = innerWidth, vh = innerHeight;
    if (Look.k <= 1.001) { Look.k = 1; Look.x = 0; }
    else {
      Look.x = W <= vw ? (vw - W) / 2 - b.x : clamp(Look.x, vw - W - b.x, -b.x);
      Look.y = H <= vh ? (vh - H) / 2 - b.y : clamp(Look.y, vh - H - b.y, -b.y);
    }
    $("#lookimg").style.transform = "translate(" + px(Look.x) + "," + px(Look.y) + ") scale(" + Look.k.toFixed(4) + ")";
    $("#closer").classList.toggle("near", Look.k > 1);
    /* the zoom buttons turn off at each end. Never leave the keyboard on one that is off. */
    const less = $("#zoomout"), more = $("#zoomin"), had = document.activeElement;
    less.disabled = Look.k <= 1; more.disabled = Look.k >= Look.max - .01;
    if (had && had.disabled) (had === less && !more.disabled ? more : had === more && !less.disabled ? less : $("#lookx")).focus({ preventScroll: true });
  }
  /* zoom so the point under the finger stays under the finger */
  function zoomAt(k, cx, cy, smooth) {
    k = clamp(k, 1, Look.max);
    const b = Look.base, px0 = (cx - b.x - Look.x) / Look.k, py0 = (cy - b.y - Look.y) / Look.k, img = $("#lookimg");
    Look.x = cx - b.x - px0 * k; Look.y = cy - b.y - py0 * k; Look.k = k;
    if (k === 1) Look.x = Look.y = 0;
    img.style.transition = smooth && !still() ? "transform .24s cubic-bezier(.3,0,.2,1)" : "none";
    showLook();
  }
  function looking() {
    const d = $("#closer"), at = new Map();
    let pinch = null, tap = 0, pull = 0, moved = 0;
    const two = () => { const [a, b] = [...at.values()]; return { d: Math.hypot(a.x - b.x, a.y - b.y), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; };
    d.addEventListener("pointerdown", e => {
      if (e.target.closest("button")) return;
      at.set(e.pointerId, { x: e.clientX, y: e.clientY }); moved = 0; pull = 0;
      try { d.setPointerCapture(e.pointerId); } catch (x) {}
      if (at.size === 2) pinch = Object.assign(two(), { k: Look.k });
    });
    d.addEventListener("pointermove", e => {
      const p = at.get(e.pointerId);
      if (!p) return;
      const dx = e.clientX - p.x, dy = e.clientY - p.y;
      p.x = e.clientX; p.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
      if (at.size === 2 && pinch) { const n = two(); Look.x += n.x - pinch.x; Look.y += n.y - pinch.y; pinch.x = n.x; pinch.y = n.y; zoomAt(pinch.k * n.d / pinch.d, n.x, n.y); return; }
      if (Look.k > 1) { Look.x += dx; Look.y += dy; $("#lookimg").style.transition = "none"; showLook(); }
      else { pull = Math.max(0, pull + dy); $("#lookimg").style.transition = "none"; $("#lookimg").style.transform = "translateY(" + px(pull) + ")"; }
    });
    const up = e => {
      if (!at.delete(e.pointerId)) return;
      if (at.size < 2) pinch = null;
      if (at.size) return;
      if (Look.k === 1 && pull > 90) { pull = 0; return d.close(); }
      if (pull) { pull = 0; $("#lookimg").style.transition = "transform .2s"; showLook(); }
      if (moved < 10 && e.type === "pointerup") {
        const now = Date.now();
        if (now - tap < 320) { tap = 0; zoomAt(Look.k > 1 ? 1 : Math.min(2.6, Look.max), e.clientX, e.clientY, true); } else tap = now;
      }
    };
    d.addEventListener("pointerup", up); d.addEventListener("pointercancel", up);
    d.addEventListener("wheel", e => { e.preventDefault(); zoomAt(Look.k * Math.exp(-e.deltaY * .0022), e.clientX, e.clientY); }, { passive: false });
    const middle = k => zoomAt(k, innerWidth / 2, Look.base.y + Look.base.h / 2, true);
    $("#zoomin").addEventListener("click", () => middle(Look.k * 1.7));
    $("#zoomout").addEventListener("click", () => middle(Look.k / 1.7));
    d.addEventListener("keydown", e => {
      const go = { ArrowLeft: [70, 0], ArrowRight: [-70, 0], ArrowUp: [0, 70], ArrowDown: [0, -70] }[e.key];
      if (e.key === "+" || e.key === "=") middle(Look.k * 1.5); else if (e.key === "-") middle(Look.k / 1.5);
      else if (go && Look.k > 1) { Look.x += go[0]; Look.y += go[1]; showLook(); } else return;
      e.preventDefault(); e.stopPropagation();
    });
    $("#lookimg").addEventListener("load", () => { if (d.open && Look.w) Look.max = Math.max(3, Math.min(8, $("#lookimg").naturalWidth * 1.6 / (Look.base.w * (window.devicePixelRatio || 1)))); });
  }

  /* ==================== the audio guide ==================== */

  const Guide = M.guide = {
    sound: null, btn: null, id: null, turn: 0,
    fetch(w) {
      if (!this.sound) this.sound = new Audio();       // one player for every recording: phones only trust the one that was pressed
      if (this.id !== w.id) { this.sound.preload = "auto"; this.sound.src = w.audio; this.id = w.id; }
    },
    toggle(w, btn) { if (this.btn) { Tour.stop(true); const same = this.btn === btn; this.stop(); if (same) return; } this.start(w, btn); },
    /* the label was drawn again while the guide was talking: the new button takes over */
    moveTo(btn) { this.btn = btn; btn.classList.add("on"); btn.lastChild.textContent = "Durdur"; },
    /* phones let a page speak only after a press, so the tour borrows the press that started it */
    prime(w) {
      try {
        if (w.audio) { this.fetch(w); const a = this.sound; a.muted = true; a.play().then(() => { if (a.muted) { a.pause(); a.muted = false; } }, () => { a.muted = false; }); }
        else if (window.speechSynthesis) speechSynthesis.speak(new SpeechSynthesisUtterance(""));
      } catch (e) {}
    },
    /* it came to its own end: on a tour, that is the cue for the next drawing */
    over() { this.stop(); Tour.next(); },
    start(w, btn) {
      const turn = ++this.turn, mine = () => this.turn === turn;
      this.moveTo(btn);
      if (!w.audio) return this.read(w);
      this.fetch(w);
      const a = this.sound, long = () => isFinite(a.duration) && a.duration > 0 ? a.duration : w.secs;
      a.muted = false; a.currentTime = 0;
      a.ontimeupdate = () => { if (mine() && long()) this.btn.style.setProperty("--done", Math.min(100, a.currentTime / long() * 100).toFixed(1) + "%"); };
      a.onended = () => { if (mine()) this.over(); };
      a.play().catch(async e => {
        if (!mine() || (e && e.name === "AbortError")) return;
        this.id = null;
        try {                                              // some phones won't stream it: fetch the whole recording first
          const r = await fetch(w.audio);
          if (!r.ok) throw new Error("missing");
          const whole = await r.blob();
          if (!mine()) return;
          a.src = URL.createObjectURL(whole); this.id = w.id;
          await a.play();
        } catch (x) { if (mine()) this.read(w); }
      });
    },
    /* drawings without a recording are read by Claude's voice in a copy, or by the device */
    read(w) {
      const turn = this.turn, mine = () => this.turn === turn, end = () => { if (mine()) this.over(); };
      const text = [w.title + ".", byline(w) + ".", w.medium && w.medium + ".", w.desc && w.desc.replace(/([^.!?])$/, "$1."), w.note, w.said && "Sanatçının kendi sözleriyle: " + w.said].filter(Boolean).join(" ");
      if (S.caps.tts) return S.caps.tts.speak(text.slice(0, 1900), { rate: .95, language: "tr" }).then(end, e => { if (!mine()) return; if (e && e.code === "viewer_stopped") return end(); this.device(text, end); });
      this.device(text, end);
    },
    device(text, end) {
      try {
        const u = new SpeechSynthesisUtterance(text), voices = speechSynthesis.getVoices();
        /* the most natural Turkish voice on this device: Premium or Enhanced Yelda, Edge's neural voices, then Google's */
        const rank = v => (/premium|neural|natural|do[gğ]al/i.test(v.name) ? 5 : /enhanced|geli[sş]mi[sş]/i.test(v.name) ? 4 : /google/i.test(v.name) ? 3 : /yelda|emel|filiz/i.test(v.name) ? 2 : 1);
        u.voice = voices.filter(v => /^tr/i.test(v.lang)).sort((a, b) => rank(b) - rank(a))[0] || null;
        u.lang = u.voice ? u.voice.lang : "tr-TR"; u.rate = 1; u.pitch = 1;
        u.onend = u.onerror = end;
        speechSynthesis.cancel(); speechSynthesis.speak(u);
      } catch (e) { end(); M.toast("Sesli rehber burada kullanılamıyor."); }
    },
    stop() {
      const b = this.btn;
      if (!b) return;
      this.btn = null; this.turn++;
      b.classList.remove("on"); b.lastChild.textContent = "Sesli rehber"; b.style.removeProperty("--done");
      if (this.sound) this.sound.pause();
      try { if (S.caps.tts) S.caps.tts.stop(); } catch (e) {}
      try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {}
    }
  };

  /* ==================== the tour ==================== */

  /* Every drawing on the wall, one after another, with the audio guide. It goes around once.
     The arrows and a swipe still work: the tour goes on from wherever they lead. */
  const Tour = {
    on: false, left: 0, from: 0, clock: 0, push: null,
    /* from the door: the first drawing travels to the wall as always, and then the guide begins */
    async start() {
      const list = M.order(), here = R.open && R.w;
      if (this.on || !list.length || M.flying) return;
      Guide.stop();
      Guide.prime(here || list[0]);
      this.on = true; this.left = list.length;
      if (here) { around(R.w); return this.play(); }
      const p = M.paperOf(list[0].id);
      if (p) M.reveal(p);
      await visit(list[0].id);
      if (this.on && R.open) this.play(); else this.stop(true);
    },
    play() {
      if (!this.on || !R.bay) return;
      clearTimeout(this.clock);
      this.from = performance.now();
      const b = R.bay, w = b.w, guide = b.el.querySelector(".guide");
      M.say("Turda: “" + w.title + "”, " + byline(w));
      if (guide) Guide.start(w, guide); else this.next();
      /* a slow step toward the picture while it is being talked about */
      if (!still() && b.frame.animate) this.push = b.frame.animate([{ scale: 1 }, { scale: R.plan.side ? 1.045 : 1.02 }], { duration: 26000, easing: "ease-in-out", fill: "forwards" });
    },
    /* a guide that could not speak still leaves time to look and to read */
    next() {
      if (!this.on) return;
      const w = R.w, read = clamp(6000 + String(w.note || "").length * 35, 6000, 14000), spent = performance.now() - this.from;
      clearTimeout(this.clock);
      this.clock = setTimeout(() => {
        if (!this.on || !R.open) return;
        if (--this.left < 1) { this.stop(); return M.toast("Hepsi bu kadardı. Çıkış hediyelik dükkânından.", { ms: 9000, action: "Hediyelik dükkânı", run: () => M.openShop(R.w) }); }
        step(1);
      }, spent < 5000 ? read - spent : 1300);
    },
    stop(quietly) {
      if (!this.on) return;
      this.on = false; clearTimeout(this.clock);
      if (this.push) { this.push.cancel(); this.push = null; }
      if (quietly !== true) Guide.stop();
      if (R.open && R.w) around(R.w);
    }
  };

  /* ==================== a new drawing arrives on the door ==================== */

  /* The paper drops onto the door, the magnet lands, and a stamp says it is in the collection.
     The very first one then goes to the museum by itself. */
  async function arrive(w, o) {
    o = o || {};
    if (S.only && S.only !== M.kidKey(w.artist)) S.only = "";
    if (S.year && S.year !== w.year) S.year = 0;
    M.paint();
    const el = M.paperOf(w.id);
    if (!el) return;
    const calm = still() || !el.animate;
    if (!calm) el.classList.add("coming");             // out of sight until it drops
    M.reveal(el, true);
    if (!calm) await wait(380);
    el.classList.remove("coming");
    warm(w);
    const stamp = h("span", { class: "stamp", "aria-hidden": "true" }, h("b", { text: w.origin === "cloud" ? "Artık koleksiyonda" : "Artık sergide" }), M.number(w.n));
    if (!calm) {
      el.animate([{ opacity: 0, transform: "translateY(-90px) rotate(" + (parseFloat(el.style.getPropertyValue("--r")) - 9) + "deg) scale(1.16)" }, { opacity: 1, offset: .3 }, { transform: "rotate(var(--r,0deg))" }], { duration: 520, easing: "cubic-bezier(.3,1.35,.5,1)" });
      el.querySelector(".mag").animate([{ transform: "translateY(-46px) scale(1.7)", opacity: 0 }, { transform: "translateY(-46px) scale(1.7)", opacity: 0, offset: .55 }, { transform: "none", opacity: 1 }], { duration: 760, easing: "cubic-bezier(.4,0,1,.6)" });
      await wait(740);
    }
    M.wakeCat(1500);
    $$(".flag", el).forEach(f => f.remove());          // the stamp goes where "Tap me" was
    el.append(stamp);
    setTimeout(() => stamp.remove(), calm ? 3500 : 1900);
    M.say("Kapıya asıldı: " + M.number(w.n) + ".");
    const tell = () => { if (o.words) M.toast(o.words, { ms: 7000, action: "Müzede gör", run: () => visit(w.id) }); };
    if (!o.auto || calm) { tell(); el.focus({ preventScroll: true }); return; }
    /* a touch anywhere means somebody has other plans */
    let touched = false;
    const touch = () => { touched = true; };
    ["pointerdown", "keydown", "wheel"].forEach(n => addEventListener(n, touch, { once: true, passive: true }));
    await wait(1500);
    ["pointerdown", "keydown", "wheel"].forEach(n => removeEventListener(n, touch));
    if (R.open || document.querySelector("dialog[open]")) return;
    if (touched) return tell();
    /* the message can wait until they are back at the door. A visitor reads the same on the label. */
    R.news = M.owner() ? o.words : "";
    visit(w.id);
  }

  /* ==================== wiring ==================== */

  document.addEventListener("DOMContentLoaded", () => {
    const room = $("#room");
    $("#back").addEventListener("click", leave);
    $("#prev").addEventListener("click", () => step(-1));
    $("#next").addEventListener("click", () => step(1));
    $("#lens").addEventListener("click", () => { if (R.w && !M.flying) closer(R.w); });
    room.addEventListener("cancel", e => { if (e.target !== room) return; e.preventDefault(); leave(); });
    room.addEventListener("close", closed);
    /* any touch finishes the walk */
    room.addEventListener("pointerdown", () => { if (M.flying) moves.hurry(); }, true);
    room.addEventListener("keydown", e => {
      if (e.target.closest && e.target.closest("dialog") !== room) return;
      if (e.key === "ArrowRight") { step(1); e.preventDefault(); }
      if (e.key === "ArrowLeft") { step(-1); e.preventDefault(); }
    });
    $("#wall").addEventListener("scroll", () => room.classList.toggle("scrolled", $("#wall").scrollTop > 24), { passive: true });
    swiping(); looking();
    let frame = 0;
    addEventListener("resize", () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(() => {
      if (R.open && !M.flying && R.w) { paintHall(); hangBay(R.w); }
      if ($("#closer").open) frameLook();
    }); });
  });

  Object.assign(M, { hurry: () => moves.hurry(), roomChanged: () => { if (R.open && R.bay && !M.flying) around(R.w); }, fit, paintFrame, clear, picture, framed, emptyFrame, warm, labelText, visit, startTour: () => Tour.start(), stopTour: () => Tour.stop(), leave, arrive, refresh, step, closer, HALL, closeRoom: shut });
})();
