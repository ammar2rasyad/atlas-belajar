import { TopicNode } from "../types";

export const pengembanganWilayahTopic: TopicNode = {
  slug: "pengembangan-wilayah",
  subject: "geografi",
  order: 1,
  title: "Pengembangan & Pembangunan Wilayah",
  shortHint: "Wilayah, teori lokasi, desa–kota & tata ruang",
  objectName: "Pulau Pemukiman & Kota di Benua Timur",
  emoji: "🏘️",
  accentColor: "#059669",
  badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-200",
  parentId: null,
  estimatedMinutes: 8,
  summary:
    "Kajian keruangan tentang jenis wilayah, teori lokasi & pusat pertumbuhan, interaksi desa–kota, tata ruang (RTRW), paradigma pembangunan, serta indeks kebahagiaan dan kesejahteraan.",
  mapPlacement: {
    x: 74,
    y: 28,
    widthPercent: 15,
    labelAnchor: "top",
    surface: "map",
  },
  learningObjectives: [
    "Membedakan wilayah formal, nodal (fungsional), dan wilayah perencanaan.",
    "Menerapkan teori Kutub Pertumbuhan, Sewa Tanah Von Thünen, Lokasi Optimum Weber, dan Lokasi Sentral Christaller.",
    "Menganalisis klasifikasi desa–kota, teori struktur ruang kota, dan rumus interaksi gravitasi.",
    "Menjelaskan hierarki RTRW, 4 pendekatan pembangunan, serta indikator kesejahteraan (IPM, Rasio Gini, Indeks Kebahagiaan).",
  ],
  sections: [
    {
      id: "wilayah-teori-lokasi",
      heading: "Wilayah, Perwilayahan & Teori Pengembangan Wilayah",
      definition:
        "Wilayah (region) adalah bagian permukaan bumi yang memiliki karakteristik spesifik fisik maupun sosial-ekonomi yang membedakannya dengan area lain (Kant; Hadjisarosa; Hartshorn).",
      narrative: [
        "Pengembangan wilayah bertujuan mewujudkan pemerataan pertumbuhan, menjaga stabilitas ekonomi nasional, dan mendorong efisiensi melalui 3 pilar utama: Sumber Daya Alam (SDA), Sumber Daya Manusia (SDM), dan Teknologi.",
        "Dalam praktiknya, pengembangan wilayah menggunakan dua pendekatan: pendekatan spasial (struktur ruang, lahan, keterkaitan lokasi) dan pendekatan sektoral (sektor primer, sekunder, tersier).",
      ],
      theories: [
        {
          figure: "François Perroux (1955)",
          concept: "Teori Kutub Pertumbuhan (Growth Pole)",
          description:
            "Pembangunan dimulai dari pusat pertumbuhan (Medan, Jakarta, Surabaya, Makassar) yang memicu spread effect & trickling down effect, namun juga berisiko backwash effect.",
        },
        {
          figure: "J.H. von Thünen",
          concept: "Teori Sewa Tanah (Lokasi Klasik)",
          description:
            "Harga sewa lahan pertanian menurun seiring bertambahnya jarak dari pusat kota/pasar karena biaya transportasi meningkat.",
        },
        {
          figure: "Alfred Weber (1909)",
          concept: "Teori Lokasi Optimum (Least Cost)",
          description:
            "Lokasi industri ditentukan oleh biaya transportasi minimum berdasarkan Indeks Material (IM): IM < 1 dekat pasar, IM > 1 dekat bahan baku, IM = 1 netral.",
        },
        {
          figure: "Walter Christaller (1933)",
          concept: "Teori Lokasi Sentral (Central Place)",
          description:
            "Hierarki pusat pelayanan berbentuk heksagonal yang ditentukan oleh threshold (batas ambang penduduk) dan range (jarak jangkau maksimum).",
        },
      ],
      classifications: {
        title: "3 Jenis Wilayah & Perwilayahan",
        items: [
          { label: "Wilayah Formal (Homogen)", details: "Dikelompokkan berdasarkan kesamaan karakteristik (mis. kawasan pertanian, industri, atau provinsi padat penduduk)." },
          { label: "Wilayah Nodal (Fungsional)", details: "Heterogen dan saling bergantung pada satu titik pusat (mis. Jabodetabek, Gerbangkertosusila)." },
          { label: "Wilayah Perencanaan (Program)", details: "Objek program pembangunan strategis (mis. IKN Nusantara, Food Estate, Kawasan Ekonomi Hijau Kaltara)." },
        ],
      },
      formula: {
        name: "Indeks Material (Alfred Weber)",
        expression: "IM = Berat Bahan Baku / Berat Produk Akhir",
        variables: [
          "IM < 1 → Lokasi industri optimum di dekat Pasar (Market)",
          "IM > 1 → Lokasi industri optimum di dekat Bahan Baku (Raw Material)",
          "IM = 1 → Lokasi industri netral di antara bahan baku dan pasar",
        ],
      },
      keyPoints: [
        "Teori Agropolitan (Friedmann & Douglass) memadukan pertanian desa dengan fasilitas pelayanan setara kota untuk menekan ketimpangan.",
        "4 Regional Pusat Pertumbuhan Indonesia: Medan (A), Jakarta (B), Surabaya (C), Makassar (D).",
      ],
      caseStudy: {
        title: "Kawasan Metropolitan Gerbangkertosusila & IKN",
        description:
          "Surabaya berperan sebagai titik pusat nodal yang menggerakkan Gresik, Bangkalan, Mojokerto, Sidoarjo, dan Lamongan. Sementara Ibu Kota Nusantara (IKN) ditetapkan sebagai wilayah perencanaan melalui Perpres No. 64/2022.",
      },
      illustrationKey: "geo-segitiga-weber",
      illustrationCaption: "Segitiga Lokasi Optimum Alfred Weber berdasarkan Indeks Material (IM).",
      miniQuiz: [
        {
          id: "pw-q1",
          question: "Jika sebuah industri mengolah bahan baku seberat 150 ton menjadi produk akhir 50 ton (IM = 3), menurut Alfred Weber lokasi pabrik paling optimum berada di...",
          options: ["Dekat pasar", "Dekat bahan baku", "Di tengah-tengah", "Di pinggir pelabuhan ekspor"],
          correctIndex: 1,
          explanation: "Karena IM > 1 (berat menyusut saat diolah), pabrik sebaiknya dibangun dekat bahan baku untuk menekan ongkos angkut.",
        },
      ],
    },
    {
      id: "desa-kota-interaksi",
      heading: "Pengembangan Desa, Kota & Interaksi Desa–Kota",
      definition:
        "Desa adalah unit geografis agraris dengan ikatan kekerabatan erat (UU No. 6/2014; Bintarto), sedangkan kota adalah pusat permukiman padat non-agraris dengan fasilitas lengkap yang saling berinteraksi secara timbal balik.",
      narrative: [
        "Proporsi penduduk perkotaan Indonesia terus meningkat dari 49,8% (2010) menuju proyeksi 66,6% (2035). Interaksi desa–kota didorong 3 faktor: regional complementary (saling melengkapi), intervening opportunity (kesempatan intervensi), dan spatial transfer ability (kemudahan transportasi).",
      ],
      theories: [
        {
          figure: "Ernest Burgess (1924)",
          concept: "Teori Konsentris",
          description:
            "Kota berkembang melingkar dari CBD (Zona 1) → peralihan (2) → kelas rendah (3) → menengah (4) → komuter/kelas tinggi (5).",
        },
        {
          figure: "Homer Hoyt (1939)",
          concept: "Teori Sektoral",
          description:
            "Tata guna lahan kota berkembang membentuk sektor menyerupai irisan kue mengikuti jalur transportasi.",
        },
        {
          figure: "Harris & Ullman (1949)",
          concept: "Teori Inti Berganda",
          description:
            "Kota memiliki beberapa pusat pertumbuhan (inti) terpisah sesuai fungsi ekonomi, pemerintahan, dan industri.",
        },
        {
          figure: "Lewis Mumford",
          concept: "6 Stadia Perkembangan Kota",
          description:
            "Eopolis → Polis → Metropolis → Megalopolis → Tiranopolis → Nekropolis.",
        },
      ],
      classifications: {
        title: "Klasifikasi Desa & Kota",
        items: [
          { label: "Desa (IDM & Kemajuan)", details: "Desa Mandiri, Berkembang, Tertinggal; serta Desa Swadaya (Suku Badui), Swakarya (Desa Kemiren), dan Swasembada (Desa Wonoayu)." },
          { label: "Kota (Pusat Pelayanan — Sinulingga)", details: "Kota Monosentris (1 pusat layanan), Polisentris (>1 pusat), dan Metropolitan (kota induk + kota satelit)." },
        ],
      },
      formula: {
        name: "Kekuatan Interaksi Wilayah (Formula Gravitasi)",
        expression: "I_AB = k × (P_A × P_B) / (d_AB)²",
        variables: [
          "I_AB = Kekuatan interaksi antara wilayah A dan B",
          "P_A, P_B = Jumlah penduduk wilayah A dan B",
          "d_AB = Jarak antara wilayah A dan B (km)",
          "k = Konstanta empiris (umumnya bernilai 1)",
        ],
      },
      keyPoints: [
        "Dampak positif interaksi desa–kota: literasi meningkat, pergerakan barang lancar, akses teknologi pertanian.",
        "Dampak negatif: urbanisasi berlebih, alih fungsi lahan pertanian, munculnya slum area.",
      ],
      caseStudy: {
        title: "Analisis Interaksi Kota Palu, Donggala & Sigi",
        description:
          "Dengan jarak hanya 27 km, interaksi Kota Palu–Donggala mencapai 8,8 juta (sektor jasa & perdagangan), jauh lebih kuat dibanding Palu–Kulawi (100 km) yang bernilai 723 ribu.",
      },
      illustrationKey: "geo-struktur-kota",
      illustrationCaption: "Perbandingan model struktur keruangan kota: Konsentris, Sektoral, dan Inti Berganda.",
      miniQuiz: [
        {
          id: "pw-q2",
          question: "Teori struktur ruang kota yang menggambarkan zona berkembang seperti irisan kue dari pusat kota dikemukakan oleh...",
          options: ["Ernest Burgess", "Homer Hoyt", "Harris & Ullman", "Walter Christaller"],
          correctIndex: 1,
          explanation: "Homer Hoyt (1939) memperkenalkan Teori Sektoral yang menyerupai irisan kue.",
        },
      ],
    },
    {
      id: "tata-ruang-pembangunan-indikator",
      heading: "Tata Ruang, Pendekatan Pembangunan & Indikator Hasil",
      definition:
        "Penataan ruang (UU No. 26/2007) adalah proses perencanaan, pemanfaatan, dan pengendalian ruang untuk mewujudkan wilayah yang aman, nyaman, produktif, dan berkelanjutan.",
      narrative: [
        "RTRW disusun berjenjang: RTRW Nasional (skala 1:1.000.000, 25 tahun), RTRW Provinsi (skala 1:250.000, 15 tahun), hingga RTRW Kabupaten/Kota. Sementara paradigma pembangunan kini bergeser dari top-down menuju bottom-up yang partisipatif.",
        "Keberhasilan pembangunan tidak lagi hanya diukur dari GNP, melainkan juga pemerataan (Rasio Gini), Indeks Pembangunan Manusia (IPM), dan Indeks Kebahagiaan BPS.",
      ],
      classifications: {
        title: "4 Pendekatan Pembangunan & Indikator Keberhasilan",
        items: [
          { label: "4 Pendekatan Pembangunan", details: "Berwawasan Kependudukan (PBK), Berwawasan Lingkungan, Berkelanjutan (Komisi Brundtland & SDGs), dan Berpusat pada Manusia (Korten — PCD / WKSBM)." },
          { label: "Indeks Kebahagiaan (BPS)", details: "3 Dimensi: Kepuasan Hidup (10 indikator), Perasaan (senang, tidak cemas/tertekan), dan Makna Hidup (Eudaimonia). Rata-rata Indonesia 2021: 71,49." },
          { label: "Rasio Gini & IPM", details: "Rasio Gini 0 (merata sempurna) s.d. 1 (timpang sempurna; >0,5 buruk). IPM mencakup Umur Harapan Hidup, Pendidikan, dan Daya Beli." },
        ],
      },
      keyPoints: [
        "Pembangunan fisik (bendungan, jalan tol Trans-Jawa/Suramadu) mengubah bentuk muka bumi dan memicu pertumbuhan kawasan bisnis baru.",
        "Penataan ruang wajib memperhatikan mitigasi bencana karena Indonesia berada di 3 lempeng aktif dan 127 gunung api aktif.",
      ],
      caseStudy: {
        title: "Summarecon Bekasi & Penataan Ruang Kota Semarang",
        description:
          "Summarecon Bekasi menanam lebih dari 8.800 pohon untuk menjaga kualitas udara hunian. Sebaliknya, pesatnya pertumbuhan Kota Semarang masih menghadapi tantangan banjir rob akibat ketidaksesuaian pemanfaatan ruang.",
      },
      illustrationKey: "geo-von-thunen",
      illustrationCaption: "Model zonasi pemanfaatan lahan berbasis jarak dan nilai sewa (Von Thünen).",
      miniQuiz: [
        {
          id: "pw-q3",
          question: "Tiga dimensi utama penyusun Indeks Kebahagiaan penduduk menurut BPS adalah...",
          options: [
            "GNP, Rasio Gini, dan Inflasi",
            "Kepuasan Hidup, Perasaan, dan Makna Hidup (Eudaimonia)",
            "Pendapatan, Luas Lahan, dan Jumlah Penduduk",
            "Ekspor, Impor, dan Investasi",
          ],
          correctIndex: 1,
          explanation: "Indeks Kebahagiaan BPS diukur melalui Dimensi Kepuasan Hidup, Dimensi Perasaan, dan Dimensi Makna Hidup.",
        },
      ],
    },
  ],
  simulationId: "geo-wilayah-gravitasi-weber",
  simulationTitle: "Kalkulator Gravitasi Wilayah & Lokasi Optimum Weber",
  simulationDescription:
    "Hitung langsung kekuatan interaksi dua kota menggunakan Formula Gravitasi serta tentukan lokasi pabrik paling efisien berdasarkan Indeks Material Weber.",
  slides: [
    {
      id: "pw-s1",
      type: "definition",
      badge: "Konsep Wilayah",
      title: "3 Jenis Wilayah & Perwilayahan",
      points: [
        "Wilayah Formal (Homogen): kesamaan ciri fisik/ekonomi (pertanian, industri).",
        "Wilayah Nodal (Fungsional): heterogen terhubung ke pusat (Jabodetabek, Gerbangkertosusila).",
        "Wilayah Perencanaan (Program): objek pembangunan strategis (IKN Nusantara, Food Estate).",
      ],
      highlight: "Pengembangan wilayah bertumpu pada 3 pilar: SDA, SDM, dan Teknologi.",
      illustrationKey: "geo-christaller-hex",
    },
    {
      id: "pw-s2",
      type: "theories",
      badge: "Teori Lokasi",
      title: "4 Teori Utama Pengembangan Wilayah",
      points: [
        "Perroux (Kutub Pertumbuhan): spread effect & trickling down vs. backwash effect.",
        "Von Thünen (Sewa Tanah): makin jauh dari pasar, sewa turun tapi biaya angkut naik.",
        "Alfred Weber (Lokasi Optimum): IM < 1 dekat pasar, IM > 1 dekat bahan baku.",
        "Walter Christaller (Lokasi Sentral): pola heksagonal berbasis threshold & range.",
      ],
      highlight: "Teori lokasi membantu menentukan penempatan industri dan pusat layanan paling efisien.",
      illustrationKey: "geo-segitiga-weber",
    },
    {
      id: "pw-s3",
      type: "model",
      badge: "Struktur Kota",
      title: "3 Model Struktur Ruang Kota & Gravitasi",
      points: [
        "Konsentris (Burgess): zona melingkar mengelilingi CBD.",
        "Sektoral (Homer Hoyt): zona berbentuk irisan kue mengikuti jalur transportasi.",
        "Inti Berganda (Harris & Ullman): banyak pusat kegiatan terpisah.",
        "Interaksi Desa–Kota dihitung dengan Formula Gravitasi: I_AB = (P_A × P_B) / d².",
      ],
      highlight: "Jarak yang dekat dan penduduk besar memperkuat interaksi antarwilayah.",
      illustrationKey: "geo-struktur-kota",
    },
    {
      id: "pw-s4",
      type: "classification",
      badge: "Tata Ruang & Kesejahteraan",
      title: "RTRW, Pembangunan Berkelanjutan & Indikator",
      points: [
        "Hierarki RTRW: Nasional (25 thn) → Provinsi (15 thn) → Kabupaten/Kota.",
        "4 Pendekatan: Kependudukan, Lingkungan, Berkelanjutan (SDGs), Berpusat pada Manusia (PCD).",
        "Indikator hasil: IPM, Rasio Gini (0–1), dan Indeks Kebahagiaan BPS (Kepuasan, Perasaan, Makna Hidup).",
      ],
      highlight: "Pembangunan sejati bukan sekadar fisik, melainkan meningkatkan kebahagiaan warga.",
      illustrationKey: "geo-von-thunen",
    },
  ],
};
