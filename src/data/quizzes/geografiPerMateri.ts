import { QuizQuestion } from "../quizTypes";

// 1. TOPIK: PENGEMBANGAN & PEMBANGUNAN WILAYAH (10 Soal)
export const pengembanganWilayahQuestions: QuizQuestion[] = [
  {
    id: "pw-1",
    questionType: "konsep",
    topicTag: "Pengembangan Wilayah",
    question:
      "Kawasan Jabodetabek dan Gerbangkertosusila yang terdiri atas wilayah heterogen dengan hubungan saling ketergantungan pada satu titik pusat diklasifikasikan sebagai...",
    options: [
      "Wilayah Formal (Homogen)",
      "Wilayah Nodal (Fungsional)",
      "Wilayah Perencanaan (Program)",
      "Wilayah Agraris Tradisional",
    ],
    correctIndex: 1,
    explanation:
      "Wilayah nodal (fungsional) dicirikan oleh heterogenitas dan interaksi dinamis antara titik pusat (kota inti) dengan wilayah penyangga di sekitarnya.",
  },
  {
    id: "pw-2",
    questionType: "konsep",
    topicTag: "Pengembangan Wilayah",
    question:
      "Dalam Teori Kutub Pertumbuhan (François Perroux), dampak negatif ketika pesatnya ekonomi di pusat pertumbuhan justru menyedot tenaga kerja produktif dan modal dari daerah sekitarnya disebut...",
    options: [
      "Spread effect",
      "Trickling down effect",
      "Multiplier effect",
      "Backwash effect",
    ],
    correctIndex: 3,
    explanation:
      "Backwash effect (efek penarikan) terjadi saat pusat pertumbuhan menyerap modal dan SDM produktif dari wilayah pinggiran sehingga menghambat kemajuan daerah sekitar.",
  },
  {
    id: "pw-3",
    questionType: "konsep",
    topicTag: "Pengembangan Wilayah",
    question:
      "Sebuah pabrik pengolahan kayu mengangkut 200 ton kayu gelondongan (bahan baku) untuk menghasilkan 80 ton papan olahan (produk akhir). Berdasarkan Teori Lokasi Optimum Alfred Weber, lokasi pabrik paling efisien berada di...",
    options: [
      "Dekat pasar (market) karena IM < 1",
      "Dekat sumber bahan baku (raw material) karena IM > 1",
      "Tepat di tengah antara bahan baku dan pasar karena IM = 1",
      "Di pusat bisnis kota (CBD) agar dekat perbankan",
    ],
    correctIndex: 1,
    explanation:
      "Indeks Material (IM) = 200 / 80 = 2,5 (IM > 1). Karena berat menyusut drastis saat diolah, pabrik sebaiknya didekatkan ke sumber bahan baku untuk menekan biaya angkut.",
  },
  {
    id: "pw-4",
    questionType: "konsep",
    topicTag: "Pengembangan Wilayah",
    question:
      "Dalam Teori Lokasi Sentral (Walter Christaller), jarak maksimum yang bersedia ditempuh penduduk untuk memperoleh barang atau jasa di pusat pelayanan disebut...",
    options: ["Threshold", "Range", "Hinterland", "Aglomerasi"],
    correctIndex: 1,
    explanation:
      "Range adalah jarak jangkau maksimum konsumen menuju pusat pelayanan, sedangkan threshold adalah jumlah minimum penduduk/pendapatan agar usaha tetap bertahan.",
  },
  {
    id: "pw-5",
    questionType: "konsep",
    topicTag: "Pengembangan Wilayah",
    question:
      "Teori struktur keruangan kota yang dikemukakan oleh Harris dan Ullman (1949) menyatakan bahwa...",
    options: [
      "Kota berkembang melingkar teratur dari satu CBD di tengah",
      "Zona kota memanjang seperti irisan kue mengikuti jalur transportasi",
      "Kota memiliki beberapa pusat pertumbuhan (inti) terpisah sesuai fungsi kegiatannya",
      "Harga sewa tanah hanya ditentukan oleh kesuburan lahan pertanian",
    ],
    correctIndex: 2,
    explanation:
      "Teori Inti Berganda (Harris & Ullman) menjelaskan bahwa kota berkembang membentuk beberapa inti kegiatan terpisah (bisnis, industri, pendidikan, pemerintahan).",
  },
  {
    id: "pw-6",
    questionType: "konsep",
    topicTag: "Pengembangan Wilayah",
    question:
      "Kota A memiliki penduduk 400.000 jiwa dan Kota B memiliki penduduk 100.000 jiwa. Jarak kedua kota adalah 20 km (k = 1). Kekuatan interaksi kedua kota berdasarkan Formula Gravitasi adalah...",
    options: ["10.000.000", "100.000.000", "200.000.000", "400.000.000"],
    correctIndex: 1,
    explanation:
      "I_AB = (400.000 × 100.000) / 20² = 40.000.000.000 / 400 = 100.000.000.",
  },
  {
    id: "pw-7",
    questionType: "konsep",
    topicTag: "Pengembangan Wilayah",
    question:
      "Rencana Tata Ruang Wilayah (RTRW) Nasional disusun dengan tingkat ketelitian skala dan jangka waktu perencanaan sebesar...",
    options: [
      "Skala 1:250.000 untuk jangka waktu 15 tahun",
      "Skala 1:1.000.000 untuk jangka waktu 25 tahun",
      "Skala 1:50.000 untuk jangka waktu 10 tahun",
      "Skala 1:5.000 untuk jangka waktu 5 tahun",
    ],
    correctIndex: 1,
    explanation:
      "RTRW Nasional disusun pada skala 1:1.000.000 dengan masa berlaku 25 tahun, sedangkan RTRW Provinsi pada skala 1:250.000 selama 15 tahun.",
  },
  {
    id: "pw-8",
    questionType: "studi-kasus",
    topicTag: "Pengembangan Wilayah",
    caseContext:
      "Desa Wonoayu di Kabupaten Malang telah mampu mengembangkan potensi peternakan sapi secara optimal hingga menjadi salah satu pemasok daging sapi nasional, aktif berdagang dengan wilayah luar, serta menyerap teknologi inseminasi buatan.",
    question:
      "Berdasarkan tingkat perkembangan dan kemampuannya mengelola potensi, Desa Wonoayu termasuk kategori...",
    options: [
      "Desa Swadaya",
      "Desa Swakarya",
      "Desa Swasembada",
      "Desa Tertinggal",
    ],
    correctIndex: 2,
    explanation:
      "Desa swasembada sudah mampu mengoptimalkan seluruh potensinya, menjalin perdagangan luas, dan menyerap teknologi baru.",
  },
  {
    id: "pw-9",
    questionType: "studi-kasus",
    topicTag: "Pengembangan Wilayah",
    caseContext:
      "Kawasan Summarecon Bekasi menanam lebih dari 8.800 pohon di sekitar 1.680 unit hunian untuk menjaga pasokan oksigen dan kualitas udara bagi lebih dari 11.000 warganya.",
    question:
      "Praktik pembangunan kawasan hunian tersebut paling tepat mencerminkan pendekatan...",
    options: [
      "Pembangunan berwawasan lingkungan dan berkelanjutan",
      "Pembangunan eksploitatif berbasis pertumbuhan ekonomi semata",
      "Teori sewa tanah klasik berbasis pertanian subsisten",
      "Tahap nekropolis dalam stadia perkembangan kota",
    ],
    correctIndex: 0,
    explanation:
      "Menjaga keseimbangan daya dukung lingkungan (ruang hijau & kualitas udara) seiring pembangunan fisik merupakan wujud pembangunan berwawasan lingkungan.",
  },
  {
    id: "pw-10",
    questionType: "studi-kasus",
    topicTag: "Pengembangan Wilayah",
    caseContext:
      "Kota Semarang mengalami pertumbuhan ekonomi dan investasi yang stabil di sektor industri dan jasa, namun masih menghadapi banjir rob, kemacetan, serta penurunan kualitas udara akibat pemanfaatan lahan yang belum sepenuhnya patuh pada RTRW.",
    question:
      "Berdasarkan kasus tersebut, faktor utama yang dapat menurunkan Indeks Kebahagiaan penduduk meskipun pertumbuhan ekonomi tinggi adalah...",
    options: [
      "Tingginya nilai Produk Domestik Bruto (PDB) daerah",
      "Lemahnya pengendalian pemanfaatan tata ruang yang mengganggu kenyamanan, keamanan, dan kualitas lingkungan hidup",
      "Bertambahnya jumlah pusat perbelanjaan modern di pusat kota",
      "Meningkatnya jumlah wisatawan domestik setiap akhir pekan",
    ],
    correctIndex: 1,
    explanation:
      "Kualitas lingkungan, rasa aman, dan kenyamanan ruang merupakan indikator penting dalam Dimensi Kepuasan Hidup pada Indeks Kebahagiaan BPS.",
  },
];

