(() => {
  const $ = (id) => document.getElementById(id);
  const SIMPAN = "tinjauan-draf";
  const borang = $("borang"), medan = $("medan"), ralat = $("ralat");
  let draf = bacaDraf();
  let menghantar = false;

  function uuid() {
    const b = crypto.getRandomValues(new Uint8Array(16));
    b[6] = (b[6] & 15) | 64; b[8] = (b[8] & 63) | 128;
    const h = [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
    return h.replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, "$1-$2-$3-$4-$5");
  }
  function drafBaru() { return { id: uuid(), halaman: 0, jawapan: {} }; }
  // sessionStorage: draf kekal jika halaman dimuat semula, hilang apabila tab ditutup.
  function bacaDraf() {
    try {
      const d = JSON.parse(sessionStorage.getItem(SIMPAN));
      if (d && d.id && d.jawapan && SEKSYEN[d.halaman]) return d;
    } catch {}
    return drafBaru();
  }
  function simpan() { try { sessionStorage.setItem(SIMPAN, JSON.stringify(draf)); } catch {} }

  function el(tag, sifat = {}, ...anak) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(sifat)) {
      if (v === undefined || v === false) continue;
      if (k === "class") e.className = v; else e.setAttribute(k, v === true ? "" : v);
    }
    e.append(...anak);
    return e;
  }

  function binaSoalan(s, no) {
    const berkumpulan = !["teks", "perenggan"].includes(s.jenis);
    const nota = s.nota || (s.tepat ? `Pilih tepat ${s.tepat}.` : s.jenis === "banyak" ? "Boleh pilih lebih daripada satu." : "");
    const terang = [nota && `n-${s.id}`, `r-${s.id}`].filter(Boolean).join(" ");
    const label = [el("span", { class: "no" }, `${no}.`), el("span", {}, s.teks)];
    const kotak = el(berkumpulan ? "fieldset" : "div", { class: "soalan", id: `s-${s.id}`, "aria-describedby": berkumpulan && terang });
    kotak.append(berkumpulan
      ? el("legend", {}, el("span", { class: "label" }, ...label))
      : el("label", { class: "label", for: `i-${s.id}` }, ...label));
    if (nota) kotak.append(el("p", { class: "nota", id: `n-${s.id}` }, nota));

    const nilai = draf.jawapan[s.id];
    if (!berkumpulan) {
      const i = el(s.jenis === "teks" ? "input" : "textarea", {
        id: `i-${s.id}`, name: s.id, type: s.jenis === "teks" && "text", maxlength: s.max,
        autocomplete: s.auto || "off", "aria-describedby": terang, "aria-required": "true"
      });
      i.value = nilai || "";
      kotak.append(i);
    } else {
      const skala = s.jenis === "skala";
      const senarai = skala ? ["1", "2", "3", "4", "5"] : s.pilihan;
      const pendek = !skala && senarai.every((p) => p.length <= 15);
      const grid = el("div", { class: skala ? "skala" : `pilihan${pendek ? " pendek" : ""}` });
      senarai.forEach((p, n) => {
        const i = el("input", { type: s.jenis === "banyak" ? "checkbox" : "radio", name: s.id, value: p });
        i.checked = s.jenis === "banyak" ? (nilai || []).includes(p) : String(nilai) === p;
        if (skala && n === 0) i.setAttribute("aria-label", `1, ${s.hujung[0]}`);
        if (skala && n === 4) i.setAttribute("aria-label", `5, ${s.hujung[1]}`);
        grid.append(el("label", {}, i, el("span", {}, p)));
      });
      kotak.append(grid);
      if (skala) kotak.append(el("div", { class: "hujung", "aria-hidden": "true" }, el("span", {}, s.hujung[0]), el("span", {}, s.hujung[1])));
    }
    kotak.append(el("p", { class: "salah", id: `r-${s.id}`, hidden: true }));
    return kotak;
  }

  function hadkan(s) {
    if (!s.tepat) return;
    const penuh = (draf.jawapan[s.id] || []).length >= s.tepat;
    medan.querySelectorAll(`input[name="${s.id}"]`).forEach((i) => { i.disabled = penuh && !i.checked; });
  }

  function papar(fokus) {
    const h = draf.halaman, seksyen = SEKSYEN[h];
    let no = SEKSYEN.slice(0, h).reduce((n, x) => n + x.soalan.length, 0);
    $("pengenalan").hidden = h > 0;
    $("tajuk").textContent = seksyen.tajuk;
    $("langkah").replaceChildren(...SEKSYEN.map((_, i) =>
      el("li", { class: i === h ? "kini" : i < h ? "siap" : "", "aria-current": i === h && "step" }, `Bahagian ${i + 1}`)));
    medan.replaceChildren(...seksyen.soalan.map((s) => binaSoalan(s, ++no)));
    seksyen.soalan.forEach(hadkan);
    $("kembali").hidden = h === 0;
    $("seterusnya").textContent = h === SEKSYEN.length - 1 ? "Hantar" : "Seterusnya";
    ralat.hidden = true;
    borang.hidden = false; $("selesai").hidden = true;
    if (fokus) { scrollTo(0, 0); $("tajuk").focus({ preventScroll: true }); }
  }

  function semak(s) {
    const n = draf.jawapan[s.id];
    if (s.jenis === "teks" || s.jenis === "perenggan") return (n || "").trim() ? "" : "Sila isi jawapan anda.";
    if (s.tepat) return (n || []).length === s.tepat ? "" : `Sila pilih tepat ${s.tepat} jawapan.`;
    if (s.jenis === "banyak") return (n || []).length ? "" : "Sila pilih sekurang-kurangnya satu.";
    return n ? "" : "Sila pilih satu jawapan.";
  }
  function tandaSalah(s, mesej) {
    const p = $(`r-${s.id}`), i = $(`i-${s.id}`);
    p.textContent = mesej; p.hidden = !mesej;
    if (i) i.setAttribute("aria-invalid", String(!!mesej));
  }

  medan.addEventListener("input", (e) => {
    const s = SEKSYEN[draf.halaman].soalan.find((x) => x.id === e.target.name);
    if (!s) return;
    if (s.jenis === "banyak") {
      draf.jawapan[s.id] = [...medan.querySelectorAll(`input[name="${s.id}"]:checked`)].map((i) => i.value);
      hadkan(s);
    } else {
      draf.jawapan[s.id] = s.jenis === "skala" ? Number(e.target.value) : e.target.value;
    }
    simpan();
    if (!$(`r-${s.id}`).hidden) tandaSalah(s, semak(s));
  });

  $("kembali").addEventListener("click", () => {
    if (menghantar) return;
    draf.halaman--; simpan(); papar(true);
  });

  borang.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (menghantar) return;
    ralat.hidden = true;
    const semua = SEKSYEN[draf.halaman].soalan;
    semua.forEach((s) => tandaSalah(s, semak(s)));
    const pertama = semua.find(semak);
    if (pertama) {
      const k = $(`s-${pertama.id}`);
      k.scrollIntoView({ block: "start" });
      k.querySelector("input:not(:disabled), textarea").focus({ preventScroll: true });
      return;
    }
    if (draf.halaman < SEKSYEN.length - 1) { draf.halaman++; simpan(); papar(true); return; }
    await hantar();
  });

  async function hantar() {
    menghantar = true;
    const butang = $("seterusnya");
    butang.disabled = true; butang.textContent = "Menghantar…"; medan.inert = true;
    const baris = { id: draf.id };
    for (const s of SEKSYEN.flatMap((x) => x.soalan)) {
      const n = draf.jawapan[s.id];
      baris[s.id] = typeof n === "string" ? n.trim() : n;
    }
    try {
      const r = await fetch(`${TETAPAN.url}/rest/v1/tinjauan`, {
        method: "POST",
        headers: { apikey: TETAPAN.kunci, "Content-Type": "application/json", Prefer: "return=minimal" },
        body: JSON.stringify(baris),
        signal: AbortSignal.timeout ? AbortSignal.timeout(20000) : undefined
      });
      // 409: id ini sudah disimpan pada cubaan terdahulu, jadi jawapan sudah diterima.
      if (!r.ok && r.status !== 409) throw new Error(`HTTP ${r.status}: ${await r.text()}`);
      try { sessionStorage.removeItem(SIMPAN); } catch {}
      draf = drafBaru();
      borang.hidden = true; $("selesai").hidden = false;
      scrollTo(0, 0); $("selesai").querySelector("h2").focus({ preventScroll: true });
    } catch (x) {
      console.error(x);
      ralat.textContent = "Jawapan belum dapat dihantar. Semak sambungan internet anda, kemudian tekan Hantar sekali lagi. Jawapan anda masih ada di sini.";
      ralat.hidden = false;
    } finally {
      menghantar = false; medan.inert = false;
      butang.disabled = false; butang.textContent = "Hantar";
    }
  }

  $("lagi").addEventListener("click", () => papar(true));
  papar(false);
})();
