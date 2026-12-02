"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { TOPICS } from "@/data";
import { SubjectId } from "@/data/types";
import { useProgress } from "@/context/ProgressContext";
import { AtlasObjectSvg } from "./illustrations/AtlasObjectSvg";
import { HotspotLabel } from "./HotspotLabel";

interface AtlasDeskProps {
  activeSubject: "all" | SubjectId;
}

export function AtlasDesk({ activeSubject }: AtlasDeskProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const { showLabels, isCompleted } = useProgress();

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    if (el.scrollWidth > el.clientWidth) {
      el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
    }
  }, []);

  return (
    <div
      ref={scrollRef}
      className="relative flex min-h-screen w-full items-center justify-start overflow-x-auto bg-[#3b2618] px-4 py-24 lg:justify-center lg:px-10 lg:py-16"
      style={{
        backgroundImage:
          "repeating-linear-gradient(90deg, rgba(255,255,255,0.02) 0px, rgba(255,255,255,0.02) 2px, transparent 2px, transparent 14px), radial-gradient(circle at 50% 40%, #5c3d28 0%, #2c1a0e 100%)",
      }}
    >
      <div className="relative aspect-[16/10] w-[1120px] shrink-0 lg:w-full lg:max-w-[1260px]">
        {/* Kertas Peta Atlas */}
        <svg
          viewBox="0 0 1600 1000"
          className="h-full w-full drop-shadow-[0_24px_38px_rgba(0,0,0,0.55)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="parchment" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fbf5e6" />
              <stop offset="50%" stopColor="#f2e4c9" />
              <stop offset="100%" stopColor="#e5d0ab" />
            </linearGradient>
            <linearGradient id="oceanTint" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#dbeafe" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#bfdbfe" stopOpacity="0.45" />
            </linearGradient>
            <pattern id="mapGrid" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#b08d57" strokeOpacity="0.16" strokeWidth="1" />
            </pattern>
          </defs>

          <rect x="130" y="55" width="1340" height="890" rx="14" fill="url(#parchment)" stroke="#c2a373" strokeWidth="4" />
          <rect x="175" y="100" width="1250" height="800" rx="6" fill="url(#oceanTint)" stroke="#9a7b4f" strokeWidth="2" />
          <rect x="175" y="100" width="1250" height="800" fill="url(#mapGrid)" />

          {/* Garis lipatan & pembagi zona Sosiologi (Kiri-Atas) & Geografi (Kanan-Bawah) */}
          <line x1="800" y1="55" x2="800" y2="945" stroke="rgba(120,85,40,0.16)" strokeWidth="3" />

          {/* Benua Barat */}
          <path d="M225 270 C285 200, 440 185, 535 235 C605 275, 580 390, 530 465 C480 535, 345 555, 275 495 C215 445, 185 325, 225 270 Z" fill="#e8d8b5" stroke="#a68a5c" strokeWidth="2.5" />
          {/* Benua Timur */}
          <path d="M985 225 C1085 175, 1275 195, 1355 270 C1415 335, 1385 485, 1295 530 C1205 570, 1055 545, 1005 470 C960 395, 925 260, 985 225 Z" fill="#e4d6b3" stroke="#a68a5c" strokeWidth="2.5" />
          {/* Kepulauan Selatan */}
          <path d="M560 660 C660 605, 965 615, 1065 675 C1120 720, 1085 830, 985 855 C875 880, 625 865, 555 795 C515 750, 515 690, 560 660 Z" fill="#dfdab8" stroke="#94a378" strokeWidth="2.5" />
        </svg>

        {/* Objek Interaktif */}
        {TOPICS.map((topic) => {
          const completed = isCompleted(topic.slug);
          const isMatched =
            activeSubject === "all" || topic.subject === activeSubject;

          return (
            <Link
              key={topic.slug}
              href={`/materi/${topic.slug}`}
              aria-label={`Buka materi ${topic.title} (${topic.subject})`}
              style={{
                left: `${topic.mapPlacement.x}%`,
                top: `${topic.mapPlacement.y}%`,
                width: `${topic.mapPlacement.widthPercent}%`,
              }}
              className={`group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 focus:outline-none ${
                isMatched ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-20 grayscale"
              }`}
            >
              <HotspotLabel
                title={topic.title}
                shortHint={`${topic.subject === "sosiologi" ? "Sosiologi" : "Geografi"} • ${topic.shortHint}`}
                emoji={topic.emoji}
                anchor={topic.mapPlacement.labelAnchor}
                completed={completed}
                visible={showLabels && isMatched}
              />

              <div className="rounded-2xl transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:scale-105 group-focus-visible:ring-4 group-focus-visible:ring-amber-400/80">
                <AtlasObjectSvg slug={topic.slug} />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