// 2. TOPIK: REVOLUSI INDUSTRI 1.0 – 4.0 (10 Soal)
export const revolusiIndustriQuestions: QuizQuestion[] = [
  {
    id: "ri-1",
    questionType: "konsep",
    topicTag: "Revolusi Industri",
    question:
      "Istilah 'Revolusi Industri' pertama kali dipopulerkan oleh sejarawan ekonomi Inggris bernama...",
    options: [
      "James Watt",
      "Arnold Toynbee",
      "Henry Ford",
      "Angela Merkel",
    ],
    correctIndex: 1,
    explanation:
      "Arnold Toynbee (1852–1883) memopulerkan istilah Revolusi Industri untuk menggambarkan perubahan ekonomi Inggris tahun 1760–1840.",
  },
  {
    id: "ri-2",
    questionType: "konsep",
    topicTag: "Revolusi Industri",
    question:
      "Penemuan mesin uap oleh James Watt pada tahun 1776 menjadi pemicu utama Revolusi Industri 1.0 karena...",
    options: [
      "Menggantikan komputer dengan jaringan internet nirkabel",
      "Menggantikan ketergantungan pada tenaga otot, air, dan angin yang terbatas waktu serta lokasi",
      "Memperkenalkan sistem ban berjalan (conveyor belt) untuk perakitan mobil",
      "Menghapus seluruh kebutuhan bahan bakar fosil di pabrik",
    ],
    correctIndex: 1,
    explanation:
      "Mesin uap membebaskan pabrik dari keharusan berada dekat sungai/angin dan menghemat waktu transportasi hingga hampir 80%.",
  },
  {
    id: "ri-3",
    questionType: "konsep",
    topicTag: "Revolusi Industri",
    question:
      "Terobosan utama pada Revolusi Industri 2.0 tahun 1913 yang mengubah cara kerja tukang dari merakit satu produk utuh menjadi spesialis satu bagian adalah...",
    options: [
      "Mesin tenun mekanis",
      "Lini produksi (assembly line) dengan ban berjalan (conveyor belt)",
      "Robot lengan terprogram berbasis komputer",
      "Kecerdasan buatan (Artificial Intelligence)",
    ],
    correctIndex: 1,
    explanation:
      "Henry Ford memperkenalkan assembly line dengan conveyor belt pada 1913 yang memicu era produksi massal bertenaga listrik.",
  },
  {
    id: "ri-4",
    questionType: "konsep",
    topicTag: "Revolusi Industri",
    question:
      "Revolusi Industri 3.0 yang dimulai pada paruh kedua abad ke-20 ditandai oleh penemuan...",
    options: [
      "Mesin uap dan kereta api lintas benua",
      "Listrik dan lini perakitan massal",
      "Komputer, semikonduktor, dan otomatisasi robotika",
      "Nanoteknologi dan komputasi kuantum",
    ],
    correctIndex: 2,
    explanation:
      "Industri 3.0 membawa dunia ke era digitalisasi melalui komputer dan robot yang menggantikan tugas hitung dan penyimpanan data manusia.",
  },
  {
    id: "ri-5",
    questionType: "konsep",
    topicTag: "Revolusi Industri",
    question:
      "Gagasan Revolusi Industri 4.0 pertama kali dicetuskan oleh perwakilan ahli dari Jerman pada tahun 2011 dalam acara...",
    options: [
      "Konferensi Stockholm",
      "Hannover Trade Fair",
      "KTT Rio de Janeiro",
      "Konferensi WTO Seattle",
    ],
    correctIndex: 1,
    explanation:
      "Konsep Industri 4.0 pertama kali diperkenalkan di Hannover Trade Fair 2011 di Jerman sebelum dipopulerkan Angela Merkel di WEF 2015.",
  },
  {
    id: "ri-6",
    questionType: "konsep",
    topicTag: "Revolusi Industri",
    question:
      "Penerapan Revolusi Industri 4.0 di pabrik modern yang memungkinkan mesin saling terhubung lewat internet dan proses produksi dipantau real-time dikenal dengan istilah...",
    options: [
      "Assembly Line",
      "Smart Factory",
      "Central Place",
      "Agropolitan",
    ],
    correctIndex: 1,
    explanation:
      "Smart Factory mengintegrasikan IoT, AI, dan jaringan internet agar produksi serta pembukuan dapat dimonitor kapan saja secara real-time.",
  },
  {
    id: "ri-7",
    questionType: "konsep",
    topicTag: "Revolusi Industri",
    question:
      "Manakah yang termasuk dampak Revolusi Industri 4.0 pada bidang POLITIK?",
    options: [
      "Masyarakat lebih kritis dan aktif memantau kinerja politikus serta perangkat kenegaraan",
      "Transaksi keuangan menjadi serba lambat dan manual",
      "Seluruh sektor UMKM gulung tikar tanpa peluang pasar baru",
      "Menurunnya kebutuhan literasi digital di sekolah",
    ],
    correctIndex: 0,
    explanation:
      "Keterbukaan informasi era 4.0 membuat warga makin kritis memantau kebijakan publik sehingga negara dituntut terus berbenah.",
  },
  {
    id: "ri-8",
    questionType: "studi-kasus",
    topicTag: "Revolusi Industri",
    caseContext:
      "Pabrik daur ulang botol plastik PET di Cikarang dan Pasuruan menggunakan mesin otomatis modern yang mampu memisahkan tutup dan label dengan sangat cepat, beroperasi dengan prinsip rendah karbon dan ekonomi sirkular, serta menyerap lebih dari 200 tenaga kerja lokal.",
    question:
      "Kasus pabrik daur ulang PET tersebut membuktikan bahwa Revolusi Industri 4.0 dapat...",
    options: [
      "Selalu meningkatkan emisi gas rumah kaca tanpa terkendali",
      "Disinergikan dengan prinsip pembangunan berkelanjutan (SDGs) sekaligus membuka lapangan kerja lokal",
      "Menghilangkan seluruh peran tenaga kerja manusia di Indonesia",
      "Hanya cocok diterapkan di negara-negara Eropa Barat",
    ],
    correctIndex: 1,
    explanation:
      "Integrasi otomasi 4.0 dengan ekonomi sirkular membantu target pengurangan sampah plastik hingga 70% sekaligus menciptakan lapangan kerja.",
  },
  {
    id: "ri-9",
    questionType: "studi-kasus",
    topicTag: "Revolusi Industri",
    caseContext:
      "Seorang desainer grafis di Malang bekerja untuk klien di Jakarta dan Singapura dari rumahnya menggunakan laptop dan koneksi internet berkecepatan tinggi (Work From Home / freelance).",
    question:
      "Perubahan perilaku keruangan yang tampak pada kasus tersebut sebagai dampak Revolusi Industri 4.0 adalah...",
    options: [
      "Meningkatnya kewajiban pekerja bermigrasi permanen ke pusat ibu kota",
      "Berkurangnya ketergantungan mobilitas fisik harian menuju kantor karena pola kerja menjadi fleksibel lintas jarak",
      "Menurunnya efisiensi waktu kerja akibat penggunaan internet",
      "Hilangnya seluruh kebutuhan terhadap transportasi umum di kota",
    ],
    correctIndex: 1,
    explanation:
      "Konektivitas digital memungkinkan pola kerja jarak jauh (WFH/freelance) sehingga mengurangi mobilitas fisik komuter.",
  },
  {
    id: "ri-10",
    questionType: "studi-kasus",
    topicTag: "Revolusi Industri",
    caseContext:
      "Kementerian Perindustrian RI meluncurkan peta jalan 'Making Indonesia 4.0' sementara Bappenas memproyeksikan pertumbuhan ekonomi dapat mencapai 6–7% pada 2030 jika adopsi Industri 4.0 berjalan optimal.",
    question:
      "Tantangan paling krusial yang harus diatasi Indonesia agar target Making Indonesia 4.0 tidak memperlebar ketimpangan sosial adalah...",
    options: [
      "Menutup akses pendidikan daring bagi masyarakat desa",
      "Mengatasi kesenjangan digital antarwilayah, ancaman keamanan data, dan peningkatan kompetensi (upskilling) pekerja",
      "Mengembalikan seluruh pabrik ke tenaga mesin uap",
      "Melarang penggunaan AI di sektor jasa dan perbankan",
    ],
    correctIndex: 1,
    explanation:
      "Tanpa pemerataan infrastruktur digital, keamanan siber, dan pelatihan SDM, otomatisasi 4.0 berisiko memicu pengangguran dan kesenjangan.",
  },
];

