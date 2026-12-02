"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Map,
  Presentation,
  BookOpen,
  Lightbulb,
  Calculator,
} from "lucide-react";
import { TopicNode } from "@/data/types";
import { useProgress } from "@/context/ProgressContext";
import { DiagramIllustration } from "./DiagramIllustration";
import { SubMiniQuiz } from "./SubMiniQuiz";
import { SimulationRunner } from "./SimulationRunner";
import { PresentationMode } from "@/components/presentation/PresentationMode";
import { ConceptMapModal } from "@/components/navigation/ConceptMapModal";

interface MaterialClientViewProps {
  topic: TopicNode;
}

export function MaterialClientView({ topic }: MaterialClientViewProps) {
  const { isCompleted, toggleCompleted } = useProgress();
  const [isPresentationOpen, setIsPresentationOpen] = useState(false);
  const [isConceptMapOpen, setIsConceptMapOpen] = useState(false);

  const completed = isCompleted(topic.slug);
  const isGeo = topic.subject === "geografi";

  return (
    <div className="min-h-screen bg-[#fbf8f2] pb-24">
      <nav className="sticky top-0 z-30 border-b border-amber-200/70 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-amber-50 hover:text-slate-950"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Peta Atlas</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsConceptMapOpen(true)}
              className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-amber-400"
            >
              <span className="hidden sm:inline">Peta Konsep</span>
            </button>

            <button
              type="button"
              onClick={() => setIsPresentationOpen(true)}
              className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold text-white transition ${
                isGeo
                  ? "bg-emerald-700 hover:bg-emerald-800"
                  : "bg-blue-700 hover:bg-blue-800"
              }`}
            >
              <Presentation className="h-4 w-4 text-amber-300" />
              <span>Mode Presentasi</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Materi */}
      <header className="mx-auto max-w-5xl px-4 pt-8 sm:px-6">
        <div className="rounded-3xl border border-amber-200/80 bg-white p-6 shadow-sm sm:p-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-3xl">{topic.emoji}</span>
            <span
              className={`rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wider ${
                isGeo
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-blue-100 text-blue-800"
              }`}
            >
              {isGeo ? "Geografi" : "Sosiologi"}
            </span>
            <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${topic.badgeClass}`}>
              {topic.objectName}
            </span>
            <span className="flex items-center gap-1 text-xs font-medium text-slate-500">
              <Clock className="h-3.5 w-3.5" />
              {topic.estimatedMinutes} menit baca
            </span>
          </div>

          <h1 className="mt-4 font-serif text-3xl font-bold text-slate-900 sm:text-4xl">
            {topic.title}
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {topic.summary}
          </p>

          {topic.learningObjectives.length > 0 && (
            <div className="mt-6 rounded-2xl bg-amber-50/70 p-4">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-900">
                <BookOpen className="h-4 w-4" />
                Tujuan Pembelajaran
              </p>
              <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                {topic.learningObjectives.map((obj, idx) => (
                  <li key={idx} className="text-xs leading-relaxed text-slate-700">
                    • {obj}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </header>

      {/* Sub-Materi Lengkap */}
      <main className="mx-auto mt-8 max-w-5xl space-y-10 px-4 sm:px-6">
        {topic.sections.map((section, idx) => (
          <article
            key={section.id}
            className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8"
          >
            <div className="grid items-start gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-7">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
                  Submateri {idx + 1}
                </span>
                <h2 className="font-serif text-2xl font-bold text-slate-900">
                  {section.heading}
                </h2>

                {/* Definisi */}
                <div className="rounded-2xl border-l-4 border-blue-600 bg-blue-50/60 p-4 text-xs leading-relaxed text-slate-800 sm:text-sm">
                  <strong className="text-blue-950">Definisi: </strong>
                  {section.definition}
                </div>

                {/* Narasi Singkat */}
                <div className="space-y-2.5 text-sm leading-relaxed text-slate-600">
                  {section.narrative.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>

                {/* Teori Tokoh */}
                {section.theories && section.theories.length > 0 && (
                  <div className="space-y-2 pt-1">
                    <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-800">
                      <Lightbulb className="h-4 w-4 text-amber-500" />
                      Teori Para Tokoh
                    </p>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {section.theories.map((t, tIdx) => (
                        <div key={tIdx} className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
                          <p className="text-xs font-extrabold text-slate-900">{t.figure}</p>
                          <p className="text-[11px] font-bold text-blue-700">{t.concept}</p>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600">{t.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Klasifikasi */}
                {section.classifications && (
                  <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4">
                    <p className="text-xs font-bold text-slate-900">
                      {section.classifications.title}
                    </p>
                    <ul className="mt-2.5 space-y-2 text-xs text-slate-700">
                      {section.classifications.items.map((item, cIdx) => (
                        <li key={cIdx} className="leading-relaxed">
                          <strong className="text-slate-900">{item.label}:</strong> {item.details}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Rumus */}
                {section.formula && (
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
                    <p className="flex items-center gap-1.5 text-xs font-bold text-emerald-900">
                      <Calculator className="h-4 w-4" />
                      Rumus: {section.formula.name}
                    </p>
                    <p className="mt-2 rounded-xl bg-white px-4 py-2.5 font-mono text-sm font-bold text-emerald-950 shadow-xs">
                      {section.formula.expression}
                    </p>
                    <ul className="mt-2 space-y-1 text-[11px] text-emerald-900">
                      {section.formula.variables.map((v, vIdx) => (
                        <li key={vIdx}>• {v}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Poin Penting */}
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-xs font-bold text-slate-900">Poin Penting untuk Diingat:</p>
                  <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                    {section.keyPoints.map((kp, kIdx) => (
                      <li key={kIdx}>✓ {kp}</li>
                    ))}
                  </ul>
                </div>

                {/* Studi Kasus Riil */}
                <div className="rounded-2xl border-l-4 border-amber-500 bg-amber-50/60 p-4 text-xs">
                  <p className="font-bold text-amber-950">
                    Studi Kasus Riil: {section.caseStudy.title}
                  </p>
                  <p className="mt-1 leading-relaxed text-slate-700">
                    {section.caseStudy.description}
                  </p>
                </div>
              </div>

              {/* Ilustrasi Alur / Model */}
              <div className="lg:sticky lg:top-20 lg:col-span-5">
                <DiagramIllustration
                  illustrationKey={section.illustrationKey}
                  caption={section.illustrationCaption}
                />
              </div>
            </div>

            {/* Kuis Mini per Subbab */}
            <SubMiniQuiz
              questions={section.miniQuiz}
              sectionTitle={section.heading}
            />
          </article>
        ))}

        {/* Simulasi Interaktif */}
        <SimulationRunner
          simulationId={topic.simulationId}
          title={topic.simulationTitle}
          description={topic.simulationDescription}
        />

        {/* Tombol Tandai Selesai */}
        <div className="flex flex-col items-center justify-between gap-4 rounded-3xl border border-amber-200 bg-white p-6 sm:flex-row">
          <div>
            <h3 className="font-serif text-lg font-bold text-slate-900">
              Sudah memahami materi {topic.title}?
            </h3>
            <p className="text-xs text-slate-600">
              Tandai selesai agar progres di Peta Atlas dan Peta Konsep otomatis diperbarui.
            </p>
          </div>
          <button
            type="button"
            onClick={() => toggleCompleted(topic.slug)}
            className={`flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold transition ${
              completed
                ? "bg-emerald-600 text-white hover:bg-emerald-700"
                : "bg-amber-500 text-slate-950 hover:bg-amber-400"
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            {completed ? "Materi Selesai Dipelajari" : "Tandai Selesai"}
          </button>
        </div>
      </main>

      <PresentationMode
        topic={topic}
        open={isPresentationOpen}
        onClose={() => setIsPresentationOpen(false)}
      />

      <ConceptMapModal
        open={isConceptMapOpen}
        onClose={() => setIsConceptMapOpen(false)}
      />
    </div>
  );
}
