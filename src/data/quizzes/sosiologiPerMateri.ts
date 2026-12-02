import { QuizQuestion } from "../quizTypes";

// 1. TOPIK: PERUBAHAN SOSIAL (10 Soal)
export const perubahanSosialQuestions: QuizQuestion[] = [
  {
    id: "ps-1",
    questionType: "konsep",
    topicTag: "Perubahan Sosial",
    question:
      "Menurut William F. Ogburn, perubahan sosial akibat pengaruh teknologi berlangsung melalui tiga mekanisme utama, yaitu...",
    options: [
      "Asimilasi, akulturasi, dan difusi",
      "Invention, discovery, dan diffusion",
      "Diferensiasi, inklusi, dan generalisasi nilai",
      "Teologis, metafisik, dan positivis",
    ],
    correctIndex: 1,
    explanation:
      "William F. Ogburn merumuskan tiga mekanisme perubahan akibat teknologi: invention (kombinasi elemen lama), discovery (penemuan cara baru), dan diffusion (penyebaran ke wilayah lain).",
  },
  {
    id: "ps-2",
    questionType: "konsep",
    topicTag: "Perubahan Sosial",
    question:
      "Auguste Comte menjelaskan perkembangan pemikiran manusia melalui Hukum Tiga Tahap yang urutannya adalah...",
    options: [
      "Metafisik → Teologis → Positivis",
      "Positivis → Metafisik → Teologis",
      "Teologis → Metafisik → Positivis",
      "Tradisional → Transisi → Modern",
    ],
    correctIndex: 2,
    explanation:
      "Hukum Tiga Tahap Auguste Comte bergerak dari tahap teologis (supranatural), berlanjut ke metafisik (filsafat abstrak), menuju positivis (ilmiah dan empiris).",
  },
  {
    id: "ps-3",
    questionType: "konsep",
    topicTag: "Perubahan Sosial",
    question:
      "Dalam teori fungsionalis Talcott Parsons, ketika perubahan pada satu unsur mengguncang sistem sosial, masyarakat menjaga keseimbangan melalui empat proses, yakni...",
    options: [
      "Diferensiasi, peningkatan adaptif, inklusi, dan generalisasi nilai",
      "Revolusi, evolusi, konflik kelas, dan sintesis",
      "Invention, discovery, diffusion, dan reorganisasi",
      "Urbanisasi, industrialisasi, modernisasi, dan globalisasi",
    ],
    correctIndex: 0,
    explanation:
      "Talcott Parsons menekankan penyesuaian sistem sosial agar kembali seimbang melalui diferensiasi, peningkatan adaptif, inklusi, dan generalisasi nilai.",
  },
  {
    id: "ps-4",
    questionType: "konsep",
    topicTag: "Perubahan Sosial",
    question:
      "Perubahan sosial yang menggambarkan bahwa peradaban mengalami fase kelahiran, pertumbuhan, dan keruntuhan secara berulang termasuk pola perubahan...",
    options: ["Linier", "Multilinier", "Siklus", "Direncanakan"],
    correctIndex: 2,
    explanation:
      "Pola perubahan siklus memandang sejarah dan peradaban bergerak melingkar melalui fase lahir, tumbuh, puncak, dan runtuh yang berulang.",
  },
  {
    id: "ps-5",
    questionType: "konsep",
    topicTag: "Perubahan Sosial",
    question:
      "Manakah kombinasi faktor yang berperan sebagai PENGHAMBAT laju perubahan sosial di masyarakat?",
    options: [
      "Heterogenitas penduduk dan orientasi masa depan",
      "Pemerataan pendidikan dan kontak budaya luar",
      "Homogenitas penduduk, isolasi geografis, dan adat istiadat yang kaku",
      "Kemajuan teknologi informasi dan mobilitas vertikal",
    ],
    correctIndex: 2,
    explanation:
      "Isolasi geografis, penduduk yang homogen, serta sikap tradisional atau adat yang sangat mengikat memperlambat penerimaan hal-hal baru.",
  },
  {
    id: "ps-6",
    questionType: "konsep",
    topicTag: "Perubahan Sosial",
    question:
      "Indonesia diprediksi mengalami Bonus Demografi pada 2020–2045 dengan proporsi penduduk usia produktif (15–64 tahun) mencapai sekitar 70%. Agar tidak memicu pengangguran dan konflik sosial, langkah paling strategis adalah...",
    options: [
      "Membatasi akses pendidikan tinggi agar warga cepat bekerja",
      "Meningkatkan kualitas pendidikan, pelatihan keterampilan, dan penciptaan lapangan kerja",
      "Menghentikan arus investasi dan teknologi otomasi",
      "Mendorong migrasi penduduk desa secara besar-besaran ke ibu kota",
    ],
    correctIndex: 1,
    explanation:
      "Bonus demografi hanya menjadi motor pembangunan jika didukung kualitas SDM (pendidikan/keterampilan) dan ketersediaan lapangan kerja.",
  },
  {
    id: "ps-7",
    questionType: "konsep",
    topicTag: "Perubahan Sosial",
    question:
      "Pudarnya norma dan nilai sosial lama akibat perubahan cepat sebelum aturan baru terbentuk disebut..., sehingga diperlukan upaya...",
    options: [
      "Culture shock; asimilasi",
      "Disorganisasi; reorganisasi",
      "Culture lag; akulturasi",
      "Difusi; inovasi",
    ],
    correctIndex: 1,
    explanation:
      "Disorganisasi adalah melemahnya norma/lembaga akibat perubahan sosial, yang harus diatasi melalui reorganisasi (pembentukan aturan dan tatanan baru).",
  },
  {
    id: "ps-8",
    questionType: "studi-kasus",
    topicTag: "Perubahan Sosial",
    caseContext:
      "Penerapan kode batang Quick Response Code Indonesian Standard (QRIS) membuat pembayaran non-tunai menyebar luas hingga ke pedagang kaki lima, meskipun sebagian warga lanjut usia tetap memilih pembayaran tunai tatap muka karena merasa lebih aman.",
    question:
      "Berdasarkan wacana tersebut, pernyataan sosiologis yang paling tepat adalah...",
    options: [
      "QRIS bukan perubahan sosial karena belum digunakan 100% penduduk.",
      "Penggunaan QRIS merupakan perubahan kecil yang hanya berdampak pada perbankan.",
      "Fenomena tersebut menunjukkan modernisasi sistem transaksi sekaligus perbedaan kecepatan adaptasi antar-kelompok masyarakat.",
      "Warga yang tetap memakai uang tunai mengalami disorganisasi sosial berat.",
    ],
    correctIndex: 2,
    explanation:
      "QRIS adalah wujud modernisasi dan perubahan sosial besar pada pola transaksi, sementara perbedaan respons warga mencerminkan variasi kemampuan adaptasi.",
  },
  {
    id: "ps-9",
    questionType: "studi-kasus",
    topicTag: "Perubahan Sosial",
    caseContext:
      "Desa Melikan dan Desa Paseban di Kabupaten Klaten sama-sama memiliki tradisi kerajinan gerabah dan terdampak gempa 2006. Perajin Desa Melikan berinovasi menciptakan desain gerabah modern untuk wisatawan sehingga usahanya bertahan, sedangkan perajin gerabah di Dukuh Dolon, Desa Paseban menyusut dari 77 KK (2014) menjadi 20 KK (2018).",
    question:
      "Faktor utama yang membedakan keberhasilan adaptasi perubahan sosial kedua desa tersebut adalah...",
    options: [
      "Perbedaan kondisi geografis yang sangat ekstrem antar kedua desa",
      "Keterbukaan untuk berinovasi menyesuaikan selera pasar dibanding mempertahankan pola lama tanpa pembaruan",
      "Bantuan modal asing yang hanya masuk ke Desa Paseban",
      "Larangan adat di Desa Melikan untuk menjual gerabah ke luar daerah",
    ],
    correctIndex: 1,
    explanation:
      "Perajin Desa Melikan melakukan adaptasi kreatif (inovasi desain mengikuti selera pasar wisata), sementara Desa Paseban terkendala kurangnya pembaruan dan regenerasi.",
  },
  {
    id: "ps-10",
    questionType: "studi-kasus",
    topicTag: "Perubahan Sosial",
    caseContext:
      "Pembangunan kota-kota besar yang terpusat menarik arus urbanisasi tinggi sehingga memunculkan permukiman padat di pinggiran kota dan kepadatan ekstrem seperti di Pulau Bungin, NTB.",
    question:
      "Dalam klasifikasi bentuk perubahan sosial, munculnya kepadatan permukiman akibat daya tarik pembangunan kota dikategorikan sebagai...",
    options: [
      "Perubahan direncanakan yang memicu dampak lanjutan tidak direncanakan",
      "Perubahan kecil yang berlangsung secara siklus",
      "Perubahan evolusi yang tidak memengaruhi struktur ruang",
      "Perubahan metafisik yang bersifat homogen",
    ],
    correctIndex: 0,
    explanation:
      "Pembangunan kota adalah perubahan yang direncanakan, namun lonjakan kepadatan permukiman dan slum area merupakan dampak lanjutan yang tidak direncanakan.",
  },
];

