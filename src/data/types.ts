export type SubjectId = "sosiologi" | "geografi";
export type LabelAnchor = "top" | "bottom" | "left" | "right";

export type SimulationId =
  | "sos-perubahan-adaptasi"
  | "sos-globalisasi-glokalisasi"
  | "sos-masyarakat-digital-literasi"
  | "sos-masalah-siber-5r"
  | "sos-pemberdayaan-swot"
  | "geo-wilayah-gravitasi-weber"
  | "geo-revolusi-industri-era"
  | "geo-masyarakat-5-0-smartcity"
  | "geo-kerjasama-neraca";

export type DiagramIllustrationKey =
  // Sosiologi
  | "sos-pola-perubahan"          // Linier, Multilinier, Siklus
  | "sos-hukum-tiga-tahap"        // Teologis -> Metafisik -> Positivis (Comte)
  | "sos-sistem-dunia"            // Core, Semi-Periphery, Periphery (Wallerstein)
  | "sos-glokalisasi"             // Interaksi Global <-> Lokal
  | "sos-generasi-digital"        // Baby Boomer, Gen X, Y, Z
  | "sos-masalah-siber"           // Ragam masalah & alur perlindungan data
  | "sos-prinsip-5r"              // Refuse, Reduce, Reuse, Repair, Recycle
  | "sos-tahap-pemberdayaan"      // Siklus Identifikasi -> Rencana -> Aksi -> Monev
  | "sos-matriks-swot"            // Kuadran SWOT Pemberdayaan
  // Geografi
  | "geo-jenis-wilayah"           // Formal, Nodal, Perencanaan
  | "geo-von-thunen"              // Cincin Sewa Tanah Von Thunen
  | "geo-segitiga-weber"          // Segitiga Lokasi Optimum Weber (IM < 1, > 1, = 1)
  | "geo-christaller-hex"         // Heksagonal Central Place Theory
  | "geo-struktur-kota"           // Perbandingan Konsentris, Sektoral, Inti Berganda
  | "geo-stadia-mumford"          // 6 Tahap Kota (Eopolis -> Nekropolis)
  | "geo-pembangunan-pilar"       // 3 Pilar Berkelanjutan (Ekonomi, Sosial, Lingkungan)
  | "geo-revolusi-1-4"            // Linimasa Revolusi Industri 1.0 - 4.0
  | "geo-masyarakat-1-5"          // Evolusi Peradaban Keidanren 1.0 - 5.0
  | "geo-smart-city-flow"         // Alur Ruang Fisik (Sensor) <-> Ruang Siber (AI)
  | "geo-paradigma-kerjasama"     // Realisme vs Liberalisme vs Konstruktivisme
  | "geo-skala-kerjasama";        // Bilateral, Regional, Multilateral

export interface TheoryItem {
  figure: string;
  concept: string;
  description: string;
}

export interface ClassificationItem {
  label: string;
  details: string;
}

export interface FormulaBlock {
  name: string;
  expression: string;
  variables: string[];
}

export interface MiniQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface MaterialSection {
  id: string;
  heading: string;
  definition: string;
  narrative: string[];
  theories?: TheoryItem[];
  classifications?: {
    title: string;
    items: ClassificationItem[];
  };
  formula?: FormulaBlock;
  keyPoints: string[];
  caseStudy: {
    title: string;
    description: string;
  };
  illustrationKey: DiagramIllustrationKey;
  illustrationCaption: string;
  miniQuiz: MiniQuizQuestion[];
}

export type SlideType =
  | "cover"
  | "definition"
  | "theories"
  | "classification"
  | "model"
  | "case-study";

export interface PresentationSlide {
  id: string;
  type: SlideType;
  badge: string;
  title: string;
  subtitle?: string;
  points: string[];
  highlight?: string;
  illustrationKey: DiagramIllustrationKey;
}

export interface TopicNode {
  slug: string;
  subject: SubjectId;
  order: number;
  title: string;
  shortHint: string;
  objectName: string;
  emoji: string;
  accentColor: string;
  badgeClass: string;
  parentId: string | null;
  estimatedMinutes: number;
  summary: string;
  mapPlacement: {
    x: number;
    y: number;
    widthPercent: number;
    labelAnchor: LabelAnchor;
    surface: "map" | "desk";
  };
  learningObjectives: string[];
  sections: MaterialSection[];
  simulationId: SimulationId;
  simulationTitle: string;
  simulationDescription: string;
  slides: PresentationSlide[];
}
