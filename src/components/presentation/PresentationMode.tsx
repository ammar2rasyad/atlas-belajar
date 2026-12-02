"use client";

import React, { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight, Sparkles, BookOpen } from "lucide-react";
import { TopicNode } from "@/data/types";
import { DiagramIllustration } from "@/components/material/DiagramIllustration";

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
  const isGeo = topic.subject === "geografi";

  useEffect(() => {
    if (open) setIndex(0);
  }, [open, topic.slug]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setIndex((i) => Math.min(total - 1, i + 1));
      if (e.key === "ArrowLeft") setIndex((i) => Math.max(0, i - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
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
      className={`fixed inset-0 z-50 flex flex-col ${
        isGeo
          ? "bg-gradient-to-br from-[#f6fbf7] via-[#fffdf7] to-[#eef7f0]"
          : "bg-gradient-to-br from-[#f4f8ff] via-[#ffffff] to-[#f7f4ff]"
      } text-slate-900`}
    >
      {/* Header Cerah */}
      <header className="flex items-center justify-between border-b border-slate-200/80 bg-white/85 px-5 py-3.5 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-100 text-xl shadow-xs">
            {topic.emoji}
          </span>
          <div>
            <div className="flex items-center gap-2">
              <span
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                  isGeo
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-blue-100 text-blue-800"
                }`}
              >
                {isGeo ? "Geografi" : "Sosiologi"}
              </span>
              <span className="text-xs font-medium text-slate-500">
                Mode Presentasi • Slide {index + 1} dari {total}
              </span>
            </div>
            <h2 className="font-serif text-base font-bold text-slate-900">
              {topic.title}
            </h2>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-xs transition hover:bg-slate-100"
        >
          <X className="h-4 w-4" />
          Tutup
        </button>
      </header>

      {/* Progress Bar Tipis */}
      <div className="h-1 w-full bg-slate-200/70">
        <div
          className={`h-full transition-all duration-300 ${
            isGeo ? "bg-emerald-500" : "bg-blue-600"
          }`}
          style={{ width: total > 0 ? `${((index + 1) / total) * 100}%` : "0%" }}
        />
      </div>

      {/* Area Slide Utama */}
      <div className="flex flex-1 items-center justify-center overflow-y-auto px-5 py-8 sm:px-10">
        {!current ? (
          <p className="text-sm text-slate-500">Slide presentasi belum tersedia.</p>
        ) : (
          <div className="grid w-full max-w-6xl items-center gap-8 lg:grid-cols-12">
            {/* Kolom Kiri: Poin & Penjelasan Atomik */}
            <div className="lg:col-span-6">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold ${
                  isGeo
                    ? "bg-emerald-100 text-emerald-900"
                    : "bg-blue-100 text-blue-900"
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" />
                {current.badge}
              </span>

              <h3 className="mt-4 font-serif text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
                {current.title}
              </h3>

              {current.subtitle && (
                <p className="mt-2.5 text-sm font-medium leading-relaxed text-slate-600 sm:text-base">
                  {current.subtitle}
                </p>
              )}

              <ul className="mt-6 space-y-3">
                {current.points.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 rounded-2xl border border-slate-200/90 bg-white p-4 text-sm leading-relaxed text-slate-800 shadow-xs"
                  >
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-extrabold text-white ${
                        isGeo ? "bg-emerald-600" : "bg-blue-600"
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {current.highlight && (
                <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950 sm:text-sm">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <p>
                    <strong>Kata Kunci:</strong> {current.highlight}
                  </p>
                </div>
              )}
            </div>

            {/* Kolom Kanan: Ilustrasi Diagram / Model Besar */}
            <div className="lg:col-span-6">
              <DiagramIllustration illustrationKey={current.illustrationKey} />
            </div>
          </div>
        )}
      </div>

      {/* Navigasi Bawah */}
      {total > 0 && (
        <footer className="flex items-center justify-between border-t border-slate-200/80 bg-white/90 px-5 py-3.5 backdrop-blur-md">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            className="flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50 disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4" />
            Sebelumnya
          </button>

          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setIndex(idx)}
                className={`h-2.5 rounded-full transition-all ${
                  idx === index
                    ? isGeo
                      ? "w-8 bg-emerald-600"
                      : "w-8 bg-blue-600"
                    : "w-2.5 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            disabled={index === total - 1}
            onClick={() => setIndex((i) => Math.min(total - 1, i + 1))}
            className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white transition disabled:opacity-35 ${
              isGeo
                ? "bg-emerald-600 hover:bg-emerald-700"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            Berikutnya
            <ChevronRight className="h-4 w-4" />
          </button>
        </footer>
      )}
    </div>
  );
}
