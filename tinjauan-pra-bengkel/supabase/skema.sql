-- Jadual jawapan Tinjauan Pra-Bengkel PRU-16
create table public.tinjauan (
  id uuid primary key,
  dihantar_pada timestamptz not null default now(),
  nama_penuh text not null check (btrim(nama_penuh) <> '' and char_length(nama_penuh) <= 150),
  negeri text not null check (negeri in ('Terengganu', 'Perak', 'Kelantan', 'Johor', 'Pahang', 'Melaka', 'Wilayah', 'Perlis', 'Kedah', 'Negeri Sembilan', 'Pulau Pinang', 'Selangor', 'Sabah', 'Sarawak')),
  jantina text not null check (jantina in ('Lelaki', 'Perempuan')),
  tahun_pengajian text not null check (tahun_pengajian in ('Tahun 1', 'Tahun 2', 'Tahun 3', 'Tahun 4', 'Tahun 5 dan ke atas', 'Sarjana atau Pascasiswazah')),
  bidang_pengajian text not null check (btrim(bidang_pengajian) <> '' and char_length(bidang_pengajian) <= 150),
  kawasan_dun text not null check (btrim(kawasan_dun) <> '' and char_length(kawasan_dun) <= 150),
  kawasan_parlimen text not null check (btrim(kawasan_parlimen) <> '' and char_length(kawasan_parlimen) <= 150),
  platform text[] not null check (cardinality(platform) between 1 and 8 and array_position(platform, null) is null and platform <@ array['TikTok', 'Instagram', 'Facebook', 'X', 'YouTube', 'Threads', 'Telegram', 'Lain-lain']),
  tempoh_harian text not null check (tempoh_harian in ('Kurang 1 jam', '1–2 jam', '3–4 jam', '5–6 jam', 'Lebih 6 jam')),
  aktiviti text[] not null check (cardinality(aktiviti) between 1 and 7 and array_position(aktiviti, null) is null and aktiviti <@ array['Melihat kandungan', 'Share atau repost', 'Menulis posting', 'Menghasilkan video', 'Menghasilkan grafik', 'Membuat Live', 'Mengurus akaun atau page']),
  kategori_isu text[] check (cardinality(kategori_isu) between 1 and 3 and array_position(kategori_isu, null) is null and kategori_isu <@ array['Politik dan perkembangan semasa tanah air', 'Isu umat Islam dan antarabangsa', 'Agama, dakwah dan pemikiran Islam', 'Pendidikan dan pengajian di Mesir', 'Kehidupan, kebajikan dan isu mahasiswa', 'Ekonomi dan kos sara hidup', 'Kerjaya dan masa depan graduan', 'Isu sosial dan kekeluargaan', 'Kontroversi, perdebatan dan kenyataan tokoh', 'Isu viral dan fenomena semasa', 'Motivasi, inspirasi dan kejayaan individu', 'Teknologi dan kecerdasan buatan (AI)']),
  pernah_hasil_content text not null check (pernah_hasil_content in ('Kerap', 'Kadang-kadang', 'Pernah beberapa kali', 'Belum pernah')),
  bentuk_content text[] not null check (cardinality(bentuk_content) between 1 and 8 and array_position(bentuk_content, null) is null and bentuk_content <@ array['Video pendek TikTok/Reels', 'Video panjang', 'Grafik atau infografik', 'Foto', 'Penulisan', 'Podcast atau audio', 'Live', 'Belum pernah menghasilkan content']),
  tahap_kemahiran smallint not null check (tahap_kemahiran between 1 and 5),
  kemahiran_sedia_ada text[] not null check (cardinality(kemahiran_sedia_ada) between 1 and 10 and array_position(kemahiran_sedia_ada, null) is null and kemahiran_sedia_ada <@ array['Rakaman video', 'Video editing', 'Canva & graphic design', 'Fotografi', 'Copywriting', 'Penulisan skrip', 'Bercakap depan kamera', 'Live streaming', 'Analitik media sosial', 'Belum mempunyai kemahiran khusus']),
  halangan text[] not null check (cardinality(halangan) between 1 and 9 and array_position(halangan, null) is null and halangan <@ array['Tidak tahu apa hendak dibuat', 'Tidak mahir editing', 'Malu depan kamera', 'Kekangan masa', 'Kekurangan peralatan', 'Takut komen dan kritikan', 'Kurang keyakinan', 'Tidak tahu cara membina audience', 'Tidak Berkaitan']),
  minat_content_creator smallint not null check (minat_content_creator between 1 and 5),
  peranan_diminati text[] not null check (cardinality(peranan_diminati) between 1 and 9 and array_position(peranan_diminati, null) is null and peranan_diminati <@ array['On-Camera Talent', 'Penulis skrip', 'Video Editor', 'Graphic Designer', 'Jurugambar/Videografer', 'Researcher & Fact Checker', 'Social Media Manager', 'Pengurus TikTok/Reels', 'Produksi di belakang tabir']),
  bidang_content text[] not null check (cardinality(bidang_content) between 1 and 11 and array_position(bidang_content, null) is null and bidang_content <@ array['Agama & dakwah', 'Mahasiswa & pendidikan', 'Ekonomi & kos sara hidup', 'Isu masyarakat', 'Antarabangsa & Palestin', 'Belia', 'Teknologi & AI', 'Sejarah', 'Dasar awam', 'Isu semasa', 'Lain-lain']),
  kemahiran_ingin_dipelajari text[] not null check (cardinality(kemahiran_ingin_dipelajari) = 3 and array_position(kemahiran_ingin_dipelajari, null) is null and kemahiran_ingin_dipelajari <@ array['Mencari idea content', 'Membina hook yang menarik', 'Menulis skrip', 'Bercakap depan kamera', 'Teknik rakaman menggunakan telefon', 'CapCut & video editing', 'Canva & grafik', 'TikTok & Reels', 'Storytelling', 'Fact checking', 'Penggunaan AI untuk menghasilkan content', 'Memahami algoritma media sosial']),
  kekerapan_mampu text not null check (kekerapan_mampu in ('Belum pasti', '1 content sebulan', '1 content seminggu', '2–3 content seminggu', '4–5 content seminggu', 'Hampir setiap hari')),
  bantuan_diperlukan text[] not null check (cardinality(bantuan_diperlukan) between 1 and 10 and array_position(bantuan_diperlukan, null) is null and bantuan_diperlukan <@ array['Senarai idea dan topik', 'Skrip', 'Bahan fakta dan data', 'Template grafik', 'Template video', 'Mentor atau pembimbing', 'Peralatan', 'Pasukan produksi', 'Latihan susulan', 'Komuniti content creator untuk saling membantu']),
  harapan text not null check (btrim(harapan) <> '' and char_length(harapan) <= 2000)
);

