"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Clock,
  Flag,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  Trophy,
  RotateCcw,
  FileText,
} from "lucide-react";
import { QuizPackage, QuestionType } from "@/data/quizTypes";
import { saveQuizScore } from "@/lib/quizStorage";

interface QuizRunnerProps {
  quiz: QuizPackage;
}

const TYPE_BADGE: Record<QuestionType, { label: string; cls: string }> = {
  konsep: { label: "Pemahaman Konsep", cls: "bg-blue-100 text-blue-800" },
  "studi-kasus": {
    label: "Analisis Studi Kasus",
    cls: "bg-amber-100 text-amber-900",
  },
  argumen: {
    label: "Argumen Menguatkan / Memperlemah",
    cls: "bg-purple-100 text-purple-900",
  },
};

export function QuizRunner({ quiz }: QuizRunnerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(quiz.durationMinutes * 60);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const questions = quiz.questions;
  const total = questions.length;
  const currentQ = questions[currentIndex];

  const handleFinish = useCallback(() => {
    setIsSubmitted((already) => {
      if (already) return true;
      const correctCount = questions.filter(
        (q) => answers[q.id] === q.correctIndex
      ).length;
      const score = total > 0 ? Math.round((correctCount / total) * 100) : 0;
      saveQuizScore(quiz.id, score, correctCount, total);
      return true;
    });
  }, [answers, questions, quiz.id, total]);

  // Countdown timer
  useEffect(() => {
    if (isSubmitted) return;
    if (secondsLeft <= 0) {
      handleFinish();
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [secondsLeft, isSubmitted, handleFinish]);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const handleRestart = () => {
    setAnswers({});
    setFlagged({});
    setCurrentIndex(0);
    setSecondsLeft(quiz.durationMinutes * 60);
    setIsSubmitted(false);
  };

  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;
  const finalScore = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  // === TAMPILAN HASIL & PEMBAHASAN ===
  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-[#fbf8f2] pb-20">
        <nav className="sticky top-0 z-30 border-b border-amber-200/70 bg-white/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3 sm:px-6">
            <Link
              href="/kuis"
              className="flex items-center gap-2 text-xs font-bold text-slate-700 hover:text-slate-950"
            >
              <ArrowLeft className="h-4 w-4" />
              Kembali ke Menu Kuis
            </Link>
            <button
              type="button"
              onClick={handleRestart}
              className="flex items-center gap-1.5 rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-bold text-slate-950 hover:bg-amber-400"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Kerjakan Ulang
            </button>
          </div>
        </nav>

        <main className="mx-auto max-w-4xl space-y-6 px-4 pt-8 sm:px-6">
          {/* Kartu Skor Akhir */}
          <section className="rounded-3xl border border-amber-200 bg-white p-6 text-center shadow-sm sm:p-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
              <Trophy className="h-8 w-8" />
            </div>
            <p className="mt-3 text-xs font-bold uppercase tracking-wider text-amber-700">
              Hasil Evaluasi • {quiz.title}
            </p>
            <p className="mt-2 font-serif text-5xl font-extrabold text-slate-900">
              {finalScore}
              <span className="text-xl font-medium text-slate-400">/100</span>
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Kamu menjawab benar <strong>{correctCount}</strong> dari{" "}
              <strong>{total}</strong> soal.
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/kuis"
                className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                Pilih Kuis Lain
              </Link>
              <Link
                href="/"
                className="rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-slate-800"
              >
                Kembali ke Peta Atlas
              </Link>
            </div>
          </section>

          {/* Pembahasan Per Soal */}
          <section className="space-y-4">
            <h2 className="font-serif text-xl font-bold text-slate-900">
              Pembahasan Lengkap
            </h2>
            {questions.map((q, idx) => {
              const userAns = answers[q.id];
              const isCorrect = userAns === q.correctIndex;
              const badge = TYPE_BADGE[q.questionType];

              return (
                <article
                  key={q.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-extrabold text-slate-500">
                        Soal {idx + 1}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${badge.cls}`}
                      >
                        {badge.label}
                      </span>
                    </div>
                    {isCorrect ? (
                      <span className="flex items-center gap-1 text-xs font-bold text-emerald-600">
                        <CheckCircle2 className="h-4 w-4" /> Benar
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-xs font-bold text-rose-600">
                        <XCircle className="h-4 w-4" />{" "}
                        {userAns === undefined ? "Tidak Dijawab" : "Kurang Tepat"}
                      </span>
                    )}
                  </div>

                  {q.caseContext && (
                    <div className="mt-3 rounded-xl border-l-4 border-amber-400 bg-amber-50/70 p-3 text-xs leading-relaxed text-slate-700">
                      {q.caseContext}
                    </div>
                  )}

                  <p className="mt-3 text-sm font-bold text-slate-900">
                    {q.question}
                  </p>

                  <div className="mt-3 space-y-1.5 text-xs">
                    {q.options.map((opt, oIdx) => {
                      const isRightOpt = oIdx === q.correctIndex;
                      const isUserPick = oIdx === userAns;
                      let cls = "border-slate-100 bg-slate-50 text-slate-600";
                      if (isRightOpt) {
                        cls =
                          "border-emerald-400 bg-emerald-50 font-semibold text-emerald-950";
                      } else if (isUserPick) {
                        cls = "border-rose-300 bg-rose-50 text-rose-900";
                      }
                      return (
                        <div
                          key={oIdx}
                          className={`rounded-xl border px-3 py-2 ${cls}`}
                        >
                          <strong className="mr-2">
                            {String.fromCharCode(65 + oIdx)}.
                          </strong>
                          {opt}
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-3 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-700">
                    <strong className="text-slate-900">Pembahasan: </strong>
                    {q.explanation}
                  </div>
                </article>
              );
            })}
          </section>
        </main>
      </div>
    );
  }

  // === TAMPILAN PENGERJAAN SOAL (CBT) ===
  const badge = TYPE_BADGE[currentQ.questionType];

  return (
    <div className="min-h-screen bg-[#fbf8f2] pb-16">
      {/* Header CBT */}
      <header className="sticky top-0 z-30 border-b border-amber-200/70 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/kuis"
              className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              title="Keluar ke Menu Kuis"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <div>
              <h1 className="font-serif text-sm font-bold text-slate-900 sm:text-base">
                {quiz.title}
              </h1>
              <p className="text-[11px] text-slate-500">
                Terjawab {answeredCount} dari {total} soal
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-xs font-bold ${
                secondsLeft < 120
                  ? "bg-rose-100 text-rose-700"
                  : "bg-slate-100 text-slate-800"
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              {formatTime(secondsLeft)}
            </div>

            <button
              type="button"
              onClick={handleFinish}
              className="rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-emerald-700"
            >
              Selesai
            </button>
          </div>
        </div>
      </header>

      {/* Grid Soal + Navigasi Nomor */}
      <main className="mx-auto grid max-w-6xl gap-6 px-4 pt-6 sm:px-6 lg:grid-cols-12">
        {/* Kolom Soal */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-bold text-white">
                Soal {currentIndex + 1} / {total}
              </span>
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${badge.cls}`}
              >
                {badge.label}
              </span>
              {currentQ.topicTag && (
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                  {currentQ.topicTag}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() =>
                setFlagged((prev) => ({
                  ...prev,
                  [currentQ.id]: !prev[currentQ.id],
                }))
              }
              className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                flagged[currentQ.id]
                  ? "border-amber-400 bg-amber-100 text-amber-900"
                  : "border-slate-200 bg-white text-slate-500 hover:bg-slate-50"
              }`}
            >
              <Flag className="h-3.5 w-3.5" />
              {flagged[currentQ.id] ? "Ditandai Ragu" : "Ragu-ragu"}
            </button>
          </div>

          {currentQ.caseContext && (
            <div className="mt-5 rounded-2xl border-l-4 border-amber-500 bg-amber-50/70 p-4 text-xs leading-relaxed text-slate-800 sm:text-sm">
              <p className="mb-1 flex items-center gap-1.5 font-bold text-amber-950">
                <FileText className="h-4 w-4" />
                Wacana / Kasus:
              </p>
              {currentQ.caseContext}
            </div>
          )}

          <h2 className="mt-5 text-base font-bold leading-relaxed text-slate-900 sm:text-lg">
            {currentQ.question}
          </h2>

          <div className="mt-5 space-y-2.5">
            {currentQ.options.map((opt, oIdx) => {
              const isSelected = answers[currentQ.id] === oIdx;
              return (
                <button
                  key={oIdx}
                  type="button"
                  onClick={() =>
                    setAnswers((prev) => ({ ...prev, [currentQ.id]: oIdx }))
                  }
                  className={`flex w-full items-start gap-3 rounded-2xl border p-4 text-left text-sm transition ${
                    isSelected
                      ? "border-blue-600 bg-blue-50/80 font-semibold text-blue-950 shadow-xs"
                      : "border-slate-200 bg-slate-50/50 text-slate-700 hover:border-blue-300 hover:bg-white"
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      isSelected
                        ? "bg-blue-600 text-white"
                        : "bg-white text-slate-600 ring-1 ring-slate-200"
                    }`}
                  >
                    {String.fromCharCode(65 + oIdx)}
                  </span>
                  <span className="leading-relaxed">{opt}</span>
                </button>
              );
            })}
          </div>

          {/* Tombol Prev / Next */}
          <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" />
              Sebelumnya
            </button>

            {currentIndex < total - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIndex((i) => Math.min(total - 1, i + 1))}
                className="flex items-center gap-1.5 rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-slate-800"
              >
                Berikutnya
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinish}
                className="rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
              >
                Kumpulkan Jawaban
              </button>
            )}
          </div>
        </section>

        {/* Sidebar Navigasi Nomor */}
        <aside className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-4 lg:self-start">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Navigasi Nomor Soal
          </h3>

          <div className="mt-4 grid grid-cols-5 gap-2">
            {questions.map((q, idx) => {
              const isCurrent = idx === currentIndex;
              const isAnswered = answers[q.id] !== undefined;
              const isFlag = flagged[q.id];

              let cls = "border-slate-200 bg-slate-50 text-slate-600";
              if (isFlag) cls = "border-amber-400 bg-amber-100 text-amber-900";
              else if (isAnswered)
                cls = "border-emerald-500 bg-emerald-500 text-white";

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`flex h-10 items-center justify-center rounded-xl border text-xs font-bold transition ${cls} ${
                    isCurrent ? "ring-2 ring-blue-600 ring-offset-2" : ""
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap gap-3 border-t border-slate-100 pt-4 text-[11px] text-slate-500">
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-sm bg-emerald-500" /> Dijawab
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-sm bg-amber-200 ring-1 ring-amber-400" />{" "}
              Ragu-ragu
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-sm bg-slate-100 ring-1 ring-slate-300" />{" "}
              Kosong
            </span>
          </div>
        </aside>
      </main>
    </div>
  );
}
