# Panduan: Pasang halaman pelancaran Hisbah Buddies dalam Google Sheet

Semuanya berjalan dalam Google: Sheet menyimpan data, Apps Script memaparkan halaman web.
Tiada hosting lain diperlukan. Masa: lebih kurang 5 minit, dibuat **sekali** sahaja.

## Langkah 1: Cipta Google Sheet

1. Buka <https://sheets.new> dengan akaun Google penganjur.
2. Namakan fail, contohnya **Hisbah Buddies 2026 - Penyokong**.

## Langkah 2: Tampal dua fail skrip

1. Dalam Sheet tadi, pilih menu **Extensions → Apps Script**.
2. **Code.gs**: padam semua kod sedia ada, kemudian tampal **semua** isi fail `apps-script/Code.gs`.
3. **Index.html**: tekan **+** (sebelah "Files") → **HTML** → namakan `Index` (tanpa `.html`, huruf besar "I").
   Padam isi asal, kemudian tampal **semua** isi fail `apps-script/Index.html`.
4. Tekan **Save** (💾).
5. Pilih fungsi `sediakan` di bar atas, kemudian tekan **Run**.
   - Google akan minta kebenaran: pilih akaun anda → **Advanced** → **Go to … (unsafe)** → **Allow**.
     Amaran ini biasa untuk skrip milik sendiri.
   - Kembali ke Sheet: tab baru **Penyokong** dengan tajuk lajur kini wujud.

## Langkah 3: Terbitkan halaman

1. Tekan **Deploy → New deployment**.
2. Klik ikon ⚙️ sebelah "Select type" → pilih **Web app**.
3. Tetapkan:
   - **Execute as:** *Me*
   - **Who has access:** *Anyone*
4. Tekan **Deploy** dan salin **URL Web app** (berakhir dengan `/exec`).

URL `/exec` itulah pautan halaman pelancaran. Buka di telefon untuk cuba, kemudian jana kod QR daripadanya.

> Uji dengan satu sokongan, kemudian padam baris itu dalam tab **Penyokong** sebelum majlis.

---

## Apa yang direkod dalam Sheet

| Masa | Nama Penuh | No. Telefon | Organisasi / Persatuan | Negeri | Daerah | Persetujuan |
|------|------------|-------------|------------------------|--------|--------|-------------|

- Nombor telefon yang sama hanya direkod **sekali** (`012…` dan `+6012…` dikira sama).
- Kaunter "Jumlah Penyokong" dan "Penyokong Terkini" dibaca terus dari Sheet.
  Halaman hanya memaparkan **nama pertama dan negeri**. Nombor telefon dan organisasi tidak didedahkan.

## Jika skrip diubah kemudian

Selepas mengubah `Code.gs` atau `Index.html`, pilih **Deploy → Manage deployments → ✏️ Edit →
Version: New version → Deploy**. URL `/exec` kekal sama, jadi kod QR tidak perlu ditukar.
(Jika guna "New deployment" sekali lagi, URL baru akan terhasil.)

## Perkara biasa yang perlu tahu

- Google memaparkan jalur kecil di atas halaman: *"This application was created by a Google Apps Script user"*.
  Ini ciri Google untuk akaun Gmail biasa dan tidak boleh dibuang.
- Halaman mengambil 1–3 saat untuk dibuka kali pertama.
- Jika ramai orang mengimbas serentak (contohnya ratusan sekali gus di majlis), Google mungkin lambat sedikit.
  Jika sesuatu sokongan gagal, borang akan minta peserta cuba lagi. Data yang sudah masuk tidak hilang.

## Privasi

Sheet ini mengandungi data peribadi (nama dan nombor telefon). Kongsi fail Sheet hanya dengan AJK yang perlu,
dan jangan tetapkan perkongsian "Anyone with the link" pada Sheet. Tetapan "Anyone" dalam Langkah 3 hanya
membenarkan orang membuka halaman web, bukan membaca Sheet.
