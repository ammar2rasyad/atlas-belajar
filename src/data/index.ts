import { TopicNode } from "./types";

// 5 Topik Sosiologi
import { perubahanSosialTopic } from "./topics/perubahan-sosial";
import { globalisasiTopic } from "./topics/globalisasi";
import { masyarakatDigitalTopic } from "./topics/masyarakat-digital";
import { masalahGlobalisasiDigitalTopic } from "./topics/masalah-globalisasi-digital";
import { pemberdayaanKomunitasTopic } from "./topics/pemberdayaan-komunitas";

// 4 Topik Geografi
import { pengembanganWilayahTopic } from "./topics/pengembangan-wilayah";
import { revolusiIndustriTopic } from "./topics/revolusi-industri";
import { masyarakat50Topic } from "./topics/masyarakat-5-0";
import { kerjaSamaAntarnegaraTopic } from "./topics/kerja-sama-antarnegara";

export const TOPICS: TopicNode[] = [
  // Sosiologi
  perubahanSosialTopic,
  globalisasiTopic,
  masyarakatDigitalTopic,
  masalahGlobalisasiDigitalTopic,
  pemberdayaanKomunitasTopic,
  // Geografi
  pengembanganWilayahTopic,
  revolusiIndustriTopic,
  masyarakat50Topic,
  kerjaSamaAntarnegaraTopic,
];

export function getTopicBySlug(slug: string): TopicNode | undefined {
  return TOPICS.find((topic) => topic.slug === slug);
}
