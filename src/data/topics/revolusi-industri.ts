import { TopicNode } from "../types";

export const revolusiIndustriTopic: TopicNode = {
  slug: "revolusi-industri",
  title: "Revolusi Industri",
  shortHint: "Dari mesin uap hingga pabrik pintar",
  objectName: "Kompleks Pabrik di Benua Barat",
  emoji: "🏭",
  accentColor: "#d97706",
  badgeClass: "bg-amber-100 text-amber-800 border-amber-200",
  parentId: "globalisasi",
  estimatedMinutes: 7,
  summary:
    "Transformasi besar cara manusia memproduksi barang dan jasa—berawal dari mesin uap abad ke-18 hingga otomatisasi berbasis kecerdasan buatan hari ini.",
  mapPlacement: {
    x: 26,
    y: 38,
    widthPercent: 15,
    labelAnchor: "bottom",
    surface: "map",
  },
  learningObjectives: [
    "Membedakan karakteristik Revolusi Industri 1.0, 2.0, 3.0, dan 4.0.",
    "Menganalisis perubahan struktur pekerjaan dan urbanisasi akibat industrialisasi.",
    "Memahami peran IoT, Big Data, dan AI dalam pabrik pintar modern.",
    "Mengidentifikasi keterampilan yang dibutuhkan tenaga kerja masa depan.",
  ],
  sections: [
    {
      id: "era-mekanisasi",
      heading: "Industri 1.0: Mesin Uap & Awal Pabrik",
      lead: "Penemuan mesin uap mengubah ekonomi agraris menuju manufaktur berskala besar.",
      paragraphs: [
        "Dimulai di Inggris pada akhir abad ke-18, Revolusi Industri 1.0 menggantikan tenaga otot manusia dan hewan dengan mesin bertenaga uap dan air. Industri tekstil dan transportasi kereta api berkembang pesat.",
        "Perubahan ini memicu gelombang urbanisasi besar-besaran karena masyarakat desa berpindah ke kota industri untuk bekerja di pabrik.",
      ],
      keyPoints: [
        "Mesin uap James Watt menjadi pemicu utama mekanisasi.",
        "Produksi berpindah dari rumah tangga (home industry) ke pabrik.",
        "Muncul kelas pekerja buruh serta perubahan tata kota industri.",
      ],
      illustrationKey: "steam-engine",
      illustrationCaption: "Mekanisasi pabrik awal bertenaga uap dan batu bara.",
    },
    {
      id: "produksi-massal-otomatisasi",
      heading: "Industri 2.0 & 3.0: Listrik hingga Komputer",
      lead: "Lini perakitan mempercepat produksi massal, lalu komputer mengambil alih tugas berulang.",
      paragraphs: [
        "Pada akhir abad ke-19 (Industri 2.0), listrik dan sistem lini perakitan (assembly line) memungkinkan barang diproduksi secara massal dengan biaya jauh lebih murah—seperti mobil dan peralatan rumah tangga.",
        "Memasuki era 1970-an (Industri 3.0), penemuan semikonduktor, komputer, dan robotika mulai mengotomatisasi proses pabrik dengan tingkat presisi tinggi.",
      ],
      keyPoints: [
        "Industri 2.0: Elektrifikasi, pembagian kerja spesifik, produksi massal.",
        "Industri 3.0: Komputerisasi, PLC, dan robot lengan di lantai pabrik.",
        "Standarisasi kualitas produk meningkat drastis.",
      ],
      caseStudy: {
        title: "Lini Perakitan Otomotif",
        description:
          "Dengan ban berjalan (conveyor belt), waktu perakitan satu unit mobil di awal abad ke-20 terpangkas dari lebih dari 12 jam menjadi kurang dari 2 jam.",
      },
      illustrationKey: "assembly-line",
      illustrationCaption: "Sistem konveyor dan otomatisasi meningkatkan kapasitas produksi.",
    },
    {
      id: "industri-4-0",
      heading: "Industri 4.0: Pabrik Pintar & Konektivitas",
      lead: "Mesin kini saling berkomunikasi secara real-time melalui Internet of Things (IoT) dan AI.",
      paragraphs: [
        "Revolusi Industri 4.0 menggabungkan dunia fisik dan digital. Sensor IoT pada mesin pabrik mengirim data terus-menerus ke sistem komputasi awan untuk memprediksi kerusakan sebelum terjadi (predictive maintenance).",
        "Tantangan utamanya adalah pergeseran jenis pekerjaan: tugas rutin mudah diotomatisasi, sehingga tenaga kerja perlu melakukan upskilling di bidang analisis data, kreativitas, dan pemecahan masalah kompleks.",
      ],
      keyPoints: [
        "Pilar utama: IoT, Artificial Intelligence, Big Data, dan Cloud Computing.",
        "Produksi massal kini bisa dipersonalisasi sesuai pesanan pelanggan.",
        "Adaptasi keterampilan (reskilling & upskilling) menjadi kunci daya saing.",
      ],
      illustrationKey: "smart-factory",
      illustrationCaption: "Integrasi sensor pintar, data, dan otomasi di pabrik modern.",
    },
  ],
  simulationId: "revolusi-industri-timeline",
  simulationTitle: "Simulasi Evolusi Pabrik 1.0–4.0",
  simulationDescription:
    "Klik setiap era revolusi industri untuk membandingkan teknologi inti, kapasitas produksi per jam, dan pergeseran peran tenaga kerja.",
  slides: [
    {
      id: "rev-s1",
      badge: "Era 1.0",
      title: "Lahirnya Mekanisasi & Pabrik",
      points: [
        "Tenaga otot digantikan oleh mesin uap dan tenaga air.",
        "Industri tekstil dan rel kereta api mendorong urbanisasi.",
        "Awal mula sistem kerja pabrik terpusat.",
      ],
      takeaway: "Mesin uap menjadi titik balik pertama kecepatan produksi manusia.",
      illustrationKey: "steam-engine",
    },
    {
      id: "rev-s2",
      badge: "Era 2.0 & 3.0",
      title: "Produksi Massal & Otomatisasi",
      points: [
        "Industri 2.0 menghadirkan listrik dan lini perakitan massal.",
        "Industri 3.0 membawa komputer dan robotika untuk presisi tinggi.",
        "Harga barang manufaktur menjadi jauh lebih terjangkau masyarakat luas.",
      ],
      takeaway: "Elektrifikasi dan komputasi melipatgandakan skala output industri.",
      illustrationKey: "assembly-line",
    },
    {
      id: "rev-s3",
      badge: "Era 4.0",
      title: "Pabrik Pintar & Masa Depan Kerja",
      points: [
        "Mesin terhubung lewat IoT, AI, dan analitik data real-time.",
        "Pekerjaan rutin berulang berisiko digantikan otomasi.",
        "Keunggulan manusia ada pada kreativitas, empati, dan berpikir kritis.",
      ],
      takeaway: "Teknologi mengubah cara kerja—pembelajaran sepanjang hayat adalah keharusan.",
      illustrationKey: "smart-factory",
    },
  ],
};
