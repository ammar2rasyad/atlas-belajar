import { Suspense } from "react";
import { notFound } from "next/navigation";
import { TOPICS, getTopicBySlug } from "@/data";
import { MaterialClientView } from "@/components/material/MaterialClientView";

export function generateStaticParams() {
  return TOPICS.map((topic) => ({
    slug: topic.slug,
  }));
}

async function MaterialContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const topic = getTopicBySlug(slug);

  if (!topic) {
    notFound();
  }

  return <MaterialClientView topic={topic} />;
}

export default function MaterialDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#fbf8f2] text-sm font-medium text-slate-500">
          Memuat materi...
        </div>
      }
    >
      <MaterialContent params={params} />
    </Suspense>
  );
}
