/* The moving box. What a visitor hangs on the public page stays in that visitor's browser, and a copy of the
   museum cannot look in there. So the drawings travel as text on the clipboard: labels, frames and pictures.
   Here the box is packed (on the "Start your own museum" sheet) and unpacked (in the new museum). */
(function () {
  "use strict";
  const M = window.Museum, S = M.state;
  const { $, h, plural } = M;

  /* Kept in English: this is how a box packed on the English public page is recognized. */
  const MARK = "Museum of Fridge Art moving box";
  const ROOM = 4e6;                        // letters in one box. Phones get slow with much more on the clipboard.
  const LABEL = ["id", "artist", "age", "title", "medium", "year", "frame", "said", "note", "appraisal", "desc", "at"];

  const jpeg = (cv, q) => new Promise((done, fail) => cv.toBlob(b => b ? done(b) : fail(new Error("empty")), "image/jpeg", q));
  const read = blob => new Promise((done, fail) => { const r = new FileReader(); r.onload = () => done(String(r.result).split(",")[1]); r.onerror = () => fail(r.error); r.readAsDataURL(blob); });
  const look = src => new Promise((done, fail) => { const i = new Image(); i.onload = () => i.naturalWidth ? done(i) : fail(new Error("empty")); i.onerror = () => fail(new Error("not a picture")); i.src = src; });

  /* ==================== packing ==================== */

  let turn = 0;
  async function packBox(works) {
    const mine = ++turn, row = $("#cbox"), said = $("#cboxsaid"), status = $("#cboxstatus"), many = works.length > 1;
    row.hidden = !works.length; status.textContent = "";
    if (!works.length) return;
    said.textContent = many ? works.length + " resmini, bundan sonra kullanacağın cihazda kutula." : "Resmini, bundan sonra kullanacağın cihazda kutula.";
    $("#cboxes").replaceChildren(h("button", { class: "btn small dark", type: "button", disabled: true, text: "Kutulanıyor…" }));
    const boxes = [];
    let lost = 0;
    /* the oldest first, so that they are numbered in the same order in the new museum */
    for (const w of works.slice().reverse()) {
      try {
        const pic = await read(await jpeg(window.Flatten.shrink(await look(w.src), 1800), .84)), one = { pic };
        LABEL.forEach(k => { if (w[k]) one[k] = w[k]; });
        const text = JSON.stringify(one), last = boxes[boxes.length - 1];
        if (last && last.size + text.length < ROOM) { last.items.push(text); last.size += text.length; } else boxes.push({ items: [text], size: text.length });
      } catch (e) { lost++; }
      if (mine !== turn) return;
    }
    if (lost) status.textContent = plural(lost, "resim") + " kutulanamadı. Fotoğraftan yeniden as.";
    $("#cboxes").replaceChildren(...boxes.map((box, i) => {
      const text = MARK + ". Kendi müzeni aç, “Taşıma kutusunu aç” düğmesine bas ve bunu oraya yapıştır.\n{\"works\":[" + box.items.join(",") + "]}";
      const b = h("button", { class: "btn small dark", type: "button", text: boxes.length > 1 ? boxes.length + " kutudan " + (i + 1) + ". kutuyu kopyala" : "Taşıma kutusunu kopyala" });
      b.addEventListener("click", async () => {
        const ok = await copy(text);
        status.textContent = !ok ? "Burada kopyalamaya izin verilmiyor. " + (many ? "Resimleri" : "Resmi") + " kendi fotoğraflarından yeniden asabilirsin."
          : boxes.length > 1 ? (i + 1) + ". kutu kopyalandı. Müzende aç, sonra bir sonraki için geri gel." : "Kopyalandı. Artık kendi müzene yapıştırabilirsin.";
      });
      return b;
    }));
  }
  /* some pages may not use the clipboard directly, but the browser's own "copy" still works after a press */
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) {}
    let ok = false;
    const put = e => { e.clipboardData.setData("text/plain", text); e.preventDefault(); e.stopImmediatePropagation(); ok = true; };
    const had = document.activeElement, box = h("textarea", { class: "unseen", "aria-hidden": "true" });
    box.value = "box"; $("#copy .body").append(box); box.select();
    addEventListener("copy", put, true);
    try { ok = document.execCommand("copy") && ok; } catch (e) { ok = false; }
    removeEventListener("copy", put, true);
    box.remove(); if (had) had.focus({ preventScroll: true });
    return ok;
  }

  /* ==================== unpacking ==================== */

  function openUnpack() {
    if ($("#office").open) $("#office").close();
    $("#usaid").textContent = ""; $("#ubox").value = ""; $("#ufield").hidden = false;
    M.quiet(); $("#unpack").showModal();
    $("#ubox").focus({ preventScroll: true });
  }
  const isBox = t => typeof t === "string" && t.trimStart().startsWith(MARK);
  function contentsOf(text) {
    try {
      const d = JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1));
      return Array.isArray(d.works) ? d.works.filter(w => w && typeof w === "object" && /^[A-Za-z0-9+/=]+$/.test(w.pic || "")) : [];
    } catch (e) { return []; }
  }
  let busy = false;
  async function unpack(text) {
    if (busy) return;
    const tell = t => { $("#usaid").textContent = t; };
    if (!$("#unpack").open) openUnpack();
    if (!isBox(text)) return tell("Bu bir taşıma kutusu değil. Herkese açık sayfadan yeniden kopyala, sonra buraya yapıştır.");
    const list = contentsOf(text);
    if (!list.length) return tell("Kutu eksik geldi. Herkese açık sayfadan yeniden kopyala, sonra buraya yapıştır.");
    busy = true; $("#ufield").hidden = true;
    let done = 0, had = 0, bad = 0, why = "", last = null;
    try {
      tell("Müzene bağlanılıyor…");
      if (!await M.storeroom(8000)) throw { code: "unavailable" };
      for (const one of list) {
        tell(list.length + " resimden " + (done + had + bad + 1) + ". asılıyor…");
        const id = /^w[a-z0-9]{6,24}$/.test(one.id) ? one.id : M.newId();
        if (M.find(id)) { had++; continue; }           // the same box, pasted twice
        let pics, ar;
        try {
          const cv = window.Flatten.shrink(await look("data:image/jpeg;base64," + one.pic), 2200);
          ar = cv.width / cv.height;
          pics = { big: await jpeg(cv, .9), small: await jpeg(window.Flatten.shrink(cv, 720), .82) };
        } catch (e) { bad++; continue; }
        const rec = { id, ar };
        LABEL.forEach(k => { if (k !== "id" && one[k] != null) rec[k] = one[k]; });
        last = (await M.hang(rec, pics)).work;
        done++;
      }
    } catch (e) { why = M.trouble(e); }
    busy = false; $("#ubox").value = "";
    M.paint();
    if (why || bad) {
      $("#ufield").hidden = false;
      return tell((done ? plural(done, "resim") + " kapıya asıldı. " : "") + (why ? why + " Kalanlar için kutuyu yeniden yapıştır." : "Kutudaki " + plural(bad, "resim") + " açılamadı."));
    }
    $("#unpack").close();
    if (!done) return M.toast("Kutudakilerin hepsi zaten burada.");
    const words = (done === 1 ? "Resim" : done + " resmin hepsi") + " kapıda. Yuvana hoş geldin.";
    if (last && done === 1) M.arrive(last, { words }); else M.toast(words, { ms: 7000 });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const box = $("#ubox");
    /* the text is far too long to show, so it is taken before it reaches the page */
    addEventListener("paste", e => {
      const text = e.clipboardData && e.clipboardData.getData("text/plain");
      if (!text || !(e.target === box || isBox(text))) return;
      e.preventDefault(); e.stopImmediatePropagation();
      if (S.role === "guest" || S.status === "closed") return M.toast("Buraya yalnızca müzenin müdürü resim asabilir.");
      const other = document.querySelector("dialog[open]:not(#unpack)");
      if (other) return M.toast("Önce bunu kapat, sonra kutuyu yeniden yapıştır.");
      unpack(text);
    }, true);
    box.addEventListener("input", () => { if (box.value.trim()) { const t = box.value; box.value = ""; unpack(t); } });
    $("#unpack").addEventListener("cancel", e => { if (busy) e.preventDefault(); });
    $("#copy").addEventListener("close", () => { turn++; $("#cboxes").replaceChildren(); });
  });

  Object.assign(M, { packBox, openUnpack, unpack });
})();
