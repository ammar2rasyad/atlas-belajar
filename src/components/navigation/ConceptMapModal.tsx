"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { X, CheckCircle2, ArrowRight, RotateCcw } from "lucide-react";
import { TOPICS } from "@/data";
import { SubjectId, TopicNode } from "@/data/types";
import { useProgress } from "@/context/ProgressContext";

interface ConceptMapModalProps {
  open: boolean;
  onClose: () => void;
}

export function ConceptMapModal({ open, onClose }: ConceptMapModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const { isCompleted, completedSlugs, resetProgress } = useProgress();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  const renderSubjectGroup = (
    subject: SubjectId,
    title: string,
    subtitle: string,
    accent: string
  ) => {
    const list = TOPICS.filter((t) => t.subject === subject).sort(
      (a, b) => a.order - b.order
    );

    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-4">
        <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2.5">
          <div>
            <h3 className={`text-sm font-extrabold ${accent}`}>{title}</h3>
            <p className="text-[11px] text-slate-500">{subtitle}</p>
          </div>
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-600">
            {list.length} Topik
          </span>
        </div>

        <div className="space-y-2.5">
          {list.map((topic: TopicNode) => {
            const completed = isCompleted(topic.slug);
            return (
              <Link
                key={topic.slug}
                href={`/materi/${topic.slug}`}
                onClick={onClose}
                className={`group flex items-center justify-between gap-3 rounded-xl border p-3 transition ${
                  completed
                    ? "border-emerald-200 bg-emerald-50/70"
                    : "border-slate-200 bg-slate-50/60 hover:border-amber-400 hover:bg-white"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-lg">{topic.emoji}</span>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-slate-900">
                        {topic.order}. {topic.title}
                      </span>
                      {completed && (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500">{topic.shortHint}</p>
                  </div>
                </div>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-amber-600" />
              </Link>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <dialog
      ref={dialogRef}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="m-auto w-[94vw] max-w-4xl rounded-3xl border border-amber-200 bg-[#fbf8f2] p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/65 backdrop:backdrop-blur-sm"
    >
      <div className="flex items-center justify-between border-b border-amber-200/70 bg-white px-6 py-4">
        <div>
          <h2 className="font-serif text-xl font-bold text-slate-900">
            Peta Konsep 2 Mata Pelajaran
          </h2>
          <p className="text-xs text-slate-600">
            Progres belajar: {completedSlugs.length}/{TOPICS.length} topik selesai
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="grid max-h-[70vh] gap-4 overflow-y-auto p-6 md:grid-cols-2">
        {renderSubjectGroup(
          "sosiologi",
          "📘 SOSIOLOGI (Globalisasi)",
          "Perubahan Sosial, Globalisasi, Digital & Komunitas",
          "text-blue-700"
        )}
        {renderSubjectGroup(
          "geografi",
          "🌏 GEOGRAFI (Industri 4.0 & 5.0)",
          "Wilayah, Revolusi Industri, Society 5.0 & Kerja Sama",
          "text-emerald-700"
        )}
      </div>

      <div className="flex items-center justify-between border-t border-amber-200/70 bg-white/80 px-6 py-3">
        <button
          type="button"
          onClick={resetProgress}
          className="flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-rose-600"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Progres
        </button>
        <button
          type="button"
          onClick={onClose}
          className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
        >
          Kembali ke Peta Atlas
        </button>
      </div>
    </dialog>
  );
}
