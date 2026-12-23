# Tinjauan Pra-Bengkel PRU-16

Borang tinjauan awam (tanpa log masuk) dan dashboard admin.

- `web/`: laman yang dihoskan di Vercel (Root Directory projek: `tinjauan-pra-bengkel/web`, tiada langkah build).
  - `/`: borang untuk peserta
  - `/dashboard`: carta, senarai peserta, muat turun CSV dan padam jawapan (perlu kata laluan)
  - `soalan.js`: semua soalan dan pilihan jawapan
- `supabase/skema.sql`: struktur pangkalan data (projek Supabase `tinjauan-pra-bengkel`). Sudah dijalankan.

Orang awam hanya boleh menghantar jawapan. Membaca dan memadam hanya boleh dibuat dengan kata laluan admin.

## Tukar kata laluan dashboard

Di Supabase → **SQL Editor**, jalankan (ganti `KATA-LALUAN-BARU`; gunakan kata laluan panjang dan rawak):

```sql
update peribadi.tetapan
set nilai = extensions.crypt('KATA-LALUAN-BARU', extensions.gen_salt('bf', 10))
where kunci = 'hash_kata_laluan_admin';
```

## Ubah soalan

Pilihan jawapan disemak di dua tempat: `web/soalan.js` dan jadual Supabase. Ubah kedua-duanya, jika tidak jawapan baharu akan ditolak.

## Gambar

Foto dalam `web/gambar/` ialah potongan kecil foto percuma Adobe Stock, untuk kegunaan laman ini. Jangan edarkan fail gambar secara berasingan. Gambar bagi setiap pilihan jawapan ditetapkan dalam `web/soalan.js` (`gambar`).
