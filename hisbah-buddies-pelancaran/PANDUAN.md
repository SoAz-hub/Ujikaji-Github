# Hisbah Buddies 2026: Halaman Pelancaran & Dashboard

| | Pautan |
|---|---|
| **Halaman pelancaran** (untuk peserta / kod QR) | <https://hisbah-buddies.vercel.app> (alamat lama hisbah-buddies-2026.vercel.app masih berfungsi) |
| **Dashboard AJK** (perlu kata laluan) | <https://hisbah-buddies.vercel.app/dashboard> |

- **Hos:** Vercel, projek `hisbah-buddies-2026` (pasukan *so-az*).
- **Pangkalan data:** Supabase, projek `hisbah-buddies-2026` (organisasi *JLB Admin*, rantau Singapura).

## Fail

- `web/index.html`: halaman pelancaran: gimik 3-2-1 dengan bunyi & mercun, muzik piano latar,
  senarai 12 aktiviti, borang sokongan (Nama, Persatuan/BKAN, Negeri, Daerah).
- `web/dashboard/index.html`: dashboard: jumlah, harian, mengikut negeri & organisasi,
  senarai penuh dengan carian, padam rekod, muat turun CSV (dibuka dalam Excel).
- `web/logo-kempen.webp`, `web/og.jpg`: logo kempen dan gambar pratonton bila pautan dikongsi.
- `supabase/skema.sql`: rujukan struktur pangkalan data.
- `qr/`: kod QR & poster A4 yang menghala terus ke halaman pelancaran.

## Privasi

Senarai penuh hanya boleh dilihat melalui dashboard (kata laluan). Halaman awam hanya memaparkan
nama pertama dan negeri. Jadual dalam Supabase tidak boleh dibaca terus dari internet.

## Tukar kata laluan dashboard

Di Supabase → **SQL Editor**, jalankan (ganti `KATA-LALUAN-BARU`):

```sql
update peribadi.tetapan
set nilai = extensions.crypt('KATA-LALUAN-BARU', extensions.gen_salt('bf', 10))
where kunci = 'hash_kata_laluan_admin';
```

## Lagu latar sendiri

Dalam `web/index.html`, cari `const LAGU_URL = '';` dan letak pautan terus ke fail MP3.
Jika kosong, halaman memainkan muzik piano santai yang dijana sendiri.

## Mod demo

Tambah `?demo` pada pautan (cth. `https://hisbah-buddies.vercel.app/?demo`) untuk mencuba
tanpa menyimpan data.