// 3. TOPIK: MASYARAKAT 5.0 (10 Soal)
export const masyarakat50Questions: QuizQuestion[] = [
  {
    id: "m5-1",
    questionType: "konsep",
    topicTag: "Masyarakat 5.0",
    question:
      "Konsep Masyarakat 5.0 (Society 5.0) pertama kali dicetuskan di negara..., dengan paradigma utama...",
    options: [
      "Jerman; efisiensi manufaktur tanpa manusia",
      "Jepang; masyarakat supercerdas yang berpusat pada manusia (human-centered) dan berbasis teknologi",
      "Amerika Serikat; liberalisasi perdagangan bebas",
      "Inggris; mekanisasi pertanian tradisional",
    ],
    correctIndex: 1,
    explanation:
      "Society 5.0 digagas Jepang (Keidanren & Kabinet Jepang) untuk menempatkan manusia sebagai pusat pemanfaatan AI dan IoT demi kesejahteraan sosial.",
  },
  {
    id: "m5-2",
    questionType: "konsep",
    topicTag: "Masyarakat 5.0",
    question:
      "Urutan lima tahapan evolusi peradaban manusia menurut Japan Business Federation (Keidanren) adalah...",
    options: [
      "Agraris → Berburu → Industri → Informasi → Super Cerdas",
      "Berburu → Agraris → Industri → Informasi → Super Cerdas (Society 5.0)",
      "Berburu → Industri → Agraris → Digital → Informasi",
      "Industri 1.0 → 2.0 → 3.0 → 4.0 → 5.0",
    ],
    correctIndex: 1,
    explanation:
      "Keidanren membagi peradaban menjadi: 1.0 Hunting, 2.0 Agrarian, 3.0 Industrial, 4.0 Information, dan 5.0 Super Smart Society.",
  },
  {
    id: "m5-3",
    questionType: "konsep",
    topicTag: "Masyarakat 5.0",
    question:
      "Perbedaan cara kerja pengolahan informasi antara Masyarakat 4.0 dan Masyarakat 5.0 terletak pada...",
    options: [
      "Masyarakat 4.0 tidak menggunakan internet, sedangkan Masyarakat 5.0 menggunakan internet",
      "Pada Masyarakat 4.0 manusia mencari dan menganalisis data sendiri di dunia maya, sedangkan pada Masyarakat 5.0 sensor fisik mengumpulkan data ke ruang siber untuk dianalisis AI lalu diumpankan kembali ke manusia",
      "Masyarakat 5.0 menghapus seluruh teknologi cloud dan big data",
      "Masyarakat 4.0 hanya berlaku di sektor pertahanan militer",
    ],
    correctIndex: 1,
    explanation:
      "Masyarakat 5.0 mencapai konvergensi tinggi ruang fisik dan ruang siber sehingga AI otomatis menganalisis data sensor dan memberi solusi nyata.",
  },
  {
    id: "m5-4",
    questionType: "konsep",
    topicTag: "Masyarakat 5.0",
    question:
      "Hubungan antara konsep Kota Cerdas (Smart City) dan Masyarakat 5.0 bersifat simbiosis mutualisme karena...",
    options: [
      "Kota cerdas hanya bisa dibangun di wilayah tanpa penduduk",
      "Kota cerdas membutuhkan warga adaptif berlevel Masyarakat 5.0, sementara teknologi kota cerdas mempercepat kenyamanan dan keberlanjutan hidup warga",
      "Masyarakat 5.0 menolak pembangunan transportasi umum",
      "Keduanya sama-sama bertujuan meningkatkan penggunaan bahan bakar fosil",
    ],
    correctIndex: 1,
    explanation:
      "Infrastruktur cerdas (smart city) baru berfungsi optimal bila didukung perilaku warga yang cerdas dan sadar keberlanjutan (Society 5.0).",
  },
  {
    id: "m5-5",
    questionType: "konsep",
    topicTag: "Masyarakat 5.0",
    question:
      "Manakah yang termasuk lima karakteristik utama Masyarakat 5.0?",
    options: [
      "Koneksi penuh, integrasi teknologi–manusia, keberlanjutan, penyelesaian tantangan sosial, dan inklusivitas",
      "Isolasi wilayah, dominasi mesin, homogenisasi budaya, dan monopoli pasar",
      "Produksi massal, bahan bakar batu bara, jam kerja panjang, dan sentralisasi",
      "Penghapusan peran manusia, privatisasi penuh, dan ekspansi militer",
    ],
    correctIndex: 0,
    explanation:
      "Society 5.0 menekankan koneksi penuh, teknologi sebagai pendamping manusia, keberlanjutan (sustainability), solusi masalah sosial, dan inklusivitas.",
  },
  {
    id: "m5-6",
    questionType: "konsep",
    topicTag: "Masyarakat 5.0",
    question:
      "Dalam bidang pemanfaatan energi di era Masyarakat 5.0, transisi menuju energi terbarukan menjadi solusi utama karena...",
    options: [
      "Cadangan minyak bumi terus menipis sementara energi terbarukan lebih ramah lingkungan, aman, dan dapat diperbarui terus-menerus",
      "Energi fosil tidak lagi bisa digunakan untuk pembangkit listrik",
      "Energi terbarukan tidak memerlukan teknologi apa pun",
      "Kebutuhan energi penduduk dunia terus menurun drastis",
    ],
    correctIndex: 0,
    explanation:
      "Ketergantungan pada minyak bumi terancam defisit pasokan dan polusi; energi terbarukan selaras dengan prinsip keberlanjutan Society 5.0.",
  },
  {
    id: "m5-7",
    questionType: "konsep",
    topicTag: "Masyarakat 5.0",
    question:
      "Penerapan Masyarakat 5.0 dalam bidang pertanian modern ditunjukkan melalui...",
    options: [
      "Penggunaan tenaga hewan secara penuh tanpa pencatatan data",
      "Pemanfaatan AI–Big Data (data cuaca, tanah, pasar), robot traktor, dan drone untuk pertanian presisi",
      "Penebangan hutan lindung secara masif untuk perluasan ladang",
      "Penjualan hasil panen hanya melalui sistem barter lokal",
    ],
    correctIndex: 1,
    explanation:
      "Pertanian presisi memadukan data meteorologi, kondisi tanaman, AI, drone, dan otomatisasi agar produksi pangan efisien dan tepat sasaran.",
  },
  {
    id: "m5-8",
    questionType: "studi-kasus",
    topicTag: "Masyarakat 5.0",
    caseContext:
      "Sebuah keluarga di perkotaan memasang sistem smart home (seperti produk Arbit di Indonesia) yang terdiri atas smart plug, smart door lock berbasis sidik jari/RFID, smart curtain, dan panel surya yang seluruhnya dapat dikendalikan dari smartphone.",
    question:
      "Dampak positif perubahan perilaku keruangan hunian pada kasus tersebut adalah...",
    options: [
      "Meningkatkan pemborosan listrik rumah tangga setiap malam",
      "Meningkatkan keamanan, kenyamanan, efisiensi energi, serta mendukung gaya hidup ramah lingkungan (go green)",
      "Menghilangkan kebutuhan jaringan internet di dalam rumah",
      "Membuat penghuni tidak dapat keluar rumah tanpa izin pemerintah",
    ],
    correctIndex: 1,
    explanation:
      "Smart home berbasis IoT dan panel surya memudahkan kontrol perangkat jarak jauh, menghemat energi, dan meningkatkan keamanan hunian.",
  },
  {
    id: "m5-9",
    questionType: "studi-kasus",
    topicTag: "Masyarakat 5.0",
    caseContext:
      "Saat terjadi banjir besar di Jakarta, platform PetaBencana.id mengumpulkan laporan warga dari media sosial dan memadukannya dengan data sensor untuk memetakan hingga 1.000 titik banjir secara real-time guna menunjukkan lokasi shelter terdekat dan rute aman.",
    question:
      "Peran utama teknologi Masyarakat 5.0 dalam kasus mitigasi bencana tersebut adalah...",
    options: [
      "Menghentikan curah hujan ekstrem secara langsung",
      "Mempercepat respons darurat, evakuasi tepat sasaran, dan mengurangi risiko korban melalui partisipasi warga dan analisis big data",
      "Menggantikan seluruh tugas Badan Nasional Penanggulangan Bencana (BNPB)",
      "Membatasi akses informasi kebencanaan hanya untuk pejabat kota",
    ],
    correctIndex: 1,
    explanation:
      "PetaBencana.id (dan DIBI BNPB) memanfaatkan big data serta crowdsourcing warga untuk mempercepat kesiapsiagaan dan evakuasi bencana.",
  },
  {
    id: "m5-10",
    questionType: "studi-kasus",
    topicTag: "Masyarakat 5.0",
    caseContext:
      "Pengembangan transportasi di kota-kota besar bergeser dari kendaraan pribadi berbahan bakar fosil menuju angkutan massal listrik (KRL, MRT, LRT) dan uji coba kendaraan otonom (self-driving vehicle) yang dilengkapi sensor lalu lintas dan cuaca real-time.",
    question:
      "Tujuan utama transformasi moda transportasi menuju Masyarakat 5.0 tersebut adalah...",
    options: [
      "Menghapus seluruh jalur pejalan kaki dan sepeda di perkotaan",
      "Menekan angka kecelakaan akibat human error, mengurangi emisi, dan mengintegrasikan mobilitas warga secara efisien",
      "Membuat harga tiket transportasi umum menjadi sangat mahal",
      "Memperbanyak kemacetan di jalan tol antarprovinsi",
    ],
    correctIndex: 1,
    explanation:
      "Transportasi 5.0 berfokus pada keselamatan (menekan human error), efisiensi energi listrik, dan integrasi layanan mobilitas publik.",
  },
];

