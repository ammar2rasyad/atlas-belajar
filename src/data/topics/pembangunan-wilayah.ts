import { TopicNode } from "../types";

export const pembangunanWilayahTopic: TopicNode = {
  slug: "pembangunan-wilayah",
  title: "Pembangunan Wilayah",
  shortHint: "Tata ruang kota & pemerataan desa",
  objectName: "Pulau Pemukiman di Sisi Timur",
  emoji: "🏘️",
  accentColor: "#059669",
  badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-200",
  parentId: "globalisasi",
  estimatedMinutes: 6,
  summary:
    "Upaya terencana menata ruang, infrastruktur, dan potensi ekonomi agar pertumbuhan kota dan desa berjalan seimbang serta layak huni.",
  mapPlacement: {
    x: 74,
    y: 39,
    widthPercent: 16,
    labelAnchor: "top",
    surface: "map",
  },
  learningObjectives: [
    "Memahami konsep pusat pertumbuhan dan interaksi desa–kota.",
    "Menganalisis penyebab ketimpangan wilayah serta dampak urbanisasi berlebih.",
    "Menjelaskan prinsip Rencana Tata Ruang Wilayah (RTRW) dan zonasi.",
    "Merancang keseimbangan antara kawasan terbangun dan ruang terbuka hijau.",
  ],
  sections: [
    {
      id: "interaksi-desa-kota",
      heading: "Pusat Pertumbuhan & Interaksi Desa–Kota",
      lead: "Kota dan desa saling membutuhkan; ketimpangan muncul ketika arus pembangunan hanya terpusat di satu titik.",
      paragraphs: [
        "Dalam geografi pembangunan, kota besar sering berperan sebagai pusat pertumbuhan (growth pole) yang menarik investasi, lapangan kerja, dan fasilitas pendidikan. Sementara itu, wilayah desa menjadi penyedia pangan, bahan baku, dan tenaga kerja.",
        "Jika pembangunan infrastruktur hanya menumpuk di kota besar, terjadi urbanisasi berlebih yang memicu kemacetan, permukiman padat, dan menurunnya produktivitas desa.",
      ],
      keyPoints: [
        "Pusat pertumbuhan idealnya memberi efek sebar (spread effect) ke daerah sekitar.",
        "Ketimpangan terjadi saat efek sedot (backwash effect) lebih dominan.",
        "Pemerataan akses pendidikan, kesehatan, dan internet menekan migrasi terpaksa.",
      ],
      illustrationKey: "urban-rural-gap",
      illustrationCaption: "Konektivitas seimbang antara pusat kota dan kawasan pemukiman.",
    },
    {
      id: "konektivitas-infrastruktur",
      heading: "Koridor Transportasi & Pemerataan Akses",
      lead: "Infrastruktur transportasi yang terintegrasi memangkas biaya logistik dan membuka potensi daerah tertinggal.",
      paragraphs: [
        "Pembangunan jalan penghubung, jalur kereta, pelabuhan regional, hingga transportasi publik massal mempercepat mobilitas orang dan hasil bumi. Daerah yang sebelumnya terisolasi dapat terhubung ke pasar lebih luas.",
        "Selain transportasi fisik, konektivitas digital (jaringan serat optik dan menara telekomunikasi) kini sama pentingnya agar pelaku usaha di daerah bisa bersaing secara setara.",
      ],
      keyPoints: [
        "Transportasi publik massal mengurangi kemacetan dan emisi perkotaan.",
        "Koridor logistik menurunkan disparitas harga antarwilayah.",
        "Infrastruktur digital membuka peluang kerja jarak jauh dari daerah.",
      ],
      caseStudy: {
        title: "Kawasan Berorientasi Transit (TOD)",
        description:
          "Penataan hunian, perkantoran, dan ruang publik di sekitar stasiun kereta atau halte BRT memudahkan warga beraktivitas dengan berjalan kaki dan mengurangi ketergantungan kendaraan pribadi.",
      },
      illustrationKey: "transit-corridor",
      illustrationCaption: "Jalur transit menghubungkan pusat ekonomi dengan kawasan hunian.",
    },
    {
      id: "tata-ruang-berkelanjutan",
      heading: "Tata Ruang & Kota Layak Huni",
      lead: "Pembangunan fisik harus menyisakan ruang bagi alam agar wilayah tetap aman dari bencana dan nyaman ditinggali.",
      paragraphs: [
        "Rencana Tata Ruang Wilayah (RTRW) membagi lahan menjadi kawasan lindung dan kawasan budidaya (permukiman, industri, pertanian). Pelanggaran tata ruang—seperti mendirikan bangunan di daerah resapan air—sering berujung pada banjir dan krisis air bersih.",
        "Kota berkelanjutan menargetkan minimal 30% Ruang Terbuka Hijau (RTH) sebagai penyerap air hujan, penurun suhu kota, sekaligus ruang interaksi sosial warga.",
      ],
      keyPoints: [
        "Zonasi memisahkan area industri berpolusi dari permukiman warga.",
        "Ruang Terbuka Hijau (RTH) mencegah banjir dan efek pulau panas kota.",
        "Partisipasi warga penting agar pembangunan sesuai kebutuhan nyata.",
      ],
      illustrationKey: "sustainable-city",
      illustrationCaption: "Keseimbangan gedung, permukiman, dan ruang terbuka hijau.",
    },
  ],
  simulationId: "pembangunan-wilayah-zoning",
  simulationTitle: "Simulasi Tata Ruang Wilayah",
  simulationDescription:
    "Geser proporsi zona terbangun (industri & permukiman) melawan ruang terbuka hijau untuk menemukan indeks layak huni paling optimal.",
  slides: [
    {
      id: "wil-s1",
      badge: "Konsep Wilayah",
      title: "Interaksi Kota & Desa",
      points: [
        "Kota menjadi pusat jasa & industri; desa menyokong pangan & bahan baku.",
        "Pembangunan terpusat memicu urbanisasi berlebih dan ketimpangan.",
        "Pemerataan fasilitas dasar membuat desa ikut tumbuh mandiri.",
      ],
      takeaway: "Pembangunan wilayah yang sehat menumbuhkan kota tanpa meninggalkan desa.",
      illustrationKey: "urban-rural-gap",
    },
    {
      id: "wil-s2",
      badge: "Infrastruktur",
      title: "Konektivitas & Konsep TOD",
      points: [
        "Akses transportasi dan internet memangkas kesenjangan antarwilayah.",
        "Transit-Oriented Development (TOD) memadukan hunian dengan angkutan umum.",
        "Mengurangi kemacetan sekaligus menekan biaya transportasi harian.",
      ],
      takeaway: "Konektivitas yang baik adalah urat nadi pemerataan ekonomi.",
      illustrationKey: "transit-corridor",
    },
    {
      id: "wil-s3",
      badge: "Tata Ruang",
      title: "Zonasi & Ruang Terbuka Hijau",
      points: [
        "RTRW memisahkan kawasan lindung, industri, dan permukiman.",
        "Minimal 30% Ruang Terbuka Hijau menjaga resapan air dan kualitas udara.",
        "Kota layak huni menyeimbangkan pertumbuhan ekonomi dan daya dukung alam.",
      ],
      takeaway: "Tata ruang yang disiplin melindungi warga dari bencana ekologis.",
      illustrationKey: "sustainable-city",
    },
  ],
};