// 2. TOPIK: GLOBALISASI (10 Soal)
export const globalisasiQuestions: QuizQuestion[] = [
  {
    id: "gl-1",
    questionType: "konsep",
    topicTag: "Globalisasi",
    question:
      "George Ritzer mendefinisikan globalisasi sebagai proses transplanet (transplanetary process) yang ditandai oleh meningkatnya...",
    options: [
      "Isolasi teritorial antarnegara bangsa",
      "Likuiditas dan arus multiarah orang, objek, tempat, serta informasi",
      "Dominasi militer satu blok negara atas blok lainnya",
      "Ketergantungan penuh pada pertanian subsisten",
    ],
    correctIndex: 1,
    explanation:
      "George Ritzer menekankan meningkatnya likuiditas (kemudahan bergerak/berpindah) dan arus multiarah lintas planet.",
  },
  {
    id: "gl-2",
    questionType: "konsep",
    topicTag: "Globalisasi",
    question:
      "Dua ciri utama globalisasi yang membuat aktivitas korporasi dan perdagangan tidak lagi terikat batas negara bangsa tertentu adalah...",
    options: [
      "Sentralisasi dan birokratisasi",
      "Deteritorialisasi dan trans-nasionalisme",
      "Etnosentrisme dan partikularisme",
      "Homogenisasi dan asimilasi paksa",
    ],
    correctIndex: 1,
    explanation:
      "Deteritorialisasi (bisnis tak lagi terikat satu teritori) dan trans-nasionalisme (operasi melampaui batas negara) merupakan dua ciri utama globalisasi.",
  },
  {
    id: "gl-3",
    questionType: "konsep",
    topicTag: "Globalisasi",
    question:
      "Dalam Teori Sistem Dunia Immanuel Wallerstein, negara-negara industri maju seperti kelompok G7 yang menguasai modal, teknologi, dan keputusan ekonomi global disebut...",
    options: [
      "Negara Periferi (Peripheral)",
      "Negara Semi-Periferi (Semi-Peripheral)",
      "Negara Pusat (Core)",
      "Negara Agraris Tradisional",
    ],
    correctIndex: 2,
    explanation:
      "Wallerstein membagi sistem dunia menjadi negara Core (pusat/G7), Semi-Periferi (negara berkembang besar/G20), dan Periferi (pinggiran).",
  },
  {
    id: "gl-4",
    questionType: "konsep",
    topicTag: "Globalisasi",
    question:
      "Kemenangan kebijakan ekonomi-politik neoliberalisme sejak tahun 1980-an yang dipelopori Margaret Thatcher dan Ronald Reagan mendorong fenomena global berupa...",
    options: [
      "Nasionalisasi seluruh perusahaan asing oleh negara",
      "Perdagangan bebas, privatisasi BUMN, dan berkurangnya campur tangan negara",
      "Penutupan pasar domestik melalui tarif impor 100%",
      "Penghapusan lembaga keuangan internasional seperti WTO dan IMF",
    ],
    correctIndex: 1,
    explanation:
      "Neoliberalisme mengutamakan pasar bebas, perluasan modal swasta, privatisasi BUMN, dan minimalisasi intervensi negara.",
  },
  {
    id: "gl-5",
    questionType: "konsep",
    topicTag: "Globalisasi",
    question:
      "Perbedaan mendasar antara Multi-National Corporation (MNC) dan Trans-National Corporation (TNC) dalam pendekatan kapitalisme global adalah...",
    options: [
      "MNC hanya bergerak di bidang pertanian, sedangkan TNC di bidang jasa",
      "MNC berpusat di satu negara asal dengan cabang di banyak negara, sedangkan TNC terikat sebagai satu kesatuan manajemen global lintas negara",
      "MNC milik pemerintah, sedangkan TNC milik lembaga nirlaba PBB",
      "MNC tidak mencari keuntungan, sedangkan TNC berorientasi ekspor",
    ],
    correctIndex: 1,
    explanation:
      "MNC memiliki kantor pusat jelas di satu negara induk dengan cabang luar negeri, sedangkan TNC beroperasi lintas negara sebagai satu kesatuan ekonomi dan manajemen global.",
  },
  {
    id: "gl-6",
    questionType: "konsep",
    topicTag: "Globalisasi",
    question:
      "Marshall McLuhan menyebut masyarakat dunia modern sebagai 'kampung global' (global village) karena...",
    options: [
      "Seluruh penduduk dunia kembali tinggal di pedesaan agraris",
      "Persebaran informasi lewat media massa dan internet mengekspos peristiwa dunia nyaris seketika",
      "Pemerintahan seluruh negara dilebur menjadi satu pemerintahan tunggal",
      "Bahasa daerah menggantikan seluruh bahasa internasional",
    ],
    correctIndex: 1,
    explanation:
      "Media massa dan internet menyebarkan citra, ide, dan berita secara instan sehingga peristiwa jauh terasa dekat seperti di satu kampung.",
  },
  {
    id: "gl-7",
    questionType: "konsep",
    topicTag: "Globalisasi",
    question:
      "Menurut penelitian Cuervo-Cazurra et al. (2020), sikap skeptis atau penolakan masyarakat terhadap globalisasi didorong oleh tiga faktor utama, yaitu...",
    options: [
      "Inovasi, efisiensi, dan literasi",
      "Perbedaan (ketimpangan), pengaruh (dominasi eksternal), dan identitas",
      "Urbanisasi, industrialisasi, dan demokratisasi",
      "Komunikasi, transportasi, dan investasi",
    ],
    correctIndex: 1,
    explanation:
      "Skeptisme globalisasi muncul akibat kerentanan ketimpangan kekayaan (perbedaan), ketidakmampuan mengontrol keputusan pihak luar (pengaruh), dan ancaman hilangnya jati diri (identitas).",
  },
  {
    id: "gl-8",
    questionType: "studi-kasus",
    topicTag: "Globalisasi",
    caseContext:
      "Peningkatan investasi asing (FDI) di kawasan industri Kota Batam menyerap ribuan tenaga kerja muda lulusan SMA dari berbagai provinsi. Namun, sebagian besar pekerja berada pada posisi operator berupah minimum dengan sistem kontrak jangka pendek, sementara keuntungan terbesar mengalir ke perusahaan induk di luar negeri.",
    question:
      "Fenomena pada kasus Batam tersebut paling tepat dianalisis menggunakan konsep...",
    options: [
      "Glokalisasi budaya lokal yang sukses menembus pasar global",
      "Dependensi (ketergantungan) asimetris dalam sistem kapitalisme global",
      "Kosmopolitanisme yang menghapus seluruh kesenjangan kelas",
      "Revolusi agraris berbasis kearifan lokal",
    ],
    correctIndex: 1,
    explanation:
      "Dalam teori dependensi Wallerstein, investasi asing di negara berkembang menyerap tenaga kerja murah tetapi nilai tambah terbesar dinikmati pemilik modal negara inti.",
  },
  {
    id: "gl-9",
    questionType: "studi-kasus",
    topicTag: "Globalisasi",
    caseContext:
      "Data UNESCO menunjukkan bahwa arus budaya global yang masif melalui media massa dan internet mengancam keberlangsungan bahasa daerah; di Indonesia tercatat setidaknya 14 dari sekitar 127 suku bangsa telah punah.",
    question:
      "Gejala pada kasus tersebut merupakan dampak negatif globalisasi yang dijelaskan dalam pendekatan...",
    options: [
      "Budaya global berupa homogenisasi atau penyeragaman budaya",
      "Politik global berupa pembentukan blok pertahanan militer",
      "Ekonomi digital berupa perluasan pasar UMKM lokal",
      "Agama berupa dialog lintas umat beragama",
    ],
    correctIndex: 0,
    explanation:
      "Pendekatan budaya global menyoroti penyeragaman (homogenisasi) gaya hidup dan bahasa akibat dominasi media global yang mengancam identitas lokal.",
  },
  {
    id: "gl-10",
    questionType: "studi-kasus",
    topicTag: "Globalisasi",
    caseContext:
      "Pemerintah Indonesia menjadi tuan rumah KTT G20 untuk memperkuat kolaborasi pemulihan ekonomi dan transisi energi dunia. Di saat yang sama, berbagai komunitas di kota-kota Indonesia turut berpartisipasi dalam gerakan global Earth Hour dengan memadamkan lampu selama satu jam.",
    question:
      "Kedua fenomena tersebut mencerminkan sikap kelompok proglobalisasi karena...",
    options: [
      "Menolak seluruh bentuk kerja sama multilateral dan perdagangan lintas negara",
      "Memanfaatkan konektivitas global untuk menyelesaikan tantangan ekonomi dan krisis iklim secara kolektif",
      "Mewajibkan seluruh negara menyeragamkan sistem politiknya",
      "Menghapus peran masyarakat lokal dalam isu lingkungan hidup",
    ],
    correctIndex: 1,
    explanation:
      "Kelompok proglobalisasi memandang integrasi dan kerja sama multilateral (G20 maupun Earth Hour) penting untuk kemakmuran bersama dan penanganan isu global.",
  },
];