// 4. TOPIK: KERJA SAMA ANTARNEGARA & KETAHANAN WILAYAH (10 Soal)
export const kerjaSamaAntarnegaraQuestions: QuizQuestion[] = [
  {
    id: "ks-1",
    questionType: "konsep",
    topicTag: "Kerja Sama Antarnegara",
    question:
      "Menurut Dougherty & Pfaltzgraff, syarat utama yang mendasari suatu kerja sama internasional adalah...",
    options: [
      "Adanya paksaan militer dari negara adidaya",
      "Serangkaian hubungan antarnegara yang tidak didasarkan pada kekerasan/paksaan dan disahkan secara hukum",
      "Kesamaan ideologi dan bentuk pemerintahan seluruh negara anggota",
      "Penghapusan kedaulatan batas wilayah masing-masing negara",
    ],
    correctIndex: 1,
    explanation:
      "Kerja sama internasional bersifat sukarela (tanpa paksaan/kekerasan) dan memiliki landasan hukum internasional yang sah.",
  },
  {
    id: "ks-2",
    questionType: "konsep",
    topicTag: "Kerja Sama Antarnegara",
    question:
      "Paradigma hubungan internasional yang memandang negara sebagai aktor egois, penuh rasa curiga (security dilemma), dan meyakini perdamaian hanya terwujud lewat keseimbangan kekuatan (balance of power) adalah...",
    options: [
      "Realisme",
      "Liberalisme",
      "Konstruktivisme",
      "Kosmopolitanisme",
    ],
    correctIndex: 0,
    explanation:
      "Realisme (seperti pada era Perang Dingin Blok Barat vs. Blok Timur) bertumpu pada sifat anarki internasional, dilema keamanan, dan balance of power.",
  },
  {
    id: "ks-3",
    questionType: "konsep",
    topicTag: "Kerja Sama Antarnegara",
    question:
      "Paradigma Konstruktivisme dalam kerja sama antarnegara memperkenalkan konsep 'komunitas keamanan' yang berarti...",
    options: [
      "Aliansi militer untuk menyerang negara yang berbeda ideologi",
      "Kumpulan negara yang menyelesaikan permasalahan bersama melalui cara-cara damai (peaceful changes) berdasarkan pengalaman sejarah",
      "Organisasi perdagangan bebas tanpa tarif bea masuk",
      "Kebijakan isolasi diri agar terhindar dari konflik luar negeri",
    ],
    correctIndex: 1,
    explanation:
      "Konstruktivisme menekankan realitas sosial dari pengalaman sejarah yang membangun komunitas keamanan dengan penyelesaian damai.",
  },
  {
    id: "ks-4",
    questionType: "konsep",
    topicTag: "Kerja Sama Antarnegara",
    question:
      "Tiga aspek utama geopolitik Indonesia yang menjadi modal strategis dalam menjalin kerja sama internasional adalah...",
    options: [
      "Iklim empat musim, wilayah gurun luas, dan cadangan salju",
      "Letak strategis di persimpangan dunia, luas wilayah darat–laut yang besar, serta kekayaan sumber daya alam yang potensial",
      "Jumlah penduduk yang sangat sedikit dan wilayah daratan sempit",
      "Ketiadaan jalur pelayaran internasional di perairan Nusantara",
    ],
    correctIndex: 1,
    explanation:
      "Posisi silang dunia, luas 5,18 juta km² (garis pantai terpanjang ke-2 dunia), dan melimpahnya SDA darat–laut merupakan kekuatan geopolitik Indonesia.",
  },
  {
    id: "ks-5",
    questionType: "konsep",
    topicTag: "Kerja Sama Antarnegara",
    question:
      "Manakah pengelompokan yang TEPAT mengenai bentuk kerja sama internasional Indonesia?",
    options: [
      "Bilateral: ASEAN, APEC; Regional: Indonesia–Jepang; Multilateral: IMT-GT",
      "Bilateral: Indonesia–Korea Selatan (IK-CEPA); Regional: ASEAN & IMT-GT; Multilateral: G20, WTO & PBB",
      "Bilateral: G20 & IMF; Regional: PBB; Multilateral: Indonesia–Singapura",
      "Bilateral: ASEM; Regional: WTO; Multilateral: ASEAN",
    ],
    correctIndex: 1,
    explanation:
      "Bilateral melibatkan 2 negara (RI–Korsel), Regional melibatkan negara satu kawasan (ASEAN, IMT-GT), dan Multilateral lintas kawasan (G20, WTO, PBB).",
  },
  {
    id: "ks-6",
    questionType: "konsep",
    topicTag: "Kerja Sama Antarnegara",
    question:
      "Jika dalam satu tahun nilai ekspor Indonesia ke negara mitra mencapai US$230 miliar dan nilai impornya US$195 miliar, maka kondisi Neraca Perdagangan (Balance of Trade) Indonesia adalah...",
    options: [
      "Defisit sebesar US$35 miliar",
      "Surplus sebesar US$35 miliar",
      "Seimbang (nol)",
      "Surplus sebesar US$425 miliar",
    ],
    correctIndex: 1,
    explanation:
      "BoT = Ekspor (X) − Impor (M) = 230 − 195 = +US$35 miliar (Surplus perdagangan).",
  },
  {
    id: "ks-7",
    questionType: "konsep",
    topicTag: "Kerja Sama Antarnegara",
    question:
      "Dampak langsung kerja sama antarnegara yang produktif dan setara terhadap ketahanan wilayah Indonesia adalah...",
    options: [
      "Meningkatnya stabilitas kawasan, pertumbuhan ekonomi/lapangan kerja, serta transfer teknologi dan penguatan infrastruktur",
      "Hilangnya kedaulatan hukum Indonesia di wilayah perbatasan",
      "Menurunnya daya saing produk ekspor nonmigas nasional",
      "Terhentinya pembangunan infrastruktur di luar Pulau Jawa",
    ],
    correctIndex: 0,
    explanation:
      "Kerja sama internasional memperkuat ketahanan wilayah melalui stabilitas kawasan, investasi, ekspor, dan transfer teknologi.",
  },
  {
    id: "ks-8",
    questionType: "studi-kasus",
    topicTag: "Kerja Sama Antarnegara",
    caseContext:
      "Indonesia dan Korea Selatan meningkatkan hubungan bilateral menjadi Special Strategic Partnership melalui perjanjian IK-CEPA, mencakup investasi industri, 22 program sister city, serta imbal dagang pertahanan (Indonesia membeli pesawat latih T-50i dan kapal selam, sementara Korea Selatan membeli pesawat CN-235 buatan Indonesia).",
    question:
      "Skema imbal dagang alutsista pada kasus Indonesia–Korea Selatan tersebut menunjukkan prinsip kerja sama yang...",
    options: [
      "Sepihak dan merugikan industri dirgantara nasional",
      "Setara, saling menguntungkan, dan mendorong penguatan teknologi serta ketahanan pertahanan Indonesia",
      "Bersifat isolasionis sesuai paradigma realisme ekstrem",
      "Hanya berfokus pada sektor pertanian dan pariwisata",
    ],
    correctIndex: 1,
    explanation:
      "Imbal dagang pesawat CN-235 membuktikan posisi tawar Indonesia yang setara sekaligus mendukung transfer teknologi dan kemandirian alutsista.",
  },
  {
    id: "ks-9",
    questionType: "studi-kasus",
    topicTag: "Kerja Sama Antarnegara",
    caseContext:
      "Singapura memiliki wilayah daratan sempit dan minim sumber daya alam, tetapi sangat maju dalam perdagangan, pelabuhan, dan modal. Indonesia memiliki sumber daya alam, lahan, serta tenaga kerja luas sehingga kedua negara membentuk Working Group on Batam–Bintan–Karimun (BBK) dan Special Economic Zones (SEZ).",
    question:
      "Faktor geografis utama yang mendorong eratnya kerja sama bilateral Indonesia–Singapura tersebut adalah...",
    options: [
      "Kesamaan jenis sumber daya tambang di kedua negara",
      "Perbedaan karakteristik geografis dan potensi ekonomi yang saling melengkapi (komplementer)",
      "Letak kedua negara yang terpisah sangat jauh di belahan bumi berbeda",
      "Tidak adanya jalur pelayaran laut antara Batam dan Singapura",
    ],
    correctIndex: 1,
    explanation:
      "Keunggulan modal/perdagangan Singapura dan ketersediaan lahan/SDA/SDM Indonesia saling melengkapi dalam pengembangan kawasan ekonomi khusus BBK.",
  },
  {
    id: "ks-10",
    questionType: "studi-kasus",
    topicTag: "Kerja Sama Antarnegara",
    caseContext:
      "Jepang merupakan salah satu investor terbesar di Indonesia (mengoperasikan >1.000 perusahaan dan mendukung proyek transportasi MRT Jakarta), sekaligus menghadapi krisis demografi berupa menurunnya angka kelahiran dan tingginya populasi lansia.",
    question:
      "Peluang kerja sama strategis yang paling tepat dikembangkan Indonesia terhadap kondisi demografi Jepang tersebut adalah...",
    options: [
      "Menghentikan seluruh program magang dan pertukaran pelajar ke Jepang",
      "Memperluas kerja sama pengiriman tenaga kerja terampil/profesional Indonesia (memanfaatkan bonus demografi) serta transfer teknologi industri",
      "Mengimpor tenaga kerja kasar dari Jepang ke Indonesia",
      "Menutup akses investasi otomotif dan energi listrik dari Jepang",
    ],
    correctIndex: 1,
    explanation:
      "Bonus demografi Indonesia dapat menjawab kebutuhan tenaga kerja terampil di Jepang, sekaligus memperkuat transfer teknologi dan devisa.",
  },
];
