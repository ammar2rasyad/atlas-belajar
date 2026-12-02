"use client";

import React, { useState } from "react";
import { CheckCircle2, XCircle, HelpCircle, RotateCcw } from "lucide-react";
import { MiniQuizQuestion } from "@/data/types";

interface SubMiniQuizProps {
  questions: MiniQuizQuestion[];
  sectionTitle: string;
}

export function SubMiniQuiz({ questions, sectionTitle }: SubMiniQuizProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  if (!questions || questions.length === 0) return null;

  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="mt-6 rounded-2xl border border-indigo-200/80 bg-indigo-50/45 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-4 w-4 text-indigo-600" />
          <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-900">
            Kuis Mini: {sectionTitle}
          </h4>
        </div>
        {answeredCount > 0 && (
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-bold text-indigo-700 shadow-xs">
              Skor: {correctCount}/{questions.length}
            </span>
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-indigo-700"
            >
              <RotateCcw className="h-3 w-3" />
              Ulang
            </button>
          </div>
        )}
      </div>

      <div className="mt-4 space-y-4">
        {questions.map((q, qIdx) => {
          const picked = answers[q.id];
          const isAnswered = picked !== undefined;
          const isCorrect = picked === q.correctIndex;

          return (
            <div
              key={q.id}
              className="rounded-xl border border-slate-200 bg-white p-4"
            >
              <p className="text-xs font-bold leading-relaxed text-slate-900 sm:text-sm">
                {qIdx + 1}. {q.question}
              </p>

              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, oIdx) => {
                  let btnClass =
                    "border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-400 hover:bg-indigo-50/50";
                  if (isAnswered) {
                    if (oIdx === q.correctIndex) {
                      btnClass =
                        "border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold";
                    } else if (oIdx === picked) {
                      btnClass =
                        "border-rose-400 bg-rose-50 text-rose-900";
                    } else {
                      btnClass = "border-slate-100 bg-slate-50/60 text-slate-400";
                    }
                  }

                  return (
                    <button
                      key={oIdx}
                      type="button"
                      disabled={isAnswered}
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                      }
                      className={`rounded-xl border px-3 py-2 text-left text-xs transition ${btnClass}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  className={`mt-3 flex items-start gap-2 rounded-xl p-3 text-xs ${
                    isCorrect
                      ? "bg-emerald-50 text-emerald-900"
                      : "bg-rose-50 text-rose-900"
                  }`}
                >
                  {isCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  ) : (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                  )}
                  <p className="leading-relaxed">{q.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
