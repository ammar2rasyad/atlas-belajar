import { TopicNode } from "../types";

export const perubahanSosialTopic: TopicNode = {
  slug: "perubahan-sosial",
  subject: "sosiologi",
  order: 1,
  title: "Perubahan Sosial",
  shortHint: "Dinamika, teori & bentuk perubahan",
  objectName: "Jam & Kode QRIS di Sudut Kiri Atas Peta",
  emoji: "🔄",
  accentColor: "#2563eb",
  badgeClass: "bg-blue-100 text-blue-800 border-blue-200",
  parentId: null,
  estimatedMinutes: 7,
  summary:
    "Kajian mengenai pergeseran pola perilaku, budaya, kebijakan publik, dan institusi sosial masyarakat dari waktu ke waktu beserta faktor, teori, bentuk, dan dampaknya.",
  mapPlacement: {
    x: 24,
    y: 24,
    widthPercent: 12,
    labelAnchor: "top",
    surface: "map",
  },
  learningObjectives: [
    "Mendeskripsikan konsep dan faktor penyebab perubahan sosial.",
    "Membedakan teori evolusionis, fungsionalis, dan konflik dalam perubahan sosial.",
    "Mengidentifikasi bentuk-bentuk perubahan sosial (cepat/lambat, kecil/besar, linier/multilinier/siklus, direncanakan/tidak).",
    "Menganalisis dampak positif dan negatif perubahan sosial di masyarakat.",
  ],
  sections: [
    {
      id: "konsep-faktor-perubahan",
      heading: "Konsep & Faktor Perubahan Sosial",
      definition:
        "Perubahan sosial adalah perubahan pola perilaku, budaya, kebijakan publik, dan institusi sosial yang signifikan dalam sistem masyarakat dari waktu ke waktu (W. Moore; Kendall).",
      narrative: [
        "Kehidupan masyarakat bersifat dinamis. Perubahan dapat berlangsung lambat secara bertahap ataupun sangat cepat hingga mengguncang stabilitas sosial sehingga menuntut adaptasi.",
        "Laju perubahan di kota dan desa berbeda karena dipengaruhi faktor pendorong (keterbukaan, heterogenitas, pendidikan) dan faktor penghambat (isolasi geografis, sikap tradisional, kemiskinan).",
      ],
      theories: [
        {
          figure: "William F. Ogburn",
          concept: "Invention, Discovery & Diffusion",
          description:
            "Perubahan akibat teknologi terjadi lewat kombinasi elemen lama (invention), penemuan cara baru (discovery), dan penyebaran ke wilayah lain (diffusion).",
        },
        {
          figure: "W. Moore (1976)",
          concept: "Transformasi Pola Perilaku",
          description:
            "Menekankan perubahan signifikan pada struktur sosial, norma, dan kebudayaan dari waktu ke waktu.",
        },
      ],
      classifications: {
        title: "4 Faktor Penyebab Utama Perubahan Sosial",
        items: [
          {
            label: "Perubahan Kondisi Lingkungan",
            details: "Bencana alam (banjir, gempa, erupsi) dan kerusakan lingkungan memaksa masyarakat membangun ulang tatanan sosialnya.",
          },
          {
            label: "Perubahan Jumlah Penduduk",
            details: "Kelahiran, kematian, migrasi, serta peluang dan tantangan Bonus Demografi Indonesia 2045 (70% usia produktif).",
          },
          {
            label: "Kemajuan Teknologi",
            details: "Digitalisasi meningkatkan efisiensi layanan publik, tetapi berisiko memicu individualisme dan kejahatan siber.",
          },
          {
            label: "Konflik Sosial & Peperangan",
            details: "Perbedaan kepentingan/ras (mis. Apartheid di Afrika Selatan) dan perang mengubah struktur kekuasaan masyarakat.",
          },
        ],
      },
      keyPoints: [
        "Faktor pendorong: interaksi budaya luar, heterogenitas, orientasi masa depan, pemerataan pendidikan.",
        "Faktor penghambat: kurangnya akses informasi, homogenitas, adat mengikat, ketimpangan ekonomi.",
      ],
      caseStudy: {
        title: "Transaksi QRIS & Nasib Perajin Gerabah Klaten",
        description:
          "Pembayaran non-tunai (QRIS) mengubah kebiasaan transaksi harian secara cepat. Sementara di Klaten, perajin gerabah Desa Melikan bertahan karena berinovasi mengikuti selera wisatawan, sedangkan Desa Paseban menyusut dari 77 KK (2014) menjadi 20 KK (2018) akibat minim regenerasi.",
      },
      illustrationKey: "sos-hukum-tiga-tahap",
      illustrationCaption: "Perkembangan cara berpikir masyarakat dari tahap teologis menuju ilmiah (Auguste Comte).",
      miniQuiz: [
        {
          id: "ps-q1",
          question: "Penyebaran hasil penemuan teknologi dari satu wilayah ke wilayah lain menurut William F. Ogburn disebut...",
          options: ["Invention", "Discovery", "Diffusion", "Reorganisasi"],
          correctIndex: 2,
          explanation: "Diffusion adalah proses penyebaran invention dan discovery dari satu wilayah ke wilayah lainnya.",
        },
        {
          id: "ps-q2",
          question: "Manakah yang termasuk faktor penghambat perubahan sosial?",
          options: [
            "Heterogenitas penduduk tinggi",
            "Keterbukaan akses informasi",
            "Adat istiadat yang sangat mengikat dan isolasi geografis",
            "Pemerataan pendidikan",
          ],
          correctIndex: 2,
          explanation: "Isolasi geografis dan sikap tradisional/adat yang kaku memperlambat masuknya budaya atau inovasi baru.",
        },
      ],
    },
    {
      id: "teori-bentuk-perubahan",
      heading: "Teori & Bentuk-Bentuk Perubahan Sosial",
      definition:
        "Teori perubahan sosial digunakan sosiolog untuk menganalisis arah dan pemicu perubahan, sedangkan bentuk perubahan mengklasifikasikan kecepatan, skala, pola, serta perencanaannya.",
      narrative: [
        "Tidak semua perubahan bergerak lurus menuju modernitas. Sebagian berlangsung melingkar (siklus), sebagian bercabang (multilinier), dan sebagian lahir dari konflik kelas sosial.",
      ],
      theories: [
        {
          figure: "Auguste Comte & Emile Durkheim",
          concept: "Teori Evolusionis",
          description:
            "Masyarakat bergerak dari sederhana ke kompleks. Comte merumuskan Hukum Tiga Tahap: Teologis → Metafisik → Positivis.",
        },
        {
          figure: "Talcott Parsons",
          concept: "Teori Fungsionalis",
          description:
            "Menjaga keseimbangan sistem sosial lewat 4 proses: diferensiasi, peningkatan adaptif, inklusi, dan generalisasi nilai.",
        },
        {
          figure: "Karl Marx",
          concept: "Teori Konflik",
          description:
            "Perubahan sosial lahir dari pertentangan kelas (buruh vs. pemilik modal) untuk menghapus ketimpangan.",
        },
      ],
      classifications: {
        title: "4 Klasifikasi Bentuk Perubahan Sosial",
        items: [
          {
            label: "Cepat (Revolusi) vs. Lambat (Evolusi)",
            details: "Revolusi mengubah sendi kehidupan singkat (Pandemi Covid-19 mempercepat digitalisasi); evolusi butuh waktu lama (nomaden → agraris → industri).",
          },
          {
            label: "Kecil vs. Besar",
            details: "Kecil hanya berdampak terbatas (tren fesyen); besar mengubah tatanan luas (internet & ponsel pintar).",
          },
          {
            label: "Linier, Multilinier & Siklus",
            details: "Linier terus maju; multilinier tidak melewati tahap seragam; siklus berulang (lahir → tumbuh → runtuh).",
          },
          {
            label: "Direncanakan vs. Tidak Direncanakan",
            details: "Direncanakan melalui program pembangunan; tidak direncanakan seperti kepadatan ekstrem akibat urbanisasi.",
          },
        ],
      },
      keyPoints: [
        "Satu fenomena bisa masuk ke lebih dari satu kategori bentuk perubahan sosial.",
        "Pembangunan yang direncanakan tetap bisa memunculkan dampak samping yang tidak direncanakan.",
      ],
      caseStudy: {
        title: "Kepadatan Permukiman di Pulau Bungin, NTB",
        description:
          "Pertumbuhan penduduk yang tinggi di lahan pulau kecil memicu perluasan permukiman ke arah laut secara swadaya—contoh perubahan sosial tidak direncanakan yang mengubah tata ruang fisik dan sosial warga.",
      },
      illustrationKey: "sos-pola-perubahan",
      illustrationCaption: "Perbandingan pola perubahan sosial Linier, Multilinier, dan Siklus.",
      miniQuiz: [
        {
          id: "ps-q3",
          question: "Teori yang menekankan bahwa perubahan sosial diperlukan untuk mengatasi ketidakadilan dan pertentangan kelas adalah...",
          options: ["Teori Evolusionis", "Teori Fungsionalis", "Teori Konflik (Karl Marx)", "Teori Siklus"],
          correctIndex: 2,
          explanation: "Teori Konflik dari Karl Marx melihat pertentangan kelas sebagai motor perubahan menuju sistem yang lebih adil.",
        },
      ],
    },
    {
      id: "dampak-perubahan-sosial",
      heading: "Dampak Positif & Negatif Perubahan Sosial",
      definition:
        "Setiap perubahan sosial membawa konsekuensi ganda: kemajuan efisiensi dan kualitas hidup di satu sisi, serta risiko gegar budaya, disorganisasi, hingga kerusakan lingkungan di sisi lain.",
      narrative: [
        "Masyarakat yang adaptif mampu memanfaatkan perubahan untuk mempercepat mobilitas sosial ke atas (upward mobility). Sebaliknya, ketidaksiapan menghadapi perubahan cepat memicu culture shock dan culture lag.",
      ],
      classifications: {
        title: "Perbandingan Dampak Perubahan Sosial",
        items: [
          {
            label: "Dampak Positif",
            details: "Efisiensi kerja, pola pikir terbuka, kualitas hidup meningkat (aplikasi kesehatan digital), dan mobilitas sosial lebih cepat.",
          },
          {
            label: "Culture Shock (Gegar Budaya)",
            details: "Rasa bingung, cemas, atau stres karena tidak siap menghadapi perubahan budaya/teknologi secara mendadak.",
          },
          {
            label: "Culture Lag (Ketertinggalan Budaya)",
            details: "Budaya material (teknologi) melaju lebih cepat dibanding kesiapan norma atau budaya nonmaterial.",
          },
          {
            label: "Disorganisasi & Kerusakan Lingkungan",
            details: "Pudarnya norma lama sebelum aturan baru terbentuk (butuh reorganisasi) serta eksploitasi alam berlebihan.",
          },
        ],
      },
      keyPoints: [
        "Disorganisasi sosial perlu diatasi dengan reorganisasi (pembentukan norma/aturan baru).",
        "Sikap kritis dan literasi memadai adalah kunci agar perubahan membawa kemajuan.",
      ],
      caseStudy: {
        title: "Layanan Konsultasi Kesehatan Daring (Telemedisin)",
        description:
          "Aplikasi kesehatan memudahkan warga berkonsultasi dengan dokter tanpa antre fisik (dampak positif), namun sebagian lansia mengalami kebingungan mengoperasikan aplikasi tersebut (culture lag).",
      },
      illustrationKey: "sos-pola-perubahan",
      illustrationCaption: "Adaptasi masyarakat menentukan apakah perubahan berujung kemajuan atau disorganisasi.",
      miniQuiz: [
        {
          id: "ps-q4",
          question: "Kondisi ketika teknologi berkembang pesat tetapi norma dan perilaku masyarakat belum siap mengimbanginya disebut...",
          options: ["Reorganisasi", "Culture Lag", "Upward Mobility", "Diffusion"],
          correctIndex: 1,
          explanation: "Culture lag (ketertinggalan budaya) terjadi saat budaya material melaju lebih cepat daripada budaya nonmaterial.",
        },
      ],
    },
  ],
  simulationId: "sos-perubahan-adaptasi",
  simulationTitle: "Simulasi Kesiapan Adaptasi Perubahan Sosial",
  simulationDescription:
    "Uji bagaimana tingkat literasi SDM dan keterbukaan akses memengaruhi kemampuan masyarakat menghindari culture shock dan disorganisasi.",
  slides: [
    {
      id: "ps-s1",
      type: "definition",
      badge: "Definisi",
      title: "Apa Itu Perubahan Sosial?",
      subtitle: "Masyarakat tidak pernah statis; pola interaksi dan lembaga terus bergeser.",
      points: [
        "Perubahan pola perilaku, budaya, dan institusi sosial dari waktu ke waktu (W. Moore).",
        "William F. Ogburn: dipicu oleh Invention, Discovery, dan Diffusion teknologi.",
        "4 Penyebab utama: lingkungan/bencana, penduduk (Bonus Demografi), teknologi, konflik/perang.",
      ],
      highlight: "Perubahan sosial menuntut adaptasi agar stabilitas tetap terjaga.",
      illustrationKey: "sos-hukum-tiga-tahap",
    },
    {
      id: "ps-s2",
      type: "theories",
      badge: "Teori Tokoh",
      title: "3 Teori Utama Perubahan Sosial",
      points: [
        "Evolusionis (Comte & Durkheim): bergerak dari sederhana ke kompleks (Teologis → Metafisik → Positivis).",
        "Fungsionalis (Talcott Parsons): menjaga keseimbangan lewat diferensiasi, adaptasi, inklusi, generalisasi nilai.",
        "Konflik (Karl Marx): pertentangan kelas mendorong lahirnya tatanan baru yang lebih adil.",
      ],
      highlight: "Setiap teori melihat perubahan dari kacamata berbeda: kemajuan, keseimbangan, atau konflik.",
      illustrationKey: "sos-hukum-tiga-tahap",
    },
    {
      id: "ps-s3",
      type: "classification",
      badge: "Bentuk Perubahan",
      title: "Klasifikasi Bentuk Perubahan Sosial",
      points: [
        "Waktu: Cepat (Revolusi) vs. Lambat (Evolusi).",
        "Ukuran: Kecil (tren fesyen) vs. Besar (internet & smartphone).",
        "Pola: Linier, Multilinier, dan Siklus (lahir–tumbuh–runtuh).",
        "Perencanaan: Direncanakan (pembangunan) vs. Tidak Direncanakan (kepadatan urbanisasi).",
      ],
      highlight: "Pola perubahan tidak selalu lurus; bisa bercabang atau berulang.",
      illustrationKey: "sos-pola-perubahan",
    },
    {
      id: "ps-s4",
      type: "case-study",
      badge: "Dampak & Studi Kasus",
      title: "Dampak Positif vs. Negatif Perubahan",
      points: [
        "Positif: Efisiensi (QRIS & telemedisin), pola pikir terbuka, mobilitas sosial lebih cepat.",
        "Negatif: Culture shock (gegar budaya), culture lag (ketertinggalan norma), disorganisasi, kerusakan alam.",
        "Studi Kasus: Perajin gerabah Desa Melikan bertahan lewat inovasi, sementara Desa Paseban menyusut.",
      ],
      highlight: "Inovasi dan literasi menjadi pembeda antara kelompok yang maju dan tertinggal.",
      illustrationKey: "sos-pola-perubahan",
    },
  ],
};
