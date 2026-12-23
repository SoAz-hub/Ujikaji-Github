(() => {
  const $ = (id) => document.getElementById(id);
  const KUNCI = "tinjauan-admin", ZON = "Asia/Kuala_Lumpur";
  const SOALAN = SEKSYEN.flatMap((x) => x.soalan);
  const TAPIS = ["negeri", "jantina", "tahun_pengajian"];
  const BERTURUT = ["tahun_pengajian", "tempoh_harian", "pernah_hasil_content", "kekerapan_mampu"];
  const masa = new Intl.DateTimeFormat("ms-MY", { timeZone: ZON, day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });
  const hari = new Intl.DateTimeFormat("en-CA", { timeZone: ZON, year: "numeric", month: "2-digit", day: "2-digit" });
  let kata = "", data = [], had = 100, dibuka = null;

  function el(tag, kelas, ...anak) {
    const e = document.createElement(tag);
    if (kelas) e.className = kelas;
    e.append(...anak);
    return e;
  }
  async function rpc(fungsi, isi) {
    const r = await fetch(`${TETAPAN.url}/rest/v1/rpc/${fungsi}`, {
      method: "POST", headers: { apikey: TETAPAN.kunci, "Content-Type": "application/json" }, body: JSON.stringify(isi)
    });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return r.json();
  }

  /* ---------- Log masuk ---------- */
  function paparMasuk(mesej) {
    kata = ""; data = [];
    try { sessionStorage.removeItem(KUNCI); } catch {}
    $("p-carta").replaceChildren(); $("badan").replaceChildren();
    $("papan").hidden = $("alat").hidden = true; $("masuk").hidden = false;
    $("ralat-masuk").textContent = mesej || ""; $("ralat-masuk").hidden = !mesej;
    $("kata").value = ""; $("kata").focus();
  }
  async function muat(k) {
    const r = await rpc("data_admin", { p_kata: k });
    if (!r.ok) return false;
    kata = k; data = r.data;
    try { sessionStorage.setItem(KUNCI, k); } catch {}
    $("masuk").hidden = true; $("papan").hidden = $("alat").hidden = false; $("ralat-papan").hidden = true;
    lukis();
    return true;
  }
  const GAGAL = "Data tidak dapat dimuatkan. Semak sambungan internet dan cuba lagi.";
  $("borang-masuk").addEventListener("submit", async (e) => {
    e.preventDefault();
    const b = e.submitter || e.target.querySelector("button");
    b.disabled = true; $("ralat-masuk").hidden = true;
    let mesej = "";
    try { if (!await muat($("kata").value)) mesej = "Kata laluan salah."; } catch { mesej = GAGAL; }
    b.disabled = false; $("kata").value = mesej === GAGAL ? $("kata").value : "";
    if (mesej) { $("ralat-masuk").textContent = mesej; $("ralat-masuk").hidden = false; $("kata").focus(); }
  });
  $("keluar").addEventListener("click", () => paparMasuk());
  $("muat").addEventListener("click", async () => {
    $("muat").disabled = true;
    try { if (!await muat(kata)) paparMasuk("Kata laluan telah ditukar. Sila log masuk semula."); }
    catch { $("ralat-papan").textContent = GAGAL; $("ralat-papan").hidden = false; }
    $("muat").disabled = false;
  });

  /* ---------- Tapisan ---------- */
  for (const id of TAPIS) {
    const s = $(`t-${id}`);
    s.append(new Option("Semua", ""), ...SOALAN.find((x) => x.id === id).pilihan.map((p) => new Option(p, p)));
    s.addEventListener("change", () => { had = 100; lukis(); });
  }
  $("cari").addEventListener("input", () => { had = 100; lukis(); });
  $("kosongkan").addEventListener("click", () => {
    TAPIS.forEach((id) => { $(`t-${id}`).value = ""; }); $("cari").value = ""; had = 100; lukis(); $("cari").focus();
  });
  function ditapis() {
    const q = $("cari").value.trim().toLowerCase();
    return data.filter((r) => TAPIS.every((id) => !$(`t-${id}`).value || r[id] === $(`t-${id}`).value) &&
      (!q || [r.nama_penuh, r.bidang_pengajian, r.kawasan_dun, r.kawasan_parlimen].some((v) => v.toLowerCase().includes(q))));
  }

  /* ---------- Carta ---------- */
  function kira(s, senarai) {
    const m = new Map((s.pilihan || (s.jenis === "skala" ? [1, 2, 3, 4, 5] : [])).map((p) => [p, { nama: String(p), n: 0 }]));
    for (const r of senarai) for (const v of [].concat(r[s.id] ?? [])) {
      const k = s.jenis === "teks" ? v.trim().replace(/\s+/g, " ").toLowerCase() : v;
      if (!m.has(k)) m.set(k, { nama: v.trim(), n: 0 });
      m.get(k).n++;
    }
    const h = [...m.values()];
    if (s.jenis === "skala") { h[0].nama = `1 (${s.hujung[0]})`; h[4].nama = `5 (${s.hujung[1]})`; }
    return s.jenis === "skala" || BERTURUT.includes(s.id) ? h : h.sort((a, b) => b.n - a.n);
  }
  function carta(s, no, senarai) {
    const kotak = el("section", "carta", el("h3", "", `${no}. ${s.teks}`));
    if (s.jenis === "perenggan") {
      kotak.classList.add("lebar-penuh");
      const ul = el("ul", "petikan", ...senarai.map((r) => el("li", "", el("b", "", r.nama_penuh), r[s.id])));
      ul.tabIndex = 0; kotak.append(ul);
      return kotak;
    }
    let h = kira(s, senarai);
    const nota = s.jenis === "banyak" ? "Seorang boleh pilih lebih daripada satu, jadi jumlah peratus boleh melebihi 100%."
      : s.jenis === "teks" && h.length > 10 ? `10 teratas daripada ${h.length} jawapan berlainan.` : "";
    if (s.jenis === "teks") h = h.slice(0, 10);
    if (nota) kotak.append(el("p", "nota", nota));
    kotak.append(el("ul", "", ...h.map(({ nama, n }) => {
      const p = senarai.length ? n / senarai.length * 100 : 0;
      const isi = el("div", "isi"); isi.style.width = `${p}%`;
      return el("li", "", el("span", "", nama), el("span", "kira", `${n} `, el("span", "", `${Math.round(p)}%`)), el("div", "alur", isi));
    })));
    return kotak;
  }
  const purata = (senarai, id) => senarai.length
    ? (senarai.reduce((n, r) => n + r[id], 0) / senarai.length).toFixed(1) : "–";

  function lukis() {
    const senarai = ditapis(), hariIni = hari.format(new Date());
    $("kosongkan").hidden = !$("cari").value && TAPIS.every((id) => !$(`t-${id}`).value);
    $("a-jumlah").textContent = senarai.length;
    $("a-hari").textContent = senarai.filter((r) => hari.format(new Date(r.dihantar_pada)) === hariIni).length;
    $("a-mahir").replaceChildren(purata(senarai, "tahap_kemahiran"), el("small", "", " / 5"));
    $("a-minat").replaceChildren(purata(senarai, "minat_content_creator"), el("small", "", " / 5"));

    const kosong = data.length ? "Tiada jawapan sepadan dengan tapisan ini." : "Belum ada jawapan. Jawapan akan muncul di sini selepas peserta menghantar borang.";
    let no = 0;
    $("p-carta").replaceChildren(...(senarai.length ? SEKSYEN.flatMap((x) => {
      const isi = x.soalan.map((s) => [s, ++no]).filter(([s]) => s.id !== "nama_penuh");
      return [el("h2", "", x.tajuk.split(x.condong)[0], el("em", "", x.condong)), el("div", "grid", ...isi.map(([s, n]) => carta(s, n, senarai)))];
    }) : [el("p", "kosong", kosong)]));

    $("kiraan").textContent = senarai.length === data.length ? `${data.length} peserta` : `${senarai.length} daripada ${data.length} peserta`;
    $("csv").disabled = !senarai.length;
    $("badan").replaceChildren(...senarai.slice(0, had).map((r) => {
      const b = el("button", "", r.nama_penuh); b.type = "button";
      b.addEventListener("click", () => buka(r));
      return el("tr", "", el("td", "", b), ...["negeri", "tahun_pengajian", "bidang_pengajian", "kawasan_dun", "kawasan_parlimen"].map((k) => el("td", "", r[k])),
        el("td", "masa", masa.format(new Date(r.dihantar_pada))));
    }));
    if (!senarai.length) { const td = el("td", "", kosong); td.colSpan = 7; $("badan").append(el("tr", "", td)); }
    $("lagi").hidden = senarai.length <= had;
  }
  $("lagi").addEventListener("click", () => { had += 100; lukis(); });

  /* ---------- Tab ---------- */
  const TAB = ["carta", "peserta"];
  function tukarTab(nama, fokus) {
    for (const t of TAB) {
      const aktif = t === nama;
      $(`tab-${t}`).setAttribute("aria-selected", aktif); $(`tab-${t}`).tabIndex = aktif ? 0 : -1;
      $(`p-${t}`).hidden = !aktif;
      if (aktif && fokus) $(`tab-${t}`).focus();
    }
  }
  TAB.forEach((t, i) => {
    $(`tab-${t}`).addEventListener("click", () => tukarTab(t));
    $(`tab-${t}`).addEventListener("keydown", (e) => { if (["ArrowLeft", "ArrowRight"].includes(e.key)) tukarTab(TAB[1 - i], true); });
  });

  /* ---------- Butiran seorang peserta ---------- */
  function buka(r) {
    dibuka = r; let no = 0;
    $("b-nama").textContent = r.nama_penuh;
    $("b-masa").textContent = `Dihantar ${masa.format(new Date(r.dihantar_pada))}`;
    $("b-isi").replaceChildren(...SEKSYEN.flatMap((x) => [el("h3", "", x.tajuk), el("dl", "", ...x.soalan.flatMap((s) =>
      [el("dt", "", `${++no}. ${s.teks}`), el("dd", "", [].concat(r[s.id] ?? []).join(", ") + (r[s.id] == null ? "–" : "") + (s.jenis === "skala" ? " / 5" : ""))]))]));
    $("b-sah").hidden = $("b-ralat").hidden = true; $("b-padam").hidden = false;
    $("butiran").showModal(); $("butiran").scrollTop = 0;
  }
  $("b-tutup").addEventListener("click", () => $("butiran").close());
  $("butiran").addEventListener("click", (e) => { if (e.target === $("butiran")) $("butiran").close(); });
  $("b-padam").addEventListener("click", () => { $("b-padam").hidden = true; $("b-sah").hidden = false; $("b-batal").focus(); });
  $("b-batal").addEventListener("click", () => { $("b-sah").hidden = true; $("b-padam").hidden = false; });
  $("b-ya").addEventListener("click", async () => {
    const id = dibuka.id; $("b-ya").disabled = true;
    try {
      if (!(await rpc("padam_jawapan", { p_kata: kata, p_id: id })).ok) throw new Error("kata laluan");
      data = data.filter((r) => r.id !== id); $("butiran").close(); lukis();
    } catch { $("b-ralat").textContent = "Jawapan tidak dapat dipadam. Cuba lagi."; $("b-ralat").hidden = false; }
    $("b-ya").disabled = false;
  });

  /* ---------- CSV ---------- */
  $("csv").addEventListener("click", () => {
    // Awalan ' menghalang Excel daripada menjalankan teks peserta sebagai formula.
    const q = (v) => { let s = String(v); if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`; return `"${s.replace(/"/g, '""')}"`; };
    const baris = [["Dihantar", ...SOALAN.map((s) => s.teks)], ...ditapis().reverse().map((r) =>
      [masa.format(new Date(r.dihantar_pada)), ...SOALAN.map((s) => [].concat(r[s.id] ?? []).join("; "))])];
    const a = el("a"); a.href = URL.createObjectURL(new Blob(["\ufeff" + baris.map((b) => b.map(q).join(",")).join("\r\n")], { type: "text/csv;charset=utf-8" }));
    a.download = `tinjauan-pra-bengkel-${hari.format(new Date())}.csv`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });

  let lama = null; try { lama = sessionStorage.getItem(KUNCI); } catch {}
  if (lama) muat(lama).then((ok) => ok || paparMasuk(), () => paparMasuk(GAGAL)); else paparMasuk();
})();
