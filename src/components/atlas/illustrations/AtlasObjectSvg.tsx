"use client";

import React from "react";

interface AtlasObjectSvgProps {
  slug: string;
}

export function AtlasObjectSvg({ slug }: AtlasObjectSvgProps) {
  switch (slug) {
    case "perubahan-sosial":
      return (
        <svg viewBox="0 0 210 180" className="h-auto w-full drop-shadow-[0_10px_14px_rgba(30,20,10,0.35)]">
          <circle cx="105" cy="92" r="64" fill="#eff6ff" stroke="#2563eb" strokeWidth="5" />
          <path d="M105 40 A52 52 0 1 1 56 112" fill="none" stroke="#3b82f6" strokeWidth="6" strokeLinecap="round" strokeDasharray="12 8" />
          <polygon points="56,112 44,102 64,98" fill="#3b82f6" />
          <rect x="80" y="64" width="50" height="56" rx="8" fill="#1e3a8a" />
          <rect x="88" y="72" width="34" height="32" rx="4" fill="#bae6fd" />
          <rect x="96" y="80" width="18" height="16" fill="#0f172a" />
          <circle cx="105" cy="112" r="3" fill="#93c5fd" />
        </svg>
      );

    case "globalisasi":
      return (
        <svg viewBox="0 0 220 180" className="h-auto w-full drop-shadow-[0_10px_14px_rgba(30,20,10,0.35)]">
          <defs>
            <radialGradient id="globeWater" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="55%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#1e3a8a" />
            </radialGradient>
            <linearGradient id="brassRing" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="50%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#92400e" />
            </linearGradient>
          </defs>
          <ellipse cx="110" cy="158" rx="68" ry="14" fill="rgba(41,30,18,0.22)" />
          <circle cx="110" cy="88" r="68" fill="none" stroke="url(#brassRing)" strokeWidth="6" />
          <circle cx="110" cy="88" r="61" fill="url(#globeWater)" />
          <path d="M50 88 Q110 105 170 88" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
          <path d="M110 27 Q85 88 110 149" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" />
          <path d="M72 56 C82 44, 102 42, 110 54 C118 62, 108 75, 118 84 C124 92, 110 112, 98 108 C88 102, 86 86, 76 78 C66 72, 66 64, 72 56 Z" fill="#4ade80" stroke="#166534" strokeWidth="1" />
          <path d="M126 52 C140 48, 156 58, 158 72 C160 84, 146 94, 138 90 C128 84, 122 66, 126 52 Z" fill="#86efac" stroke="#166534" strokeWidth="1" />
          <path d="M84 68 Q115 34 146 66" fill="none" stroke="#fef08a" strokeWidth="2.2" strokeDasharray="4 3" />
          <circle cx="84" cy="68" r="3.5" fill="#fef08a" />
          <circle cx="146" cy="66" r="3.5" fill="#fef08a" />
        </svg>
      );

    case "masyarakat-digital":
      return (
        <svg viewBox="0 0 210 180" className="h-auto w-full drop-shadow-[0_12px_16px_rgba(15,10,5,0.4)]">
          <rect x="28" y="28" width="154" height="104" rx="12" fill="#0f172a" stroke="#64748b" strokeWidth="2.5" />
          <rect x="38" y="38" width="134" height="84" rx="6" fill="#4f46e5" />
          <circle cx="76" cy="76" r="18" fill="#c7d2fe" />
          <rect x="104" y="62" width="54" height="10" rx="4" fill="#e0e7ff" />
          <rect x="104" y="80" width="40" height="8" rx="4" fill="#a5b4fc" />
          <path d="M16 136 H194 L182 152 H28 Z" fill="#334155" />
        </svg>
      );

    case "masalah-globalisasi-digital":
      return (
        <svg viewBox="0 0 210 180" className="h-auto w-full drop-shadow-[0_10px_14px_rgba(30,20,10,0.35)]">
          <path d="M105 24 L174 52 V102 C174 136 142 158 105 168 C68 158 36 136 36 102 V52 Z" fill="#fff1f2" stroke="#e11d48" strokeWidth="5" />
          <path d="M105 56 V104" stroke="#e11d48" strokeWidth="10" strokeLinecap="round" />
          <circle cx="105" cy="126" r="7" fill="#e11d48" />
        </svg>
      );

    case "pemberdayaan-komunitas":
      return (
        <svg viewBox="0 0 210 180" className="h-auto w-full drop-shadow-[0_10px_14px_rgba(30,20,10,0.35)]">
          <path d="M36 140 C48 118 162 118 174 140 C180 152 148 162 105 162 C62 162 30 152 36 140 Z" fill="#d97706" />
          <path d="M74 134 C74 96 136 96 136 134 Z" fill="#b45309" stroke="#fef3c7" strokeWidth="2" />
          <ellipse cx="105" cy="98" rx="22" ry="8" fill="#78350f" />
          <circle cx="62" cy="76" r="14" fill="#16a34a" />
          <circle cx="148" cy="76" r="14" fill="#22c55e" />
          <path d="M62 90 Q105 64 148 90" fill="none" stroke="#15803d" strokeWidth="3" />
        </svg>
      );

    case "pengembangan-wilayah":
      return (
        <svg viewBox="0 0 220 180" className="h-auto w-full drop-shadow-[0_10px_12px_rgba(30,20,10,0.3)]">
          <path d="M22 134 C28 106, 82 96, 134 102 C178 108, 204 126, 196 146 C188 164, 134 166, 88 162 C44 158, 16 152, 22 134 Z" fill="#4ade80" stroke="#15803d" strokeWidth="2" />
          <path d="M44 146 Q106 130 176 142" fill="none" stroke="#475569" strokeWidth="7" strokeLinecap="round" />
          <rect x="118" y="64" width="26" height="62" rx="3" fill="#0ea5e9" stroke="#0369a1" strokeWidth="1.5" />
          <rect x="148" y="80" width="22" height="46" rx="3" fill="#38bdf8" stroke="#0284c7" strokeWidth="1.5" />
          <polygon points="50,104 68,88 86,104" fill="#ef4444" />
          <rect x="54" y="104" width="28" height="24" rx="2" fill="#fef3c7" stroke="#d97706" strokeWidth="1.2" />
          <circle cx="42" cy="118" r="10" fill="#15803d" />
          <circle cx="176" cy="116" r="11" fill="#15803d" />
        </svg>
      );

    case "revolusi-industri":
      return (
        <svg viewBox="0 0 220 180" className="h-auto w-full drop-shadow-[0_10px_12px_rgba(30,20,10,0.32)]">
          <path d="M24 144 C40 124, 175 122, 196 142 C208 154, 172 168, 110 168 C48 168, 14 156, 24 144 Z" fill="#d6c5a3" stroke="#9a8460" strokeWidth="2" />
          <polygon points="140,56 154,56 158,128 136,128" fill="#78350f" />
          <path d="M44 102 L68 84 L68 102 L92 84 L92 102 L116 84 L116 144 L44 144 Z" fill="#d97706" stroke="#78350f" strokeWidth="1.5" />
          <rect x="116" y="106" width="54" height="38" rx="3" fill="#b45309" stroke="#78350f" strokeWidth="1.5" />
          <rect x="54" y="114" width="12" height="16" rx="2" fill="#fef08a" />
          <rect x="74" y="114" width="12" height="16" rx="2" fill="#fef08a" />
          <circle cx="176" cy="136" r="14" fill="#475569" stroke="#cbd5e1" strokeWidth="2.5" strokeDasharray="4 3" />
        </svg>
      );

    case "masyarakat-5-0":
      return (
        <svg viewBox="0 0 180 210" className="h-auto w-full drop-shadow-[0_14px_18px_rgba(15,10,5,0.45)]">
          <g transform="rotate(-8 90 105)">
            <rect x="38" y="16" width="104" height="178" rx="18" fill="#0f172a" stroke="#64748b" strokeWidth="2.5" />
            <rect x="45" y="24" width="90" height="162" rx="12" fill="#4f46e5" />
            <circle cx="90" cy="84" r="24" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
            <circle cx="90" cy="84" r="12" fill="#e0f2fe" />
            <path d="M62 126 H118" stroke="rgba(255,255,255,0.5)" strokeWidth="4" strokeLinecap="round" />
            <rect x="54" y="152" width="32" height="22" rx="5" fill="rgba(255,255,255,0.22)" />
            <rect x="94" y="152" width="32" height="22" rx="5" fill="rgba(255,255,255,0.22)" />
          </g>
        </svg>
      );

    case "kerja-sama-antarnegara":
    default:
      return (
        <svg viewBox="0 0 210 180" className="h-auto w-full drop-shadow-[0_12px_16px_rgba(15,10,5,0.42)]">
          <g transform="rotate(7 105 95)">
            <rect x="28" y="34" width="146" height="114" rx="10" fill="#9f1239" stroke="#fda4af" strokeWidth="1.5" />
            <rect x="40" y="22" width="122" height="22" rx="3" fill="#fffbeb" stroke="#e2e8f0" strokeWidth="1" />
            <circle cx="101" cy="90" r="24" fill="none" stroke="#fde047" strokeWidth="2.5" strokeDasharray="4 2" />
            <path d="M90 90 L98 98 L113 82" fill="none" stroke="#fef08a" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="148" y="34" width="10" height="114" fill="#fbbf24" opacity="0.85" />
          </g>
        </svg>
      );
  }
}
