// Data undangan tema "Pinto Khop" (adat Aceh), kerangka v2 (docs/kerangka-undangan.md).
// Untuk klien: salin folder ini ke site/u/<nama-pasangan>/, lalu ubah isi file ini.
// Gambar hero, mempelai, dan kisah adalah ilustrasi. Ganti dengan foto klien yang berbusana adat sesuai tema.
// Galeri sengaja tidak diisi. Setelah ada foto, tambahkan misalnya: galeri: ["foto/g1.jpg", "foto/g2.jpg"],
window.UNDANGAN = {
  id: "demo-aceh-pinto-khop",
  kerangka: true,
  agama: "islam",
  zonaWaktu: "WIB",
  label: "Walimatul 'Ursy",
  judul: "Undangan Pernikahan Nadia & Fahri",
  hashtag: "#NadiaFahriBersanding",
  aksara: { teks: "بَارَكَ اللَّهُ لَكُمَا", lang: "ar", arti: "Semoga Allah memberkahi kalian berdua" },

  tampilan: { gelap: ["salam", "mempelai", "countdown", "konfirmasi", "hadiah", "penutup"] },
  gayaFoto: { hero: "siluet", heroMuncul: "zoom", profil: "lengkung", profilMuncul: "mekar", kisah: "persegi", kisahMuncul: "parallax", garis: "tipis" },
  foto: { utama: "aset/hero.svg" },

  pasangan: {
    urutan: "wanita-dulu",
    wanita: { panggilan: "Nadia", nama: "Cut Nadia Safira, S.Pd.", ortu: "Putri pertama dari Bapak Teuku Iskandar & Ibu Cut Rahmawati", peran: "Dara Baro", foto: "aset/wanita.svg", instagram: "cutnadiasafira" },
    pria: { panggilan: "Fahri", nama: "Teuku Fahri Maulana, S.T.", ortu: "Putra kedua dari Bapak Teuku Zulkifli & Ibu Nurhayati", peran: "Linto Baro", foto: "aset/pria.svg", instagram: "fahrimaulana" },
  },

  salam: {
    pembuka: "Assalamu'alaikum Warahmatullahi Wabarakatuh",
    teks: "Dengan memohon rahmat dan ridha Allah Subhanahu wa Ta'ala, kami bermaksud menyelenggarakan pernikahan putra-putri kami.",
  },
  ayat: {
    arab: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
    arti: "Dan di antara tanda-tanda-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.",
    sumber: "QS. Ar-Rum: 21",
  },
  // Petuah Aceh (hadih maja)
  pembuka: { judul: "Adat ngon Hukom", teks: "“Adat ngon hukom lagee zat ngon sifeut.”\nAdat dan syariat tidak terpisahkan, seperti zat dengan sifatnya." },
  judulBagian: {
    mempelai: ["Mempelai", "Dara Baro dan Linto Baro"],
    kisah: ["Kisah Kami", "Dari bertemu ke jak ba tanda"],
    countdown: ["Menuju Hari Bahagia", "Insya Allah"],
    acara: ["Rangkaian Acara", "Waktu dan tempat"],
    rsvp: ["Ucapan & Doa", "Doa restu"],
    hadiah: ["Tanda Kasih", "Amplop digital"],
  },
  teks: { dariKami: "Teurimong gaseh, kami yang berbahagia" },
  teksAcara: "Tanpa mengurangi rasa hormat, kami mengharapkan kehadiran Bapak/Ibu/Saudara/i pada:",

  acara: [
    { nama: "Akad Nikah", mulai: "2028-07-08T08:30:00+07:00", selesai: "2028-07-08T10:00:00+07:00", tempat: "Masjid Raya Baiturrahman", alamat: "Jl. Moh. Jam No. 1, Kampung Baru, Baiturrahman, Banda Aceh", peta: "Masjid Raya Baiturrahman Banda Aceh", utama: true },
    { nama: "Intat Linto Baro", mulai: "2028-07-08T11:00:00+07:00", selesai: "2028-07-08T15:00:00+07:00", tempat: "Kediaman Dara Baro", alamat: "Gampong Lamgugob No. 21, Syiah Kuala, Banda Aceh", peta: "Lamgugob Syiah Kuala Banda Aceh" },
    { nama: "Tueng Dara Baro", mulai: "2028-07-15T11:00:00+07:00", selesai: "2028-07-15T15:00:00+07:00", tempat: "Kediaman Linto Baro", alamat: "Gampong Lambhuk No. 8, Ulee Kareng, Banda Aceh", peta: "Lambhuk Ulee Kareng Banda Aceh" },
  ],

  kisah: [
    { waktu: "2024", judul: "Bertemu", teks: "Kami dikenalkan oleh sahabat di Banda Aceh. Dari obrolan sederhana, tumbuh niat yang baik.", foto: "aset/k1.svg" },
    { waktu: "2027", judul: "Cah Roet", teks: "Utusan keluarga Fahri datang menyampaikan maksud baik. Alhamdulillah, niat itu disambut dengan hangat.", foto: "aset/k2.svg" },
    { waktu: "2028", judul: "Jak Ba Tanda", teks: "Tanda ikatan diantar dan hari baik disepakati bersama. Bismillah, kami melangkah menuju akad.", foto: "aset/k3.svg" },
  ],

  jumlahKonfirmasi: 164,
  turutMengundang: ["Keluarga Besar Teuku Iskandar", "Keluarga Besar Teuku Zulkifli", "Keluarga Besar Gampong Lamgugob", "Sahabat Kuliah Universitas Syiah Kuala"],
  streaming: { link: "https://www.youtube.com/", label: "Tonton Siaran Langsung", teks: "Bagi keluarga dan sahabat yang berhalangan hadir, ikuti akad nikah kami secara langsung." },

  hadiah: [
    { bank: "Bank Aceh Syariah", nomor: "0102034587", nama: "Cut Nadia Safira" },
    { bank: "Bank Syariah Indonesia", nomor: "7145520983", nama: "Teuku Fahri Maulana" },
  ],
  alamatKado: "Gampong Lamgugob No. 21, Syiah Kuala, Banda Aceh (a.n. Nadia)",

  // Musik sementara bernuansa Melayu, ganti bila sudah ada musik Aceh
  musik: "../../assets/musik/musik-melayu.m4a",
  penutup: "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu. Atas kehadiran dan doanya, kami ucapkan terima kasih.",
  contohUcapan: [
    { nama: "Keluarga Lambhuk", hadir: "Hadir", ucapan: "Barakallahu lakuma wa baraka 'alaikuma. Semoga menjadi keluarga sakinah, mawaddah, warahmah." },
    { nama: "Sahabat Kuliah", hadir: "Hadir", ucapan: "Selamat menempuh hidup baru, Nadia dan Fahri. Semoga bahagia selalu." },
  ],
};
