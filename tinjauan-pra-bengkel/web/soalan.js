// Semua soalan borang. "id" sepadan dengan nama lajur dalam jadual Supabase.
// Jika pilihan jawapan diubah di sini, ubah juga semakan dalam supabase/skema.sql.
// gambar: fail dalam /gambar, ikut turutan pilihan. condong: perkataan tajuk dalam huruf serif.
// tepat: mesti pilih tepat sebanyak ini. maks: boleh pilih sehingga sebanyak ini.
// jenis: teks | perenggan | satu | banyak | skala
window.SEKSYEN = [
  {
    tajuk: "Maklumat Peserta", condong: "Peserta", ringkas: "Peserta",
    soalan: [
      { id: "nama_penuh", jenis: "teks", teks: "Nama Penuh", auto: "name", max: 150 },
      { id: "negeri", jenis: "satu", teks: "Negeri", pilihan: ["Terengganu", "Perak", "Kelantan", "Johor", "Pahang", "Melaka", "Wilayah", "Perlis", "Kedah", "Negeri Sembilan", "Pulau Pinang", "Selangor", "Sabah", "Sarawak"] },
      { id: "jantina", jenis: "satu", teks: "Jantina", pilihan: ["Lelaki", "Perempuan"] },
      { id: "tahun_pengajian", jenis: "satu", teks: "Tahun Pengajian", pilihan: ["Tahun 1", "Tahun 2", "Tahun 3", "Tahun 4", "Tahun 5 dan ke atas", "Sarjana atau Pascasiswazah"] },
      { id: "bidang_pengajian", jenis: "teks", teks: "Bidang Pengajian", nota: "Contoh: Syariah, Usuluddin, Bahasa Arab, Perubatan dan sebagainya.", max: 150 },
      { id: "kawasan_dun", jenis: "teks", teks: "Kawasan DUN di Malaysia", nota: "Contoh: Anak Bukit", max: 150 },
      { id: "kawasan_parlimen", jenis: "teks", teks: "Kawasan Parlimen di Malaysia", nota: "Contoh: Alor Setar", max: 150 }
    ]
  },
  {
    tajuk: "Penggunaan & Kemahiran Media Sosial", condong: "Media Sosial", ringkas: "Media Sosial",
    soalan: [
      { id: "platform", jenis: "banyak", teks: "Platform media sosial manakah yang paling kerap anda gunakan?", pilihan: ["TikTok", "Instagram", "Facebook", "X", "YouTube", "Threads", "Telegram", "Lain-lain"] },
      { id: "tempoh_harian", jenis: "satu", teks: "Secara purata, berapa lama anda menggunakan media sosial setiap hari?", pilihan: ["Kurang 1 jam", "1–2 jam", "3–4 jam", "5–6 jam", "Lebih 6 jam"] },
      { id: "aktiviti", jenis: "banyak", teks: "Apakah aktiviti yang biasa anda lakukan di media sosial?", pilihan: ["Melihat kandungan", "Share atau repost", "Menulis posting", "Menghasilkan video", "Menghasilkan grafik", "Membuat Live", "Mengurus akaun atau page"] },
      { id: "kategori_isu", jenis: "banyak", maks: 3, gambar: "kl merpati masjid buku belia ekonomi suntingan orang mikrofon telefon pentas cip".split(" "), teks: "Apakah kategori isu atau kandungan yang paling menarik perhatian anda di media sosial?", pilihan: ["Politik dan perkembangan semasa tanah air", "Isu umat Islam dan antarabangsa", "Agama, dakwah dan pemikiran Islam", "Pendidikan dan pengajian di Mesir", "Kehidupan, kebajikan dan isu mahasiswa", "Ekonomi dan kos sara hidup", "Kerjaya dan masa depan graduan", "Isu sosial dan kekeluargaan", "Kontroversi, perdebatan dan kenyataan tokoh", "Isu viral dan fenomena semasa", "Motivasi, inspirasi dan kejayaan individu", "Teknologi dan kecerdasan buatan (AI)"] },
      { id: "pernah_hasil_content", jenis: "satu", teks: "Pernahkah anda menghasilkan content sendiri untuk tontonan umum?", pilihan: ["Kerap", "Kadang-kadang", "Pernah beberapa kali", "Belum pernah"] },
      { id: "bentuk_content", jenis: "banyak", gambar: "tripod kamera warna lensa buku mikrofon pentas kerusi".split(" "), teks: "Apakah bentuk content yang paling anda selesa hasilkan?", pilihan: ["Video pendek TikTok/Reels", "Video panjang", "Grafik atau infografik", "Foto", "Penulisan", "Podcast atau audio", "Live", "Belum pernah menghasilkan content"] },
      { id: "tahap_kemahiran", jenis: "skala", teks: "Bagaimanakah anda menilai tahap kemahiran anda menghasilkan content media sosial sekarang?", hujung: ["Sangat asas", "Sangat mahir"] },
      { id: "kemahiran_sedia_ada", jenis: "banyak", teks: "Apakah kemahiran media sosial yang telah anda miliki?", pilihan: ["Rakaman video", "Video editing", "Canva & graphic design", "Fotografi", "Copywriting", "Penulisan skrip", "Bercakap depan kamera", "Live streaming", "Analitik media sosial", "Belum mempunyai kemahiran khusus"] },
      { id: "halangan", jenis: "banyak", teks: "Apakah halangan terbesar yang menyebabkan anda kurang menghasilkan content?", pilihan: ["Tidak tahu apa hendak dibuat", "Tidak mahir editing", "Malu depan kamera", "Kekangan masa", "Kekurangan peralatan", "Takut komen dan kritikan", "Kurang keyakinan", "Tidak tahu cara membina audience", "Tidak Berkaitan"] }
    ]
  },
  {
    tajuk: "Minat & Keperluan Latihan", condong: "Latihan", ringkas: "Latihan",
    soalan: [
      { id: "minat_content_creator", jenis: "skala", teks: "Jika diberikan latihan dan bimbingan, sejauh mana anda berminat menjadi content creator berkaitan isu masyarakat dan penerangan organisasi?", hujung: ["Tidak berminat", "Sangat berminat"] },
      { id: "peranan_diminati", jenis: "banyak", gambar: "lampu buku suntingan tablet jurugambar akhbar telefon tripod pengarah".split(" "), teks: "Jika menyertai sebuah pasukan media, apakah peranan yang paling anda minati?", pilihan: ["On-Camera Talent", "Penulis skrip", "Video Editor", "Graphic Designer", "Jurugambar/Videografer", "Researcher & Fact Checker", "Social Media Manager", "Pengurus TikTok/Reels", "Produksi di belakang tabir"] },
      { id: "bidang_content", jenis: "banyak", gambar: "masjid buku ekonomi orang merpati belia cip sejarah undang akhbar bokeh".split(" "), teks: "Bidang content apakah yang paling anda minati?", pilihan: ["Agama & dakwah", "Mahasiswa & pendidikan", "Ekonomi & kos sara hidup", "Isu masyarakat", "Antarabangsa & Palestin", "Belia", "Teknologi & AI", "Sejarah", "Dasar awam", "Isu semasa", "Lain-lain"] },
      { id: "kemahiran_ingin_dipelajari", jenis: "banyak", tepat: 3, teks: "Apakah TIGA kemahiran yang paling anda mahu pelajari dalam bengkel ini?", pilihan: ["Mencari idea content", "Membina hook yang menarik", "Menulis skrip", "Bercakap depan kamera", "Teknik rakaman menggunakan telefon", "CapCut & video editing", "Canva & grafik", "TikTok & Reels", "Storytelling", "Fact checking", "Penggunaan AI untuk menghasilkan content", "Memahami algoritma media sosial"] },
      { id: "kekerapan_mampu", jenis: "satu", teks: "Selepas menerima latihan, secara realistik berapa kerap anda mampu menghasilkan content?", pilihan: ["Belum pasti", "1 content sebulan", "1 content seminggu", "2–3 content seminggu", "4–5 content seminggu", "Hampir setiap hari"] },
      { id: "bantuan_diperlukan", jenis: "banyak", teks: "Apakah bantuan yang paling anda perlukan untuk menghasilkan content secara konsisten?", pilihan: ["Senarai idea dan topik", "Skrip", "Bahan fakta dan data", "Template grafik", "Template video", "Mentor atau pembimbing", "Peralatan", "Pasukan produksi", "Latihan susulan", "Komuniti content creator untuk saling membantu"] },
      { id: "harapan", jenis: "perenggan", teks: "Selepas selesai bengkel ini, apakah SATU perkara yang anda paling ingin mampu lakukan dalam dunia media sosial?", max: 2000 }
    ]
  }
];
