// Data undangan tema "Gigi Balang" (adat Betawi), kerangka v2 (docs/kerangka-undangan.md).
// Untuk klien: salin folder ini ke site/u/<nama-pasangan>/, lalu ubah isi file ini.
// Gambar hero, mempelai, dan kisah adalah ilustrasi. Ganti dengan foto klien yang berbusana adat sesuai tema.
// Galeri sengaja tidak diisi. Setelah ada foto, tambahkan misalnya: galeri: ["foto/g1.jpg", "foto/g2.jpg"],
window.UNDANGAN = {
  id: "demo-betawi-gigi-balang",
  kerangka: true,
  agama: "islam",
  zonaWaktu: "WIB",
  label: "Undangan Pernikahan",
  judul: "Undangan Pernikahan Laila & Rizki",
  hashtag: "#LailaRizkiBukaPalangPintu",

  tampilan: { gelap: ["salam", "mempelai", "countdown", "konfirmasi", "hadiah", "penutup"] },
  gayaFoto: { hero: "lingkaran", heroMuncul: "zoom", profil: "lingkaran", profilMuncul: "tirai", kisah: "lengkung", kisahMuncul: "tirai", garis: "tipis" },
  foto: { utama: "aset/hero.svg" },

  pasangan: {
    urutan: "wanita-dulu",
    wanita: { panggilan: "Laila", nama: "Siti Laila Fauziah, S.Kom.", ortu: "Putri pertama dari Bapak H. Abdul Rojak & Ibu Hj. Siti Maesaroh", peran: "None Penganten", foto: "aset/wanita.svg", instagram: "lailafauziah" },
    pria: { panggilan: "Rizki", nama: "Muhammad Rizki Ramadhan, S.T.", ortu: "Putra kedua dari Bapak H. Mahmud Sanusi & Ibu Hj. Rohmah", peran: "Tuan Raje Mude", foto: "aset/pria.svg", instagram: "rizkiramadhan" },
  },

  salam: {
    pembuka: "Assalamu'alaikum Warahmatullahi Wabarakatuh",
    teks: "Dengan memohon rahmat dan ridha Allah Subhanahu wa Ta'ala, kami bermaksud menyelenggarakan pernikahan putra-putri kami.",
  },
  ayat: {
    arab: "وَخَلَقْنَاكُمْ أَزْوَاجًا",
    arti: "Dan Kami menciptakan kamu berpasang-pasangan.",
    sumber: "QS. An-Naba': 8",
  },
  // Pantun karya sendiri
  pembuka: { judul: "Pantun Palang Pintu", teks: "Kembang kelape berjejer rapi,\nondel-ondel di depan pintu.\nDue keluarge bersatu hati,\ndoain kite rukun selalu." },
  judulBagian: {
    mempelai: ["Mempelai", "Penganten Betawi"],
    kisah: ["Kisah Kami", "Dari ngedelengin ke tande putus"],
    countdown: ["Menuju Hari Bahagia", "Insya Allah"],
    acara: ["Rangkaian Acara", "Waktu dan tempat"],
    rsvp: ["Ucapan & Doa", "Doa restu"],
    hadiah: ["Tanda Kasih", "Amplop digital"],
  },
  teks: { dariKami: "Terime kasih, kami yang berbahagia" },
  teksAcara: "Tanpa mengurangi rasa hormat, kami mengharapkan kehadiran Bapak/Ibu/Saudara/i pada:",

  acara: [
    { nama: "Malem Pacar", mulai: "2028-09-15T19:30:00+07:00", selesai: "2028-09-15T21:30:00+07:00", tempat: "Kediaman None Penganten", alamat: "Jl. Moch. Kahfi II, Gang Kelapa No. 12, Jagakarsa, Jakarta Selatan", peta: "Jl. Moch. Kahfi II Jagakarsa" },
    { nama: "Palang Pintu & Akad Nikah", mulai: "2028-09-16T08:00:00+07:00", selesai: "2028-09-16T10:00:00+07:00", tempat: "Kediaman None Penganten", alamat: "Jl. Moch. Kahfi II, Gang Kelapa No. 12, Jagakarsa, Jakarta Selatan", peta: "Jl. Moch. Kahfi II Jagakarsa", utama: true },
    { nama: "Resepsi", mulai: "2028-09-16T11:00:00+07:00", selesai: "2028-09-16T15:00:00+07:00", tempat: "Perkampungan Budaya Betawi Setu Babakan", alamat: "Srengseng Sawah, Jagakarsa, Jakarta Selatan", peta: "Perkampungan Budaya Betawi Setu Babakan" },
  ],

  kisah: [
    { waktu: "2023", judul: "Ngedelengin", teks: "Kami bertemu di acara keluarga. Dari saling lirik, lalu berani menyapa.", foto: "aset/k1.svg" },
    { waktu: "2027", judul: "Ngelamar", teks: "Keluarga Rizki datang melamar. Alhamdulillah, niat baik itu diterima dengan senang hati.", foto: "aset/k2.svg" },
    { waktu: "2028", judul: "Bawa Tande Putus", teks: "Tande putus dibawa dan hari baik ditetapkan. Bismillah, kami melangkah menuju akad.", foto: "aset/k3.svg" },
  ],

  jumlahKonfirmasi: 238,
  turutMengundang: ["Keluarga Besar H. Abdul Rojak", "Keluarga Besar H. Mahmud Sanusi", "Keluarga Besar Kampung Kelapa", "Sahabat Kuliah Kedua Mempelai"],
  streaming: { link: "https://www.youtube.com/", label: "Tonton Siaran Langsung", teks: "Bagi keluarga dan sahabat yang berhalangan hadir, ikuti akad nikah kami secara langsung." },

  hadiah: [
    { bank: "Bank Jakarta Syariah", nomor: "7040182365", nama: "Siti Laila Fauziah" },
    { bank: "Bank Syariah Indonesia", nomor: "7189204563", nama: "Muhammad Rizki Ramadhan" },
  ],
  alamatKado: "Jl. Moch. Kahfi II, Gang Kelapa No. 12, Jagakarsa, Jakarta Selatan (a.n. Laila)",

  // Musik sementara yang umum, ganti bila sudah ada musik Betawi (misalnya gambang kromong)
  musik: "../../assets/musik/musik-cat-air.m4a",
  penutup: "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu. Atas kehadiran dan doanya, kami ucapkan terima kasih.",
  contohUcapan: [
    { nama: "Keluarga H. Mahmud", hadir: "Hadir", ucapan: "Barakallahu lakuma. Semoga menjadi keluarga sakinah, mawaddah, warahmah." },
    { nama: "Sahabat Kuliah", hadir: "Hadir", ucapan: "Selamat ya, Laila dan Rizki. Semoga rukun dan bahagia selalu." },
  ],
};
