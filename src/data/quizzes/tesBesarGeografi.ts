import { QuizQuestion } from "../quizTypes";

export const tesBesarGeografiQuestions: QuizQuestion[] = [
  // === BAGIAN 1: PEMAHAMAN KONSEP — PENGEMBANGAN & PEMBANGUNAN WILAYAH (10 Soal) ===
  {
    id: "tbg-1",
    questionType: "konsep",
    topicTag: "Pengembangan Wilayah",
    question:
      "Pengelompokan provinsi-provinsi dengan jumlah penduduk terbanyak di Indonesia (seperti Jawa Barat, Jawa Timur, dan Jawa Tengah) berdasarkan kesamaan data statistik termasuk contoh perwilayahan...",
    options: [
      "Perwilayahan formal (homogen)",
      "Perwilayahan nodal (fungsional)",
      "Perwilayahan perencanaan (program)",
      "Perwilayahan agropolitan",
    ],
    correctIndex: 0,
    explanation:
      "Perwilayahan formal mengelompokkan area berdasarkan kesamaan karakteristik tertentu (homogen), baik data fisik maupun statistik kependudukan.",
  },
  {
    id: "tbg-2",
    questionType: "konsep",
    topicTag: "Pengembangan Wilayah",
    question:
      "Dalam kebijakan pembangunan nasional Indonesia, pemerintah membagi wilayah ke dalam empat region pusat pertumbuhan utama (A, B, C, dan D) yang berpusat di kota...",
    options: [
      "Palembang, Bandung, Semarang, dan Denpasar",
      "Medan, Jakarta, Surabaya, dan Makassar",
      "Banda Aceh, Yogyakarta, Balikpapan, dan Jayapura",
      "Pekanbaru, Jakarta, Pontianak, dan Manado",
    ],
    correctIndex: 1,
    explanation:
      "Empat pusat pertumbuhan utama Indonesia menurut pembagian regional adalah Medan (A), Jakarta (B), Surabaya (C), dan Makassar (D).",
  },
  {
    id: "tbg-3",
    questionType: "konsep",
    topicTag: "Pengembangan Wilayah",
    question:
      "Menurut Teori Sewa Tanah J.H. von Thünen, pola pemanfaatan lahan pertanian di sekitar pusat kota/pasar membentuk cincin konsentris karena...",
    options: [
      "Harga sewa lahan makin tinggi jika makin jauh dari pasar",
      "Semakin jauh jarak lahan dari pasar, biaya transportasi meningkat sehingga nilai sewa lahan menurun",
      "Seluruh petani wajib menanam satu jenis komoditas yang sama",
      "Pusat kota selalu berada di wilayah pegunungan yang sulit dijangkau",
    ],
    correctIndex: 1,
    explanation:
      "Von Thünen menunjukkan bahwa jarak terhadap pasar menentukan biaya transportasi; komoditas cepat rusak (sayur/susu) ditanam paling dekat pasar.",
  },
  {
    id: "tbg-4",
    questionType: "konsep",
    topicTag: "Pengembangan Wilayah",
    question:
      "Sebuah pabrik minuman kemasan menggunakan 40 ton konsentrat/bahan baku dan air lokal untuk menghasilkan 120 ton produk jadi (Indeks Material < 1). Menurut Alfred Weber, lokasi pabrik paling optimum berada di...",
    options: [
      "Dekat sumber bahan baku",
      "Dekat pasar (market)",
      "Di kawasan hutan lindung",
      "Di luar pulau yang jauh dari konsumen",
    ],
    correctIndex: 1,
    explanation:
      "Indeks Material = 40 / 120 = 0,33 (IM < 1). Karena produk akhir lebih berat/bervolume besar daripada bahan baku awal, lokasi optimum dekat dengan pasar.",
  },
  {
    id: "tbg-5",
    questionType: "konsep",
    topicTag: "Pengembangan Wilayah",
    question:
      "Pendekatan pengembangan wilayah yang memadukan aktivitas pertanian pedesaan dengan penyediaan fasilitas pelayanan setara kota (dikembangkan Friedmann & Douglass) disebut...",
    options: [
      "Teori Konsentris",
      "Teori Agropolitan",
      "Teori Sektoral",
      "Teori Kutub Pertumbuhan",
    ],
    correctIndex: 1,
    explanation:
      "Teori Agropolitan (agro = pertanian, polis = kota) menekan ketimpangan desa–kota dengan menghadirkan fasilitas ekonomi dan sosial memadai di kawasan perdesaan.",
  },
  {
    id: "tbg-6",
    questionType: "konsep",
    topicTag: "Pengembangan Wilayah",
    question:
      "Dalam klasifikasi desa berdasarkan tingkat perkembangan, Desa Kanekes (Suku Badui) yang sebagian besar memenuhi kebutuhannya sendiri dan sangat membatasi pengaruh luar termasuk kategori...",
    options: [
      "Desa Swasembada",
      "Desa Swakarya",
      "Desa Swadaya",
      "Desa Mandiri Modern",
    ],
    correctIndex: 2,
    explanation:
      "Desa swadaya dicirikan oleh pemenuhan kebutuhan secara mandiri, keterikatan kuat pada tradisi/adat, dan interaksi sangat terbatas dengan wilayah luar.",
  },
  {
    id: "tbg-7",
    questionType: "konsep",
    topicTag: "Pengembangan Wilayah",
    question:
      "Menurut enam stadia perkembangan kota Lewis Mumford, tahap ketika kota telah meluas ekstrem hingga bergabung dengan kota-kota sekitarnya (seperti Jabodetabek dan Gerbangkertosusila) disebut...",
    options: ["Eopolis", "Polis", "Megalopolis", "Nekropolis"],
    correctIndex: 2,
    explanation:
      "Urutan stadia Mumford: Eopolis → Polis → Metropolis → Megalopolis (perluasan tertinggi) → Tiranopolis (kacau) → Nekropolis (kota mati).",
  },
  {
    id: "tbg-8",
    questionType: "konsep",
    topicTag: "Pengembangan Wilayah",
    question:
      "Kota X berpenduduk 900.000 jiwa dan Kota Y berpenduduk 100.000 jiwa dengan jarak 30 km (k = 1). Kekuatan interaksi kedua kota berdasarkan Formula Gravitasi adalah...",
    options: ["10.000.000", "100.000.000", "300.000.000", "900.000.000"],
    correctIndex: 1,
    explanation:
      "I_XY = (900.000 × 100.000) / 30² = 90.000.000.000 / 900 = 100.000.000.",
  },
  {
    id: "tbg-9",
    questionType: "konsep",
    topicTag: "Pengembangan Wilayah",
    question:
      "Konsep pembangunan berkelanjutan (sustainable development) yang dirumuskan Komisi Brundtland (1987) menekankan bahwa pembangunan harus...",
    options: [
      "Mengeksploitasi seluruh sumber daya alam secepat mungkin demi PDB tinggi",
      "Memenuhi kebutuhan generasi saat ini tanpa mengorbankan kemampuan generasi mendatang memenuhi kebutuhannya",
      "Menghentikan seluruh kegiatan industri dan infrastruktur di negara berkembang",
      "Hanya berfokus pada pembangunan fisik perkotaan",
    ],
    correctIndex: 1,
    explanation:
      "Laporan Our Common Future (Komisi Brundtland, 1987) menuntut keseimbangan aspek ekonomi, sosial, dan lingkungan lintas generasi.",
  },
  {
    id: "tbg-10",
    questionType: "konsep",
    topicTag: "Pengembangan Wilayah",
    question:
      "Tiga indikator utama penyusun Indeks Pembangunan Manusia (IPM) yang digunakan BPS untuk mengukur kesejahteraan penduduk adalah...",
    options: [
      "Luas wilayah, jumlah penduduk, dan panjang jalan tol",
      "Angka harapan hidup, dimensi pengetahuan (harapan & rata-rata lama sekolah), serta kemampuan daya beli (standar hidup layak)",
      "Jumlah pabrik, nilai impor, dan angka kelahiran kasar",
      "Kepadatan penduduk, curah hujan, dan jumlah desa",
    ],
    correctIndex: 1,
    explanation:
      "IPM mengukur tiga dimensi dasar pembangunan manusia: umur panjang dan hidup sehat, pengetahuan/pendidikan, serta standar hidup layak.",
  },

  // === BAGIAN 2: PEMAHAMAN KONSEP — REVOLUSI INDUSTRI 1.0–4.0 (8 Soal) ===
  {
    id: "tbg-11",
    questionType: "konsep",
    topicTag: "Revolusi Industri",
    question:
      "Tiga faktor historis utama yang mendorong lahirnya Revolusi Industri 1.0 di Inggris pada abad ke-18 adalah...",
    options: [
      "Penemuan internet, satelit komunikasi, dan komputasi awan",
      "Revolusi pertanian, peningkatan populasi, dan keunggulan ekonomi/koloni Inggris Raya",
      "Pembangunan jalan tol, kereta listrik, dan panel surya",
      "Pembentukan ASEAN, G20, dan WTO",
    ],
    correctIndex: 1,
    explanation:
      "Revolusi pertanian meningkatkan pasokan pangan dan populasi, sementara keunggulan Inggris Raya menyediakan modal dan pasar bagi mekanisasi mesin uap.",
  },
  {
    id: "tbg-12",
    questionType: "konsep",
    topicTag: "Revolusi Industri",
    question:
      "Kendala utama proses produksi sebelum Revolusi Industri 2.0 yang berhasil diatasi melalui penemuan assembly line (conveyor belt) pada 1913 adalah...",
    options: [
      "Ketiadaan jaringan internet berkecepatan tinggi di dalam pabrik",
      "Lamanya proses perakitan karena satu produk berat harus dikerjakan di satu tempat tanpa spesialisasi tugas",
      "Tidak tersedianya bahan bakar batu bara untuk mesin uap",
      "Larangan penggunaan tenaga listrik di kawasan industri",
    ],
    correctIndex: 1,
    explanation:
      "Ban berjalan (conveyor belt) membuat komponen bergerak melewati pekerja spesialis sehingga perakitan mobil jauh lebih cepat dan massal.",
  },
  {
    id: "tbg-13",
    questionType: "konsep",
    topicTag: "Revolusi Industri",
    question:
      "Perubahan mendasar pada Revolusi Industri 3.0 dibandingkan dua revolusi sebelumnya adalah...",
    options: [
      "Tenaga otot mulai digantikan oleh kincir air",
      "Pekerjaan kognitif rutin seperti berhitung dan menyimpan dokumen mulai diambil alih komputer serta robot otomatis",
      "Seluruh pabrik kembali menggunakan tenaga hewan",
      "Tidak ada perubahan pada bidang informasi dan komunikasi",
    ],
    correctIndex: 1,
    explanation:
      "Revolusi Industri 3.0 menandai era digitalisasi awal dengan komputer dan robot yang menggantikan tugas hitung serta operasi manual.",
  },
  {
    id: "tbg-14",
    questionType: "konsep",
    topicTag: "Revolusi Industri",
    question:
      "Menurut Angela Merkel (2014), inti dari Revolusi Industri 4.0 adalah...",
    options: [
      "Transformasi komprehensif seluruh aspek produksi melalui penggabungan teknologi digital dan internet dengan industri konvensional",
      "Penghapusan seluruh sektor manufaktur di negara maju",
      "Peralihan dari tenaga listrik kembali ke tenaga uap",
      "Pembatasan penggunaan data dalam pengambilan keputusan bisnis",
    ],
    correctIndex: 0,
    explanation:
      "Kanselir Jerman Angela Merkel menegaskan penggabungan teknologi digital dan internet dengan proses industri konvensional sebagai inti Industri 4.0.",
  },
  {
    id: "tbg-15",
    questionType: "konsep",
    topicTag: "Revolusi Industri",
    question:
      "Schlechtendahl dkk. (2015) mendefinisikan Revolusi Industri 4.0 dengan menekankan aspek...",
    options: [
      "Kecepatan ketersediaan informasi di mana seluruh entitas industri terhubung dan berbagi data secara real-time",
      "Penambahan jumlah pekerja kasar di lini perakitan",
      "Peningkatan penggunaan kertas untuk pembukuan pabrik",
      "Pemisahan antara pemasok bahan baku dan konsumen akhir",
    ],
    correctIndex: 0,
    explanation:
      "Schlechtendahl menyoroti konektivitas seluruh entitas industri dan kecepatan pertukaran informasi secara real-time.",
  },
  {
    id: "tbg-16",
    questionType: "konsep",
    topicTag: "Revolusi Industri",
    question:
      "Selain Jerman yang mengucurkan dana riset €200 juta, Amerika Serikat merespons Revolusi Industri 4.0 dengan menggerakkan koalisi nirlaba bernama...",
    options: [
      "Smart Manufacturing Leadership Coalition (SMLC)",
      "Japan Business Federation (Keidanren)",
      "Association of Southeast Asian Nations (ASEAN)",
      "World Trade Organization (WTO)",
    ],
    correctIndex: 0,
    explanation:
      "AS menggerakkan SMLC yang melibatkan produsen, pemasok, perusahaan teknologi, universitas, dan pemerintah untuk memajukan manufaktur cerdas.",
  },
  {
    id: "tbg-17",
    questionType: "konsep",
    topicTag: "Revolusi Industri",
    question:
      "Manakah yang termasuk dampak negatif Revolusi Industri 4.0 pada bidang SOSIAL?",
    options: [
      "Meningkatnya efisiensi biaya operasional pabrik",
      "Menurunnya ketersediaan lapangan kerja rutin serta rentannya penyebaran misinformasi dan hoaks secara real-time",
      "Terbukanya akses kursus daring lintas negara",
      "Semakin mudahnya UMKM memasarkan produk di e-commerce",
    ],
    correctIndex: 1,
    explanation:
      "Otomatisasi memangkas pekerjaan rutin, sementara arus informasi real-time tanpa verifikasi memicu penyebaran hoaks.",
  },
  {
    id: "tbg-18",
    questionType: "konsep",
    topicTag: "Revolusi Industri",
    question:
      "Menurut Klaus Schwab (2019), transformasi peran tenaga kerja manusia pada era Revolusi Industri 4.0 bergeser dari...",
    options: [
      "Ahli analisis data menjadi pekerja manual",
      "Operator rutin menjadi tenaga ahli dengan kompetensi tinggi",
      "Pengusaha digital menjadi petani subsisten",
      "Pengembang perangkat lunak menjadi buruh angkut",
    ],
    correctIndex: 1,
    explanation:
      "Pekerjaan operator rutin digantikan mesin pintar, sehingga manusia dituntut naik kelas menjadi ahli berkompetensi tinggi.",
  },

  // === BAGIAN 3: PEMAHAMAN KONSEP — MASYARAKAT 5.0 (8 Soal) ===
  {
    id: "tbg-19",
    questionType: "konsep",
    topicTag: "Masyarakat 5.0",
    question:
      "Mengapa Masyarakat 5.0 (Society 5.0) TIDAK tepat disebut sebagai 'Revolusi Industri 5.0'?",
    options: [
      "Karena Masyarakat 5.0 menolak seluruh teknologi komputer dan AI",
      "Karena Revolusi Industri 4.0 adalah evolusi teknologi produksi, sedangkan Masyarakat 5.0 adalah evolusi peradaban manusia yang menempatkan manusia sebagai pusat teknologi",
      "Karena Masyarakat 5.0 terjadi sebelum Revolusi Industri 1.0",
      "Karena keduanya tidak memiliki keterkaitan sama sekali",
    ],
    correctIndex: 1,
    explanation:
      "Industri 4.0 berfokus pada evolusi teknologi/manufaktur, sedangkan Society 5.0 adalah evolusi peradaban manusia (human-centered) yang mengarahkan teknologi 4.0 untuk solusi sosial.",
  },
  {
    id: "tbg-20",
    questionType: "konsep",
    topicTag: "Masyarakat 5.0",
    question:
      "Pada tahapan peradaban manusia menurut Keidanren Jepang, fase Masyarakat 3.0 (Industrial Society) berlangsung seiring dengan...",
    options: [
      "Penemuan teknik irigasi pertanian",
      "Revolusi Industri 1.0 (mesin uap) dan Revolusi Industri 2.0 (listrik)",
      "Penemuan kecerdasan buatan (AI) dan Big Data",
      "Era berburu dan meramu di alam bebas",
    ],
    correctIndex: 1,
    explanation:
      "Masyarakat 3.0 (masyarakat industri) ditandai oleh pergeseran persaingan dari kekuatan otot menuju mesin uap (1.0) dan listrik (2.0).",
  },
  {
    id: "tbg-21",
    questionType: "konsep",
    topicTag: "Masyarakat 5.0",
    question:
      "Karakteristik 'Inklusivitas' dalam konsep Masyarakat 5.0 bermakna bahwa...",
    options: [
      "Manfaat teknologi canggih hanya dinikmati penduduk kota metropolitan",
      "Manfaat perkembangan teknologi harus dapat diakses dan dirasakan secara adil oleh seluruh lapisan masyarakat, termasuk lansia dan kelompok rentan",
      "Setiap warga wajib memiliki kendaraan otonom pribadi",
      "Pengelolaan data hanya boleh dilakukan perusahaan asing",
    ],
    correctIndex: 1,
    explanation:
      "Inklusivitas memastikan tidak ada kelompok masyarakat yang tertinggal dalam menikmati kemajuan teknologi untuk kualitas hidup.",
  },
  {
    id: "tbg-22",
    questionType: "konsep",
    topicTag: "Masyarakat 5.0",
    question:
      "Salah satu wujud perubahan perilaku keruangan dalam desain hunian (smart home) pada era Masyarakat 5.0 adalah...",
    options: [
      "Penggunaan kompor kayu bakar di tengah apartemen",
      "Integrasi perangkat rumah (smart plug, smart door lock RFID, smart curtain) dengan IoT dan panel surya yang dikontrol lewat smartphone",
      "Pembangunan rumah tanpa ventilasi dan jendela",
      "Penghapusan seluruh jaringan listrik demi kembali ke masa agraris",
    ],
    correctIndex: 1,
    explanation:
      "Smart home memanfaatkan IoT dan energi surya untuk menghadirkan keamanan, kenyamanan, dan penghematan energi.",
  },
  {
    id: "tbg-23",
    questionType: "konsep",
    topicTag: "Masyarakat 5.0",
    question:
      "Keunggulan utama pengembangan kendaraan otonom (autonomous / self-driving vehicle) dalam konsep Transportasi 5.0 adalah...",
    options: [
      "Meningkatkan konsumsi bahan bakar bensin di jalan tol",
      "Mengurangi kecelakaan akibat kelalaian manusia (human error) melalui sensor lalu lintas dan informasi cuaca real-time",
      "Menghapus seluruh angkutan massal seperti MRT dan LRT",
      "Memperlambat distribusi logistik antarkota",
    ],
    correctIndex: 1,
    explanation:
      "Sensor cerdas dan pemetaan real-time pada kendaraan otonom dirancang untuk menekan kecelakaan akibat human error serta mengintegrasikan mobilitas.",
  },
  {
    id: "tbg-24",
    questionType: "konsep",
    topicTag: "Masyarakat 5.0",
    question:
      "Dalam bidang sosial-ekonomi Masyarakat 5.0, pemanfaatan layanan komputasi awan (cloud) dan analisis AI memberikan keuntungan besar bagi UMKM karena...",
    options: [
      "Membutuhkan investasi modal perangkat keras yang sangat mahal",
      "Memungkinkan investasi modal rendah, integrasi mudah, analisis perilaku konsumen, dan proyeksi anggaran yang lebih akurat",
      "Menghilangkan kebutuhan terhadap produk yang berkualitas",
      "Membatasi penjualan hanya kepada pembeli di satu kelurahan",
    ],
    correctIndex: 1,
    explanation:
      "Cloud dan AI membantu UMKM menghemat biaya infrastruktur TI sekaligus meningkatkan produktivitas dan ketepatan strategi pemasaran.",
  },
  {
    id: "tbg-25",
    questionType: "konsep",
    topicTag: "Masyarakat 5.0",
    question:
      "Dua inisiatif pemerintah Indonesia yang memanfaatkan big data dan informasi geospasial dalam penanggulangan bencana adalah...",
    options: [
      "DIBI (Data Informasi Bencana Indonesia) oleh BNPB dan The One Map Initiative oleh BIG",
      "IK-CEPA dan Working Group on BBK",
      "Making Indonesia 4.0 dan Program KB",
      "G20 dan IMT-GT",
    ],
    correctIndex: 0,
    explanation:
      "BNPB mengelola DIBI dan Badan Informasi Geospasial (BIG) menginisiasi One Map Policy untuk akurasi data kebencanaan dan tata ruang.",
  },
  {
    id: "tbg-26",
    questionType: "konsep",
    topicTag: "Masyarakat 5.0",
    question:
      "Tantangan teknis dan etis utama yang masih dihadapi Indonesia dalam penerapan big data dan AI menuju Masyarakat 5.0 adalah...",
    options: [
      "Kelebihan tenaga ahli keamanan siber di seluruh desa",
      "Akurasi, konsistensi, kelengkapan data (data mining), serta perlindungan keamanan data dan privasi warga",
      "Tidak adanya pengguna smartphone dan media sosial di Indonesia",
      "Terlalu rendahnya risiko bencana alam di wilayah Nusantara",
    ],
    correctIndex: 1,
    explanation:
      "Integrasi ruang fisik dan siber menuntut kualitas data yang akurat serta jaminan keamanan dan privasi dalam transmisi maupun penyimpanan data.",
  },

  // === BAGIAN 4: PEMAHAMAN KONSEP — KERJA SAMA ANTARNEGARA (9 Soal) ===
  {
    id: "tbg-27",
    questionType: "konsep",
    topicTag: "Kerja Sama Antarnegara",
    question:
      "Alasan paling mendasar mengapa hampir tidak ada negara di dunia yang dapat memenuhi seluruh kebutuhan penduduknya tanpa kerja sama internasional adalah...",
    options: [
      "Setiap negara memiliki hukum dan bahasa yang sama",
      "Perbedaan potensi sumber daya alam, teknologi, dan kemampuan produksi antarnegara yang menimbulkan saling ketergantungan",
      "Seluruh negara dilarang memproduksi bahan pangan sendiri",
      "Biaya transportasi internasional selalu nol rupiah",
    ],
    correctIndex: 1,
    explanation:
      "Perbedaan SDA dan teknologi (misalnya Indonesia kaya nikel tetapi masih butuh impor kedelai dan transfer teknologi) mendorong saling ketergantungan.",
  },
  {
    id: "tbg-28",
    questionType: "konsep",
    topicTag: "Kerja Sama Antarnegara",
    question:
      "Paradigma kerja sama antarnegara yang meyakini sifat dasar manusia adalah baik, rasional, dan mampu menciptakan perdamaian tanpa perang melalui kepatuhan pada norma global adalah...",
    options: [
      "Realisme",
      "Liberalisme",
      "Imperialisme",
      "Proteksionisme",
    ],
    correctIndex: 1,
    explanation:
      "Liberalisme memandang konflik dapat ditekan lewat kerja sama rasional, aksi kolektif, dan kepatuhan pada norma internasional demi kebaikan bersama.",
  },
  {
    id: "tbg-29",
    questionType: "konsep",
    topicTag: "Kerja Sama Antarnegara",
    question:
      "Secara geografis, garis pantai Indonesia mencapai sekitar 95.161 km dan tercatat sebagai garis pantai terpanjang ke-2 di dunia setelah negara...",
    options: ["Rusia", "Kanada", "Australia", "Tiongkok"],
    correctIndex: 1,
    explanation:
      "Dengan perairan seluas 5,9 juta km² dan garis pantai 95.161 km, Indonesia menempati urutan kedua terpanjang di dunia setelah Kanada.",
  },
  {
    id: "tbg-30",
    questionType: "konsep",
    topicTag: "Kerja Sama Antarnegara",
    question:
      "Potensi ekosistem pesisir Indonesia yang bernilai strategis secara ekologis dan geopolitik mencakup sekitar...",
    options: [
      "19% luas hutan mangrove dunia dan 18% luas terumbu karang dunia",
      "80% cadangan es kutub utara dunia",
      "50% luas gurun pasir dunia",
      "60% danau air tawar dunia",
    ],
    correctIndex: 0,
    explanation:
      "Indonesia memiliki 4,25 juta ha mangrove (19% dunia) dan 18% terumbu karang dunia yang menjadi kekayaan maritim strategis.",
  },
  {
    id: "tbg-31",
    questionType: "konsep",
    topicTag: "Kerja Sama Antarnegara",
    question:
      "Wadah kerja sama bilateral Indonesia–Malaysia khusus di bidang militer dan pertahanan perbatasan dikenal dengan nama...",
    options: [
      "General Border Committee (GBC)",
      "Working Group on BBK",
      "Belt and Road Initiative (BRI)",
      "Special Strategic Partnership",
    ],
    correctIndex: 0,
    explanation:
      "General Border Committee (GBC) adalah forum bilateral Indonesia–Malaysia untuk menjaga keamanan perbatasan dan profesionalisme militer.",
  },
  {
    id: "tbg-32",
    questionType: "konsep",
    topicTag: "Kerja Sama Antarnegara",
    question:
      "Salah satu wujud nyata kerja sama bilateral Indonesia–Tiongkok di sektor transportasi dan infrastruktur strategis adalah...",
    options: [
      "Pembangunan kereta bawah tanah MRT Jakarta",
      "Pembangunan proyek Kereta Cepat Jakarta–Bandung dan kesepahaman Belt and Road Initiative (BRI)",
      "Pembelian kapal selam kelas Changbogo",
      "Pembentukan kawasan BBK Special Economic Zone",
    ],
    correctIndex: 1,
    explanation:
      "Tiongkok bekerja sama dengan Indonesia pada pembangunan Kereta Cepat Jakarta–Bandung, program BRI, serta kerja sama maritim/SAR.",
  },
  {
    id: "tbg-33",
    questionType: "konsep",
    topicTag: "Kerja Sama Antarnegara",
    question:
      "Lima etos kerja masyarakat Jepang yang mendorong kemajuan pesat industri, pertanian, dan teknologinya antara lain kaizen yang berarti...",
    options: [
      "Menutup diri dari persaingan global",
      "Pengembangan dan perbaikan yang terus-menerus",
      "Mengutamakan keuntungan jangka pendek tanpa kualitas",
      "Menyerahkan seluruh pekerjaan kepada tenaga asing",
    ],
    correctIndex: 1,
    explanation:
      "Etos kerja Jepang meliputi kaizen (perbaikan terus-menerus), bushido, meishi kokan, keishan, dan ganbatte.",
  },
  {
    id: "tbg-34",
    questionType: "konsep",
    topicTag: "Kerja Sama Antarnegara",
    question:
      "Forum kerja sama sub-regional Indonesia–Malaysia–Thailand Growth Triangle (IMT-GT) dan APEC termasuk dalam kategori kerja sama...",
    options: ["Bilateral", "Regional", "Multilateral lintas benua", "Domestik"],
    correctIndex: 1,
    explanation:
      "ASEAN, IMT-GT, dan APEC merupakan kerja sama regional yang menghimpun negara-negara dalam satu kawasan geografis tertentu.",
  },
  {
    id: "tbg-35",
    questionType: "konsep",
    topicTag: "Kerja Sama Antarnegara",
    question:
      "Apabila nilai ekspor suatu negara sebesar US$180 miliar dan nilai impornya sebesar US$210 miliar, maka neraca perdagangan negara tersebut mengalami...",
    options: [
      "Surplus US$30 miliar",
      "Defisit US$30 miliar",
      "Surplus US$390 miliar",
      "Keseimbangan neraca (0)",
    ],
    correctIndex: 1,
    explanation:
      "BoT = Ekspor (180) − Impor (210) = −US$30 miliar (Defisit perdagangan karena nilai impor melampaui ekspor).",
  },

  // === BAGIAN 5: ANALISIS STUDI KASUS (5 Soal) ===
  {
    id: "tbg-36",
    questionType: "studi-kasus",
    topicTag: "Pengembangan Wilayah",
    caseContext:
      "Pembangunan Jembatan Suramadu mempermudah akses Surabaya–Madura secara drastis, meningkatkan jumlah wisatawan ke Madura dari 1,37 juta (2009) menjadi 1,83 juta (2011), serta mengubah lahan pertanian di sekitar akses jembatan menjadi kawasan perdagangan dan usaha baru.",
    question:
      "Dampak keruangan yang tergambar dari pembangunan infrastruktur Jembatan Suramadu tersebut adalah...",
    options: [
      "Menurunnya interaksi antarruang antara Pulau Jawa dan Madura",
      "Peningkatan mobilitas penduduk yang memicu perubahan penggunaan lahan (alih fungsi) dan pertumbuhan aktivitas ekonomi lokal",
      "Terhentinya sektor pariwisata di Pulau Madura",
      "Berubahnya seluruh wilayah Madura menjadi kawasan hutan lindung",
    ],
    correctIndex: 1,
    explanation:
      "Pembangunan infrastruktur konektivitas mempercepat interaksi antarruang, mendorong ekonomi/wisata, sekaligus mengubah pemanfaatan lahan di sekitarnya.",
  },
  {
    id: "tbg-37",
    questionType: "studi-kasus",
    topicTag: "Pengembangan Wilayah",
    caseContext:
      "Sebuah desa di kaki gunung memiliki potensi aliran air curug yang melimpah sepanjang tahun. Mahasiswa KKN bersama warga merancang Pembangkit Listrik Tenaga Mikrohidro (PLTMH) menggunakan pemetaan citra satelit dan observasi lapangan untuk memenuhi kebutuhan listrik bersih warga.",
    question:
      "Berdasarkan prinsip pembangunan berkelanjutan, rencana pembangunan PLTMH tersebut layak didukung karena...",
    options: [
      "Menghasilkan emisi karbon tinggi dari pembakaran batu bara",
      "Memanfaatkan potensi energi terbarukan lokal secara bersih, terjangkau, dan ramah lingkungan",
      "Memaksa seluruh warga pindah ke kota metropolitan",
      "Mengubah fungsi sungai menjadi tempat pembuangan limbah industri",
    ],
    correctIndex: 1,
    explanation:
      "PLTMH memanfaatkan energi air terbarukan yang ramah lingkungan dan selaras dengan tujuan SDGs (energi bersih dan terjangkau).",
  },
  {
    id: "tbg-38",
    questionType: "studi-kasus",
    topicTag: "Pengembangan Wilayah",
    caseContext:
      "Di Desa Jetis, Gunungkidul, warga menjalankan Wahana Kesejahteraan Sosial Berbasis Masyarakat (WKSBM) dengan mengumpulkan beras rutin dari tiap RT saat rapat atau arisan untuk dibagikan minimal 2,5 kg setiap dua bulan kepada para lansia yang membutuhkan.",
    question:
      "Praktik WKSBM di Desa Jetis tersebut merupakan implementasi nyata dari pendekatan pembangunan...",
    options: [
      "Pembangunan berpusat pada manusia (People Centered Development) yang bertumpu pada modal sosial dan partisipasi warga",
      "Pembangunan top-down yang sepenuhnya bergantung pada investor asing",
      "Teori lokasi optimum industri berat Alfred Weber",
      "Paradigma realisme dalam hubungan internasional",
    ],
    correctIndex: 0,
    explanation:
      "WKSBM menggerakkan modal sosial, gotong royong, dan pemberdayaan komunitas lokal sesuai paradigma People Centered Development (Korten).",
  },
  {
    id: "tbg-39",
    questionType: "studi-kasus",
    topicTag: "Revolusi Industri",
    caseContext:
      "Perluasan Kota Bulukumba (2008–2013) merambah hingga Desa Polewali sehingga banyak lahan sawah subur beralih fungsi menjadi perumahan dan pertokoan karena harga jual tanah yang tinggi.",
    question:
      "Apabila alih fungsi lahan pertanian tersebut tidak dikendalikan melalui RTRW yang tegas, dampak negatif jangka panjang yang paling mungkin terjadi adalah...",
    options: [
      "Meningkatnya ketahanan pangan lokal dan luas lahan sawah produktif",
      "Menurunnya ketahanan pangan desa, hilangnya mata pencaharian petani, dan menyempitnya kesempatan kerja sektor agraris",
      "Turunnya harga tanah di pusat kota secara drastis",
      "Berhentinya proses urbanisasi dari desa ke kota",
    ],
    correctIndex: 1,
    explanation:
      "Alih fungsi lahan sawah produktif mengancam ketahanan pangan serta menggeser sumber penghidupan petani lokal.",
  },
  {
    id: "tbg-40",
    questionType: "studi-kasus",
    topicTag: "Kerja Sama Antarnegara",
    caseContext:
      "Nilai ekspor Indonesia pada tahun 2021 mencapai US$231,54 miliar (naik 41,88% dari 2020), didominasi komoditas strategis seperti batu bara, nikel, minyak sawit, dan produk manufaktur ke mitra utama seperti Tiongkok, Jepang, Korea Selatan, dan Singapura.",
    question:
      "Strategi paling tepat agar kerja sama ekspor tersebut memberikan nilai tambah maksimal bagi ketahanan wilayah Indonesia adalah...",
    options: [
      "Menjual seluruh bahan tambang dalam bentuk mentah tanpa pengolahan di dalam negeri",
      "Mendorong hilirisasi industri dan transfer teknologi (misalnya pengolahan nikel menjadi baterai) serta memperluas pasar ekspor produk olahan",
      "Menghentikan seluruh kegiatan ekspor nonmigas ke kawasan Asia",
      "Menurunkan standar kualitas produk agar harga jual semakin murah",
    ],
    correctIndex: 1,
    explanation:
      "Hilirisasi dan transfer teknologi meningkatkan nilai tambah ekspor, membuka lapangan kerja terampil, dan memperkuat kemandirian ekonomi nasional.",
  },

  // === BAGIAN 6: ARGUMEN MENGUATKAN / MEMPERLEMAH (5 Soal) ===
  {
    id: "tbg-41",
    questionType: "argumen",
    topicTag: "Pengembangan Wilayah",
    caseContext:
      "Pernyataan: 'Pertumbuhan ekonomi (PDB/GNP per kapita) yang tinggi sudah cukup untuk menyimpulkan bahwa seluruh penduduk di suatu wilayah hidup sejahtera dan bahagia.'",
    question:
      "Manakah fakta berikut yang paling MEMPERLEMAH pernyataan tersebut?",
    options: [
      "PDB mengukur total nilai produksi barang dan jasa suatu negara dalam satu tahun.",
      "Pendekatan pendapatan per kapita mengabaikan ketimpangan distribusi pendapatan (Rasio Gini), kualitas lingkungan, kesehatan mental, dan makna hidup warga.",
      "Peningkatan daya beli masyarakat umumnya mendorong pertumbuhan sektor perdagangan.",
      "Investasi infrastruktur jalan tol mempercepat distribusi barang antarprovinsi.",
    ],
    correctIndex: 1,
    explanation:
      "GNP per kapita tidak mencerminkan pemerataan pendapatan maupun kesejahteraan subjektif (Indeks Kebahagiaan) dan kualitas lingkungan.",
  },
  {
    id: "tbg-42",
    questionType: "argumen",
    topicTag: "Pengembangan Wilayah",
    caseContext:
      "Pernyataan: 'Pembangunan pusat pertumbuhan (growth pole) di satu kota besar selalu otomatis menyejahterakan seluruh desa pinggiran di sekitarnya.'",
    question:
      "Manakah konsep geografi berikut yang paling MEMPERLEMAH pernyataan tersebut?",
    options: [
      "Adanya spread effect berupa penyebaran investasi ke wilayah sekitar.",
      "Terjadinya backwash effect ketika kota pusat justru menyedot tenaga kerja produktif dan modal dari desa sehingga daerah pinggiran tertinggal.",
      "Tersedianya jaringan jalan arteri yang menghubungkan kota inti dengan kota satelit.",
      "Beragamnya sektor ekonomi jasa dan perdagangan di pusat kota.",
    ],
    correctIndex: 1,
    explanation:
      "Dalam teori Perroux, pusat pertumbuhan bisa memicu backwash effect yang menghisap SDM produktif dan modal dari daerah penyangga (periferi).",
  },
  {
    id: "tbg-43",
    questionType: "argumen",
    topicTag: "Revolusi Industri",
    caseContext:
      "Pernyataan: 'Penerapan Revolusi Industri 4.0 di sektor manufaktur tidak selalu bertentangan dengan pelestarian lingkungan hidup.'",
    question:
      "Manakah bukti nyata berikut yang paling MENGUATKAN pernyataan tersebut?",
    options: [
      "Otomatisasi pabrik mengurangi kebutuhan tenaga kerja operator manual.",
      "Pabrik daur ulang botol PET di Cikarang dan Pasuruan memanfaatkan mesin otomatis 4.0 untuk ekonomi sirkular rendah karbon dan pengurangan sampah plastik.",
      "Penggunaan media sosial mempercepat penyebaran berita hoaks di masyarakat.",
      "Kesenjangan akses internet masih terjadi antara Pulau Jawa dan wilayah 3T.",
    ],
    correctIndex: 1,
    explanation:
      "Pabrik daur ulang PET Cikarang membuktikan teknologi otomasi 4.0 dapat diarahkan untuk ekonomi sirkular dan target pengurangan emisi.",
  },
  {
    id: "tbg-44",
    questionType: "argumen",
    topicTag: "Masyarakat 5.0",
    caseContext:
      "Pernyataan: 'Pembangunan Kota Cerdas (Smart City) akan gagal mencapai tujuan Masyarakat 5.0 jika hanya membeli perangkat sensor canggih tanpa membangun literasi dan partisipasi warganya.'",
    question:
      "Manakah argumen berikut yang paling MENGUATKAN pernyataan tersebut?",
    options: [
      "Sensor IoT dapat dipasang pada lampu jalan dan sistem pemantau kualitas udara.",
      "Kota Cerdas dan Masyarakat 5.0 bersifat simbiosis mutualisme; tanpa warga yang adaptif, disiplin, dan berpartisipasi aktif, teknologi kota tidak berdampak pada kesejahteraan manusia.",
      "Panel surya membantu mengurangi ketergantungan rumah tangga pada listrik fosil.",
      "Jepang telah merumuskan lima tahapan evolusi peradaban manusia.",
    ],
    correctIndex: 1,
    explanation:
      "Esensi Masyarakat 5.0 adalah human-centered; teknologi kota cerdas hanya efektif bila diimbangi kesiapan dan partisipasi warganya.",
  },
  {
    id: "tbg-45",
    questionType: "argumen",
    topicTag: "Kerja Sama Antarnegara",
    caseContext:
      "Pernyataan: 'Ketahanan wilayah yang kuat di dalam negeri merupakan syarat penting agar Indonesia memiliki posisi tawar setara dalam kerja sama internasional.'",
    question:
      "Manakah argumen berikut yang paling MENGUATKAN pernyataan tersebut?",
    options: [
      "Indonesia memiliki luas wilayah perairan yang lebih besar daripada daratannya.",
      "Negara dengan stabilitas ekonomi, infrastruktur, dan penguasaan teknologi yang kuat mampu menegosiasikan kerja sama saling menguntungkan (seperti imbal dagang alutsista) dan terhindar dari ketergantungan sepihak.",
      "Kerja sama bilateral melibatkan dua negara yang memiliki hubungan diplomatik.",
      "Setiap negara di dunia memiliki perbedaan kondisi iklim dan topografi.",
    ],
    correctIndex: 1,
    explanation:
      "Ketahanan wilayah dan kerja sama antarnegara saling menopang: ketahanan domestik yang kuat meningkatkan daya tawar diplomasi agar kerja sama tetap setara.",
  },
];
