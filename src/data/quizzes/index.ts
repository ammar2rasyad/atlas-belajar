import { QuizPackage } from "../quizTypes";
import {
  perubahanSosialQuestions,
  globalisasiQuestions,
  masyarakatDigitalQuestions,
  masalahGlobalisasiDigitalQuestions,
  pemberdayaanKomunitasQuestions,
} from "./sosiologiPerMateri";
import {
  pengembanganWilayahQuestions,
  revolusiIndustriQuestions,
  masyarakat50Questions,
  kerjaSamaAntarnegaraQuestions,
} from "./geografiPerMateri";
import { tesBesarSosiologiQuestions } from "./tesBesarSosiologi";
import { tesBesarGeografiQuestions } from "./tesBesarGeografi";
import { tesBesarGabunganQuestions } from "./tesBesarGabungan";

export const QUIZ_PACKAGES: QuizPackage[] = [
  // === 3 PAKET TES BESAR (MASING-MASING 45 SOAL) ===
  {
    id: "tes-besar-sosiologi",
    title: "Tes Besar Sosiologi",
    subtitle: "45 soal: seluruh 5 topik Sosiologi + 5 Studi Kasus & 5 Argumen",
    category: "tes-besar",
    subject: "sosiologi",
    durationMinutes: 60,
    questions: tesBesarSosiologiQuestions,
  },
  {
    id: "tes-besar-geografi",
    title: "Tes Besar Geografi",
    subtitle: "45 soal: seluruh 4 topik Geografi + Rumus, 5 Studi Kasus & 5 Argumen",
    category: "tes-besar",
    subject: "geografi",
    durationMinutes: 60,
    questions: tesBesarGeografiQuestions,
  },
  {
    id: "tes-besar-gabungan",
    title: "Tes Besar Gabungan (Sosiologi + Geografi)",
    subtitle: "45 soal evaluasi komprehensif lintas 2 mata pelajaran (9 topik)",
    category: "tes-besar",
    subject: "gabungan",
    durationMinutes: 75,
    questions: tesBesarGabunganQuestions,
  },

  // === 5 KUIS PER MATERI SOSIOLOGI (MASING-MASING 10 SOAL) ===
  {
    id: "kuis-perubahan-sosial",
    title: "Kuis Perubahan Sosial",
    subtitle: "Konsep, teori tokoh, bentuk, & dampak perubahan sosial",
    category: "per-materi",
    subject: "sosiologi",
    topicSlug: "perubahan-sosial",
    durationMinutes: 15,
    questions: perubahanSosialQuestions,
  },
  {
    id: "kuis-globalisasi",
    title: "Kuis Globalisasi",
    subtitle: "Sistem dunia, 4 pendekatan dominan, glokalisasi & respons",
    category: "per-materi",
    subject: "sosiologi",
    topicSlug: "globalisasi",
    durationMinutes: 15,
    questions: globalisasiQuestions,
  },
  {
    id: "kuis-masyarakat-digital",
    title: "Kuis Masyarakat Digital",
    subtitle: "Realitas dunia maya, teori generasi, e-commerce & literasi",
    category: "per-materi",
    subject: "sosiologi",
    topicSlug: "masyarakat-digital",
    durationMinutes: 15,
    questions: masyarakatDigitalQuestions,
  },
  {
    id: "kuis-masalah-globalisasi-digital",
    title: "Kuis Masalah Globalisasi & Digital",
    subtitle: "Neokolonialisme, kejahatan siber, prinsip 5R & kesehatan mental",
    category: "per-materi",
    subject: "sosiologi",
    topicSlug: "masalah-globalisasi-digital",
    durationMinutes: 15,
    questions: masalahGlobalisasiDigitalQuestions,
  },
  {
    id: "kuis-pemberdayaan-komunitas",
    title: "Kuis Pemberdayaan Komunitas",
    subtitle: "Kearifan lokal, model top-down/bottom-up, SWOT & evaluasi",
    category: "per-materi",
    subject: "sosiologi",
    topicSlug: "pemberdayaan-komunitas",
    durationMinutes: 15,
    questions: pemberdayaanKomunitasQuestions,
  },

  // === 4 KUIS PER MATERI GEOGRAFI (MASING-MASING 10 SOAL) ===
  {
    id: "kuis-pengembangan-wilayah",
    title: "Kuis Pengembangan & Pembangunan Wilayah",
    subtitle: "Wilayah, teori lokasi, struktur kota, rumus gravitasi & RTRW",
    category: "per-materi",
    subject: "geografi",
    topicSlug: "pengembangan-wilayah",
    durationMinutes: 20,
    questions: pengembanganWilayahQuestions,
  },
  {
    id: "kuis-revolusi-industri",
    title: "Kuis Revolusi Industri 1.0 – 4.0",
    subtitle: "Sejarah revolusi industri, Smart Factory, tantangan & peluang",
    category: "per-materi",
    subject: "geografi",
    topicSlug: "revolusi-industri",
    durationMinutes: 15,
    questions: revolusiIndustriQuestions,
  },
  {
    id: "kuis-masyarakat-5-0",
    title: "Kuis Masyarakat 5.0",
    subtitle: "Evolusi peradaban Keidanren & 5 perilaku keruangan cerdas",
    category: "per-materi",
    subject: "geografi",
    topicSlug: "masyarakat-5-0",
    durationMinutes: 15,
    questions: masyarakat50Questions,
  },
  {
    id: "kuis-kerja-sama-antarnegara",
    title: "Kuis Kerja Sama Antarnegara",
    subtitle: "3 paradigma, geopolitik Indonesia, bilateral–multilateral & ketahanan",
    category: "per-materi",
    subject: "geografi",
    topicSlug: "kerja-sama-antarnegara",
    durationMinutes: 15,
    questions: kerjaSamaAntarnegaraQuestions,
  },
];

export function getQuizById(id: string): QuizPackage | undefined {
  return QUIZ_PACKAGES.find((q) => q.id === id);
}
