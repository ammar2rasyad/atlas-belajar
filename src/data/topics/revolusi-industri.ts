import { TopicNode } from "../types";

export const revolusiIndustriTopic: TopicNode = {
  slug: "revolusi-industri",
  subject: "geografi",
  order: 2,
  title: "Revolusi Industri 1.0 – 4.0",
  shortHint: "Evolusi mesin uap hingga pabrik pintar",
  objectName: "Kompleks Pabrik Industri di Peta Tengah",
  emoji: "🏭",
  accentColor: "#d97706",
  badgeClass: "bg-amber-100 text-amber-800 border-amber-200",
  parentId: "pengembangan-wilayah",
  estimatedMinutes: 6,
  summary:
    "Perjalanan sejarah Revolusi Industri 1.0 hingga 4.0, transformasi proses produksi menuju Smart Factory, peta jalan Making Indonesia 4.0, serta dampak, tantangan, dan peluangnya.",
  mapPlacement: {
    x: 60,
    y: 58,
    widthPercent: 14,
    labelAnchor: "bottom",
    surface: "map",
  },
  learningObjectives: [
    "Menjelaskan definisi Revolusi Industri 4.0 menurut para ahli.",
    "Membedakan karakteristik Revolusi Industri 1.0, 2.0, 3.0, dan 4.0.",
    "Menganalisis dampak Revolusi Industri 4.0 pada bidang politik, sosial, dan ekonomi.",
    "Mengidentifikasi tantangan, peluang, serta contoh implementasi industri berkelanjutan di Indonesia.",
  ],
  sections: [
    {
      id: "sejarah-revolusi-1-4",
      heading: "Pengertian & Sejarah Revolusi Industri 1.0 – 4.0",
      definition:
        "Revolusi Industri 4.0 adalah transformasi komprehensif seluruh aspek produksi melalui penggabungan teknologi digital dan internet (AI, IoT, Big Data) dengan industri konvensional (Angela Merkel, 2014).",
      narrative: [
        "Istilah revolusi industri pertama kali dipopulerkan sejarawan ekonomi Inggris Arnold Toynbee (1852–1883). Gagasan Industri 4.0 sendiri dicetuskan pada Hannover Trade Fair 2011 di Jerman dan diperkenalkan di World Economic Forum 2015.",
        "Di Indonesia, pemerintah menggarap transformasi ini melalui peta jalan Making Indonesia 4.0 guna meningkatkan daya saing manufaktur nasional.",
      ],
      theories: [
        {
          figure: "Arnold Toynbee",
          concept: "Pencetus Istilah Revolusi Industri",
          description:
            "Menggambarkan lonjakan perubahan ekonomi Inggris (1760–1840) dari agraris menuju manufaktur mesin.",
        },
        {
          figure: "Schlechtendahl dkk. (2015)",
          concept: "Kecepatan Ketersediaan Informasi",
          description:
            "Lingkungan industri di mana seluruh entitas terhubung secara real-time dan berbagi data tanpa hambatan.",
        },
        {
          figure: "Klaus Schwab (2019)",
          concept: "Peleburan Fisik, Digital & Biologis",
          description:
            "Industri 4.0 mencakup sistem pintar, nanoteknologi, komputasi kuantum, hingga energi terbarukan.",
        },
      ],
      classifications: {
        title: "4 Tahapan Sejarah Revolusi Industri",
        items: [
          { label: "Industri 1.0 (1760–1840)", details: "Mesin uap James Watt (1776) menggantikan tenaga otot, air, dan angin; memicu mekanisasi tekstil dan kereta uap." },
          { label: "Industri 2.0 (1870–1914)", details: "Tenaga listrik dan lini perakitan (assembly line / conveyor belt) Henry Ford (1913) melahirkan produksi massal." },
          { label: "Industri 3.0 (1969–2000-an)", details: "Penemuan komputer, semikonduktor, dan robotika mengotomatisasi perhitungan dan produksi." },
          { label: "Industri 4.0 (2011–Sekarang)", details: "AI, IoT, cloud, dan Smart Factory; mesin saling terhubung dan produksi termonitor real-time lewat internet." },
        ],
      },
      keyPoints: [
        "Setiap tahapan revolusi industri meningkatkan kecepatan produksi sekaligus mengubah struktur pekerjaan manusia.",
        "Smart Factory memungkinkan pemantauan produksi dan pembukuan pabrik secara real-time dari mana saja.",
      ],
      caseStudy: {
        title: "Pabrik Daur Ulang Botol PET di Cikarang & Pasuruan",
        description:
          "Implementasi Industri 4.0 berkelanjutan di Indonesia: mesin otomatis berteknologi tinggi memisahkan tutup dan label botol plastik secara cepat, mendukung ekonomi sirkular, menyerap >200 pekerja lokal, dan menargetkan pengurangan sampah plastik hingga 70%.",
      },
      illustrationKey: "geo-revolusi-1-4",
      illustrationCaption: "Linimasa evolusi Revolusi Industri 1.0 (Mesin Uap) hingga 4.0 (Smart Factory).",
      miniQuiz: [
        {
          id: "ri-q1",
          question: "Inovasi utama yang menandai lahirnya Revolusi Industri 2.0 pada awal abad ke-20 adalah...",
          options: [
            "Mesin uap James Watt",
            "Listrik dan lini perakitan (assembly line / conveyor belt)",
            "Kecerdasan buatan (AI) dan IoT",
            "Komputer personal dan internet",
          ],
          correctIndex: 1,
          explanation: "Revolusi Industri 2.0 dipicu oleh energi listrik dan sistem lini perakitan (assembly line) oleh Henry Ford tahun 1913.",
        },
      ],
    },
    {
      id: "dampak-tantangan-peluang-4-0",
      heading: "Dampak, Tantangan & Peluang Revolusi Industri 4.0",
      definition:
        "Revolusi Industri 4.0 menghadirkan lonjakan efisiensi dan ekonomi digital, tetapi sekaligus memunculkan tantangan otomatisasi tenaga kerja, kesenjangan digital, dan keamanan data.",
      narrative: [
        "Pola kerja masyarakat bergeser menjadi jauh lebih fleksibel (seperti Work From Home dan pekerja lepas berbasis internet). Di sisi lain, Bappenas memproyeksikan pertumbuhan ekonomi Indonesia dapat mencapai 6–7% pada 2030 jika adopsi Industri 4.0 berjalan tepat.",
      ],
      classifications: {
        title: "Dampak, Tantangan & Peluang Industri 4.0",
        items: [
          { label: "Dampak Politik, Sosial & Ekonomi", details: "Warga makin kritis memantau pemerintah; pola pikir berubah namun rawan hoaks; transaksi cepat & UMKM tumbuh lewat e-commerce." },
          { label: "4 Tantangan Utama", details: "Ketidakpastian pekerjaan akibat otomatisasi, kesenjangan digital antarwilayah, ancaman keamanan data/privasi, dan ketergantungan sistem." },
          { label: "4 Peluang Utama", details: "Inovasi & efisiensi biaya produksi, akses pendidikan daring terbuka, peningkatan kualitas hidup, dan lahirnya profesi baru berbasis teknologi." },
        ],
      },
      keyPoints: [
        "Tenaga kerja perlu bertransformasi dari sekadar operator rutin menjadi ahli berkompetensi tinggi.",
        "Kolaborasi pemerintah, akademisi, dan pelaku usaha menjadi kunci agar manfaat Industri 4.0 merata.",
      ],
      caseStudy: {
        title: "Transformasi Kerja Jarak Jauh (WFH) & Ekonomi Digital",
        description:
          "Konektivitas internet memungkinkan ribuan pekerja kreatif dan profesional Indonesia bekerja lintas kota maupun lintas negara dari rumah, mengubah kebutuhan ruang kantor dan pola mobilitas harian.",
      },
      illustrationKey: "geo-revolusi-1-4",
      illustrationCaption: "Kesiapan SDM menentukan apakah Industri 4.0 menjadi peluang atau ancaman pengangguran.",
      miniQuiz: [
        {
          id: "ri-q2",
          question: "Program peta jalan strategis pemerintah Indonesia untuk menghadapi era otomatisasi dan digitalisasi manufaktur disebut...",
          options: ["Society 5.0", "Making Indonesia 4.0", "Hannover Trade Fair", "Belt and Road Initiative"],
          correctIndex: 1,
          explanation: "Kementerian Perindustrian RI menyusun peta jalan 'Making Indonesia 4.0' sebagai strategi adopsi Revolusi Industri 4.0.",
        },
      ],
    },
  ],
  simulationId: "geo-revolusi-industri-era",
  simulationTitle: "Simulasi Komparator Era Revolusi Industri 1.0–4.0",
  simulationDescription:
    "Pilih tiap era Revolusi Industri untuk membandingkan teknologi pemicu, kapasitas produksi per jam, dan perubahan peran tenaga kerja.",
  slides: [
    {
      id: "ri-s1",
      type: "definition",
      badge: "Konsep Inti",
      title: "Apa Itu Revolusi Industri 4.0?",
      points: [
        "Transformasi produksi dengan menggabungkan teknologi digital/internet ke industri konvensional (Angela Merkel).",
        "Dicetuskan di Hannover Trade Fair (Jerman, 2011) dan diadopsi lewat Making Indonesia 4.0.",
        "Ciri utama: otomatisasi penuh, AI, IoT, Big Data, dan konsep Smart Factory.",
      ],
      highlight: "Mesin tidak lagi bekerja sendiri, melainkan saling terhubung secara real-time.",
      illustrationKey: "geo-revolusi-1-4",
    },
    {
      id: "ri-s2",
      type: "model",
      badge: "Sejarah Evolusi",
      title: "4 Tahap Revolusi Industri",
      points: [
        "1.0 (1760–1840): Mesin uap James Watt menggantikan tenaga otot, air, dan angin.",
        "2.0 (1870–1914): Listrik & Assembly Line (conveyor belt) Henry Ford untuk produksi massal.",
        "3.0 (1969–2000-an): Komputer dan robotika memulai era otomatisasi digital.",
        "4.0 (2011–Sekarang): AI, IoT, komputasi awan, dan pabrik pintar.",
      ],
      highlight: "Setiap lompatan teknologi melipatgandakan produktivitas secara eksponensial.",
      illustrationKey: "geo-revolusi-1-4",
    },
    {
      id: "ri-s3",
      type: "case-study",
      badge: "Dampak & Studi Kasus",
      title: "Tantangan, Peluang & Pabrik PET Cikarang",
      points: [
        "Tantangan: ketidakpastian kerja rutin, kesenjangan digital, dan keamanan siber.",
        "Peluang: efisiensi produksi, akses pendidikan daring, dan ekspansi UMKM digital.",
        "Studi Kasus: Pabrik daur ulang PET Cikarang & Pasuruan memadukan otomasi 4.0 dengan ekonomi sirkular.",
      ],
      highlight: "Industri 4.0 harus diarahkan mendukung pembangunan berkelanjutan (SDGs).",
      illustrationKey: "geo-revolusi-1-4",
    },
  ],
};
