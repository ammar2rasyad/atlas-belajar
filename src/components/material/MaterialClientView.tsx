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
} from "lucide-react";
import { TopicNode } from "@/data/types";
import { useProgress } from "@/context/ProgressContext";
import { SubTopicIllustration } from "./SubTopicIllustration";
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

  return (
    <div className="min-h-screen bg-[#fbf8f2] pb-24">
      {/* Sticky Top Navbar */}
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
              className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-amber-400"
            >
              <span className="hidden sm:inline">Peta Konsep</span>
            </button>

            <button
              type="button"
              onClick={() => setIsPresentationOpen(true)}
              className="flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-slate-800"
            >
              <Presentation className="h-4 w-4 text-amber-400" />
              <span>Mode Presentasi</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Materi */}
      <header className="mx-auto max-w-5xl px-4 pt-10 sm:px-6">
        <div className="rounded-3xl border border-amber-200/80 bg-white p-6 shadow-sm sm:p-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-3xl">{topic.emoji}</span>
            <span
              className={`rounded-full border px-3 py-1 text-xs font-bold ${topic.badgeClass}`}
            >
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
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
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

      {/* Isi Sub-Materi + Ilustrasi */}
      <main className="mx-auto mt-10 max-w-5xl space-y-10 px-4 sm:px-6">
        {topic.sections.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-amber-300 bg-amber-50/50 p-8 text-center text-sm text-slate-600">
            Konten sub-materi lengkap untuk <strong>{topic.title}</strong> akan diisi pada <strong>Tahap 3B</strong>.
          </div>
        ) : (
          topic.sections.map((section, idx) => (
            <article
              key={section.id}
              className="grid items-start gap-8 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-12"
            >
              <div className={`space-y-4 lg:col-span-7 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
                  Bagian {idx + 1}
                </span>
                <h2 className="font-serif text-2xl font-bold text-slate-900">
                  {section.heading}
                </h2>
                <p className="text-sm font-medium text-slate-700">
                  {section.lead}
                </p>

                <div className="space-y-3 text-sm leading-relaxed text-slate-600">
                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>

                {section.keyPoints.length > 0 && (
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-xs font-bold text-slate-900">Poin Penting:</p>
                    <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                      {section.keyPoints.map((kp, kIdx) => (
                        <li key={kIdx}>✓ {kp}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {section.caseStudy && (
                  <div className="rounded-2xl border-l-4 border-amber-500 bg-amber-50/60 p-4 text-xs">
                    <p className="font-bold text-amber-950">
                      Studi Kasus: {section.caseStudy.title}
                    </p>
                    <p className="mt-1 leading-relaxed text-slate-700">
                      {section.caseStudy.description}
                    </p>
                  </div>
                )}
              </div>

              <div className={`lg:col-span-5 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                <SubTopicIllustration
                  illustrationKey={section.illustrationKey}
                  caption={section.illustrationCaption}
                />
              </div>
            </article>
          ))
        )}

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
