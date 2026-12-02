import { TopicNode } from "../types";

export const pemberdayaanKomunitasTopic: TopicNode = {
  slug: "pemberdayaan-komunitas",
  subject: "sosiologi",
  order: 5,
  title: "Pemberdayaan Komunitas",
  shortHint: "Kearifan lokal, SWOT & evaluasi program",
  objectName: "Gerabah & Tanaman Hijau di Meja Kayu Kiri Bawah",
  emoji: "🏺",
  accentColor: "#d97706",
  badgeClass: "bg-amber-100 text-amber-800 border-amber-200",
  parentId: "masalah-globalisasi-digital",
  estimatedMinutes: 7,
  summary:
    "Strategi penguatan kemandirian komunitas lokal berbasis kearifan lokal melalui model top-down/bottom-up, 5 bidang aksi, analisis SWOT, hingga evaluasi program.",
  mapPlacement: {
    x: 22,
    y: 78,
    widthPercent: 13,
    labelAnchor: "right",
    surface: "desk",
  },
  learningObjectives: [
    "Menjelaskan konsep komunitas lokal, kearifan lokal, dan pemberdayaan.",
    "Membedakan pendekatan pemberdayaan top-down dan bottom-up serta 5 bidang aksinya.",
    "Merancang 4 tahapan pemberdayaan komunitas menggunakan analisis SWOT.",
    "Menerapkan teknik monitoring dan evaluasi pemberdayaan (survei, observasi, wawancara, FGD).",
  ],
  sections: [
    {
      id: "komunitas-kearifan-pemberdayaan",
      heading: "Komunitas, Kearifan Lokal & Model Pemberdayaan",
      definition:
        "Pemberdayaan komunitas lokal adalah proses penguatan kapasitas, akses, dan keberanian bersuara agar masyarakat mandiri menyelesaikan masalahnya dengan bertumpu pada kearifan lokal (United Nations, 2012; Mardikanto, 2013).",
      narrative: [
        "Kearifan lokal tidak hanya ada di desa (seperti sistem irigasi Subak Bali atau tradisi laut Bapongka Suku Bajo), tetapi juga tumbuh di kota seperti berkebun hidroponik dan bank sampah.",
        "Keberhasilan pemberdayaan tidak instan; kuncinya adalah partisipasi aktif warga sebagai subjek penggerak perubahan, bukan sekadar penerima bantuan pasif.",
      ],
      theories: [
        {
          figure: "Soerjono Soekanto",
          concept: "Ikatan Komunitas",
          description:
            "Komunitas memiliki rasa seperasaan, sepenanggungan, dan saling membutuhkan di suatu wilayah atau kepentingan bersama.",
        },
        {
          figure: "Mardikanto (2013)",
          concept: "Empowerment & Kemandirian",
          description:
            "Pemberdayaan memberi kesempatan dan kemampuan bagi masyarakat untuk menentukan upaya terbaik bagi kehidupannya.",
        },
      ],
      classifications: {
        title: "Model & 5 Bidang Aksi Pemberdayaan",
        items: [
          { label: "Model Top-Down vs. Bottom-Up", details: "Top-down diinisiasi pemerintah (jangkauan luas, dana besar, tapi rawan tak sesuai budaya); Bottom-up dari warga (partisipasi tinggi, beragam, tapi modal terbatas)." },
          { label: "Bidang Sosial & Seni Budaya", details: "Kampanye antikekerasan, konseling/trauma healing, advokasi hukum, sanggar seni, festival, dan wisata budaya." },
          { label: "Bidang Ekonomi, Pendidikan & Lingkungan", details: "Pelatihan UMKM & digitalisasi; BLK, Posyandu, taman baca, rumah singgah; konservasi alam, hidroponik, dan bank sampah." },
        ],
      },
      keyPoints: [
        "4 Fungsi Kearifan Lokal: perekat sosial, pegangan hidup, kontrol sosial, dan pelestarian alam/budaya.",
        "Sasaran utama pemberdayaan: kelompok miskin/rentan, pemuda, lansia, disabilitas, dan komunitas adat.",
      ],
      caseStudy: {
        title: "Subak Bali (Tri Hita Karana) & Bapongka Suku Bajo",
        description:
          "Subak mengatur irigasi berbasis filosofi Tri Hita Karana (harmoni dengan Tuhan, sesama, dan alam) yang diakui UNESCO. Sementara tradisi Bapongka Suku Bajo melarang pembuangan limbah ke laut demi kelestarian pesisir.",
      },
      illustrationKey: "sos-tahap-pemberdayaan",
      illustrationCaption: "Siklus 4 tahapan pemberdayaan komunitas yang berkelanjutan.",
      miniQuiz: [
        {
          id: "pk-q1",
          question: "Keunggulan utama model pemberdayaan bottom-up dibandingkan top-down adalah...",
          options: [
            "Selalu memiliki anggaran tak terbatas dari pemerintah pusat",
            "Partisipasi masyarakat tinggi dan program sesuai kebutuhan lokal",
            "Tidak memerlukan keterlibatan warga setempat",
            "Birokrasi perizinan lebih panjang",
          ],
          correctIndex: 1,
          explanation: "Model bottom-up tumbuh dari inisiatif warga sehingga partisipasi tinggi dan sangat relevan dengan kebutuhan setempat.",
        },
      ],
    },
    {
      id: "tahapan-evaluasi-pemberdayaan",
      heading: "4 Tahapan & Evaluasi Pemberdayaan Komunitas",
      definition:
        "Evaluasi pemberdayaan adalah penggunaan konsep, teknik, dan temuan evaluasi untuk menumbuhkan, meningkatkan, dan menentukan keberlanjutan program (David M. Fetterman).",
      narrative: [
        "Proses pemberdayaan dimulai dari identifikasi potensi dan masalah memakai Analisis SWOT (Strength, Weakness, Opportunities, Threats), dilanjutkan penyusunan proposal (pendahuluan, metode, jadwal, pembagian tugas, RAB), pelaksanaan partisipatif, lalu monitoring dan evaluasi (Monev).",
      ],
      theories: [
        {
          figure: "David M. Fetterman",
          concept: "Empowerment Evaluation",
          description:
            "Evaluasi bertujuan memberi instrumen bagi stakeholder untuk memperbaiki dan menjamin keberlanjutan program.",
        },
        {
          figure: "Sudjana (2006)",
          concept: "4 Komponen Evaluasi",
          description:
            "Mengukur Efektivitas (capaian tujuan), Efisiensi (input vs output), Mutu (kualitas hasil), dan Kegunaan (manfaat nyata).",
        },
      ],
      classifications: {
        title: "Jenis Waktu & 4 Teknik Pengumpulan Data Evaluasi",
        items: [
          { label: "Berdasarkan Waktu", details: "Pre-program (persiapan), On-going (saat berjalan untuk atasi hambatan), dan Ex-post (setelah selesai untuk ukur dampak)." },
          { label: "4 Teknik Pengumpulan Data", details: "Survei (angket terbuka/tertutup/campuran), Observasi lapangan, Wawancara mendalam, dan Focus Group Discussion (FGD 5–10 orang)." },
        ],
      },
      keyPoints: [
        "5 Langkah Monev: tetapkan tujuan → susun indikator & instrumen → kumpulkan data → analisis data → simpulkan & rekomendasikan tindak lanjut.",
        "Laporan evaluasi bermanfaat bagi peserta, fasilitator, dan pemerintah sebagai dasar perbaikan kebijakan.",
      ],
      caseStudy: {
        title: "Pemberdayaan Komunitas Pengolah Udang Rebon Desa Ujung",
        description:
          "Pelajar dan POKDARWIS melakukan analisis SWOT: udang rebon melimpah (Strength), tapi dijual murah ke tengkulak (Weakness). Solusinya: pelatihan pengolahan abon & peyek kemasan untuk dipasarkan ke toko oleh-oleh dan online, lalu dievaluasi lewat angket partisipasi.",
      },
      illustrationKey: "sos-tahap-pemberdayaan",
      illustrationCaption: "Alur perencanaan, pelaksanaan, hingga evaluasi pemberdayaan komunitas.",
      miniQuiz: [
        {
          id: "pk-q2",
          question: "Evaluasi yang dilakukan saat program pemberdayaan sedang berlangsung untuk segera mengatasi hambatan disebut...",
          options: ["Pre-program evaluation", "On-going evaluation", "Ex-post evaluation", "Analisis SWOT"],
          correctIndex: 1,
          explanation: "On-going evaluation dilakukan di tengah pelaksanaan program agar kendala langsung terdeteksi dan diperbaiki.",
        },
      ],
    },
  ],
  simulationId: "sos-pemberdayaan-swot",
  simulationTitle: "Simulasi Keberlanjutan Program Pemberdayaan",
  simulationDescription:
    "Uji dampak tingkat partisipasi komunitas (bottom-up) dan pemanfaatan kearifan lokal terhadap kemandirian program.",
  slides: [
    {
      id: "pk-s1",
      type: "definition",
      badge: "Konsep Dasar",
      title: "Pemberdayaan & Kearifan Lokal",
      points: [
        "Komunitas lokal: kelompok dengan rasa seperasaan & tujuan bersama di suatu wilayah.",
        "Kearifan lokal: kebijaksanaan hidup sebagai perekat sosial dan pelestari alam (Subak, Bapongka, Hidroponik).",
        "Pemberdayaan: menguatkan masyarakat menjadi subjek mandiri, bukan penerima bantuan pasif.",
      ],
      highlight: "Kunci keberhasilan pemberdayaan adalah partisipasi aktif dan keberlanjutan.",
      illustrationKey: "sos-tahap-pemberdayaan",
    },
    {
      id: "pk-s2",
      type: "classification",
      badge: "Model & Bidang Aksi",
      title: "Top-Down vs. Bottom-Up & 5 Bidang Aksi",
      points: [
        "Top-Down (pemerintah): jangkauan luas & dana besar, namun rawan kurang sesuai budaya lokal.",
        "Bottom-Up (warga): partisipasi tinggi & tepat sasaran, namun modal terbatas.",
        "5 Bidang Aksi: Sosial, Seni Budaya, Ekonomi (UMKM), Pendidikan (BLK/taman baca), Lingkungan (bank sampah).",
      ],
      highlight: "Kolaborasi pemerintah, swasta (CSR), akademisi, dan warga menghasilkan dampak terbaik.",
      illustrationKey: "sos-tahap-pemberdayaan",
    },
    {
      id: "pk-s3",
      type: "model",
      badge: "Tahapan & Evaluasi",
      title: "4 Tahap Pemberdayaan & Monev",
      points: [
        "1) Identifikasi (SWOT) → 2) Perencanaan (Proposal & RAB) → 3) Pelaksanaan → 4) Monev.",
        "4 Komponen Evaluasi (Sudjana): Efektivitas, Efisiensi, Mutu, dan Kegunaan.",
        "4 Teknik Data: Survei (Angket), Observasi, Wawancara, dan FGD (5–10 orang).",
      ],
      highlight: "Studi Kasus Desa Ujung: mengolah udang rebon menjadi abon/peyek kemasan memutus ketergantungan tengkulak.",
      illustrationKey: "sos-tahap-pemberdayaan",
    },
  ],
};
