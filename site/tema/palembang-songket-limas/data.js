// Data undangan tema "Songket Limas" (adat Palembang), kerangka v2 (docs/kerangka-undangan.md).
// Untuk klien: salin folder ini ke site/u/<nama-pasangan>/, lalu ubah isi file ini.
// Gambar hero, mempelai, dan kisah adalah ilustrasi. Ganti dengan foto klien yang berbusana adat sesuai tema.
// Galeri sengaja tidak diisi. Setelah ada foto, tambahkan misalnya: galeri: ["foto/g1.jpg", "foto/g2.jpg"],
window.UNDANGAN = {
  id: "demo-palembang-songket-limas",
  kerangka: true,
  agama: "islam",
  zonaWaktu: "WIB",
  label: "Undangan Pernikahan",
  judul: "Undangan Pernikahan Rani & Arif",
  hashtag: "#RaniArifSetepakSirih",

  tampilan: { gelap: ["salam", "mempelai", "countdown", "konfirmasi", "hadiah", "penutup"] },
  gayaFoto: { hero: "persegi", heroMuncul: "tirai", profil: "oval", profilMuncul: "zoom", kisah: "lingkaran", kisahMuncul: "zoom", garis: "tipis" },
  foto: { utama: "aset/hero.svg" },

  pasangan: {
    urutan: "wanita-dulu",
    wanita: { panggilan: "Rani", nama: "Nyayu Rani Amelia, S.Farm.", ortu: "Putri kedua dari Bapak Kiagus H. Zainal Abidin & Ibu Hj. Masayu Halimah", peran: "Pengantin Betino", foto: "aset/wanita.svg", instagram: "raniamelia" },
    pria: { panggilan: "Arif", nama: "Kemas Arif Hidayat, S.E.", ortu: "Putra pertama dari Bapak Kemas H. Ibrahim & Ibu Hj. Nurlaila", peran: "Pengantin Lanang", foto: "aset/pria.svg", instagram: "kemasarif" },
  },

  salam: {
    pembuka: "Assalamu'alaikum Warahmatullahi Wabarakatuh",
    teks: "Dengan memohon rahmat dan ridha Allah Subhanahu wa Ta'ala, kami bermaksud menyelenggarakan pernikahan putra-putri kami.",
  },
  ayat: {
    arab: "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا",
    arti: "Ya Tuhan kami, anugerahkanlah kepada kami pasangan dan keturunan kami sebagai penyejuk hati, dan jadikanlah kami pemimpin bagi orang-orang yang bertakwa.",
    sumber: "QS. Al-Furqan: 74",
  },
  // Pantun karya sendiri
  pembuka: { judul: "Seuntai Pantun", teks: "Rumah limas di tepi Musi,\nsongket ditenun berbenang emas.\nDua hati mengikat janji,\nrestu keluarga takkan lepas." },
  judulBagian: {
    mempelai: ["Mempelai", "Pengantin Palembang"],
    kisah: ["Kisah Kami", "Dari madik ke mutus kato"],
    countdown: ["Menuju Hari Bahagia", "Insya Allah"],
    acara: ["Rangkaian Acara", "Waktu dan tempat"],
    rsvp: ["Ucapan & Doa", "Doa restu"],
    hadiah: ["Tanda Kasih", "Amplop digital"],
  },
  teks: { dariKami: "Terimo kasih, kami yang berbahagia" },
  teksAcara: "Tanpa mengurangi rasa hormat, kami mengharapkan kehadiran Bapak/Ibu/Saudara/i pada:",

  acara: [
    { nama: "Akad Nikah", mulai: "2028-08-19T08:00:00+07:00", selesai: "2028-08-19T10:00:00+07:00", tempat: "Masjid Agung Palembang", alamat: "Jl. Jenderal Sudirman, 19 Ilir, Palembang", peta: "Masjid Agung Palembang", utama: true },
    { nama: "Nganter Pengantin & Tepung Tawar", mulai: "2028-08-19T10:30:00+07:00", selesai: "2028-08-19T12:00:00+07:00", tempat: "Kediaman Pengantin Betino", alamat: "Jl. Mayor Zen, Lorong Melati No. 14, Kalidoni, Palembang", peta: "Jl. Mayor Zen Palembang" },
    { nama: "Resepsi", mulai: "2028-08-20T11:00:00+07:00", selesai: "2028-08-20T14:00:00+07:00", tempat: "Palembang Sport and Convention Center", alamat: "Jl. POM IX, Lorok Pakjo, Ilir Barat I, Palembang", peta: "Palembang Sport and Convention Center" },
  ],

  kisah: [
    { waktu: "2023", judul: "Berkenalan", teks: "Kami pertama kali berbincang di tepi Sungai Musi. Sejak sore itu, kami mulai saling mengenal.", foto: "aset/k1.svg" },
    { waktu: "2027", judul: "Madik & Menyengguk", teks: "Keluarga Arif datang bersilaturahmi dan menyampaikan niat baik kepada keluarga Rani.", foto: "aset/k2.svg" },
    { waktu: "2028", judul: "Mutus Kato", teks: "Kedua keluarga bersepakat dan menetapkan hari baik. Bismillah, kami melangkah menuju akad.", foto: "aset/k3.svg" },
  ],

  jumlahKonfirmasi: 212,
  turutMengundang: ["Keluarga Besar Kiagus H. Zainal Abidin", "Keluarga Besar Kemas H. Ibrahim", "Sahabat Kuliah Universitas Sriwijaya", "Rekan Kerja Kedua Mempelai"],
  streaming: { link: "https://www.youtube.com/", label: "Tonton Siaran Langsung", teks: "Bagi keluarga dan sahabat yang berhalangan hadir, ikuti akad nikah kami secara langsung." },

  hadiah: [
    { bank: "Bank Sumsel Babel Syariah", nomor: "8010456721", nama: "Nyayu Rani Amelia" },
    { bank: "Bank Syariah Indonesia", nomor: "7203318456", nama: "Kemas Arif Hidayat" },
  ],
  alamatKado: "Jl. Mayor Zen, Lorong Melati No. 14, Kalidoni, Palembang (a.n. Rani)",

  // Musik sementara bernuansa Melayu, ganti bila sudah ada musik Palembang
  musik: "../../assets/musik/musik-melayu.m4a",
  penutup: "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu. Atas kehadiran dan doanya, kami ucapkan terima kasih.",
  contohUcapan: [
    { nama: "Keluarga Kemas H. Ibrahim", hadir: "Hadir", ucapan: "Barakallahu lakuma. Semoga menjadi keluarga sakinah, mawaddah, warahmah." },
    { nama: "Sahabat Unsri", hadir: "Hadir", ucapan: "Selamat menempuh hidup baru, Rani dan Arif. Semoga langgeng dan bahagia." },
  ],
};
