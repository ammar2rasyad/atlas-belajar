"use client";

import React from "react";
import Link from "next/link";
import { Map, Eye, EyeOff, Compass, GraduationCap } from "lucide-react";
import { TOPICS } from "@/data";
import { SubjectId } from "@/data/types";
import { useProgress } from "@/context/ProgressContext";


interface FloatingHudProps {
  activeSubject: "all" | SubjectId;
  onChangeSubject: (subject: "all" | SubjectId) => void;
  onOpenConceptMap: () => void;
}

export function FloatingHud({
  activeSubject,
  onChangeSubject,
  onOpenConceptMap,
}: FloatingHudProps) {
  const { completedSlugs, showLabels, toggleLabels } = useProgress();
  const total = TOPICS.length;
  const done = completedSlugs.length;
  const percent = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <>
      <header className="fixed left-4 top-4 z-30 flex items-center gap-3 rounded-2xl border border-amber-200/30 bg-slate-950/85 px-4 py-2.5 text-white shadow-xl backdrop-blur-md">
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

      {/* Filter 2 Mata Pelajaran di Tengah Atas (Desktop) / Bawah Header (Mobile) */}
      <div className="fixed left-1/2 top-20 z-30 flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/15 bg-slate-950/85 p-1 shadow-xl backdrop-blur-md lg:top-4">
        {[
          { id: "all", label: "Semua (9)" },
          { id: "sosiologi", label: "📘 Sosiologi (5)" },
          { id: "geografi", label: "🌏 Geografi (4)" },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChangeSubject(tab.id as "all" | SubjectId)}
            className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
              activeSubject === tab.id
                ? tab.id === "geografi"
                  ? "bg-emerald-500 text-slate-950"
                  : tab.id === "sosiologi"
                  ? "bg-blue-500 text-white"
                  : "bg-amber-400 text-slate-950"
                : "text-slate-300 hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="fixed right-4 top-4 z-30 flex items-center gap-2">
        <button
          type="button"
          onClick={toggleLabels}
          className="flex items-center gap-2 rounded-xl border border-white/15 bg-slate-950/85 px-3.5 py-2.5 text-xs font-semibold text-slate-100 shadow-lg backdrop-blur-md transition hover:bg-slate-900"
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
        <Link
          href="/kuis"
          className="flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-600 px-3.5 py-2.5 text-xs font-bold text-white shadow-lg transition hover:bg-emerald-500"
        >
          <GraduationCap className="h-4 w-4" />
          <span>Kuis</span>
        </Link>

        <button
          type="button"
          onClick={onOpenConceptMap}
          className="flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-lg shadow-amber-500/25 transition hover:bg-amber-400"
        >
          <span>Peta Konsep</span>
        </button>
      </div>
    </>
  );
}
