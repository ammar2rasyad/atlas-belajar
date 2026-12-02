"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { X, CheckCircle2, ArrowRight, RotateCcw } from "lucide-react";
import { TOPICS } from "@/data";
import { TopicNode } from "@/data/types";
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

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const rootTopics = TOPICS.filter((t) => t.parentId === null);
  const getChildren = (parentSlug: string) =>
    TOPICS.filter((t) => t.parentId === parentSlug);

  const renderNodeCard = (topic: TopicNode, depth = 0) => {
    const completed = isCompleted(topic.slug);
    const children = getChildren(topic.slug);

    return (
      <div key={topic.slug} className={depth > 0 ? "ml-4 border-l-2 border-amber-200 pl-4 sm:ml-6 sm:pl-5" : ""}>
        <Link
          href={`/materi/${topic.slug}`}
          onClick={onClose}
          className={`group flex items-center justify-between gap-3 rounded-2xl border p-3.5 transition ${
            completed
              ? "border-emerald-200 bg-emerald-50/70 hover:border-emerald-300"
              : "border-slate-200 bg-white hover:border-amber-400 hover:shadow-md"
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100/80 text-xl">
              {topic.emoji}
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-slate-900">
                  {topic.title}
                </h3>
                {completed && (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                )}
              </div>
              <p className="text-xs text-slate-600">{topic.shortHint}</p>
            </div>
          </div>

          <span className="flex items-center gap-1 text-xs font-semibold text-amber-700 transition-transform group-hover:translate-x-0.5">
            Buka <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>

        {children.length > 0 && (
          <div className="mt-3 space-y-3">
            {children.map((child) => renderNodeCard(child, depth + 1))}
          </div>
        )}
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
      className="m-auto w-[94vw] max-w-2xl rounded-3xl border border-amber-200 bg-[#fbf8f2] p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/65 backdrop:backdrop-blur-sm"
    >
      <div className="flex items-center justify-between border-b border-amber-200/70 bg-white/80 px-6 py-4">
        <div>
          <h2 className="font-serif text-xl font-bold text-slate-900">
            Peta Konsep Materi
          </h2>
          <p className="text-xs text-slate-600">
            Pilih topik langsung berdasarkan hubungan hierarki materi ({completedSlugs.length}/{TOPICS.length} selesai)
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup modal peta konsep"
          className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="max-h-[70vh] space-y-4 overflow-y-auto p-6">
        {rootTopics.map((root) => renderNodeCard(root, 0))}
      </div>

      <div className="flex items-center justify-between border-t border-amber-200/70 bg-white/70 px-6 py-3">
        <button
          type="button"
          onClick={resetProgress}
          className="flex items-center gap-1.5 text-xs font-medium text-slate-500 transition hover:text-rose-600"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Progres
        </button>
        <button
          type="button"
          onClick={onClose}
          className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
        >
          Kembali ke Peta Atlas
        </button>
      </div>
    </dialog>
  );
}
