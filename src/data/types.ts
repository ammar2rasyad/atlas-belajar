export type LabelAnchor = "top" | "bottom" | "left" | "right";

export type SimulationId =
  | "globalisasi-supply-chain"
  | "masyarakat-5-0-smart-city"
  | "pembangunan-wilayah-zoning"
  | "revolusi-industri-timeline"
  | "ekonomi-hijau-energy"
  | "kerja-sama-trade";

export type SubIllustrationKey =
  | "globe-network"
  | "cargo-port"
  | "culture-blend"
  | "smart-home-ai"
  | "human-robot-collab"
  | "telemedicine-edu"
  | "urban-rural-gap"
  | "transit-corridor"
  | "sustainable-city"
  | "steam-engine"
  | "assembly-line"
  | "smart-factory"
  | "wind-solar-farm"
  | "circular-economy"
  | "carbon-forest"
  | "diplomacy-summit"
  | "trade-agreement"
  | "global-aid";

export interface MaterialSection {
  id: string;
  heading: string;
  lead: string;
  paragraphs: string[];
  keyPoints: string[];
  caseStudy?: {
    title: string;
    description: string;
  };
  illustrationKey: SubIllustrationKey;
  illustrationCaption: string;
}

export interface PresentationSlide {
  id: string;
  badge: string;
  title: string;
  points: string[];
  takeaway: string;
  illustrationKey: SubIllustrationKey;
}

export interface TopicNode {
  slug: string;
  title: string;
  shortHint: string;
  objectName: string;
  emoji: string;
  accentColor: string; // Contoh: "#2563eb"
  badgeClass: string;  // Kelas Tailwind untuk aksen warna di halaman materi
  parentId: string | null; // Untuk menyusun pohon hierarki di Modal Peta Konsep
  estimatedMinutes: number;
  summary: string;

  // Posisi & tampilan objek di atas Peta Atlas (persentase 0 - 100)
  mapPlacement: {
    x: number;
    y: number;
    widthPercent: number;
    labelAnchor: LabelAnchor;
    surface: "map" | "desk";
  };

  // Konten lengkap halaman /materi/[slug]
  learningObjectives: string[];
  sections: MaterialSection[];
  simulationId: SimulationId;
  simulationTitle: string;
  simulationDescription: string;

  // Konten Mode Presentasi (Slide Deck)
  slides: PresentationSlide[];
}