-- Orang awam (anon) hanya boleh MENGHANTAR jawapan.
-- Mereka tidak boleh membaca, mengubah atau memadam apa-apa jawapan.
alter table public.tinjauan enable row level security;
revoke all on public.tinjauan from anon, authenticated;
grant insert (id, nama_penuh, negeri, jantina, tahun_pengajian, bidang_pengajian, kawasan_dun, kawasan_parlimen, platform, tempoh_harian, aktiviti, kategori_isu, pernah_hasil_content, bentuk_content, tahap_kemahiran, kemahiran_sedia_ada, halangan, minat_content_creator, peranan_diminati, bidang_content, kemahiran_ingin_dipelajari, kekerapan_mampu, bantuan_diperlukan, harapan) on public.tinjauan to anon;
create policy "Orang awam boleh hantar jawapan" on public.tinjauan
  for insert to anon with check (true);

-- ===== Dashboard admin =====
-- Skema "peribadi" tidak boleh dicapai melalui API awam.
create extension if not exists pgcrypto with schema extensions;
create schema peribadi;
revoke all on schema peribadi from public, anon, authenticated;
create table peribadi.tetapan (kunci text primary key, nilai text not null);
alter table peribadi.tetapan enable row level security;

create function peribadi.kata_sah(p_kata text) returns boolean
language sql stable security definer set search_path = '' as $$
  select coalesce((
    select extensions.crypt(p_kata, nilai) = nilai
    from peribadi.tetapan where kunci = 'hash_kata_laluan_admin'
  ), false) and char_length(p_kata) <= 72
$$;
revoke all on function peribadi.kata_sah(text) from public;

-- Semua jawapan, terkini dahulu. Kata laluan salah: {"ok": false}
create function public.data_admin(p_kata text) returns json
language plpgsql stable security definer set search_path = '' as $$
begin
  if peribadi.kata_sah(p_kata) is not true then return json_build_object('ok', false); end if;
  return json_build_object('ok', true, 'data', coalesce(
    (select json_agg(t order by t.dihantar_pada desc) from public.tinjauan t), '[]'::json));
end $$;

create function public.padam_jawapan(p_kata text, p_id uuid) returns json
language plpgsql security definer set search_path = '' as $$
begin
  if peribadi.kata_sah(p_kata) is not true then return json_build_object('ok', false); end if;
  delete from public.tinjauan where id = p_id;
  return json_build_object('ok', true);
end $$;

revoke all on function public.data_admin(text), public.padam_jawapan(text, uuid) from public, authenticated;
grant execute on function public.data_admin(text), public.padam_jawapan(text, uuid) to anon;
