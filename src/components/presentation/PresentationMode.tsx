"use client";

import React, { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { TopicNode } from "@/data/types";
import { SubTopicIllustration } from "@/components/material/SubTopicIllustration";

interface PresentationModeProps {
  topic: TopicNode;
  open: boolean;
  onClose: () => void;
}

export function PresentationMode({
  topic,
  open,
  onClose,
}: PresentationModeProps) {
  const [index, setIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const slides = topic.slides;
  const total = slides.length;

  useEffect(() => {
    if (!open) return;
    setIndex(0);
  }, [open, topic.slug]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setIndex((i) => Math.min(total - 1, i + 1));
      if (e.key === "ArrowLeft") setIndex((i) => Math.max(0, i - 1));
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, total, onClose]);

  if (!open) return null;

  const current = slides[index];

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX;
    if (delta < -50 && index < total - 1) setIndex(index + 1);
    if (delta > 50 && index > 0) setIndex(index - 1);
    setTouchStartX(null);
  };

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 z-50 flex flex-col bg-slate-950 text-white"
    >
      {/* Top bar presentasi */}
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <div className="flex items-center gap-2.5">
          <span className="text-xl">{topic.emoji}</span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">
              Mode Presentasi
            </p>
            <h2 className="font-serif text-base font-bold">{topic.title}</h2>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-semibold transition hover:bg-white/20"
        >
          <X className="h-4 w-4" />
          Tutup
        </button>
      </div>

      {/* Konten Slide */}
      <div className="flex flex-1 items-center justify-center overflow-y-auto px-5 py-8">
        {!current ? (
          <div className="max-w-md text-center text-slate-300">
            <p className="text-sm">
              Slide presentasi untuk topik ini belum diisi. Lengkapi data di{" "}
              <code className="text-amber-300">src/data/topics/</code> pada Tahap 3B.
            </p>
          </div>
        ) : (
          <div className="grid w-full max-w-5xl items-center gap-8 lg:grid-cols-2">
            <div>
              <span className="inline-block rounded-full bg-amber-400/20 px-3 py-1 text-xs font-bold text-amber-300">
                {current.badge} • Slide {index + 1} / {total}
              </span>
              <h3 className="mt-4 font-serif text-3xl font-bold leading-tight sm:text-4xl">
                {current.title}
              </h3>

              <ul className="mt-6 space-y-3">
                {current.points.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5 text-sm leading-relaxed text-slate-100"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-400 text-xs font-bold text-slate-950">
                      {idx + 1}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4 text-xs text-emerald-200">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                <p>
                  <strong className="text-emerald-100">Inti Slide:</strong>{" "}
                  {current.takeaway}
                </p>
              </div>
            </div>

            <div className="mx-auto w-full max-w-md">
              <SubTopicIllustration illustrationKey={current.illustrationKey} />
            </div>
          </div>
        )}
      </div>

      {/* Navigasi Slide Bawah */}
      {total > 0 && (
        <div className="flex items-center justify-between border-t border-white/10 px-5 py-4">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            className="flex items-center gap-1.5 rounded-xl border border-white/15 px-4 py-2 text-xs font-semibold transition hover:bg-white/10 disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4" />
            Sebelumnya
          </button>

          <div className="flex items-center gap-1.5">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Ke slide ${idx + 1}`}
                onClick={() => setIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === index ? "w-7 bg-amber-400" : "w-2 bg-white/25"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            disabled={index === total - 1}
            onClick={() => setIndex((i) => Math.min(total - 1, i + 1))}
            className="flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-amber-300 disabled:opacity-35"
          >
            Berikutnya
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
