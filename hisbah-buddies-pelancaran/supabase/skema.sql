-- Hisbah Buddies 2026 — skema Supabase (projek: hisbah-buddies-2026, ref ltjutdgldvbxjaellaqn)
-- Fail ini rekod rujukan. Ia SUDAH dijalankan; tidak perlu dijalankan semula.
-- Kata laluan dashboard TIDAK disimpan di sini. Untuk menukarnya, lihat PANDUAN.md.

create table public.penyokong (
  id bigint generated always as identity primary key,
  masa timestamptz not null default now(),
  nama text not null check (char_length(nama) between 3 and 100),
  telefon text not null unique check (telefon ~ '^0[0-9]{8,10}$'),
  organisasi text check (char_length(organisasi) <= 120),
  negeri text not null check (char_length(negeri) between 1 and 40),
  daerah text check (char_length(daerah) <= 60),
  setuju boolean not null check (setuju)
);
alter table public.penyokong enable row level security;
revoke all on public.penyokong from anon, authenticated;   -- tiada akses terus dari pelayar

-- hantar_sokongan(p_nama, p_telefon, p_organisasi, p_negeri, p_daerah, p_setuju) -> json
--   Sahkan input, seragamkan nombor telefon (+6012.. -> 012..), abaikan nombor berganda.
-- dapatkan_data() -> json
--   Jumlah penyokong + 5 terkini (nama pertama & negeri sahaja).
-- data_admin(p_kata) -> json            (dashboard, perlu kata laluan)
-- padam_penyokong(p_kata, p_id) -> json (dashboard, perlu kata laluan)
--
-- Kata laluan disimpan sebagai hash bcrypt dalam peribadi.tetapan
-- (skema "peribadi" tidak boleh dicapai dari API awam).
-- Kod penuh fungsi boleh dilihat di Supabase: Database -> Functions.
