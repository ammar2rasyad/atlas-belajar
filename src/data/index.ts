import { TopicNode } from "./types";
import { globalisasiTopic } from "./topics/globalisasi";
import { revolusiIndustriTopic } from "./topics/revolusi-industri";
import { pembangunanWilayahTopic } from "./topics/pembangunan-wilayah";
import { masyarakat50Topic } from "./topics/masyarakat-5-0";
import { ekonomiHijauTopic } from "./topics/ekonomi-hijau";
import { kerjaSamaInternasionalTopic } from "./topics/kerja-sama-internasional";

export const TOPICS: TopicNode[] = [
  globalisasiTopic,
  revolusiIndustriTopic,
  pembangunanWilayahTopic,
  masyarakat50Topic,
  ekonomiHijauTopic,
  kerjaSamaInternasionalTopic,
];

export function getTopicBySlug(slug: string): TopicNode | undefined {
  return TOPICS.find((topic) => topic.slug === slug);
}
