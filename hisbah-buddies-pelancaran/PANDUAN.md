# Panduan: Sambung halaman pelancaran ke Google Sheet

Masa diperlukan: lebih kurang 5 minit. Hanya perlu dibuat **sekali**.

## Langkah 1 — Cipta Google Sheet

1. Buka <https://sheets.new> dengan akaun Google penganjur.
2. Namakan fail, contohnya **Hisbah Buddies 2026 — Penyokong**.

## Langkah 2 — Tampal skrip

1. Dalam Sheet tadi, pilih menu **Extensions → Apps Script**.
2. Padam semua kod sedia ada dalam `Code.gs`.
3. Salin **semua** isi fail `apps-script/Code.gs` dan tampal di situ.
4. Tekan ikon **Save** (💾).
5. Pilih fungsi `sediakan` di bar atas, kemudian tekan **Run**.
   - Google akan minta kebenaran: pilih akaun anda → **Advanced** → **Go to … (unsafe)** → **Allow**.
     (Amaran ini biasa untuk skrip milik sendiri.)
   - Kembali ke Sheet: tab baru **Penyokong** dengan tajuk lajur kini wujud.

## Langkah 3 — Terbitkan sebagai Web App

1. Dalam Apps Script, tekan **Deploy → New deployment**.
2. Klik ikon ⚙️ sebelah "Select type" → pilih **Web app**.
3. Tetapkan:
   - **Execute as:** *Me*
   - **Who has access:** *Anyone*
4. Tekan **Deploy**, kemudian **salin URL Web app** (berakhir dengan `/exec`).

## Langkah 4 — Masukkan URL ke halaman web

Hantar URL `/exec` itu kepada Claude, **atau** buka `index.html` dan tampal di baris ini:

```js
const SCRIPT_URL = 'https://script.google.com/macros/s/XXXX/exec';
```

Setelah URL ditetapkan, jalur oren "MOD DEMO" akan hilang dan setiap sokongan masuk terus ke Sheet.

---

## Apa yang direkod dalam Sheet

| Masa | Nama Penuh | No. Telefon | Organisasi / Persatuan | Negeri | Daerah | Persetujuan |
|------|------------|-------------|------------------------|--------|--------|-------------|

- Nombor telefon yang sama hanya direkod **sekali** (elak pendaftaran berganda).
- Kaunter "Jumlah Penyokong" dan "Penyokong Terkini" dibaca terus dari Sheet.
  Halaman awam hanya memaparkan **nama pertama dan negeri**. Nombor telefon dan organisasi tidak didedahkan.

## Jika skrip diubah kemudian

Selepas mengubah `Code.gs`, pilih **Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy**.
URL kekal sama, jadi tidak perlu tukar apa-apa di halaman web.

## Privasi

Sheet ini mengandungi data peribadi (nama dan nombor telefon). Kongsi fail Sheet hanya dengan AJK yang perlu,
dan jangan tetapkan perkongsian "Anyone with the link".
