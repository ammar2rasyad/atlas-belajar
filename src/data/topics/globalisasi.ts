import { TopicNode } from "../types";

export const globalisasiTopic: TopicNode = {
  slug: "globalisasi",
  subject: "sosiologi",
  order: 2,
  title: "Globalisasi",
  shortHint: "Dunia tunggal, sistem dunia & glokalisasi",
  objectName: "Bola Dunia & Kompas Kuningan di Tengah Peta",
  emoji: "🌍",
  accentColor: "#2563eb",
  badgeClass: "bg-blue-100 text-blue-800 border-blue-200",
  parentId: "perubahan-sosial",
  estimatedMinutes: 7,
  summary:
    "Proses terbentuknya dunia tunggal tanpa batas (borderless world) melalui integrasi ekonomi, politik, teknologi, budaya, dan respons pro maupun antiglobalisasi.",
  mapPlacement: {
    x: 46,
    y: 36,
    widthPercent: 15,
    labelAnchor: "top",
    surface: "map",
  },
  learningObjectives: [
    "Menjelaskan definisi, 4 fenomena umum, dan 2 ciri utama globalisasi.",
    "Menganalisis teori sistem dunia (Wallerstein) dan 4 pendekatan globalisasi kapitalisme.",
    "Menguraikan 5 ruang lingkup globalisasi serta konsep glokalisasi.",
    "Membedakan respons proglobalisasi dan antiglobalisasi (skeptis).",
  ],
  sections: [
    {
      id: "konsep-fenomena-globalisasi",
      heading: "Konsep, Fenomena Umum & Ciri Globalisasi",
      definition:
        "Globalisasi adalah proses meningkatnya intensitas hubungan sosial, ekonomi, politik, dan budaya lintas batas geografis yang menghasilkan dunia tunggal tanpa batas (borderless world).",
      narrative: [
        "Secara historis, globalisasi berawal dari Jalur Sutra dan jalur rempah, meluas lewat Revolusi Industri, dan melesat sejak 1980-an berkat teknologi informasi serta organisasi perdagangan dunia (WTO).",
        "Globalisasi memiliki 2 ciri utama: deteritorialisasi (aktivitas bisnis tidak lagi terikat satu wilayah negara) dan trans-nasionalisme (operasi perusahaan melampaui batas negara bangsa).",
      ],
      theories: [
        {
          figure: "Roland Robertson",
          concept: "Dunia Tunggal & Glokalisasi",
          description:
            "Globalisasi menghasilkan dunia tunggal yang saling bergantung, sekaligus membuka peluang budaya lokal mendunia (glokalisasi).",
        },
        {
          figure: "George Ritzer",
          concept: "Transplanetary Process & Likuiditas",
          description:
            "Peningkatan likuiditas dan arus multiarah orang, objek, tempat, serta informasi melintasi batas planet.",
        },
        {
          figure: "Marshall McLuhan",
          concept: "Kampung Global (Global Village)",
          description:
            "Media massa dan internet mengekspos peristiwa dunia seketika sehingga dunia terasa seperti satu kampung.",
        },
        {
          figure: "Mauro Guillen & Douglas Kellner",
          concept: "Jaringan Arus Global",
          description:
            "Pertukaran barang, jasa, uang, teknologi, ide, dan budaya melalui jaringan masyarakat global.",
        },
      ],
      classifications: {
        title: "4 Fenomena Umum Globalisasi (Sejak Pertengahan Abad ke-20)",
        items: [
          { label: "Revolusi Elektronika", details: "Perubahan cepat TIK menghubungkan manusia lintas benua secara instan." },
          { label: "Ekonomi & Migrasi Lintas Negara", details: "Didorong dekolonisasi Asia–Afrika dan terbukanya arus pekerja serta barang." },
          { label: "Ruang Pergaulan Transnasional", details: "Terbentuknya interaksi sosial melampaui batas wilayah negara." },
          { label: "Kosmopolitanisme", details: "Keterbukaan nilai dan norma lintas bangsa sehingga hubungan sosial makin inklusif." },
        ],
      },
      keyPoints: [
        "3 Faktor Penyebab Globalisasi: kemajuan TIK & transportasi murah, perluasan kapitalisme (Jan Aart Scholte), dan kemenangan politik neoliberalisme (Thatcher & Reagan).",
        "Perubahan sosial → Modernisasi → Globalisasi saling berkaitan erat.",
      ],
      caseStudy: {
        title: "Industri Batam & Arus Investasi Asing",
        description:
          "Peningkatan Foreign Direct Investment (FDI) di kawasan industri Batam menarik ribuan migran muda lulusan SMA dari berbagai daerah Indonesia untuk bekerja di sektor manufaktur ekspor.",
      },
      illustrationKey: "sos-glokalisasi",
      illustrationCaption: "Keterhubungan arus global dengan ruang lokal di era borderless world.",
      miniQuiz: [
        {
          id: "gl-q1",
          question: "Istilah 'kampung global' (global village) akibat persebaran informasi media massa dicetuskan oleh...",
          options: ["Karl Marx", "Marshall McLuhan", "Emile Durkheim", "Talcott Parsons"],
          correctIndex: 1,
          explanation: "Marshall McLuhan menyebut masyarakat dunia sebagai kampung global karena informasi menyebar hampir seketika lewat media massa.",
        },
      ],
    },
    {
      id: "sistem-dunia-pendekatan",
      heading: "Transformasi Sistem Dunia & 4 Pendekatan Dominan",
      definition:
        "Dalam bentuknya yang dominan (globalisasi kapitalisme), relasi antarnegara tidak selalu setara melainkan membentuk struktur ketergantungan (dependensi) ekonomi, budaya, dan politik.",
      narrative: [
        "Negara berkembang sering berperan sebagai penyuplai bahan mentah dan tenaga kerja murah, sementara negara maju menguasai modal, teknologi, dan standar harga pasar internasional.",
      ],
      theories: [
        {
          figure: "Immanuel Wallerstein",
          concept: "Teori Sistem Dunia (Dependensi)",
          description:
            "Membagi dunia menjadi 3 zona: Negara Pusat/Core (G7), Semi-Pinggiran/Semi-Peripheral (G20), dan Pinggiran/Peripheral.",
        },
      ],
      classifications: {
        title: "4 Pendekatan Memahami Globalisasi Kapitalisme",
        items: [
          { label: "1. Pendekatan Sistem Global", details: "Pembagian negara Core (G7 penguasa >60% kekayaan global), Semi-Periferi (G20), dan Periferi." },
          { label: "2. Pendekatan Budaya Global", details: "Penyeragaman budaya (homogenisasi) lewat media massa yang mengancam bahasa & etnis lokal." },
          { label: "3. Pendekatan Politik Global", details: "Dominasi kekuatan politik global dan lembaga internasional (WTO, IMF, Bank Dunia)." },
          { label: "4. Pendekatan Kapitalisme Global", details: "Peran besar perusahaan lintas negara: MNC (kantor cabang di banyak negara) dan TNC (satu kesatuan manajemen global)." },
        ],
      },
      keyPoints: [
        "5 Ruang Lingkup Globalisasi: Ekonomi, Politik, IPTEK, Sosial-Budaya, dan Agama.",
        "Neoliberalisme mendorong perdagangan bebas, privatisasi BUMN, dan minimnya campur tangan negara.",
      ],
      caseStudy: {
        title: "Data UNESCO: Punahnya Bahasa & Etnis Lokal",
        description:
          "Homogenisasi budaya global menyebabkan sejumlah bahasa daerah terancam punah; di Indonesia tercatat setidaknya 14 dari sekitar 127 suku bangsa telah punah akibat pergeseran budaya.",
      },
      illustrationKey: "sos-sistem-dunia",
      illustrationCaption: "Struktur ketergantungan negara Core, Semi-Periphery, dan Periphery (Immanuel Wallerstein).",
      miniQuiz: [
        {
          id: "gl-q2",
          question: "Dalam Teori Sistem Dunia Immanuel Wallerstein, negara-negara G7 yang mendominasi modal dan teknologi termasuk kategori...",
          options: ["Peripheral", "Semi-Peripheral", "Core (Pusat)", "Glokal"],
          correctIndex: 2,
          explanation: "Negara Core (pusat) adalah negara industri maju seperti kelompok G7 yang mendominasi ekonomi global.",
        },
      ],
    },
    {
      id: "respons-pro-anti-globalisasi",
      heading: "Respons Masyarakat: Proglobalisasi vs. Antiglobalisasi",
      definition:
        "Respons masyarakat terbelah antara kelompok proglobalisasi yang melihatnya sebagai peluang kemakmuran, dan kelompok antiglobalisasi (skeptis) yang mewaspadai ketimpangan serta hilangnya identitas.",
      narrative: [
        "Kelompok proglobalisasi mendukung kerja sama multilateral seperti G20 dan gerakan lingkungan global seperti Earth Hour. Sebaliknya, kelompok skeptis muncul sejak aksi penolakan konferensi WTO di Seattle (1999) dan Genoa (2001).",
      ],
      classifications: {
        title: "3 Faktor Pendorong Skeptisme Globalisasi (Cuervo-Cazurra et al.)",
        items: [
          { label: "Faktor Perbedaan", details: "Kerentanan kemiskinan akibat ketimpangan distribusi kekayaan antarindividu dan antarnegara." },
          { label: "Faktor Pengaruh", details: "Ketidakmampuan negara mengontrol keputusan dari tekanan perusahaan multinasional/multilateral." },
          { label: "Faktor Identitas", details: "Kekhawatiran terkikisnya jati diri dan budaya lokal oleh arus budaya asing." },
        ],
      },
      keyPoints: [
        "Glokalisasi ('think globally, act locally') adalah jalan tengah adaptif menghadapi globalisasi.",
        "Globalisasi tidak bisa dihindari, sehingga kesiapan SDM dan filter budaya menjadi kunci.",
      ],
      caseStudy: {
        title: "Presidensi G20 Indonesia & Gerakan Earth Hour",
        description:
          "Indonesia menjadi tuan rumah G20 (2022) untuk mendorong kerja sama ekonomi global (proglobalisasi), sementara gerakan Earth Hour menyatukan warga dunia mematikan lampu 1 jam demi iklim.",
      },
      illustrationKey: "sos-glokalisasi",
      illustrationCaption: "Keseimbangan sikap kritis: terbuka pada inovasi global sambil menjaga jati diri lokal.",
      miniQuiz: [
        {
          id: "gl-q3",
          question: "Sikap 'think globally, act locally' yang memadukan potensi budaya lokal dengan standar global disebut...",
          options: ["Westernisasi", "Glokalisasi", "Homogenisasi", "Deteritorialisasi"],
          correctIndex: 1,
          explanation: "Glokalisasi (Roland Robertson) mengadaptasi pengaruh global dalam konteks lokal agar budaya lokal ikut mendunia.",
        },
      ],
    },
  ],
  simulationId: "sos-globalisasi-glokalisasi",
  simulationTitle: "Simulasi Keseimbangan Glokalisasi & Pasar Bebas",
  simulationDescription:
    "Atur tingkat keterbukaan pasar global dan kekuatan inovasi budaya/UMKM lokal untuk melihat ketahanan ekonomi nasional.",
  slides: [
    {
      id: "gl-s1",
      type: "definition",
      badge: "Konsep Inti",
      title: "Globalisasi & Dunia Tanpa Batas",
      points: [
        "Globalisasi: proses menuju dunia tunggal yang saling bergantung (Robertson).",
        "2 Ciri Utama: Deteritorialisasi dan Trans-nasionalisme.",
        "4 Fenomena Umum: revolusi elektronika, migrasi lintas negara, ruang transnasional, kosmopolitanisme.",
      ],
      highlight: "Jarak geografis tidak lagi membatasi interaksi ekonomi, informasi, dan budaya.",
      illustrationKey: "sos-glokalisasi",
    },
    {
      id: "gl-s2",
      type: "theories",
      badge: "Teori Sistem Dunia",
      title: "Dependensi: Core, Semi-Periferi & Periferi",
      points: [
        "Immanuel Wallerstein membagi dunia ke dalam 3 zona ketergantungan.",
        "Core (G7): menguasai modal, teknologi, dan keputusan ekonomi global.",
        "Semi-Periferi (G20) & Periferi: kerap menjadi pemasok bahan mentah dan tenaga kerja.",
      ],
      highlight: "Perusahaan MNC dan TNC menjadi aktor penggerak kapitalisme global.",
      illustrationKey: "sos-sistem-dunia",
    },
    {
      id: "gl-s3",
      type: "classification",
      badge: "Respons Masyarakat",
      title: "Proglobalisasi vs. Antiglobalisasi",
      points: [
        "Proglobalisasi: mendukung kerja sama multilateral (G20, PBB), ekspor-impor, dan gerakan iklim (Earth Hour).",
        "Antiglobalisasi (Skeptis): dipicu 3 faktor — Perbedaan (ketimpangan), Pengaruh (dominasi asing), dan Identitas.",
        "Solusi adaptif: Glokalisasi (berpikir global, bertindak lokal).",
      ],
      highlight: "Sikap selektif dan penguatan SDM mengubah ancaman globalisasi menjadi peluang.",
      illustrationKey: "sos-glokalisasi",
    },
  ],
};
