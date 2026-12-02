import { TopicNode } from "../types";

export const masyarakat50Topic: TopicNode = {
  slug: "masyarakat-5-0",
  title: "Masyarakat 5.0",
  shortHint: "Teknologi AI berpusat pada manusia",
  objectName: "Smartphone di Atas Meja Kayu Kanan",
  emoji: "📱",
  accentColor: "#7c3aed",
  badgeClass: "bg-violet-100 text-violet-800 border-violet-200",
  parentId: "revolusi-industri",
  estimatedMinutes: 5,
  summary:
    "Konsep masyarakat supercerdas yang memadukan ruang siber (AI, Big Data) dan ruang fisik untuk menyelesaikan masalah sosial dengan manusia sebagai pusatnya.",
  mapPlacement: {
    x: 86,
    y: 72,
    widthPercent: 13,
    labelAnchor: "left",
    surface: "desk",
  },
  learningObjectives: [
    "Memahami evolusi masyarakat dari 1.0 (berburu) hingga 5.0 (supercerdas).",
    "Membedakan fokus Industri 4.0 (efisiensi produksi) dengan Masyarakat 5.0 (kesejahteraan manusia).",
    "Memberikan contoh penerapan AI di bidang kesehatan, pendidikan, dan layanan publik.",
    "Menyadari pentingnya etika digital dan privasi data pribadi.",
  ],
  sections: [
    {
      id: "evolusi-masyarakat",
      heading: "Dari Masyarakat 1.0 Menuju Masyarakat 5.0",
      lead: "Jika Industri 4.0 berfokus pada pabrik pintar, Masyarakat 5.0 berfokus pada bagaimana teknologi mempermudah hidup manusia.",
      paragraphs: [
        "Konsep Society 5.0 pertama kali diperkenalkan oleh Jepang sebagai kelanjutan dari Masyarakat 1.0 (berburu), 2.0 (agraris), 3.0 (industri), dan 4.0 (informasi).",
        "Di era Masyarakat 4.0, manusia masih harus mencari dan menganalisis informasi secara manual dari internet. Pada Masyarakat 5.0, sistem AI mengumpulkan data dari sensor dunia nyata, menganalisisnya, lalu memberikan solusi langsung yang personal bagi tiap individu.",
      ],
      keyPoints: [
        "Human-centered society: teknologi melayani manusia, bukan sebaliknya.",
        "Menyeimbangkan kemajuan ekonomi dengan penyelesaian masalah sosial.",
        "Mengintegrasikan dunia fisik (sensor) dan dunia siber (AI/cloud).",
      ],
      illustrationKey: "smart-home-ai",
      illustrationCaption: "Integrasi kecerdasan buatan yang terhubung ke kebutuhan harian manusia.",
    },
    {
      id: "kolaborasi-manusia-ai",
      heading: "Kolaborasi Manusia dan Teknologi Cerdas",
      lead: "Robot dan AI membantu pekerjaan berisiko atau berulang agar manusia fokus pada inovasi dan empati.",
      paragraphs: [
        "Dalam Masyarakat 5.0, teknologi digunakan untuk menjawab tantangan nyata seperti populasi menua, keterbatasan tenaga medis di daerah terpencil, hingga efisiensi energi rumah tangga.",
        "Drone logistik dapat mengirim obat ke pulau terpencil, sementara sistem telemedisin memungkinkan pasien berkonsultasi dengan dokter spesialis tanpa harus menempuh perjalanan berjam-jam.",
      ],
      keyPoints: [
        "Kesehatan: pemantauan detak jantung via wearable & konsultasi jarak jauh.",
        "Pendidikan: platform belajar adaptif yang menyesuaikan kecepatan tiap siswa.",
        "Mobilitas: kendaraan otonom dan pengaturan lampu lalu lintas berbasis data.",
      ],
      caseStudy: {
        title: "Pertanian Presisi Berbasis Sensor",
        description:
          "Petani menggunakan sensor kelembapan tanah dan data cuaca otomatis untuk mengatur penyiraman serta pemupukan tepat takaran—menghemat air sekaligus meningkatkan hasil panen.",
      },
      illustrationKey: "human-robot-collab",
      illustrationCaption: "Kolaborasi manusia dan asisten pintar dalam menyelesaikan masalah nyata.",
    },
    {
      id: "etika-privasi-digital",
      heading: "Etika Digital, Keamanan Data & Inklusi",
      lead: "Konektivitas tinggi menuntut perlindungan privasi yang kuat serta akses teknologi yang merata.",
      paragraphs: [
        "Semakin banyak aktivitas harian terhubung ke data digital, semakin besar pula risiko kebocoran privasi, bias algoritma, dan kejahatan siber. Oleh karena itu, literasi keamanan digital menjadi keterampilan dasar warga modern.",
        "Selain itu, kesenjangan digital (digital divide) harus diatasi agar manfaat Masyarakat 5.0 tidak hanya dinikmati warga kota besar, melainkan seluruh lapisan masyarakat.",
      ],
      keyPoints: [
        "Lindungi data pribadi dan pahami jejak digital di setiap platform.",
        "Kritis terhadap informasi palsu (hoaks) dan konten manipulatif AI.",
        "Pastikan teknologi inklusif bagi lansia, disabilitas, dan wilayah terpencil.",
      ],
      illustrationKey: "telemedicine-edu",
      illustrationCaption: "Akses layanan kesehatan dan pendidikan digital yang inklusif.",
    },
  ],
  simulationId: "masyarakat-5-0-smart-city",
  simulationTitle: "Simulasi Layanan Kota Cerdas",
  simulationDescription:
    "Atur tingkat integrasi kebijakan AI dan pemerataan akses digital untuk melihat skor dampak sosial-ekonomi bagi warga.",
  slides: [
    {
      id: "soc-s1",
      badge: "Definisi",
      title: "Masyarakat 5.0: Berpusat pada Manusia",
      points: [
        "Kelanjutan dari era berburu, agraris, industri, dan informasi.",
        "Memadukan ruang fisik (sensor) dan ruang siber (AI & Big Data).",
        "Tujuannya bukan sekadar efisiensi, melainkan kualitas hidup manusia.",
      ],
      takeaway: "Teknologi adalah alat bantu agar manusia hidup lebih sehat, aman, dan bermakna.",
      illustrationKey: "smart-home-ai",
    },
    {
      id: "soc-s2",
      badge: "Penerapan",
      title: "Solusi Nyata di Keseharian",
      points: [
        "Telemedisin dan wearable membantu deteksi dini kesehatan.",
        "Pembelajaran adaptif menyesuaikan materi dengan gaya belajar siswa.",
        "Pertanian presisi dan drone logistik menjangkau wilayah terpencil.",
      ],
      takeaway: "AI paling bermanfaat saat memecahkan masalah sosial yang nyata.",
      illustrationKey: "human-robot-collab",
    },
    {
      id: "soc-s3",
      badge: "Tantangan",
      title: "Etika Digital & Inklusi",
      points: [
        "Perlindungan privasi dan keamanan siber wajib menjadi prioritas.",
        "Warga perlu literasi digital agar tidak mudah terjebak misinformasi.",
        "Pemerataan akses internet mencegah ketimpangan sosial baru.",
      ],
      takeaway: "Masyarakat supercerdas harus diimbangi etika dan empati yang kuat.",
      illustrationKey: "telemedicine-edu",
    },
  ],
};
