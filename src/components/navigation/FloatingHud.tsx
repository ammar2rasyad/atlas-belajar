"use client";

import React from "react";
import { Map, Eye, EyeOff, Compass } from "lucide-react";
import { TOPICS } from "@/data";
import { useProgress } from "@/context/ProgressContext";

interface FloatingHudProps {
  onOpenConceptMap: () => void;
}

export function FloatingHud({ onOpenConceptMap }: FloatingHudProps) {
  const { completedSlugs, showLabels, toggleLabels } = useProgress();
  const total = TOPICS.length;
  const done = completedSlugs.length;
  const percent = Math.round((done / total) * 100);

  return (
    <>
      {/* Header Judul & Progres di Kiri Atas */}
      <header className="fixed left-4 top-4 z-30 flex items-center gap-3 rounded-2xl border border-amber-200/30 bg-slate-950/80 px-4 py-2.5 text-white shadow-xl backdrop-blur-md">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300">
          <Compass className="h-5 w-5" />
        </div>
        <div>
          <h1 className="font-serif text-sm font-bold tracking-wide text-amber-100 sm:text-base">
            Atlas Belajar Interaktif
          </h1>
          <div className="mt-0.5 flex items-center gap-2">
            <div className="h-1.5 w-24 overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-emerald-400 transition-all duration-500"
                style={{ width: `${percent}%` }}
              />
            </div>
            <span className="text-[11px] font-medium text-slate-300">
              {done}/{total} selesai
            </span>
          </div>
        </div>
      </header>

      {/* Tombol Aksi di Kanan Atas */}
      <div className="fixed right-4 top-4 z-30 flex items-center gap-2">
        <button
          type="button"
          onClick={toggleLabels}
          className="flex items-center gap-2 rounded-xl border border-white/15 bg-slate-950/80 px-3.5 py-2.5 text-xs font-semibold text-slate-100 shadow-lg backdrop-blur-md transition hover:bg-slate-900"
          title={showLabels ? "Sembunyikan label panduan" : "Tampilkan label panduan"}
        >
          {showLabels ? (
            <>
              <Eye className="h-4 w-4 text-amber-300" />
              <span className="hidden sm:inline">Label Aktif</span>
            </>
          ) : (
            <>
              <EyeOff className="h-4 w-4 text-slate-400" />
              <span className="hidden sm:inline">Mode Jelajah</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onOpenConceptMap}
          className="flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-lg shadow-amber-500/25 transition hover:bg-amber-400"
        >
          <span>Peta Konsep</span>
        </button>
      </div>

      {/* Petunjuk singkat di bagian bawah */}
      <div className="pointer-events-none fixed bottom-4 left-1/2 z-20 -translate-x-1/2 rounded-full border border-white/15 bg-slate-950/75 px-4 py-1.5 text-center text-xs text-slate-200 backdrop-blur-md">
        Klik objek di atas peta atau meja untuk membuka materi lengkap
      </div>
    </>
  );
}
