import { TopicNode } from "../types";

export const globalisasiTopic: TopicNode = {
  slug: "globalisasi",
  title: "Globalisasi",
  shortHint: "Konektivitas lintas batas dunia",
  objectName: "Peta Dunia & Kompas di Tengah Atlas",
  emoji: "🌍",
  accentColor: "#2563eb",
  badgeClass: "bg-blue-100 text-blue-800 border-blue-200",
  parentId: null,
  estimatedMinutes: 6,
  summary:
    "Proses integrasi internasional yang mempertemukan ekonomi, budaya, teknologi, dan informasi lintas negara sehingga batas geografis terasa semakin tipis.",
  mapPlacement: {
    x: 49,
    y: 44,
    widthPercent: 18,
    labelAnchor: "top",
    surface: "map",
  },
  learningObjectives: [
    "Memahami konsep globalisasi dan faktor pendorong utamanya.",
    "Menganalisis cara kerja rantai pasok global dalam kehidupan sehari-hari.",
    "Mengevaluasi dampak pertukaran budaya serta strategi menjaga identitas lokal.",
    "Mengukur keseimbangan antara keterbukaan pasar dan kemandirian ekonomi.",
  ],
  sections: [
    {
      id: "hakikat-globalisasi",
      heading: "Hakikat & Pendorong Globalisasi",
      lead: "Dunia terhubung lebih cepat dari sebelumnya berkat revolusi transportasi dan komunikasi digital.",
      paragraphs: [
        "Globalisasi adalah proses meningkatnya saling ketergantungan antarnegara dalam bidang ekonomi, politik, sosial, dan budaya. Keputusan ekonomi atau tren budaya di satu belahan dunia kini dapat memengaruhi negara lain dalam hitungan jam.",
        "Tiga pendorong utama globalisasi meliputi kemajuan teknologi informasi (internet dan satelit), penurunan biaya transportasi logistik (kapal kontainer dan penerbangan kargo), serta kesepakatan liberalisasi perdagangan antarnegara.",
      ],
      keyPoints: [
        "Batas ruang dan waktu menyempit (time-space compression).",
        "Arus barang, modal, manusia, dan data bergerak lintas negara.",
        "Perusahaan multinasional menjadi aktor utama penyebaran produksi.",
      ],
      caseStudy: {
        title: "Satu Ponsel, Puluhan Negara",
        description:
          "Sebuah smartphone dirancang di Amerika Serikat, chip-nya diproduksi di Taiwan, layarnya dibuat di Korea Selatan, baterainya memakai mineral dari berbagai benua, lalu dirakit di Tiongkok atau Vietnam sebelum dijual di Indonesia.",
      },
      illustrationKey: "globe-network",
      illustrationCaption: "Jaringan konektivitas informasi dan logistik lintas benua.",
    },
    {
      id: "rantai-pasok-ekonomi",
      heading: "Rantai Pasok Global & Perdagangan",
      lead: "Produksi barang modern tidak lagi dilakukan di satu negara saja, melainkan terpecah mengikuti keunggulan tiap wilayah.",
      paragraphs: [
        "Melalui rantai pasok global (global supply chain), perusahaan membagi proses produksi ke negara dengan biaya paling efisien atau keahlian terbaik. Konsumen mendapatkan barang lebih beragam dengan harga kompetitif.",
        "Namun, ketergantungan yang terlalu tinggi juga membawa risiko. Ketika pelabuhan utama tersendat atau terjadi krisis di satu negara pemasok, harga barang di seluruh dunia ikut melonjak.",
      ],
      keyPoints: [
        "Efisiensi produksi meningkat lewat spesialisasi antarnegara.",
        "UMKM lokal berpeluang menembus pasar ekspor lewat e-commerce.",
        "Gangguan logistik global dapat memicu kelangkaan bahan baku.",
      ],
      illustrationKey: "cargo-port",
      illustrationCaption: "Pelabuhan kontainer sebagai simpul utama perdagangan global.",
    },
    {
      id: "glokalisasi-budaya",
      heading: "Pertukaran Budaya & Strategi Glokalisasi",
      lead: "Globalisasi tidak harus menghapus budaya lokal jika disikapi dengan adaptasi yang cerdas.",
      paragraphs: [
        "Arus media sosial, film, musik, dan kuliner global memperkaya wawasan masyarakat. Di sisi lain, paparan budaya asing yang masif bisa memicu homogenisasi gaya hidup dan memudarnya minat terhadap tradisi lokal.",
        "Konsep glokalisasi (global + lokal) menjadi jalan tengah: produk atau ide global disesuaikan dengan nilai lokal, sementara budaya lokal dikemas secara modern agar diminati audiens internasional.",
      ],
      keyPoints: [
        "Akulturasi sehat memperkaya kreativitas tanpa menghilangkan jati diri.",
        "Glokalisasi memadukan standar global dengan kearifan lokal.",
        "Literasi digital penting agar masyarakat selektif menyerap tren global.",
      ],
      caseStudy: {
        title: "Batik & Kopi Nusantara di Panggung Dunia",
        description:
          "Desainer muda memadukan motif batik tradisional dengan potongan busana modern, sementara kedai kopi lokal mengadopsi teknik seduh internasional untuk mengangkat biji kopi Gayo, Toraja, dan Kintamani.",
      },
      illustrationKey: "culture-blend",
      illustrationCaption: "Interaksi lintas budaya melahirkan inovasi glokal.",
    },
  ],
  simulationId: "globalisasi-supply-chain",
  simulationTitle: "Simulasi Rantai Pasok Global",
  simulationDescription:
    "Uji bagaimana keterbukaan impor dan adopsi infrastruktur digital memengaruhi efisiensi rantai pasok serta kemandirian produk lokal.",
  slides: [
    {
      id: "glob-s1",
      badge: "Konsep Inti",
      title: "Apa Itu Globalisasi?",
      points: [
        "Integrasi ekonomi, teknologi, dan budaya lintas batas negara.",
        "Didorong oleh internet, logistik kontainer, dan perdagangan bebas.",
        "Membuat peristiwa di satu negara cepat berdampak ke seluruh dunia.",
      ],
      takeaway: "Globalisasi bukan sekadar tren, melainkan sistem keterhubungan dunia modern.",
      illustrationKey: "globe-network",
    },
    {
      id: "glob-s2",
      badge: "Ekonomi",
      title: "Rantai Pasok Global",
      points: [
        "Satu produk sering kali melibatkan bahan baku dan perakitan dari banyak negara.",
        "Menekan biaya produksi dan memperluas pilihan konsumen.",
        "Rentan terhadap krisis logistik jika ketergantungan impor terlalu tinggi.",
      ],
      takeaway: "Keterbukaan pasar perlu diimbangi penguatan industri dalam negeri.",
      illustrationKey: "cargo-port",
    },
    {
      id: "glob-s3",
      badge: "Sosial Budaya",
      title: "Menjaga Jati Diri lewat Glokalisasi",
      points: [
        "Arus budaya global membuka wawasan sekaligus menantang tradisi lokal.",
        "Glokalisasi mengemas kearifan lokal agar relevan di pasar dunia.",
        "Sikap kritis dan literasi digital mencegah konsumerisme berlebihan.",
      ],
      takeaway: "Berpikir global, tetap berakar pada nilai dan potensi lokal.",
      illustrationKey: "culture-blend",
    },
  ],
};
