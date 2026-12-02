import { TopicNode } from "../types";

export const masalahGlobalisasiDigitalTopic: TopicNode = {
  slug: "masalah-globalisasi-digital",
  subject: "sosiologi",
  order: 4,
  title: "Masalah Globalisasi & Digital",
  shortHint: "Neokolonialisme, siber, 5R & kesehatan mental",
  objectName: "Perisai Peringatan di Peta Barat Daya",
  emoji: "🛡️",
  accentColor: "#e11d48",
  badgeClass: "bg-rose-100 text-rose-800 border-rose-200",
  parentId: "masyarakat-digital",
  estimatedMinutes: 7,
  summary:
    "Analisis akar penyebab masalah sosial di era global-digital, ragam bentuknya (neokolonialisme hingga kejahatan siber), serta 6 strategi penanggulangannya.",
  mapPlacement: {
    x: 34,
    y: 58,
    widthPercent: 12,
    labelAnchor: "bottom",
    surface: "map",
  },
  learningObjectives: [
    "Mengidentifikasi 4 faktor penyebab masalah sosial akibat globalisasi dan era digital.",
    "Membedakan 5 ragam masalah sosial: neokolonialisme, ketimpangan budaya, konsumerisme/hedonisme, kerusakan lingkungan, dan kejahatan siber.",
    "Merumuskan 6 upaya strategis untuk mengatasi masalah globalisasi dan era digital.",
  ],
  sections: [
    {
      id: "penyebab-ragam-masalah",
      heading: "Penyebab & 5 Ragam Masalah Sosial Global-Digital",
      definition:
        "Masalah sosial era global-digital muncul ketika transformasi sosial radikal tidak diimbangi kemampuan adaptasi, sehingga memicu dominasi ekonomi, krisis identitas, dan kejahatan siber.",
      narrative: [
        "UNESCO menggagas program MOST (Management of Social Transformation) pada 1994 untuk menjembatani riset ilmu sosial dengan kebijakan publik pasca Perang Dingin.",
        "Kelompok rentan—seperti lansia, masyarakat miskin, dan warga wilayah 3T—paling berisiko tertinggal dalam percepatan layanan serba digital.",
      ],
      theories: [
        {
          figure: "Kwame Nkrumah (1965)",
          concept: "Neokolonialisme",
          description:
            "Penjajahan gaya baru tanpa kekuatan militer, melainkan lewat kontrol ekonomi, utang luar negeri, investasi, dan budaya.",
        },
        {
          figure: "Rabie & Vashum",
          concept: "Transformasi Sosial Radikal",
          description:
            "Berbeda dari perubahan sosial bertahap, transformasi sosial berlangsung mendadak dan menata ulang seluruh cara hidup.",
        },
      ],
      classifications: {
        title: "5 Ragam Masalah Sosial Akibat Globalisasi & Era Digital",
        items: [
          { label: "1. Neokolonialisme", details: "Dominasi tidak langsung lewat perusahaan multinasional, utang, dan kebijakan ekonomi." },
          { label: "2. Ketertinggalan & Ketimpangan Budaya", details: "Mengagungkan budaya asing hingga memudarkan bahasa daerah dan kearifan lokal." },
          { label: "3. Konsumerisme & Hedonisme", details: "Mementingkan keinginan dibanding kebutuhan, kecanduan gim online, dan gaya hidup serba instan." },
          { label: "4. Kerusakan Lingkungan", details: "Eksploitasi tambang (lubang eks tambang), emisi karbon, perubahan iklim, dan sampah elektronik (e-waste)." },
          { label: "5. Kejahatan Siber (Cyber Crime)", details: "Peretasan jaringan, pencurian kode OTP/data pribadi, serta penipuan belanja online." },
        ],
      },
      keyPoints: [
        "4 Akar Penyebab: transformasi sosial radikal, dominasi (termasuk ketimpangan gender di industri), ketidakmampuan adaptasi, dan krisis identitas (pansos/social climbing).",
        "Jangan pernah membagikan kode OTP atau data sensitif di media sosial.",
      ],
      caseStudy: {
        title: "Pencurian Data via Media Sosial & Sampah Elektronik",
        description:
          "Kebiasaan mengunggah data pribadi (KTP, tiket, lokasi rutin) memudahkan pelaku kejahatan siber melakukan penipuan. Di sisi lain, tren ganti gawai tiap tahun menumpuk limbah elektronik berbahaya.",
      },
      illustrationKey: "sos-masalah-siber",
      illustrationCaption: "Keterkaitan transformasi digital, kerentanan privasi, dan mitigasi risiko.",
      miniQuiz: [
        {
          id: "mg-q1",
          question: "Penguasaan tidak langsung negara maju terhadap negara berkembang melalui investasi, utang, dan perusahaan multinasional disebut...",
          options: ["Glokalisasi", "Neokolonialisme", "Kosmopolitanisme", "Reorganisasi"],
          correctIndex: 1,
          explanation: "Neokolonialisme (Kwame Nkrumah) adalah penjajahan gaya baru melalui jalur ekonomi, politik, dan budaya.",
        },
      ],
    },
    {
      id: "upaya-mengatasi-masalah",
      heading: "6 Upaya Strategis Mengatasi Masalah Global-Digital",
      definition:
        "Penanggulangan masalah globalisasi menuntut penguatan jati diri bangsa, kecakapan sosial, kelestarian lingkungan (5R), kewirausahaan sosial, serta perlindungan kesehatan fisik dan mental.",
      narrative: [
        "Penggunaan gawai berlebihan memicu digital fatigue (kelelahan fisik dan mental), nomophobia (cemas berlebih tanpa ponsel), hingga gaming disorder. Istirahat layar setiap 45 menit dan interaksi nyata bersama keluarga sangat dianjurkan.",
      ],
      classifications: {
        title: "6 Strategi Solutif Menghadapi Era Global-Digital",
        items: [
          { label: "1. Memperkuat Nasionalisme", details: "Bangga produk lokal, refleksi sejarah, dan mengamalkan nilai Pancasila." },
          { label: "2. Mengembangkan Kecakapan Sosial", details: "Literasi, organisasi, pelatihan bakat, dan kolaborasi." },
          { label: "3. Memelihara Kearifan Lokal", details: "Melestarikan pengetahuan adaptif seperti rumah adat tahan gempa di Indonesia." },
          { label: "4. Kelestarian Lingkungan (Prinsip 5R)", details: "Refuse (tolak), Reduce (kurangi), Reuse (pakai ulang), Repair (perbaiki), Recycle (daur ulang)." },
          { label: "5. Kewirausahaan Sosial", details: "Membangun usaha kreatif (UMKM, reseller, dropshipper) yang berdampak sosial." },
          { label: "6. Menjaga Kesehatan Fisik & Mental", details: "Mencegah digital fatigue, nomophobia, dan perundungan siber." },
        ],
      },
      keyPoints: [
        "Prinsip 5R menempatkan pencegahan (Refuse & Reduce) sebelum daur ulang (Recycle).",
        "Jejak digital sulit dihapus; bijaklah sebelum mengunggah konten apa pun.",
      ],
      caseStudy: {
        title: "Rumah Adat Tahan Gempa & Hutan Adat Kajang",
        description:
          "Kearifan lokal Indonesia terbukti relevan di era modern: struktur kayu rumah adat Nusantara meredam guncangan gempa, sementara masyarakat adat Kajang menjaga kelestarian hutan dari pembalakan.",
      },
      illustrationKey: "sos-prinsip-5r",
      illustrationCaption: "Alur Prinsip 5R dari pencegahan timbulan sampah hingga daur ulang.",
      miniQuiz: [
        {
          id: "mg-q2",
          question: "Kelelahan fisik dan mental akibat intensitas tinggi penggunaan media digital disebut...",
          options: ["Culture shock", "Digital fatigue", "Social climbing", "Phubbing"],
          correctIndex: 1,
          explanation: "Digital fatigue adalah kelelahan fisik dan mental akibat paparan layar dan media digital yang berlebihan.",
        },
      ],
    },
  ],
  simulationId: "sos-masalah-siber-5r",
  simulationTitle: "Simulasi Ketahanan Siber & Prinsip 5R",
  simulationDescription:
    "Uji seberapa kuat perlindungan diri dan lingkungan jika literasi keamanan digital serta penerapan 5R ditingkatkan.",
  slides: [
    {
      id: "mg-s1",
      type: "classification",
      badge: "Akar Penyebab",
      title: "4 Penyebab Masalah Sosial Era Global-Digital",
      points: [
        "Transformasi sosial radikal yang berlangsung mendadak.",
        "Dominasi ekonomi, politik, budaya, dan ketimpangan gender.",
        "Ketidakmampuan adaptasi kelompok rentan (lansia, miskin, wilayah 3T).",
        "Krisis identitas sosial akibat tekanan citra di media sosial (pansos).",
      ],
      highlight: "UNESCO membentuk program MOST untuk menjawab dampak transformasi sosial.",
      illustrationKey: "sos-masalah-siber",
    },
    {
      id: "mg-s2",
      type: "theories",
      badge: "Ragam Masalah",
      title: "5 Ragam Masalah Sosial Global-Digital",
      points: [
        "Neokolonialisme (Kwame Nkrumah): dominasi ekonomi & utang tanpa militer.",
        "Ketimpangan budaya: punahnya bahasa daerah & lunturnya kearifan lokal.",
        "Konsumerisme, hedonisme, dan kecanduan gim online.",
        "Kerusakan lingkungan (lubang tambang, perubahan iklim, e-waste) & Kejahatan Siber (OTP).",
      ],
      highlight: "Waspadai digital fatigue dan nomophobia akibat gawai berlebihan.",
      illustrationKey: "sos-masalah-siber",
    },
    {
      id: "mg-s3",
      type: "model",
      badge: "Solusi Strategis",
      title: "6 Upaya Mengatasi & Prinsip 5R",
      points: [
        "Perkuat nasionalisme, kecakapan sosial, dan kearifan lokal (rumah adat tahan gempa).",
        "Terapkan Prinsip 5R: Refuse → Reduce → Reuse → Repair → Recycle.",
        "Bangun kewirausahaan sosial dan jaga kesehatan fisik-mental (jeda gawai tiap 45 menit).",
      ],
      highlight: "Solusi terbaik menggabungkan literasi digital, etika, dan kepedulian ekologis.",
      illustrationKey: "sos-prinsip-5r",
    },
  ],
};
