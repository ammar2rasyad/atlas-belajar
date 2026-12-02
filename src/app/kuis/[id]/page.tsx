import { Suspense } from "react";
import { notFound } from "next/navigation";
import { QUIZ_PACKAGES, getQuizById } from "@/data/quizzes";
import { QuizRunner } from "@/components/quiz/QuizRunner";

export function generateStaticParams() {
  return QUIZ_PACKAGES.map((quiz) => ({
    id: quiz.id,
  }));
}

async function QuizContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const quiz = getQuizById(id);

  if (!quiz) {
    notFound();
  }

  return <QuizRunner quiz={quiz} />;
}

export default function QuizDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#fbf8f2] text-sm font-medium text-slate-500">
          Menyiapkan lembar kuis...
        </div>
      }
    >
      <QuizContent params={params} />
    </Suspense>
  );
}
