import { TopicNode } from "../types";

export const masyarakatDigitalTopic: TopicNode = {
  slug: "masyarakat-digital",
  subject: "sosiologi",
  order: 3,
  title: "Masyarakat Digital",
  shortHint: "Dunia maya, generasi digital & e-commerce",
  objectName: "Laptop Terbuka di Meja Kayu Kiri",
  emoji: "💻",
  accentColor: "#4f46e5",
  badgeClass: "bg-indigo-100 text-indigo-800 border-indigo-200",
  parentId: "globalisasi",
  estimatedMinutes: 5,
  summary:
    "Realitas kehidupan masyarakat yang berinteraksi melalui jaringan internet, pergeseran antar-generasi, pertumbuhan e-commerce, serta pentingnya literasi digital.",
  mapPlacement: {
    x: 14,
    y: 52,
    widthPercent: 13,
    labelAnchor: "right",
    surface: "desk",
  },
  learningObjectives: [
    "Menjelaskan konsep masyarakat digital dan karakteristik interaksi di dunia maya.",
    "Membedakan karakteristik generasi Baby Boomer, Gen X, Gen Y, dan Gen Z.",
    "Menganalisis peluang dan tantangan ekonomi digital (e-commerce) di Indonesia.",
    "Menerapkan prinsip literasi digital untuk mencegah hoaks.",
  ],
  sections: [
    {
      id: "konsep-realitas-digital",
      heading: "Konsep & Realitas Masyarakat Digital",
      definition:
        "Masyarakat digital adalah masyarakat yang eksistensi, interaksi sosial, dan aktivitas ekonominya berlangsung melalui perangkat elektronik dan jaringan internet di dunia maya (Dufva & Dufva, 2019).",
      narrative: [
        "Di era digital, masyarakat tidak lagi sekadar menjadi penerima informasi pasif, melainkan aktif memproduksi dan menyebarkan konten (content creator). Data BPS menunjukkan mayoritas penggunaan internet Indonesia tertuju pada media sosial (95,56%), berita (79,04%), dan hiburan (77,60%).",
        "Namun, intensitas gawai juga memicu fenomena phubbing—sibuk dengan ponsel sendiri saat berkumpul bersama keluarga sehingga mengurangi keintiman interaksi tatap muka.",
      ],
      theories: [
        {
          figure: "Dufva & Dufva (2019)",
          concept: "Simulasi Dunia Maya",
          description:
            "Dunia maya terasa nyata meski disimulasikan oleh teknologi, contohnya kunjungan virtual tour museum dari rumah.",
        },
        {
          figure: "Kuswarno (2015)",
          concept: "Produsen Informasi Digital",
          description:
            "Media online membuat orang yang tidak saling mengenal merasa akrab serta mengubah warga menjadi pengolah dan pembuat konten.",
        },
      ],
      classifications: {
        title: "Klasifikasi Teori Generasi di Era Digital",
        items: [
          { label: "Baby Boomer (1946–1964)", details: "Cenderung konservatif, fokus kemapanan pascaperang, lebih nyaman cara konvensional." },
          { label: "Generasi X (1965–1980)", details: "Lahir pada era awal PC, TV kabel, dan disket; mulai terbuka pada budaya baru." },
          { label: "Generasi Y / Milenial (1981–1994)", details: "Akrab dengan SMS, email, dan media sosial awal sejak usia muda." },
          { label: "Generasi Z (1995–2010)", details: "Generasi internet sejati; mahir multitasking lintas aplikasi dan gawai secara bersamaan." },
        ],
      },
      keyPoints: [
        "Penggunaan telepon kabel rumah tangga menurun tajam digantikan ponsel pintar.",
        "Literasi digital wajib dimiliki agar warga mampu memilah fakta dan hoaks.",
      ],
      caseStudy: {
        title: "Virtual Tour Museum Nasional & Fenomena Phubbing",
        description:
          "Teknologi memungkinkan siswa menjelajahi koleksi Museum Nasional Indonesia secara daring dari mana saja. Di sisi lain, kebiasaan phubbing di ruang keluarga melemahkan transfer nilai antara orang tua dan anak.",
      },
      illustrationKey: "sos-generasi-digital",
      illustrationCaption: "Spektrum adaptasi teknologi dari generasi Baby Boomer hingga Generasi Z.",
      miniQuiz: [
        {
          id: "md-q1",
          question: "Perilaku mengabaikan lawan bicara di dunia nyata karena terlalu asyik dengan gawai disebut...",
          options: ["Glokalisasi", "Phubbing", "Diffusion", "Nomophobia"],
          correctIndex: 1,
          explanation: "Phubbing (phone snubbing) adalah perilaku mengabaikan orang di sekitar demi fokus pada gawai.",
        },
      ],
    },
    {
      id: "peluang-tantangan-digital",
      heading: "Peluang & Tantangan Ekonomi Digital (E-Commerce)",
      definition:
        "E-commerce adalah proses transaksi elektronik melalui jaringan internet yang menghubungkan penyedia barang/jasa dengan konsumen secara langsung (Laudon & Traver, 2009).",
      narrative: [
        "Indonesia berpotensi menjadi kekuatan ekonomi digital terbesar di ASEAN dengan proyeksi 135 juta konsumen e-commerce pada 2030. Meski UMKM menyumbang 61% PDB, pemanfaatan e-commerce baru sekitar 21%, sehingga ruang bertumbuh masih sangat luas.",
      ],
      classifications: {
        title: "Peluang vs. Tantangan Masyarakat Digital",
        items: [
          { label: "Peluang Utama", details: "Efisiensi produksi–distribusi, integrasi data besar, dorongan inovasi ide baru, dan ekspansi pasar UMKM." },
          { label: "Tantangan Utama", details: "Otomatisasi mengurangi tenaga kerja manusia, ketimpangan keterampilan digital, dan dominasi sektor jasa dibanding manufaktur." },
        ],
      },
      keyPoints: [
        "Literasi digital mencakup kemampuan teknis, etika bermedia, keamanan data, dan berpikir kritis.",
        "Tenaga kerja kurang terampil berisiko tersingkir jika tidak meningkatkan kompetensi digital.",
      ],
      caseStudy: {
        title: "Digitalisasi UMKM & Peluang Wirausaha Muda",
        description:
          "Pelaku usaha lokal kini bisa menjangkau pembeli luar pulau tanpa menyewa toko fisik melalui marketplace, bahkan memulai tanpa modal besar sebagai reseller atau dropshipper.",
      },
      illustrationKey: "sos-generasi-digital",
      illustrationCaption: "Peluang ekonomi digital membutuhkan kesiapan kompetensi lintas generasi.",
      miniQuiz: [
        {
          id: "md-q2",
          question: "Salah satu tantangan utama otomatisasi di era masyarakat digital bagi ketenagakerjaan adalah...",
          options: [
            "Menurunnya kecepatan distribusi barang",
            "Berkurangnya kebutuhan tenaga kerja manusia untuk pekerjaan rutin",
            "Hilangnya seluruh akses informasi publik",
            "Meningkatnya penggunaan telepon kabel",
          ],
          correctIndex: 1,
          explanation: "Otomatisasi memangkas pekerjaan rutin sehingga pekerja tanpa keterampilan digital berisiko menganggur.",
        },
      ],
    },
  ],
  simulationId: "sos-masyarakat-digital-literasi",
  simulationTitle: "Simulasi Literasi & Kesiapan Masyarakat Digital",
  simulationDescription:
    "Ukur kesiapan komunitas menghadapi era digital berdasarkan variabel literasi media dan pemerataan akses internet.",
  slides: [
    {
      id: "md-s1",
      type: "definition",
      badge: "Konsep",
      title: "Apa Itu Masyarakat Digital?",
      points: [
        "Masyarakat yang aktivitas sosial & ekonominya berlangsung lewat perangkat elektronik dan internet.",
        "Warga bertransformasi dari sekadar pencari informasi menjadi pembuat konten (content creator).",
        "Contoh nyata: transaksi cashless, virtual tour museum, dan media sosial.",
      ],
      highlight: "Waspadai fenomena phubbing yang menjauhkan orang yang dekat secara fisik.",
      illustrationKey: "sos-generasi-digital",
    },
    {
      id: "md-s2",
      type: "classification",
      badge: "Teori Generasi",
      title: "Perbedaan 4 Generasi di Era Digital",
      points: [
        "Baby Boomer (1946–1964): konservatif, cenderung menyukai cara konvensional.",
        "Gen X (1965–1980): saksi awal komputer personal (PC) dan TV kabel.",
        "Gen Y / Milenial (1981–1994): tumbuh bersama internet, email, dan medsos awal.",
        "Gen Z (1995–2010): digital native, sangat mahir multitasking di dunia maya.",
      ],
      highlight: "Perbedaan generasi memengaruhi cara tiap kelompok beradaptasi pada teknologi.",
      illustrationKey: "sos-generasi-digital",
    },
    {
      id: "md-s3",
      type: "case-study",
      badge: "Ekonomi Digital",
      title: "Peluang & Tantangan E-Commerce",
      points: [
        "Peluang: efisiensi bisnis, akses pasar luas bagi UMKM, lahirnya wirausaha digital.",
        "Tantangan: otomatisasi menggeser tenaga kerja rutin dan risiko penyebaran hoaks.",
        "Kunci sukses: penguatan literasi digital dan peningkatan keterampilan (upskilling).",
      ],
      highlight: "Teknologi digital adalah pengungkit ekonomi jika dibarengi literasi yang kuat.",
      illustrationKey: "sos-generasi-digital",
    },
  ],
};
