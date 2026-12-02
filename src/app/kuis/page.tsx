"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Clock,
  Trophy,
  CheckCircle2,
  ArrowRight,
  GraduationCap,
} from "lucide-react";
import { QUIZ_PACKAGES } from "@/data/quizzes";
import { QuizResultRecord } from "@/data/quizTypes";
import { loadQuizScores } from "@/lib/quizStorage";
import { useProgress } from "@/context/ProgressContext";

export default function QuizHubPage() {
  const [scores, setScores] = useState<Record<string, QuizResultRecord>>({});
  const { isCompleted } = useProgress();

  useEffect(() => {
    setScores(loadQuizScores());
  }, []);

  const bigTests = QUIZ_PACKAGES.filter((q) => q.category === "tes-besar");
  const sosQuizzes = QUIZ_PACKAGES.filter(
    (q) => q.category === "per-materi" && q.subject === "sosiologi"
  );
  const geoQuizzes = QUIZ_PACKAGES.filter(
    (q) => q.category === "per-materi" && q.subject === "geografi"
  );

  const renderQuizCard = (quiz: (typeof QUIZ_PACKAGES)[number]) => {
    const record = scores[quiz.id];
    const studied = quiz.topicSlug ? isCompleted(quiz.topicSlug) : false;

    return (
      <Link
        key={quiz.id}
        href={`/kuis/${quiz.id}`}
        className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-amber-400 hover:shadow-md"
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                quiz.subject === "sosiologi"
                  ? "bg-blue-100 text-blue-800"
                  : quiz.subject === "geografi"
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-amber-100 text-amber-900"
              }`}
            >
              {quiz.subject === "gabungan"
                ? "Sosiologi + Geografi"
                : quiz.subject}
            </span>

            {studied && (
              <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                <CheckCircle2 className="h-3.5 w-3.5" /> Materi Selesai
              </span>
            )}
          </div>

          <h3 className="mt-3 font-serif text-lg font-bold text-slate-900 group-hover:text-amber-800">
            {quiz.title}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            {quiz.subtitle}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
          <div className="flex items-center gap-3 text-slate-500">
            <span>{quiz.questions.length} soal</span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> {quiz.durationMinutes} mnt
            </span>
          </div>

          {record ? (
            <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 font-bold text-emerald-700">
              <Trophy className="h-3.5 w-3.5" /> Terbaik: {record.bestScore}
            </span>
          ) : (
            <span className="flex items-center gap-1 font-bold text-amber-700">
              Mulai <ArrowRight className="h-3.5 w-3.5" />
            </span>
          )}
        </div>
      </Link>
    );
  };

  return (
    <div className="min-h-screen bg-[#fbf8f2] pb-20">
      <nav className="sticky top-0 z-30 border-b border-amber-200/70 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 hover:bg-amber-50 hover:text-slate-950"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Peta Atlas
          </Link>
          <span className="flex items-center gap-1.5 text-xs font-bold text-amber-800">
            <GraduationCap className="h-4 w-4" />
            Pusat Evaluasi & Kuis
          </span>
        </div>
      </nav>

      <main className="mx-auto max-w-6xl space-y-12 px-4 pt-8 sm:px-6">
        {/* Hero */}
        <header className="rounded-3xl border border-amber-200 bg-white p-6 shadow-sm sm:p-10">
          <h1 className="font-serif text-3xl font-bold text-slate-900 sm:text-4xl">
            Menu Kuis & Tes Besar
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
            Uji pemahamanmu per topik setelah membaca materi di Peta Atlas, atau
            tantang dirimu dengan paket <strong>Tes Besar</strong> yang memuat
            analisis studi kasus serta evaluasi argumen menguatkan dan
            memperlemah.
          </p>
        </header>

        {/* Bagian 1: Tes Besar */}
        <section>
          <h2 className="font-serif text-2xl font-bold text-slate-900">
            🏆 Tes Besar Per Mata Pelajaran & Gabungan
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            Mencakup seluruh materi, analisis studi kasus, dan soal argumen.
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {bigTests.map(renderQuizCard)}
          </div>
        </section>

        {/* Bagian 2: Kuis Per Materi Sosiologi */}
        <section>
          <h2 className="font-serif text-2xl font-bold text-blue-900">
            📘 Kuis Per Materi — Sosiologi (5 Topik)
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sosQuizzes.map(renderQuizCard)}
          </div>
        </section>

        {/* Bagian 3: Kuis Per Materi Geografi */}
        <section>
          <h2 className="font-serif text-2xl font-bold text-emerald-900">
            🌏 Kuis Per Materi — Geografi (4 Topik)
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {geoQuizzes.map(renderQuizCard)}
          </div>
        </section>
      </main>
    </div>
  );
}
