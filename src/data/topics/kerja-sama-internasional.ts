import { TopicNode } from "../types";

export const kerjaSamaInternasionalTopic: TopicNode = {
  slug: "kerja-sama-internasional",
  title: "Kerja Sama Internasional",
  shortHint: "Diplomasi, dagang, & solidaritas global",
  objectName: "Map Diplomasi & Paspor di Meja Kiri",
  emoji: "🤝",
  accentColor: "#e11d48",
  badgeClass: "bg-rose-100 text-rose-800 border-rose-200",
  parentId: "globalisasi",
  estimatedMinutes: 5,
  summary:
    "Kolaborasi antarnegara dalam bentuk bilateral, regional, maupun multilateral untuk memenuhi kebutuhan nasional, menjaga perdamaian, dan mengatasi tantangan global bersama.",
  mapPlacement: {
    x: 14,
    y: 73,
    widthPercent: 15,
    labelAnchor: "right",
    surface: "desk",
  },
  learningObjectives: [
    "Menjelaskan alasan tidak ada satu pun negara yang dapat hidup sepenuhnya sendiri.",
    "Membedakan kerja sama bilateral, regional, dan multilateral beserta contohnya.",
    "Menganalisis peran perjanjian perdagangan dan diplomasi ekonomi.",
    "Memahami kontribusi Indonesia dalam solidaritas dan perdamaian dunia.",
  ],
  sections: [
    {
      id: "bentuk-kerja-sama",
      heading: "Bilateral, Regional, dan Multilateral",
      lead: "Perbedaan sumber daya alam, teknologi, dan letak geografis mendorong negara-negara saling bekerja sama.",
      paragraphs: [
        "Tidak ada negara yang memiliki seluruh sumber daya secara lengkap. Oleh karena itu, negara menjalin hubungan diplomatik dalam tiga skala utama: bilateral (dua negara), regional (negara dalam satu kawasan seperti ASEAN), dan multilateral (banyak negara lintas kawasan seperti PBB dan G20).",
        "Melalui forum tersebut, negara dapat menyepakati standar bersama, menyelesaikan sengketa secara damai, serta memperluas pertukaran pelajar dan riset.",
      ],
      keyPoints: [
        "Bilateral: fokus dan fleksibel antara dua negara (mis. Indonesia–Jepang).",
        "Regional: memperkuat stabilitas dan pasar kawasan (mis. ASEAN, Uni Eropa).",
        "Multilateral: menangani isu global lintas benua (mis. PBB, WHO, WTO).",
      ],
      illustrationKey: "diplomacy-summit",
      illustrationCaption: "Forum diplomasi sebagai ruang negosiasi dan kesepakatan antarnegara.",
    },
    {
      id: "perjanjian-perdagangan",
      heading: "Perdagangan Internasional & Tarif",
      lead: "Kesepakatan dagang membuka akses ekspor, tetapi tetap memerlukan strategi agar industri domestik terlindungi.",
      paragraphs: [
        "Dalam perjanjian perdagangan bebas (Free Trade Agreement), negara peserta sepakat menurunkan atau menghapus tarif bea masuk agar arus ekspor-impor lebih lancar. Hal ini menguntungkan eksportir komoditas dan manufaktur unggulan.",
        "Di sisi lain, pemerintah tetap perlu mengatur standar mutu, kuota, dan pendampingan UMKM agar produk lokal mampu bersaing dengan barang impor.",
      ],
      keyPoints: [
        "Ekspor mendatangkan devisa dan membuka lapangan kerja di dalam negeri.",
        "Impor membantu memenuhi kebutuhan bahan baku dan teknologi modal.",
        "Negosiasi tarif yang adil menjaga keseimbangan neraca perdagangan.",
      ],
      caseStudy: {
        title: "Masyarakat Ekonomi ASEAN (MEA)",
        description:
          "Negara-negara Asia Tenggara membentuk pasar tunggal dan basis produksi bersama agar aliran barang, jasa, investasi, dan tenaga kerja terampil antarnegara ASEAN semakin mudah.",
      },
      illustrationKey: "trade-agreement",
      illustrationCaption: "Kesepakatan dagang mengatur tarif, standar mutu, dan akses pasar.",
    },
    {
      id: "solidaritas-isu-global",
      heading: "Solidaritas Global & Tantangan Bersama",
      lead: "Krisis iklim, pandemi kesehatan, dan bencana alam tidak mengenal batas negara sehingga menuntut aksi kolektif.",
      paragraphs: [
        "Kerja sama internasional tidak hanya soal ekonomi, tetapi juga kemanusiaan dan keamanan. Ketika terjadi pandemi, krisis pangan, atau bencana besar, kolaborasi riset vaksin, bantuan logistik, dan misi perdamaian menjadi sangat vital.",
        "Indonesia aktif menjalankan politik luar negeri bebas aktif—terlibat dalam misi pasukan perdamaian PBB, diplomasi perubahan iklim, serta forum kerja sama negara berkembang.",
      ],
      keyPoints: [
        "Isu lintas batas (iklim, kesehatan, keamanan siber) butuh solusi bersama.",
        "Bantuan kemanusiaan internasional mempercepat pemulihan pascabencana.",
        "Politik luar negeri bebas aktif menjaga kedaulatan sekaligus perdamaian.",
      ],
      illustrationKey: "global-aid",
      illustrationCaption: "Kolaborasi kemanusiaan dan solidaritas lintas bangsa.",
    },
  ],
  simulationId: "kerja-sama-trade",
  simulationTitle: "Simulasi Perjanjian Dagang",
  simulationDescription:
    "Atur tingkat integrasi kebijakan kerja sama dan pemerataan manfaat ekonomi untuk melihat dampaknya terhadap stabilitas sosial-ekonomi.",
  slides: [
    {
      id: "ksi-s1",
      badge: "Skala Diplomasi",
      title: "Bentuk Kerja Sama Internasional",
      points: [
        "Bilateral: kesepakatan langsung antara dua negara.",
        "Regional: kolaborasi kawasan seperti ASEAN dan Uni Eropa.",
        "Multilateral: forum global seperti PBB, G20, dan WTO.",
      ],
      takeaway: "Setiap negara saling melengkapi karena perbedaan sumber daya dan keahlian.",
      illustrationKey: "diplomacy-summit",
    },
    {
      id: "ksi-s2",
      badge: "Ekonomi",
      title: "Perdagangan & Kesepakatan Tarif",
      points: [
        "Penurunan tarif mempermudah ekspor produk unggulan ke pasar luar negeri.",
        "Impor memenuhi kebutuhan bahan baku dan teknologi produksi.",
        "Perlindungan mutu dan dukungan UMKM menjaga daya saing lokal.",
      ],
      takeaway: "Perdagangan yang sehat memberi keuntungan timbal balik bagi semua pihak.",
      illustrationKey: "trade-agreement",
    },
    {
      id: "ksi-s3",
      badge: "Kemanusiaan",
      title: "Solidaritas Menghadapi Krisis Global",
      points: [
        "Perubahan iklim, pandemi, dan bencana alam membutuhkan respons kolektif.",
        "Indonesia berperan aktif lewat prinsip politik luar negeri bebas aktif.",
        "Diplomasi damai adalah fondasi stabilitas dunia.",
      ],
      takeaway: "Tantangan global hanya bisa diselesaikan dengan kolaborasi, bukan isolasi.",
      illustrationKey: "global-aid",
    },
  ],
};