// 3. TOPIK: MASYARAKAT DIGITAL (10 Soal)
export const masyarakatDigitalQuestions: QuizQuestion[] = [
  {
    id: "md-1",
    questionType: "konsep",
    topicTag: "Masyarakat Digital",
    question:
      "Menurut Dufva & Dufva (2019), karakteristik utama interaksi dalam masyarakat digital adalah...",
    options: [
      "Hanya dapat berlangsung apabila kedua pihak bertemu secara fisik di ruang publik",
      "Eksistensi dan interaksi sosial berlangsung di dunia maya yang disimulasikan oleh perangkat elektronik dan jaringan internet",
      "Menghilangkan seluruh aktivitas transaksi ekonomi dan pendidikan",
      "Menggantikan internet dengan jaringan telepon kabel rumah tangga",
    ],
    correctIndex: 1,
    explanation:
      "Masyarakat digital berinteraksi melalui dunia maya yang disimulasikan teknologi sehingga terasa dekat meski terpisah jarak fisik.",
  },
  {
    id: "md-2",
    questionType: "konsep",
    topicTag: "Masyarakat Digital",
    question:
      "Menurut Kuswarno (2015), pergeseran peran masyarakat dalam arus informasi di era digital ditandai oleh perubahan dari...",
    options: [
      "Produsen informasi menjadi konsumen informasi pasif",
      "Sekadar pencari/penerima informasi menjadi pengolah, pembuat, dan penyebar konten (content creator)",
      "Pengguna media sosial menjadi pengguna surat pos konvensional",
      "Kelompok heterogen menjadi komunitas terisolasi",
    ],
    correctIndex: 1,
    explanation:
      "Media digital membuka ruang bagi setiap individu untuk memproduksi, mengolah, dan menyebarkan konten secara mandiri.",
  },
  {
    id: "md-3",
    questionType: "konsep",
    topicTag: "Masyarakat Digital",
    question:
      "Berdasarkan survei Badan Pusat Statistik (BPS), pemanfaatan internet oleh masyarakat Indonesia paling dominan digunakan untuk mengakses...",
    options: [
      "Layanan perbankan korporasi internasional",
      "Media sosial, informasi/berita, dan hiburan",
      "Pemrograman perangkat keras satelit",
      "Jaringan telepon kabel rumah tangga",
    ],
    correctIndex: 1,
    explanation:
      "Survei BPS menunjukkan penggunaan internet terbesar berturut-turut untuk media sosial (95,56%), informasi/berita (79,04%), dan hiburan (77,60%).",
  },
  {
    id: "md-4",
    questionType: "konsep",
    topicTag: "Masyarakat Digital",
    question:
      "Dalam Teori Generasi, kelompok yang lahir pada rentang tahun 1995–2010 dan dikenal sebagai generasi internet sejati dengan kemampuan multitasking lintas aplikasi digital adalah...",
    options: [
      "Baby Boomer",
      "Generasi X",
      "Generasi Y (Milenial)",
      "Generasi Z",
    ],
    correctIndex: 3,
    explanation:
      "Generasi Z (1995–2010) akrab dengan gawai cerdas sejak lahir dan terbiasa menjalankan banyak aktivitas digital secara bersamaan.",
  },
  {
    id: "md-5",
    questionType: "konsep",
    topicTag: "Masyarakat Digital",
    question:
      "Perbedaan karakteristik kepribadian antara generasi Baby Boomer (1946–1964) dengan Generasi X (1965–1980) dalam menyikapi perubahan adalah...",
    options: [
      "Baby Boomer tumbuh dengan smartphone, sedangkan Generasi X menolak teknologi",
      "Baby Boomer cenderung konservatif dan fokus pada kemapanan pascaperang, sedangkan Generasi X mulai akrab dengan PC awal dan lebih terbuka mencoba hal baru",
      "Baby Boomer sangat menyukai risiko bisnis digital, sedangkan Generasi X bersifat kolot",
      "Keduanya memiliki pola konsumsi media yang identik tanpa perbedaan",
    ],
    correctIndex: 1,
    explanation:
      "Baby Boomer memegang teguh nilai tradisional dan stabilitas pascaperang, sedangkan Generasi X tumbuh pada era awal PC, TV kabel, dan lebih terbuka pada budaya baru.",
  },
  {
    id: "md-6",
    questionType: "konsep",
    topicTag: "Masyarakat Digital",
    question:
      "Menurut Laudon & Traver (2009), sistem electronic-commerce (e-commerce) berfungsi untuk...",
    options: [
      "Menghapus seluruh peran produsen dalam rantai distribusi",
      "Menghubungkan penyedia jasa/barang dan konsumen secara elektronik melalui jaringan internet dan komputer",
      "Membatasi transaksi perdagangan hanya dalam satu kecamatan",
      "Menggantikan mata uang resmi negara dengan barter",
    ],
    correctIndex: 1,
    explanation:
      "E-commerce memfasilitasi pertukaran barang, pelayanan, dan informasi secara elektronik antara penjual dan pembeli lewat internet.",
  },
  {
    id: "md-7",
    questionType: "konsep",
    topicTag: "Masyarakat Digital",
    question:
      "Manakah yang merupakan tantangan struktural bagi tenaga kerja Indonesia di tengah pesatnya digitalisasi dan otomatisasi?",
    options: [
      "Meningkatnya efisiensi waktu dan biaya distribusi",
      "Terbukanya peluang inovasi ide bisnis baru dengan modal rendah",
      "Berkurangnya kebutuhan tenaga kerja manusia untuk tugas rutin sehingga pekerja kurang terampil berisiko menganggur",
      "Bertambahnya proyeksi jumlah konsumen e-commerce pada 2030",
    ],
    correctIndex: 2,
    explanation:
      "Otomatisasi menggantikan pekerjaan rutin; tanpa peningkatan keterampilan (upskilling), pekerja berpendidikan/keterampilan rendah rentan tersingkir.",
  },
  {
    id: "md-8",
    questionType: "studi-kasus",
    topicTag: "Masyarakat Digital",
    caseContext:
      "Di sebuah ruang keluarga saat makan malam bersama, ayah, ibu, dan kedua anaknya duduk di meja yang sama tetapi masing-masing sibuk menatap layar ponsel tanpa saling bercakap-cakap.",
    question:
      "Fenomena sosial pada kasus tersebut disebut..., dan dampak sosiologis utamanya adalah...",
    options: [
      "Glokalisasi; memperkuat solidaritas mekanik keluarga",
      "Phubbing; menghambat interaksi intens serta proses transfer nilai dan norma dalam keluarga",
      "Diffusion; mempercepat mobilitas sosial antar-generasi",
      "Kosmopolitanisme; meningkatkan kepekaan sosial remaja",
    ],
    correctIndex: 1,
    explanation:
      "Phubbing menjauhkan orang yang dekat secara fisik dan melemahkan fungsi keluarga sebagai agen sosialisasi utama nilai dan norma.",
  },
  {
    id: "md-9",
    questionType: "studi-kasus",
    topicTag: "Masyarakat Digital",
    caseContext:
      "Seorang pelajar di Kalimantan dapat menjelajahi ruang pamer dan koleksi artefak bersejarah Museum Nasional Indonesia di Jakarta melalui layanan virtual tour berbasis web dari laptopnya.",
    question:
      "Manfaat positif masyarakat digital yang tergambar dalam kasus tersebut adalah...",
    options: [
      "Menghilangkan kebutuhan pelestarian benda cagar budaya secara fisik",
      "Mengatasi hambatan jarak geografis dalam pemerataan akses edukasi dan literasi budaya",
      "Mendorong sikap individualisme dan konsumerisme pelajar",
      "Menggantikan seluruh peran guru sejarah di sekolah",
    ],
    correctIndex: 1,
    explanation:
      "Teknologi digital memperluas akses pendidikan dan pengetahuan budaya secara merata tanpa terkendala jarak dan biaya perjalanan.",
  },
  {
    id: "md-10",
    questionType: "studi-kasus",
    topicTag: "Masyarakat Digital",
    caseContext:
      "Data Kementerian Koordinator Bidang Perekonomian mencatat bahwa UMKM menyumbang 61,07% terhadap PDB Indonesia, namun baru sekitar 21% pelaku UMKM yang memanfaatkan platform e-commerce dan 14,37% yang mampu mengekspor produknya.",
    question:
      "Langkah paling strategis untuk mengoptimalkan peluang era digital berdasarkan data tersebut adalah...",
    options: [
      "Menutup akses marketplace asing agar UMKM berjualan secara tatap muka saja",
      "Menyelenggarakan pendampingan literasi digital, pemasaran online, dan peningkatan standar mutu produk UMKM",
      "Mewajibkan seluruh UMKM meminjam utang luar negeri dalam jumlah besar",
      "Mengurangi produksi barang lokal dan fokus mengimpor barang jadi",
    ],
    correctIndex: 1,
    explanation:
      "Pendampingan digitalisasi pemasaran (onboarding e-commerce) dan peningkatan kualitas produk membantu 79% UMKM lainnya menembus pasar nasional maupun ekspor.",
  },
];

