import { TopicNode } from "../types";

export const ekonomiHijauTopic: TopicNode = {
  slug: "ekonomi-hijau",
  title: "Ekonomi Hijau",
  shortHint: "Energi terbarukan & rendah karbon",
  objectName: "Pulau Turbin Angin di Selatan Peta",
  emoji: "🌿",
  accentColor: "#16a34a",
  badgeClass: "bg-green-100 text-green-800 border-green-200",
  parentId: "pembangunan-wilayah",
  estimatedMinutes: 6,
  summary:
    "Model pembangunan ekonomi yang meningkatkan kesejahteraan manusia dan keadilan sosial sekaligus menekan risiko kerusakan lingkungan dan emisi karbon.",
  mapPlacement: {
    x: 56,
    y: 74,
    widthPercent: 15,
    labelAnchor: "right",
    surface: "map",
  },
  learningObjectives: [
    "Memahami prinsip utama ekonomi hijau (rendah karbon, hemat sumber daya, inklusif).",
    "Menjelaskan urgensi transisi dari energi fosil ke energi baru terbarukan.",
    "Membedakan ekonomi linear (ambil–pakai–buang) dengan ekonomi sirkular.",
    "Mengidentifikasi peluang pekerjaan hijau (green jobs) di masa depan.",
  ],
  sections: [
    {
      id: "transisi-energi",
      heading: "Transisi Menuju Energi Terbarukan",
      lead: "Mengurangi ketergantungan pada batu bara dan minyak bumi adalah langkah paling menentukan untuk menekan perubahan iklim.",
      paragraphs: [
        "Selama dua abad terakhir, pertumbuhan industri sangat bergantung pada bahan bakar fosil yang menghasilkan gas rumah kaca. Akibatnya, suhu rata-rata bumi meningkat dan memicu cuaca ekstrem.",
        "Ekonomi hijau mendorong peralihan ke energi surya, angin, air (PLTA), dan panas bumi (geotermal). Selain lebih bersih, biaya teknologi panel surya dan baterai kini semakin terjangkau.",
      ],
      keyPoints: [
        "Tiga pilar ekonomi hijau: rendah karbon, efisiensi sumber daya, dan inklusif.",
        "Indonesia memiliki potensi besar energi surya, panas bumi, dan arus laut.",
        "Transisi energi membuka jutaan lapangan kerja baru (green jobs).",
      ],
      illustrationKey: "wind-solar-farm",
      illustrationCaption: "Pembangkit listrik tenaga angin dan panel surya bebas emisi.",
    },
    {
      id: "ekonomi-sirkular",
      heading: "Ekonomi Sirkular: Dari Limbah Jadi Sumber Daya",
      lead: "Alih-alih langsung dibuang setelah dipakai, produk dirancang agar bisa diperbaiki, dipakai ulang, dan didaur ulang.",
      paragraphs: [
        "Model ekonomi lama bersifat linear: ambil bahan alam, produksi, pakai, lalu buang menjadi sampah. Pola ini cepat menguras sumber daya bumi dan menumpuk limbah plastik maupun elektronik.",
        "Ekonomi sirkular mengubah siklus tersebut menjadi lingkaran tertutup melalui prinsip 5R (Refuse, Reduce, Reuse, Repair, Recycle). Limbah satu industri dapat diolah kembali menjadi bahan baku industri lain.",
      ],
      keyPoints: [
        "Memperpanjang usia pakai produk lewat desain yang mudah diperbaiki.",
        "Mengurangi sampah plastik sekali pakai melalui sistem isi ulang.",
        "Bank sampah dan daur ulang kreatif memberi nilai ekonomi bagi warga.",
      ],
      caseStudy: {
        title: "Kemasan Isi Ulang & Daur Ulang Tekstil",
        description:
          "Berbagai merek ritel kini menyediakan stasiun isi ulang produk rumah tangga dan mengolah botol plastik bekas menjadi serat kain untuk jaket serta tas ramah lingkungan.",
      },
      illustrationKey: "circular-economy",
      illustrationCaption: "Pemanfaatan ulang sumber daya untuk menekan timbulan limbah.",
    },
    {
      id: "hutan-karbon-keberlanjutan",
      heading: "Konservasi Alam & Nilai Ekonomi Karbon",
      lead: "Menjaga hutan tropis dan mangrove bukan sekadar aksi sosial, melainkan aset ekonomi jangka panjang.",
      paragraphs: [
        "Hutan hujan tropis, lahan gambut, dan ekosistem mangrove berfungsi sebagai penyerap karbon alami (carbon sink) yang sangat efektif sekaligus melindungi pesisir dari abrasi.",
        "Melalui mekanisme perdagangan karbon dan ekowisata berkelanjutan, masyarakat lokal bisa memperoleh pendapatan justru dengan menjaga kelestarian hutan, bukan menebangnya.",
      ],
      keyPoints: [
        "Mangrove menyimpan karbon jauh lebih besar per hektare dibanding hutan daratan.",
        "Ekowisata menggerakkan ekonomi desa sambil melestarikan biodiversitas.",
        "Pilihan konsumsi harian masyarakat ikut menentukan jejak karbon global.",
      ],
      illustrationKey: "carbon-forest",
      illustrationCaption: "Ekosistem hijau sebagai penyerap karbon alami dan penopang kehidupan.",
    },
  ],
  simulationId: "ekonomi-hijau-energy",
  simulationTitle: "Simulasi Bauran Energi Bersih",
  simulationDescription:
    "Geser proporsi energi terbarukan (surya & angin) melawan energi fosil untuk melihat penurunan indeks emisi karbon secara langsung.",
  slides: [
    {
      id: "eco-s1",
      badge: "Transisi Energi",
      title: "Mengapa Ekonomi Hijau Penting?",
      points: [
        "Menyeimbangkan pertumbuhan ekonomi dengan kelestarian alam.",
        "Beralih dari energi fosil ke tenaga surya, angin, air, dan panas bumi.",
        "Menciptakan peluang karier baru di sektor green jobs.",
      ],
      takeaway: "Ekonomi yang sehat tidak mungkin bertahan di atas planet yang rusak.",
      illustrationKey: "wind-solar-farm",
    },
    {
      id: "eco-s2",
      badge: "Pola Konsumsi",
      title: "Ekonomi Linear vs Sirkular",
      points: [
        "Ekonomi linear (ambil–pakai–buang) menumpuk limbah dan menguras alam.",
        "Ekonomi sirkular memperpanjang usia produk lewat perbaikan & daur ulang.",
        "Limbah dapat diolah kembali menjadi bahan baku bernilai ekonomi.",
      ],
      takeaway: "Sampah terbaik adalah sampah yang tidak pernah tercipta sejak awal.",
      illustrationKey: "circular-economy",
    },
    {
      id: "eco-s3",
      badge: "Konservasi",
      title: "Hutan & Mangrove sebagai Aset Masa Depan",
      points: [
        "Hutan tropis dan mangrove menyerap emisi karbon secara alami.",
        "Ekowisata dan kredit karbon memberi nilai ekonomi bagi pelestarian.",
        "Kebiasaan hemat energi dan minim plastik dimulai dari individu.",
      ],
      takeaway: "Menjaga alam adalah investasi ekonomi paling cerdas untuk generasi mendatang.",
      illustrationKey: "carbon-forest",
    },
  ],
};
