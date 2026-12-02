import { TopicNode } from "../types";

export const kerjaSamaAntarnegaraTopic: TopicNode = {
  slug: "kerja-sama-antarnegara",
  subject: "geografi",
  order: 4,
  title: "Kerja Sama Antarnegara",
  shortHint: "Paradigma, geopolitik & ketahanan wilayah",
  objectName: "Map Diplomasi & Paspor di Selatan Peta",
  emoji: "🤝",
  accentColor: "#e11d48",
  badgeClass: "bg-rose-100 text-rose-800 border-rose-200",
  parentId: "pengembangan-wilayah",
  estimatedMinutes: 7,
  summary:
    "Dinamika kerja sama internasional (bilateral, regional, multilateral), 3 paradigma hubungan internasional, potensi geopolitik Indonesia, serta pengaruhnya bagi ketahanan wilayah.",
  mapPlacement: {
    x: 56,
    y: 80,
    widthPercent: 13,
    labelAnchor: "right",
    surface: "map",
  },
  learningObjectives: [
    "Menjelaskan pengertian, tujuan, dan manfaat kerja sama antarnegara.",
    "Membedakan 3 paradigma kerja sama internasional: Realisme, Liberalisme, dan Konstruktivisme.",
    "Menganalisis potensi geopolitik Indonesia (letak strategis, luas wilayah, dan kekayaan SDA).",
    "Mengidentifikasi bentuk kerja sama bilateral, regional, dan multilateral Indonesia beserta dampaknya pada ketahanan wilayah.",
  ],
  sections: [
    {
      id: "pengertian-paradigma-geopolitik",
      heading: "Pengertian, 3 Paradigma & Geopolitik Indonesia",
      definition:
        "Kerja sama internasional adalah serangkaian hubungan antarnegara yang tidak didasarkan pada paksaan dan disahkan secara hukum untuk memecahkan masalah bersama (Dougherty & Pfaltzgraff; Holsti).",
      narrative: [
        "Tidak ada negara yang mampu memenuhi seluruh kebutuhan penduduknya sendiri. Indonesia unggul pada komoditas pertanian dan tambang (nikel, batu bara, sawit), namun tetap memerlukan impor pangan tertentu serta transfer teknologi pengolahan dari negara mitra.",
        "Potensi geopolitik Indonesia sangat kuat karena 3 modal utama: letak strategis di persimpangan dunia, luas total 5,18 juta km² dengan garis pantai 95.161 km (terpanjang ke-2 di dunia setelah Kanada), serta kekayaan SDA darat dan laut (19% mangrove & 18% terumbu karang dunia).",
      ],
      theories: [
        {
          figure: "Paradigma Realisme",
          concept: "Security Dilemma & Balance of Power",
          description:
            "Memandang hubungan internasional penuh persaingan egois dan curiga (seperti era Perang Dingin); perdamaian hanya tercapai lewat keseimbangan kekuatan.",
        },
        {
          figure: "Paradigma Liberalisme",
          concept: "Kooperatif & Kebaikan Bersama",
          description:
            "Percaya negara dapat bekerja sama secara rasional tanpa perang dengan mematuhi norma global demi kepentingan bersama.",
        },
        {
          figure: "Paradigma Konstruktivisme",
          concept: "Komunitas Keamanan & Peaceful Changes",
          description:
            "Kerja sama tumbuh dari pengalaman sejarah bersama untuk menyelesaikan sengketa secara damai dan setara.",
        },
      ],
      classifications: {
        title: "6 Tujuan Utama Kerja Sama Internasional",
        items: [
          { label: "Pemenuhan Kebutuhan & Ekonomi", details: "Mencukupi kebutuhan dalam negeri, meningkatkan pertumbuhan ekonomi, dan memperbesar devisa ekspor." },
          { label: "Kesejahteraan & Lapangan Kerja", details: "Meningkatkan taraf hidup masyarakat dan menyerap bonus demografi lewat investasi asing." },
          { label: "Stabilitas & Persahabatan", details: "Memperkuat persahabatan antarbangsa demi terciptanya perdamaian kawasan." },
        ],
      },
      keyPoints: [
        "Teori landasan kerja sama (McClelland): Ketergantungan, Saling Ketergantungan, Neo-liberalisme, dan Balance of Power.",
        "Geopolitik mengkaji makna strategis lokasi, luas wilayah, dan sumber daya alam dalam politik internasional.",
      ],
      caseStudy: {
        title: "Keunggulan Maritim & Sumber Daya Strategis Indonesia",
        description:
          "Dengan 5,9 juta km² perairan laut serta cadangan nikel, batu bara, bauksit, dan gas alam, Indonesia menjadi mitra strategis bagi industri baterai kendaraan listrik dan energi di Jepang, Korea Selatan, dan Tiongkok.",
      },
      illustrationKey: "geo-paradigma-kerjasama",
      illustrationCaption: "Perbandingan 3 paradigma kerja sama internasional: Realisme, Liberalisme, dan Konstruktivisme.",
      miniQuiz: [
        {
          id: "ks-q1",
          question: "Paradigma hubungan internasional yang menekankan konsep 'komunitas keamanan' dan penyelesaian masalah secara damai (peaceful changes) berdasarkan pengalaman sejarah adalah...",
          options: ["Realisme", "Liberalisme", "Konstruktivisme", "Neokolonialisme"],
          correctIndex: 2,
          explanation: "Konstruktivisme bertumpu pada pengalaman sejarah dan komunitas keamanan yang mengedepankan perubahan damai (peaceful changes).",
        },
      ],
    },
    {
      id: "bentuk-kerjasama-ketahanan",
      heading: "Bentuk Kerja Sama Indonesia & Pengaruhnya pada Ketahanan Wilayah",
      definition:
        "Kerja sama Indonesia terbagi menjadi bilateral (dua negara), regional (satu kawasan), dan multilateral (lintas kawasan) yang secara langsung memperkuat ketahanan ekonomi, teknologi, dan keamanan wilayah NKRI.",
      narrative: [
        "Kerja sama yang setara dan produktif berdampak langsung pada stabilitas kawasan (mencegah konflik perbatasan), stabilitas ekonomi (ekspor-impor & investasi), serta percepatan transfer teknologi dan pembangunan infrastruktur.",
      ],
      classifications: {
        title: "3 Bentuk Kerja Sama Indonesia di Kancah Internasional",
        items: [
          {
            label: "Bilateral (Antar Dua Negara)",
            details: "Malaysia (PMI, GBC militer), Singapura (investor top, BBK SEZ), Jepang (MRT, investasi >1.000 perusahaan, etos kaizen), Tiongkok (Kereta Cepat Jakarta–Bandung, BRI), Korea Selatan (IK-CEPA, imbal dagang alutsista CN-235 & T-50i), serta Jerman/AS/Kanada/Australia.",
          },
          {
            label: "Regional (Satu Kawasan)",
            details: "ASEAN (Asia Tenggara), APEC (Asia-Pasifik), dan IMT-GT (Indonesia–Malaysia–Thailand Growth Triangle).",
          },
          {
            label: "Multilateral (Lintas Kawasan)",
            details: "G20 (Presidensi Indonesia 2022), WTO (perdagangan dunia), IMF, PBB, dan ASEM (Asia-Europe Meeting).",
          },
        ],
      },
      formula: {
        name: "Neraca Perdagangan (Balance of Trade)",
        expression: "BoT = Ekspor (X) − Impor (M)",
        variables: [
          "BoT > 0 → Surplus perdagangan (ekspor lebih besar dari impor)",
          "BoT < 0 → Defisit perdagangan (impor lebih besar dari ekspor)",
        ],
      },
      keyPoints: [
        "Nilai ekspor Indonesia tahun 2021 mencapai US$231,54 miliar (naik 41,88% dibanding 2020).",
        "Ketahanan wilayah yang kuat menjadi modal daya tawar Indonesia dalam diplomasi internasional.",
      ],
      caseStudy: {
        title: "Kemitraan Strategis Indonesia–Korea Selatan & Presidensi G20",
        description:
          "Melalui skema Special Strategic Partnership (IK-CEPA), Indonesia dan Korea Selatan bekerja sama di bidang industri, pertahanan (imbal dagang pesawat CN-235), serta 22 program sister city. Di tingkat multilateral, Presidensi G20 2022 memperkuat posisi diplomasi ekonomi Indonesia.",
      },
      illustrationKey: "geo-paradigma-kerjasama",
      illustrationCaption: "Diplomasi bilateral, regional, dan multilateral menopang ketahanan wilayah nasional.",
      miniQuiz: [
        {
          id: "ks-q2",
          question: "Manakah pasangan yang tepat antara bentuk kerja sama internasional Indonesia dan contohnya?",
          options: [
            "Bilateral — ASEAN dan APEC",
            "Regional — G20 dan WTO",
            "Multilateral — G20, WTO, dan PBB",
            "Multilateral — Indonesia–Jepang (MRT)",
          ],
          correctIndex: 2,
          explanation: "G20, WTO, dan PBB adalah kerja sama multilateral karena melibatkan banyak negara lintas kawasan.",
        },
      ],
    },
  ],
  simulationId: "geo-kerjasama-neraca",
  simulationTitle: "Simulasi Strategi Diplomasi & Ketahanan Wilayah",
  simulationDescription:
    "Atur tingkat integrasi kerja sama perdagangan dan kemandirian infrastruktur domestik untuk melihat skor ketahanan wilayah nasional.",
  slides: [
    {
      id: "ks-s1",
      type: "definition",
      badge: "Konsep & Geopolitik",
      title: "Mengapa Negara Harus Bekerja Sama?",
      points: [
        "Tidak ada negara yang mampu memenuhi seluruh kebutuhan pangan, energi, dan teknologi sendirian.",
        "Modal Geopolitik Indonesia: letak strategis persimpangan dunia, luas 5,18 juta km², garis pantai terpanjang ke-2 di dunia.",
        "Kekayaan SDA strategis (nikel, batu bara, sawit, kelautan) menjadi daya tarik mitra global.",
      ],
      highlight: "Geopolitik adalah kekuatan dasar Indonesia dalam membangun diplomasi yang setara.",
      illustrationKey: "geo-paradigma-kerjasama",
    },
    {
      id: "ks-s2",
      type: "theories",
      badge: "Paradigma",
      title: "3 Paradigma Kerja Sama Antarnegara",
      points: [
        "Realisme: persaingan egois, security dilemma, perdamaian lewat balance of power (Perang Dingin).",
        "Liberalisme: sifat manusia baik, kerja sama rasional tanpa perang demi kebaikan bersama.",
        "Konstruktivisme: bertumpu pada pengalaman sejarah dan komunitas keamanan (peaceful changes).",
      ],
      highlight: "Kerja sama modern Indonesia lebih selaras dengan pendekatan kooperatif dan damai.",
      illustrationKey: "geo-paradigma-kerjasama",
    },
    {
      id: "ks-s3",
      type: "classification",
      badge: "Bentuk & Dampak",
      title: "Bilateral, Regional & Multilateral Indonesia",
      points: [
        "Bilateral: Malaysia (GBC/PMI), Singapura (BBK SEZ), Jepang (MRT), Tiongkok (Kereta Cepat), Korsel (IK-CEPA).",
        "Regional: ASEAN, APEC, IMT-GT.",
        "Multilateral: G20 (Presidensi Indonesia), WTO, IMF, PBB, ASEM.",
      ],
      highlight: "Dampak utama: stabilitas kawasan, pertumbuhan ekonomi, dan transfer teknologi bagi ketahanan wilayah.",
      illustrationKey: "geo-paradigma-kerjasama",
    },
  ],
};