// 4. TOPIK: MASALAH SOSIAL AKIBAT GLOBALISASI & ERA DIGITAL (10 Soal)
export const masalahGlobalisasiDigitalQuestions: QuizQuestion[] = [
  {
    id: "mg-1",
    questionType: "konsep",
    topicTag: "Masalah Globalisasi & Digital",
    question:
      "Perbedaan mendasar antara perubahan sosial dan transformasi sosial menurut Rabie (2013) serta Vashum (2020) adalah...",
    options: [
      "Perubahan sosial bersifat radikal dan mendadak, sedangkan transformasi sosial selalu lambat",
      "Perubahan sosial berlangsung terus-menerus, sedangkan transformasi sosial bersifat radikal, mendadak, dan menata ulang seluruh aspek kehidupan",
      "Perubahan sosial hanya terjadi di desa, sedangkan transformasi sosial hanya di kota",
      "Transformasi sosial tidak pernah menimbulkan masalah sosial",
    ],
    correctIndex: 1,
    explanation:
      "Transformasi sosial bersifat mendadak dan menyeluruh (seperti perubahan sistem global pasca Perang Dingin), sehingga lebih berpotensi memicu guncangan dan masalah sosial.",
  },
  {
    id: "mg-2",
    questionType: "konsep",
    topicTag: "Masalah Globalisasi & Digital",
    question:
      "Program Management of Social Transformations (MOST) yang digagas UNESCO pada tahun 1994 bertujuan untuk...",
    options: [
      "Mengendalikan harga minyak dunia melalui kartel perdagangan",
      "Mendorong riset ilmu sosial lintas disiplin dan menghubungkannya dengan kebijakan publik untuk mengatasi dampak tekanan global",
      "Menyeragamkan bahasa nasional negara-negara berkembang",
      "Menggantikan peran pemerintah daerah dalam pembangunan desa",
    ],
    correctIndex: 1,
    explanation:
      "UNESCO MOST menjembatani penelitian ilmu sosial dengan perumusan kebijakan publik guna menangani konflik multikultural, urbanisasi, dan tekanan global.",
  },
  {
    id: "mg-3",
    questionType: "konsep",
    topicTag: "Masalah Globalisasi & Digital",
    question:
      "Menurut Kwame Nkrumah (1965), neokolonialisme pada era modern dijalankan melalui cara-cara berikut, KECUALI...",
    options: [
      "Dominasi perusahaan multinasional dan kapitalisme global",
      "Ketergantungan pinjaman/utang luar negeri dan investasi asing",
      "Pengaruh ideologi, budaya, dan kebijakan ekonomi-moneter",
      "Pendudukan wilayah secara langsung melalui invasi militer kolonial klasik",
    ],
    correctIndex: 3,
    explanation:
      "Neokolonialisme adalah penjajahan gaya baru tanpa kontrol militer langsung, melainkan melalui sarana ekonomi, utang, perusahaan multinasional, dan budaya.",
  },
  {
    id: "mg-4",
    questionType: "konsep",
    topicTag: "Masalah Globalisasi & Digital",
    question:
      "Perbedaan antara konsumerisme dan hedonisme sebagai masalah sosial era digital adalah...",
    options: [
      "Konsumerisme adalah gaya hidup berhemat, sedangkan hedonisme adalah kerja keras",
      "Konsumerisme adalah pola konsumsi barang/jasa berlebihan karena keinginan bukan kebutuhan, sedangkan hedonisme adalah pandangan hidup yang menjadikan kenikmatan materi sebagai tujuan utama",
      "Konsumerisme hanya terjadi di dunia nyata, sedangkan hedonisme hanya di gim online",
      "Keduanya merupakan sikap positif untuk memajukan industri kreatif",
    ],
    correctIndex: 1,
    explanation:
      "Konsumerisme berfokus pada perilaku belanja/konsumsi berlebihan di luar kebutuhan pokok, sedangkan hedonisme menempatkan kesenangan materi di atas norma sosial dan agama.",
  },
  {
    id: "mg-5",
    questionType: "konsep",
    topicTag: "Masalah Globalisasi & Digital",
    question:
      "Dalam prinsip 5R pengelolaan sampah dan pelestarian lingkungan, urutan langkah yang paling mengutamakan pencegahan dari hulu adalah...",
    options: [
      "Recycle → Repair → Reuse → Reduce → Refuse",
      "Refuse → Reduce → Reuse → Repair → Recycle",
      "Reuse → Recycle → Refuse → Repair → Reduce",
      "Repair → Refuse → Recycle → Reduce → Reuse",
    ],
    correctIndex: 1,
    explanation:
      "Prinsip 5R dimulai dari pencegahan paling awal: Refuse (menolak), Reduce (mengurangi), Reuse (memakai ulang), Repair (memperbaiki), dan Recycle (mendaur ulang).",
  },
  {
    id: "mg-6",
    questionType: "konsep",
    topicTag: "Masalah Globalisasi & Digital",
    question:
      "Kelelahan fisik dan mental akibat intensitas tinggi menatap layar dan menggunakan media digital disebut..., sedangkan rasa cemas berlebihan saat jauh dari ponsel disebut...",
    options: [
      "Phubbing; social climbing",
      "Digital fatigue; nomophobia",
      "Culture shock; cultural lag",
      "Cyber crime; disorganisasi",
    ],
    correctIndex: 1,
    explanation:
      "Digital fatigue adalah kelelahan fisik-mental akibat paparan media digital berlebih, sedangkan nomophobia adalah ketakutan/kecemasan saat tidak memegang ponsel.",
  },
  {
    id: "mg-7",
    questionType: "konsep",
    topicTag: "Masalah Globalisasi & Digital",
    question:
      "Jenis kejahatan siber yang dilakukan dengan menyusup secara ilegal ke jaringan komputer (peretasan) atau menyebarkan virus untuk merusak sistem disebut...",
    options: [
      "Cyber-dependent crimes",
      "Social climbing",
      "Dropshipping",
      "Glokalisasi",
    ],
    correctIndex: 0,
    explanation:
      "Cyber-dependent crimes (McGuire & Dowling) adalah kejahatan yang hanya bisa dilakukan menggunakan komputer/jaringan TIK, seperti peretasan dan malware.",
  },
  {
    id: "mg-8",
    questionType: "studi-kasus",
    topicTag: "Masalah Globalisasi & Digital",
    caseContext:
      "Seorang pengguna media sosial sering mengunggah foto kartu identitas, tiket perjalanan lengkap dengan kode batang, serta lokasi rumah secara real-time demi meraih pengakuan status sosial (pansos). Beberapa hari kemudian, akun dompet digitalnya diretas melalui rekayasa sosial.",
    question:
      "Pelajaran utama dari kasus tersebut terkait krisis identitas dan keamanan siber adalah...",
    options: [
      "Mengunggah data pribadi di media sosial aman selama akun bersifat publik",
      "Pencarian eksistensi berlebihan (social climbing) dapat memicu kebocoran data pribadi yang dimanfaatkan pelaku kejahatan siber",
      "Kode OTP sebaiknya dibagikan kepada pihak yang mengaku petugas bank",
      "Kejahatan siber hanya menargetkan perusahaan multinasional besar",
    ],
    correctIndex: 1,
    explanation:
      "Jejak digital dan data sensitif yang diunggah demi citra media sosial memudahkan pelaku kejahatan siber membobol akun pengguna.",
  },
  {
    id: "mg-9",
    questionType: "studi-kasus",
    topicTag: "Masalah Globalisasi & Digital",
    caseContext:
      "Di sejumlah daerah bekas konsesi pertambangan komoditas ekspor, ditemukan lubang-lubang galian raksasa yang dibiarkan terbuka tanpa reklamasi sehingga membahayakan keselamatan warga sekitar dan mencemari sumber air.",
    question:
      "Akar masalah sosiologis dan ekologis dari fenomena tersebut adalah...",
    options: [
      "Penerapan prinsip 5R yang terlalu ketat oleh perusahaan tambang",
      "Model pembangunan berorientasi keuntungan ekonomi jangka pendek yang mengabaikan keberlanjutan lingkungan dan hak warga lokal",
      "Menurunnya permintaan bahan baku industri di pasar global",
      "Terlalu kuatnya kontrol masyarakat adat terhadap izin pertambangan",
    ],
    correctIndex: 1,
    explanation:
      "Eksploitasi sumber daya alam untuk memenuhi permintaan pasar global tanpa pengawasan dan reklamasi memicu kerusakan lingkungan jangka panjang.",
  },
  {
    id: "mg-10",
    questionType: "studi-kasus",
    topicTag: "Masalah Globalisasi & Digital",
    caseContext:
      "Berbagai daerah di Indonesia memiliki arsitektur rumah adat tradisional—seperti Rumah Gadang, Omo Hada di Nias, dan Rumah Joglo—yang terbukti lentur meredam getaran saat terjadi gempa bumi.",
    question:
      "Hal tersebut menunjukkan bahwa salah satu upaya efektif menghadapi tantangan globalisasi adalah...",
    options: [
      "Mengganti seluruh bangunan tradisional dengan gedung kaca bertingkat",
      "Memelihara dan mengaktualisasikan kearifan lokal yang terbukti adaptif terhadap kondisi alam",
      "Menolak seluruh ilmu teknik sipil modern",
      "Membatasi interaksi masyarakat adat dengan dunia luar",
    ],
    correctIndex: 1,
    explanation:
      "Kearifan lokal menyimpan pengetahuan ekologis dan mitigasi bencana yang bernilai tinggi sehingga perlu dijaga dan diadaptasikan.",
  },
];

