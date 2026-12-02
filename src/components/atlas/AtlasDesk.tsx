"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { TOPICS } from "@/data";
import { useProgress } from "@/context/ProgressContext";
import { AtlasObjectSvg } from "./illustrations/AtlasObjectSvg";
import { HotspotLabel } from "./HotspotLabel";

export function AtlasDesk() {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const { showLabels, isCompleted } = useProgress();

  // Pusatkan posisi scroll horizontal di layar kecil (mobile)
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
      className="relative flex min-h-screen w-full items-center justify-start overflow-x-auto bg-[#3b2618] px-4 py-20 lg:justify-center lg:px-10 lg:py-16"
      style={{
        backgroundImage:
          "repeating-linear-gradient(90deg, rgba(255,255,255,0.02) 0px, rgba(255,255,255,0.02) 2px, transparent 2px, transparent 14px), radial-gradient(circle at 50% 40%, #5c3d28 0%, #2c1a0e 100%)",
      }}
    >
      {/* Kanvas dengan rasio aspek terkunci agar koordinat hotspot presisi */}
      <div className="relative aspect-[16/10] w-[1040px] shrink-0 lg:w-full lg:max-w-[1220px]">
        {/* Lapisan Kertas Peta Atlas Realistis */}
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
              <path
                d="M 80 0 L 0 0 0 80"
                fill="none"
                stroke="#b08d57"
                strokeOpacity="0.16"
                strokeWidth="1"
              />
            </pattern>
          </defs>

          {/* Kertas Atlas terbentang di tengah meja */}
          <rect
            x="140"
            y="65"
            width="1320"
            height="870"
            rx="14"
            fill="url(#parchment)"
            stroke="#c2a373"
            strokeWidth="4"
          />
          {/* Area Lautan di dalam bingkai atlas */}
          <rect
            x="185"
            y="110"
            width="1230"
            height="780"
            rx="6"
            fill="url(#oceanTint)"
            stroke="#9a7b4f"
            strokeWidth="2"
          />
          <rect x="185" y="110" width="1230" height="780" fill="url(#mapGrid)" />

          {/* Lipatan kertas atlas halus */}
          <line x1="580" y1="65" x2="580" y2="935" stroke="rgba(120,85,40,0.12)" strokeWidth="3" />
          <line x1="1020" y1="65" x2="1020" y2="935" stroke="rgba(120,85,40,0.12)" strokeWidth="3" />

          {/* Benua Barat (Revolusi Industri) dengan lekukan pantai organik */}
          <path
            d="M235 280 C285 210, 430 195, 515 245 C585 285, 560 390, 520 455 C480 520, 355 545, 285 495 C225 450, 195 335, 235 280 Z"
            fill="#e8d8b5"
            stroke="#a68a5c"
            strokeWidth="2.5"
          />
          {/* Garis kontur topografi Benua Barat */}
          <path
            d="M285 310 C325 265, 425 260, 470 295 C505 325, 490 405, 450 440 C410 475, 330 475, 295 435 C265 400, 260 340, 285 310 Z"
            fill="none"
            stroke="#b89b6a"
            strokeWidth="1.2"
            strokeDasharray="6 4"
          />

          {/* Benua Timur (Pembangunan Wilayah) */}
          <path
            d="M995 235 C1085 185, 1265 205, 1345 280 C1405 340, 1375 485, 1290 525 C1205 565, 1060 540, 1015 470 C970 400, 935 270, 995 235 Z"
            fill="#e4d6b3"
            stroke="#a68a5c"
            strokeWidth="2.5"
          />
          <path
            d="M1050 285 C1120 250, 1235 265, 1285 315 C1325 355, 1300 445, 1245 475 C1185 505, 1085 485, 1055 435 C1025 385, 1010 305, 1050 285 Z"
            fill="none"
            stroke="#b89b6a"
            strokeWidth="1.2"
            strokeDasharray="6 4"
          />

          {/* Kepulauan Selatan (Ekonomi Hijau) */}
          <path
            d="M735 660 C805 615, 965 620, 1035 675 C1090 720, 1055 820, 975 845 C895 870, 755 855, 715 795 C685 750, 685 690, 735 660 Z"
            fill="#dfdab8"
            stroke="#94a378"
            strokeWidth="2.5"
          />

          {/* Garis rute pelayaran antarkawasan */}
          <path
            d="M490 420 Q780 480 1040 400"
            fill="none"
            stroke="#2563eb"
            strokeOpacity="0.35"
            strokeWidth="2.5"
            strokeDasharray="8 6"
          />
          <path
            d="M790 450 Q860 560 890 670"
            fill="none"
            stroke="#16a34a"
            strokeOpacity="0.4"
            strokeWidth="2.5"
            strokeDasharray="8 6"
          />

          {/* Ornamen Kompas Klasik di pojok kiri atas peta */}
          <g transform="translate(265, 195)" opacity="0.55">
            <circle cx="0" cy="0" r="34" fill="none" stroke="#785a32" strokeWidth="1.5" />
            <polygon points="0,-32 7,-7 0,0 -7,-7" fill="#785a32" />
            <polygon points="0,32 7,7 0,0 -7,7" fill="#b08d57" />
            <polygon points="-32,0 -7,-7 0,0 -7,7" fill="#b08d57" />
            <polygon points="32,0 7,-7 0,0 7,7" fill="#785a32" />
          </g>
        </svg>

        {/* Lapisan Objek Interaktif + Label Panduan */}
        {TOPICS.map((topic) => {
          const completed = isCompleted(topic.slug);
          return (
            <Link
              key={topic.slug}
              href={`/materi/${topic.slug}`}
              aria-label={`Buka materi ${topic.title} melalui ${topic.objectName}`}
              style={{
                left: `${topic.mapPlacement.x}%`,
                top: `${topic.mapPlacement.y}%`,
                width: `${topic.mapPlacement.widthPercent}%`,
              }}
              className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
            >
              <HotspotLabel
                title={topic.title}
                shortHint={topic.shortHint}
                emoji={topic.emoji}
                anchor={topic.mapPlacement.labelAnchor}
                completed={completed}
                visible={showLabels}
              />

              <div className="transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:scale-105 group-focus-visible:ring-4 group-focus-visible:ring-amber-400/80 rounded-2xl">
                <AtlasObjectSvg slug={topic.slug} />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
