import { TopicNode } from "../types";

export const masyarakat50Topic: TopicNode = {
  slug: "masyarakat-5-0",
  subject: "geografi",
  order: 3,
  title: "Masyarakat 5.0",
  shortHint: "Human-centered AI & perilaku keruangan",
  objectName: "Smartphone Pintar di Meja Kayu Kanan",
  emoji: "📱",
  accentColor: "#7c3aed",
  badgeClass: "bg-violet-100 text-violet-800 border-violet-200",
  parentId: "revolusi-industri",
  estimatedMinutes: 6,
  summary:
    "Konsep Masyarakat Super Cerdas (Society 5.0) dari Jepang yang menempatkan manusia sebagai pusat teknologi AI dan IoT, serta 5 perubahan perilaku keruangannya.",
  mapPlacement: {
    x: 86,
    y: 66,
    widthPercent: 12,
    labelAnchor: "left",
    surface: "desk",
  },
  learningObjectives: [
    "Menjelaskan konsep Masyarakat 5.0 dan 5 tahapan evolusi peradaban menurut Keidanren Jepang.",
    "Membedakan fokus Revolusi Industri 4.0 dengan Masyarakat 5.0.",
    "Menganalisis 5 perubahan perilaku keruangan: rumah pintar, transportasi, energi, sosial-ekonomi, dan mitigasi bencana.",
  ],
  sections: [
    {
      id: "konsep-evolusi-masyarakat-5-0",
      heading: "Konsep, Evolusi Peradaban & Keterkaitan dengan Industri 4.0",
      definition:
        "Masyarakat 5.0 (Society 5.0) adalah konsep masyarakat supercerdas berpusat pada manusia (human-centered) dan berbasis teknologi (technology-based) yang memadukan ruang fisik dan ruang siber untuk menyelesaikan masalah sosial (Keidanren Jepang; Fukuyama, 2018).",
      narrative: [
        "Masyarakat 5.0 bukan sekadar tahap setelah Industri 4.0: Industri 4.0 adalah evolusi teknologi produksi, sedangkan Masyarakat 5.0 adalah evolusi peradaban manusia yang merespons derasnya AI dan IoT agar tetap manusiawi dan inklusif.",
        "Berbeda dari Masyarakat 4.0 di mana manusia mencari data sendiri di internet, pada Masyarakat 5.0 sensor fisik mengumpulkan data ke ruang siber, dianalisis AI, lalu umpan baliknya langsung membantu manusia di ruang nyata.",
      ],
      classifications: {
        title: "5 Tahapan Peradaban Manusia (Keidanren Jepang)",
        items: [
          { label: "Masyarakat 1.0 (Hunting Society)", details: "Hidup berburu, sangat bergantung pada alam dan kekuatan otot." },
          { label: "Masyarakat 2.0 (Agrarian Society)", details: "Mengembangkan pertanian, teknik irigasi, dan permukiman menetap." },
          { label: "Masyarakat 3.0 (Industrial Society)", details: "Produksi massal berbasis mesin uap dan listrik (seiring Industri 1.0 & 2.0)." },
          { label: "Masyarakat 4.0 (Information Society)", details: "Penggunaan komputer dan jaringan TIK untuk distribusi informasi (seiring Industri 3.0)." },
          { label: "Masyarakat 5.0 (Super Smart Society)", details: "Integrasi AI, IoT, dan Big Data yang berpusat pada kesejahteraan manusia." },
        ],
      },
      keyPoints: [
        "5 Karakteristik Utama: Koneksi Penuh, Integrasi Teknologi–Manusia, Keberlanjutan, Penyelesaian Tantangan Sosial, dan Inklusivitas.",
        "Industri 4.0 berfokus pada efisiensi bisnis/pabrik; Masyarakat 5.0 berfokus pada kualitas hidup manusia.",
      ],
      caseStudy: {
        title: "Respons Jepang terhadap Populasi Menua",
        description:
          "Jepang merumuskan Society 5.0 untuk menjawab krisis demografi (penduduk lansia tinggi dan kurangnya tenaga kerja muda) lewat asisten robot, layanan medis cerdas, dan transportasi otonom.",
      },
      illustrationKey: "geo-masyarakat-1-5",
      illustrationCaption: "Lima tahapan evolusi peradaban manusia menurut Keidanren Jepang.",
      miniQuiz: [
        {
          id: "m5-q1",
          question: "Perbedaan mendasar antara Revolusi Industri 4.0 dan Masyarakat 5.0 adalah...",
          options: [
            "Industri 4.0 berasal dari Jepang, sedangkan Masyarakat 5.0 dari Inggris",
            "Industri 4.0 fokus pada efisiensi produksi/teknologi, sedangkan Masyarakat 5.0 menempatkan manusia sebagai pusat pemecahan masalah sosial",
            "Masyarakat 5.0 melarang penggunaan AI dan IoT",
            "Industri 4.0 hanya terjadi di sektor pertanian",
          ],
          correctIndex: 1,
          explanation: "Industri 4.0 berfokus pada otomatisasi bisnis/manufaktur, sedangkan Masyarakat 5.0 mengarahkan teknologi tersebut demi kesejahteraan manusia.",
        },
      ],
    },
    {
      id: "perubahan-perilaku-keruangan",
      heading: "5 Perubahan Perilaku Keruangan di Era Masyarakat 5.0",
      definition:
        "Integrasi ruang fisik dan ruang siber mengubah cara manusia merancang hunian, berpindah tempat, mengonsumsi energi, menjalankan ekonomi, dan memitigasi bencana.",
      narrative: [
        "Konsep Kota Cerdas (Smart City) memiliki hubungan simbiosis mutualisme dengan Masyarakat 5.0: kota cerdas membutuhkan warga yang adaptif secara digital, sementara teknologi cerdas mempercepat kenyamanan dan keberlanjutan kota.",
      ],
      classifications: {
        title: "5 Bidang Perubahan Perilaku Keruangan",
        items: [
          { label: "1. Desain Rumah Tinggal (Smart Home)", details: "Hunian terintegrasi IoT (smart plug, smart door lock RFID/sidik jari, panel surya) seperti produk Arbit di Indonesia." },
          { label: "2. Moda Transportasi", details: "Pergeseran ke transportasi listrik (KRL, MRT, LRT) menuju kendaraan otonom (self-driving car) untuk menekan kecelakaan." },
          { label: "3. Pemanfaatan Energi", details: "Transisi dari minyak bumi yang kian menipis menuju energi terbarukan yang ramah lingkungan." },
          { label: "4. Kegiatan Sosial Ekonomi", details: "Pertanian presisi berbasis AI–Big Data, drone pengiriman logistik, dan layanan cloud untuk UMKM." },
          { label: "5. Mitigasi Bencana", details: "Pemetaan real-time berbasis satelit, GPS, dan media sosial (DIBI BNPB, One Map BIG, dan PetaBencana.id)." },
        ],
      },
      keyPoints: [
        "PetaBencana.id memanfaatkan laporan warga di media sosial untuk memetakan lokasi banjir dan rute evakuasi secara real-time.",
        "Tantangan di Indonesia mencakup akurasi data mining, keamanan data, dan perlindungan privasi.",
      ],
      caseStudy: {
        title: "Smart Home Arbit & PetaBencana.id di Indonesia",
        description:
          "Perangkat rumah pintar Arbit memudahkan penghematan listrik lewat kontrol ponsel. Di bidang kebencanaan, PetaBencana.id berhasil memetakan 1.000 titik banjir secara real-time untuk membantu warga mencari shelter terdekat.",
      },
      illustrationKey: "geo-smart-city-flow",
      illustrationCaption: "Alur konvergensi data sensor dari ruang fisik menuju analisis AI di ruang siber.",
      miniQuiz: [
        {
          id: "m5-q2",
          question: "Platform di Indonesia yang memanfaatkan big data dan laporan media sosial untuk memetakan banjir secara real-time adalah...",
          options: ["Making Indonesia 4.0", "PetaBencana.id", "Smart Plug Arbit", "IK-CEPA"],
          correctIndex: 1,
          explanation: "PetaBencana.id (sebelumnya PetaJakarta.org) mengubah laporan warga di media sosial menjadi peta peringatan banjir real-time.",
        },
      ],
    },
  ],
  simulationId: "geo-masyarakat-5-0-smartcity",
  simulationTitle: "Simulasi Kota Cerdas (Smart City) & Energi Terbarukan",
  simulationDescription:
    "Atur tingkat integrasi sensor AI–IoT dan pemanfaatan energi terbarukan untuk melihat skor keberlanjutan kota Masyarakat 5.0.",
  slides: [
    {
      id: "m5-s1",
      type: "definition",
      badge: "Konsep",
      title: "Masyarakat 5.0: Super Smart Society",
      points: [
        "Digagas Jepang: masyarakat berpusat pada manusia (human-centered) dan berbasis teknologi.",
        "Menggabungkan ruang fisik (sensor IoT) dan ruang siber (Big Data & AI).",
        "5 Karakteristik: koneksi penuh, integrasi manusia–teknologi, berkelanjutan, solutif, inklusif.",
      ],
      highlight: "Teknologi hadir untuk meningkatkan kemampuan manusia, bukan menggantikannya.",
      illustrationKey: "geo-masyarakat-1-5",
    },
    {
      id: "m5-s2",
      type: "model",
      badge: "Alur Kerja",
      title: "Konvergensi Ruang Fisik ↔ Ruang Siber",
      points: [
        "Data dikumpulkan otomatis oleh sensor di ruang fisik (rumah, jalan, satelit cuaca).",
        "Data dianalisis kecerdasan buatan (AI) di ruang siber secara real-time.",
        "Hasil analisis dikembalikan ke ruang fisik sebagai rekomendasi atau aksi otomatis.",
      ],
      highlight: "Berbeda dari Masyarakat 4.0 yang masih menuntut manusia mencari data secara manual.",
      illustrationKey: "geo-smart-city-flow",
    },
    {
      id: "m5-s3",
      type: "case-study",
      badge: "Perilaku Keruangan",
      title: "5 Perubahan Nyata di Era Masyarakat 5.0",
      points: [
        "Hunian: Smart Home (panel surya, smart lock) seperti produk Arbit Indonesia.",
        "Transportasi & Energi: KRL/MRT/LRT menuju kendaraan otonom & energi terbarukan.",
        "Ekonomi & Bencana: pertanian presisi AI, drone logistik, serta mitigasi real-time PetaBencana.id.",
      ],
      highlight: "Kota cerdas dan Masyarakat 5.0 saling membutuhkan untuk mewujudkan kesejahteraan.",
      illustrationKey: "geo-smart-city-flow",
    },
  ],
};
