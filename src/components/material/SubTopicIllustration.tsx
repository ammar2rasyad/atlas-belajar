"use client";

import React from "react";
import { SubIllustrationKey } from "@/data/types";

interface SubTopicIllustrationProps {
  illustrationKey: SubIllustrationKey;
  caption?: string;
}

export function SubTopicIllustration({
  illustrationKey,
  caption,
}: SubTopicIllustrationProps) {
  const renderArt = () => {
    switch (illustrationKey) {
      case "globe-network":
      case "cargo-port":
      case "culture-blend":
        return (
          <svg viewBox="0 0 420 240" className="h-auto w-full">
            <defs>
              <linearGradient id="skyBlue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#dbeafe" />
                <stop offset="100%" stopColor="#eff6ff" />
              </linearGradient>
              <linearGradient id="seaBlue" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#1d4ed8" />
              </linearGradient>
            </defs>
            <rect width="420" height="240" rx="18" fill="url(#skyBlue)" />
            {/* Lautan / Horizon */}
            <path d="M0 165 Q105 150 210 165 T420 160 L420 240 L0 240 Z" fill="url(#seaBlue)" opacity="0.9" />
            {/* Bola dunia & jalur jaringan */}
            <circle cx="210" cy="112" r="64" fill="#2563eb" opacity="0.14" />
            <circle cx="210" cy="112" r="46" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="2" />
            <path d="M166 112 Q210 128 254 112" fill="none" stroke="#bfdbfe" strokeWidth="1.5" />
            <path d="M210 66 Q188 112 210 158" fill="none" stroke="#bfdbfe" strokeWidth="1.5" />
            <path d="M210 66 Q234 112 210 158" fill="none" stroke="#bfdbfe" strokeWidth="1.5" />
            {/* Jalur koneksi antarkota */}
            <path d="M68 158 Q140 50 210 88 T352 148" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="6 4" />
            {/* Siluet gedung kiri & kanan */}
            <rect x="34" y="112" width="26" height="58" rx="3" fill="#1e3a8a" />
            <rect x="64" y="128" width="20" height="42" rx="3" fill="#334155" />
            <rect x="336" y="106" width="24" height="64" rx="3" fill="#1e3a8a" />
            <rect x="364" y="124" width="22" height="46" rx="3" fill="#475569" />
            {/* Kapal kontainer */}
            <path d="M150 184 L250 184 L240 202 L160 202 Z" fill="#0f172a" />
            <rect x="168" y="170" width="22" height="14" rx="2" fill="#ef4444" />
            <rect x="193" y="170" width="22" height="14" rx="2" fill="#f59e0b" />
            <rect x="218" y="170" width="18" height="14" rx="2" fill="#10b981" />
          </svg>
        );

      case "smart-home-ai":
      case "human-robot-collab":
      case "telemedicine-edu":
        return (
          <svg viewBox="0 0 420 240" className="h-auto w-full">
            <defs>
              <linearGradient id="cyberBg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ede9fe" />
                <stop offset="100%" stopColor="#e0f2fe" />
              </linearGradient>
            </defs>
            <rect width="420" height="240" rx="18" fill="url(#cyberBg)" />
            {/* Lantai grid perspektif */}
            <path d="M0 186 L420 186 L420 240 L0 240 Z" fill="#ddd6fe" opacity="0.65" />
            {/* Node AI di tengah */}
            <circle cx="210" cy="96" r="44" fill="#7c3aed" opacity="0.12" />
            <circle cx="210" cy="96" r="28" fill="#6d28d9" />
            <text x="210" y="102" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="bold">
              AI
            </text>
            {/* Garis penghubung ke manusia & perangkat */}
            <path d="M120 142 Q165 110 182 96" fill="none" stroke="#7c3aed" strokeWidth="2.5" strokeDasharray="5 4" />
            <path d="M300 142 Q255 110 238 96" fill="none" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="5 4" />
            {/* Figur manusia di kiri */}
            <circle cx="102" cy="120" r="14" fill="#fbbf24" />
            <path d="M80 186 C80 150, 124 150, 124 186 Z" fill="#4f46e5" />
            {/* Asisten robot / perangkat pintar di kanan */}
            <rect x="294" y="114" width="44" height="36" rx="10" fill="#0f172a" />
            <circle cx="308" cy="132" r="4" fill="#38bdf8" />
            <circle cx="324" cy="132" r="4" fill="#38bdf8" />
            <rect x="302" y="154" width="28" height="32" rx="6" fill="#334155" />
          </svg>
        );

      case "urban-rural-gap":
      case "transit-corridor":
      case "sustainable-city":
        return (
          <svg viewBox="0 0 420 240" className="h-auto w-full">
            <rect width="420" height="240" rx="18" fill="#ecfdf5" />
            {/* Bukit hijau di belakang */}
            <path d="M0 175 Q110 110 220 165 T420 145 L420 240 L0 240 Z" fill="#86efac" />
            <path d="M0 190 Q140 165 280 190 T420 182 L420 240 L0 240 Z" fill="#22c55e" />
            {/* Kawasan perkotaan (kiri) */}
            <rect x="44" y="84" width="34" height="96" rx="4" fill="#0284c7" />
            <rect x="84" y="106" width="28" height="74" rx="4" fill="#0ea5e9" />
            <rect x="52" y="96" width="6" height="8" fill="#e0f2fe" />
            <rect x="64" y="96" width="6" height="8" fill="#e0f2fe" />
            <rect x="52" y="112" width="6" height="8" fill="#e0f2fe" />
            <rect x="64" y="112" width="6" height="8" fill="#e0f2fe" />
            {/* Jalur transportasi penghubung */}
            <path d="M112 178 Q210 156 310 176" fill="none" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
            <path d="M112 178 Q210 156 310 176" fill="none" stroke="#f8fafc" strokeWidth="2" strokeDasharray="8 6" />
            {/* Kawasan pemukiman / desa (kanan) */}
            <polygon points="304,142 326,122 348,142" fill="#ea580c" />
            <rect x="310" y="142" width="32" height="32" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
            <circle cx="372" cy="148" r="16" fill="#15803d" />
            <rect x="369" y="160" width="6" height="16" fill="#78350f" />
          </svg>
        );

      case "steam-engine":
      case "assembly-line":
      case "smart-factory":
        return (
          <svg viewBox="0 0 420 240" className="h-auto w-full">
            <rect width="420" height="240" rx="18" fill="#fffbeb" />
            <rect x="0" y="182" width="420" height="58" fill="#fde68a" opacity="0.55" />
            {/* Gedung pabrik atap gergaji */}
            <path d="M56 118 L96 86 L96 118 L136 86 L136 118 L176 86 L176 184 L56 184 Z" fill="#d97706" stroke="#92400e" strokeWidth="2" />
            {/* Cerobong asap */}
            <rect x="192" y="72" width="22" height="112" fill="#78350f" />
            <circle cx="212" cy="54" r="14" fill="#cbd5e1" opacity="0.85" />
            <circle cx="230" cy="44" r="18" fill="#e2e8f0" opacity="0.75" />
            {/* Sabuk konveyor & otomatisasi */}
            <rect x="234" y="152" width="144" height="14" rx="7" fill="#334155" />
            <rect x="256" y="128" width="24" height="24" rx="4" fill="#f59e0b" />
            <rect x="302" y="128" width="24" height="24" rx="4" fill="#3b82f6" />
            <circle cx="250" cy="159" r="4" fill="#f8fafc" />
            <circle cx="306" cy="159" r="4" fill="#f8fafc" />
            <circle cx="362" cy="159" r="4" fill="#f8fafc" />
          </svg>
        );

      case "wind-solar-farm":
      case "circular-economy":
      case "carbon-forest":
        return (
          <svg viewBox="0 0 420 240" className="h-auto w-full">
            <rect width="420" height="240" rx="18" fill="#f0fdf4" />
            <circle cx="348" cy="54" r="24" fill="#fde047" />
            <path d="M0 176 Q140 132 280 168 T420 156 L420 240 L0 240 Z" fill="#4ade80" />
            {/* Turbin angin */}
            <line x1="120" y1="168" x2="120" y2="78" stroke="#f8fafc" strokeWidth="6" strokeLinecap="round" />
            <g transform="translate(120,78)">
              <path d="M0 0 L-5 -38 L5 -38 Z" fill="#ffffff" stroke="#cbd5e1" />
              <path d="M0 0 L34 16 L28 24 Z" fill="#ffffff" stroke="#cbd5e1" />
              <path d="M0 0 L-34 16 L-28 24 Z" fill="#ffffff" stroke="#cbd5e1" />
              <circle cx="0" cy="0" r="5" fill="#16a34a" />
            </g>
            {/* Panel surya */}
            <polygon points="212,168 296,154 312,188 224,200" fill="#1e3a8a" stroke="#93c5fd" strokeWidth="2" />
            <line x1="254" y1="161" x2="268" y2="194" stroke="#60a5fa" strokeWidth="1.5" />
            <line x1="218" y1="184" x2="304" y2="171" stroke="#60a5fa" strokeWidth="1.5" />
          </svg>
        );

      case "diplomacy-summit":
      case "trade-agreement":
      case "global-aid":
      default:
        return (
          <svg viewBox="0 0 420 240" className="h-auto w-full">
            <rect width="420" height="240" rx="18" fill="#fff1f2" />
            {/* Meja konferensi melengkung */}
            <ellipse cx="210" cy="176" rx="146" ry="38" fill="#be123c" opacity="0.16" />
            <ellipse cx="210" cy="166" rx="134" ry="30" fill="#9f1239" />
            {/* Delegasi kiri & kanan */}
            <circle cx="118" cy="112" r="16" fill="#fb7185" />
            <path d="M94 162 C94 134, 142 134, 142 162 Z" fill="#1e293b" />
            <circle cx="302" cy="112" r="16" fill="#f43f5e" />
            <path d="M278 162 C278 134, 326 134, 326 162 Z" fill="#334155" />
            {/* Dokumen kesepakatan & stempel */}
            <rect x="176" y="88" width="68" height="84" rx="8" fill="#ffffff" stroke="#fda4af" strokeWidth="2" />
            <line x1="190" y1="108" x2="230" y2="108" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
            <line x1="190" y1="122" x2="224" y2="122" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
            <circle cx="210" cy="148" r="12" fill="#fef08a" stroke="#eab308" strokeWidth="2" />
          </svg>
        );
    }
  };

  return (
    <figure className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-3 shadow-sm">
      {renderArt()}
      {caption && (
        <figcaption className="mt-2.5 text-center text-xs font-medium text-slate-500">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