// 5. TOPIK: PEMBERDAYAAN KOMUNITAS BERBASIS KEARIFAN LOKAL (10 Soal)
export const pemberdayaanKomunitasQuestions: QuizQuestion[] = [
  {
    id: "pk-1",
    questionType: "konsep",
    topicTag: "Pemberdayaan Komunitas",
    question:
      "Menurut Soerjono Soekanto, ciri ikatan sosial yang melekat kuat dalam suatu komunitas lokal adalah adanya...",
    options: [
      "Persaingan bebas tanpa ikatan norma",
      "Rasa seperasaan, sepenanggungan, dan saling membutuhkan",
      "Hubungan kontraktual yang murni berorientasi laba",
      "Ketergantungan penuh pada bantuan luar negeri",
    ],
    correctIndex: 1,
    explanation:
      "Soerjono Soekanto menjelaskan bahwa komunitas memiliki ikatan keanggotaan erat yang dilandasi rasa seperasaan, sepenanggungan, dan saling membutuhkan.",
  },
  {
    id: "pk-2",
    questionType: "konsep",
    topicTag: "Pemberdayaan Komunitas",
    question:
      "Kearifan lokal masyarakat Bali dalam organisasi irigasi Subak dilandasi filosofi Tri Hita Karana yang mengatur harmoni hubungan antara manusia dengan...",
    options: [
      "Pemerintah pusat, investor asing, dan pasar ekspor",
      "Tuhan (Parahyangan), sesama manusia (Pawongan), dan alam lingkungan (Palemahan)",
      "Teknologi digital, modal finansial, dan birokrasi",
      "Masa lalu, masa kini, dan masa depan",
    ],
    correctIndex: 1,
    explanation:
      "Tri Hita Karana terdiri atas Parahyangan (manusia–Tuhan), Pawongan (manusia–sesama), dan Palemahan (manusia–alam) yang tertuang dalam awig-awig.",
  },
  {
    id: "pk-3",
    questionType: "konsep",
    topicTag: "Pemberdayaan Komunitas",
    question:
      "Menurut United Nations (2012) dan Mardikanto (2013), indikator utama keberhasilan program pemberdayaan masyarakat adalah...",
    options: [
      "Ketergantungan warga pada bantuan tunai pemerintah setiap bulan",
      "Terwujudnya kemandirian masyarakat sebagai subjek penggerak perubahan dalam menyelesaikan masalah hidupnya",
      "Berpindahnya seluruh pemuda desa ke kota industri",
      "Selesainya pembangunan fisik meskipun tidak digunakan warga",
    ],
    correctIndex: 1,
    explanation:
      "Pemberdayaan memposisikan masyarakat sebagai agen/subjek aktif sehingga mampu mandiri dan berkelanjutan.",
  },
  {
    id: "pk-4",
    questionType: "konsep",
    topicTag: "Pemberdayaan Komunitas",
    question:
      "Kelemahan utama dari model pemberdayaan masyarakat yang bersifat top-down (dari atas ke bawah) adalah...",
    options: [
      "Dana program selalu terbatas dan tidak ada dukungan regulasi",
      "Program terkadang kurang sesuai dengan kondisi sosial-budaya lokal dan partisipasi warga rendah",
      "Jangkauan wilayah program hanya terbatas pada satu RT",
      "Tidak melibatkan lembaga pemerintah sama sekali",
    ],
    correctIndex: 1,
    explanation:
      "Model top-down unggul dalam jangkauan dan pendanaan, tetapi berisiko kurang sesuai kebutuhan lokal dan memposisikan warga hanya sebagai penerima.",
  },
  {
    id: "pk-5",
    questionType: "konsep",
    topicTag: "Pemberdayaan Komunitas",
    question:
      "Pendampingan hukum dan pemulihan trauma (trauma healing) bagi korban kekerasan serta pembentukan duta pelajar antiperundungan termasuk aksi pemberdayaan di bidang...",
    options: ["Ekonomi", "Seni Budaya", "Sosial", "Lingkungan"],
    correctIndex: 2,
    explanation:
      "Kampanye antikekerasan, konseling sebaya, trauma healing, dan advokasi hukum merupakan bentuk pemberdayaan di bidang sosial.",
  },
  {
    id: "pk-6",
    questionType: "konsep",
    topicTag: "Pemberdayaan Komunitas",
    question:
      "Urutan tahapan pelaksanaan pemberdayaan komunitas yang sistematis menurut Mardikanto (2013) adalah...",
    options: [
      "Pelaksanaan → Perencanaan → Evaluasi → Identifikasi masalah",
      "Identifikasi potensi/masalah/peluang → Perencanaan kegiatan → Pelaksanaan → Monitoring dan evaluasi",
      "Monitoring dan evaluasi → Pelaksanaan → Identifikasi → Perencanaan",
      "Perencanaan anggaran → Evaluasi akhir → Identifikasi SWOT → Sosialisasi",
    ],
    correctIndex: 1,
    explanation:
      "Pemberdayaan diawali pemetaan kebutuhan (SWOT), dilanjutkan perencanaan (proposal/RAB), pelaksanaan partisipatif, dan diakhiri monitoring-evaluasi.",
  },
  {
    id: "pk-7",
    questionType: "konsep",
    topicTag: "Pemberdayaan Komunitas",
    question:
      "Menurut Sudjana (2006), evaluasi pemberdayaan yang membandingkan antara input (waktu dan biaya) dengan output yang dihasilkan mengukur komponen...",
    options: ["Efektivitas", "Efisiensi", "Mutu", "Kegunaan"],
    correctIndex: 1,
    explanation:
      "Efisiensi mengukur rasio penggunaan sumber daya (waktu dan biaya/input) terhadap hasil yang dicapai (output).",
  },
  {
    id: "pk-8",
    questionType: "konsep",
    topicTag: "Pemberdayaan Komunitas",
    question:
      "Teknik pengumpulan data dalam evaluasi pemberdayaan yang dilakukan melalui wawancara berkelompok skala kecil (5–10 orang) dipandu moderator untuk menggali persepsi bersama disebut...",
    options: [
      "Angket tertutup",
      "Focus Group Discussion (FGD)",
      "Observasi pasif",
      "Sensus penduduk",
    ],
    correctIndex: 1,
    explanation:
      "FGD mengumpulkan 5–10 peserta dalam diskusi terarah guna menggali pendapat, evaluasi, dan gagasan bersama secara mendalam.",
  },
  {
    id: "pk-9",
    questionType: "studi-kasus",
    topicTag: "Pemberdayaan Komunitas",
    caseContext:
      "Masyarakat Suku Bajo di Desa Bangganan, Sulawesi Tengah memegang teguh kearifan lokal Bapongka saat melaut, termasuk larangan membuang sisa cucian beras, kulit jeruk, dan sampah ke laut serta larangan memakai bahan peledak atau racun ikan.",
    question:
      "Fungsi utama kearifan lokal Bapongka dalam pemberdayaan komunitas pesisir tersebut adalah...",
    options: [
      "Meningkatkan ekspor ikan tangkap menggunakan pukat harimau",
      "Menjadi kontrol sosial dan pedoman pelestarian ekosistem laut secara berkelanjutan",
      "Mengubah mata pencaharian nelayan menjadi pekerja pabrik kota",
      "Membatasi wisatawan lokal berkunjung ke wilayah pesisir",
    ],
    correctIndex: 1,
    explanation:
      "Bapongka berfungsi sebagai aturan adat (kontrol sosial) yang menjaga kelestarian biota laut sekaligus menopang ekonomi pesisir jangka panjang.",
  },
  {
    id: "pk-10",
    questionType: "studi-kasus",
    topicTag: "Pemberdayaan Komunitas",
    caseContext:
      "Di Desa Ujung, komunitas perempuan penangkap udang rebon sebelumnya menjual hasil tangkapan mentah kepada tengkulak seharga Rp15.000–Rp20.000. Melalui analisis SWOT, tim pelajar bersama POKDARWIS dan guru tata boga melatih mereka mengolah udang rebon menjadi abon dan peyek kemasan untuk dijual di toko oleh-oleh wisata dan marketplace.",
    question:
      "Dalam analisis SWOT pada kasus Desa Ujung tersebut, banyaknya toko oleh-oleh wisata dan aplikasi jual beli online dikategorikan sebagai...",
    options: [
      "Strength (Kekuatan internal)",
      "Weakness (Kelemahan internal)",
      "Opportunities (Peluang eksternal)",
      "Threats (Ancaman eksternal)",
    ],
    correctIndex: 2,
    explanation:
      "Keberadaan pasar wisata dan marketplace merupakan faktor eksternal positif yang dapat dimanfaatkan komunitas sehingga masuk kategori Opportunities.",
  },
];
