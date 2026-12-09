/**
 * Hisbah Buddies 2026 — penerima data sokongan ke Google Sheet.
 *
 * Cara pasang: lihat PANDUAN.md (Langkah 1–4).
 *
 *  - doGet          : paparkan halaman pelancaran (fail Index.html).
 *  - hantarSokongan : dipanggil oleh borang; tambah satu baris ke Sheet.
 *  - dapatkanData   : jumlah penyokong + beberapa nama terkini
 *                     (nama pertama + negeri sahaja; nombor telefon TIDAK didedahkan).
 */

const NAMA_TAB = 'Penyokong';
const TAJUK = ['Masa', 'Nama Penuh', 'No. Telefon', 'Organisasi / Persatuan', 'Negeri', 'Daerah', 'Persetujuan'];
const BILANGAN_TERKINI = 5;

function doGet() {
  const t = HtmlService.createTemplateFromFile('Index');
  t.urlApp = ScriptApp.getService().getUrl();
  return t.evaluate()
    .setTitle('Pelancaran Digital • Hisbah Buddies 2026')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, viewport-fit=cover');
}

function hantarSokongan(d) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    d = d || {};

    // Perangkap spam: medan tersembunyi ini mesti kosong.
    if (d.laman) return { ok: true, jumlah: jumlahPenyokong() };

    const nama = bersih(d.nama, 100);
    const telefon = normalTelefon(d.telefon);
    const organisasi = bersih(d.organisasi, 120);
    const negeri = bersih(d.negeri, 40);
    const daerah = bersih(d.daerah, 60);

    if (nama.length < 3) return { ok: false, ralat: 'Sila isi nama penuh.' };
    if (!/^\+?6?0\d{8,10}$/.test(telefon)) return { ok: false, ralat: 'Nombor telefon tidak sah.' };
    if (!negeri) return { ok: false, ralat: 'Sila pilih negeri.' };
    if (d.setuju !== true) return { ok: false, ralat: 'Sila tandakan persetujuan.' };

    const sheet = tab();

    // Elak rekod berganda: nombor telefon yang sama hanya dikira sekali.
    const n = sheet.getLastRow() - 1;
    if (n > 0) {
      const sedia = sheet.getRange(2, 3, n, 1).getDisplayValues().flat();
      if (sedia.indexOf(telefon) !== -1) {
        return { ok: true, berganda: true, jumlah: n };
      }
    }

    // Awalan ' supaya Sheet simpan nombor telefon sebagai teks (kekal angka 0 di depan).
    sheet.appendRow([new Date(), nama, "'" + telefon, organisasi || '-', negeri, daerah || '-', 'Ya']);
    return { ok: true, jumlah: n + 1 };
  } catch (err) {
    return { ok: false, ralat: 'Ralat pelayan. Sila cuba lagi.' };
  } finally {
    lock.releaseLock();
  }
}

function dapatkanData() {
  const sheet = tab();
  const n = sheet.getLastRow() - 1;
  let terkini = [];
  if (n > 0) {
    const mula = Math.max(2, sheet.getLastRow() - BILANGAN_TERKINI + 1);
    const baris = sheet.getRange(mula, 1, sheet.getLastRow() - mula + 1, 5).getValues();
    terkini = baris.reverse().map(function (r) {
      return {
        nama: String(r[1]).trim().split(/\s+/)[0], // nama pertama sahaja
        negeri: r[4],
        masa: r[0] instanceof Date ? r[0].toISOString() : null
      };
    });
  }
  return { ok: true, jumlah: Math.max(n, 0), terkini: terkini };
}

/* ---------- pembantu ---------- */

function tab() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(NAMA_TAB);
  if (!sheet) {
    sheet = ss.insertSheet(NAMA_TAB);
    sheet.appendRow(TAJUK);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, TAJUK.length).setFontWeight('bold');
  }
  return sheet;
}

function jumlahPenyokong() {
  return Math.max(tab().getLastRow() - 1, 0);
}

function bersih(v, maks) {
  // Buang aksara yang boleh dibaca sebagai formula dalam Sheet (= + - @).
  return String(v == null ? '' : v).replace(/\s+/g, ' ').trim().replace(/^[=+\-@]+/, '').slice(0, maks);
}

function normalTelefon(v) {
  // Seragamkan ke format tempatan: +60123456789 / 60123456789 -> 0123456789
  return String(v == null ? '' : v).replace(/[\s\-()]/g, '').replace(/^\+?6(?=0)/, '');
}

/** Jalankan sekali dari editor (butang Run) untuk cipta tab & tajuk lajur. */
function sediakan() {
  tab();
}
