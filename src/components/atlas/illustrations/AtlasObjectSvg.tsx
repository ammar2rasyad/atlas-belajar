"use client";

import React from "react";

interface AtlasObjectSvgProps {
  slug: string;
}

export function AtlasObjectSvg({ slug }: AtlasObjectSvgProps) {
  switch (slug) {
    case "globalisasi":
      return (
        <svg viewBox="0 0 220 180" className="w-full h-auto drop-shadow-[0_10px_14px_rgba(30,20,10,0.35)]">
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
          {/* Bayangan di atas kertas peta */}
          <ellipse cx="110" cy="158" rx="68" ry="14" fill="rgba(41,30,18,0.22)" />
          {/* Lingkaran kuningan kompas luar */}
          <circle cx="110" cy="88" r="68" fill="none" stroke="url(#brassRing)" strokeWidth="6" />
          <circle cx="110" cy="88" r="61" fill="url(#globeWater)" />
          {/* Garis lintang & bujur melengkung */}
          <path d="M50 88 Q110 105 170 88" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
          <path d="M62 56 Q110 70 158 56" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
          <path d="M62 120 Q110 134 158 120" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
          <path d="M110 27 Q85 88 110 149" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" />
          <path d="M110 27 Q138 88 110 149" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" />
          {/* Benua organik */}
          <path
            d="M72 56 C82 44, 102 42, 110 54 C118 62, 108 75, 118 84 C124 92, 110 112, 98 108 C88 102, 86 86, 76 78 C66 72, 66 64, 72 56 Z"
            fill="#4ade80"
            stroke="#166534"
            strokeWidth="1"
          />
          <path
            d="M126 52 C140 48, 156 58, 158 72 C160 84, 146 94, 138 90 C128 84, 122 66, 126 52 Z"
            fill="#86efac"
            stroke="#166534"
            strokeWidth="1"
          />
          <path
            d="M132 106 C144 102, 156 112, 150 124 C144 134, 128 130, 126 118 C125 112, 128 108, 132 106 Z"
            fill="#4ade80"
            stroke="#166534"
            strokeWidth="1"
          />
          {/* Jalur penerbangan & koneksi global melengkung */}
          <path d="M84 68 Q115 34 146 66" fill="none" stroke="#fef08a" strokeWidth="2.2" strokeDasharray="4 3" />
          <path d="M102 98 Q126 84 142 114" fill="none" stroke="#fde047" strokeWidth="2" strokeDasharray="4 3" />
          <circle cx="84" cy="68" r="3.5" fill="#fef08a" />
          <circle cx="146" cy="66" r="3.5" fill="#fef08a" />
          <circle cx="142" cy="114" r="3.5" fill="#fef08a" />
          {/* Kilau kaca lensa */}
          <ellipse cx="90" cy="56" rx="22" ry="11" transform="rotate(-24 90 56)" fill="rgba(255,255,255,0.22)" />
        </svg>
      );

    case "revolusi-industri":
      return (
        <svg viewBox="0 0 220 180" className="w-full h-auto drop-shadow-[0_10px_12px_rgba(30,20,10,0.32)]">
          <defs>
            <linearGradient id="brickWall" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#92400e" />
            </linearGradient>
            <linearGradient id="metalRoof" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#64748b" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
          </defs>
          {/* Dataran pulau industri */}
          <path
            d="M24 144 C40 124, 175 122, 196 142 C208 154, 172 168, 110 168 C48 168, 14 156, 24 144 Z"
            fill="#d6c5a3"
            stroke="#9a8460"
            strokeWidth="2"
          />
          {/* Asap organik */}
          <path
            d="M150 48 C152 34, 168 30, 174 38 C184 34, 196 42, 192 52 C188 60, 172 58, 166 54 C158 56, 148 54, 150 48 Z"
            fill="rgba(226,232,240,0.85)"
          />
          <path
            d="M126 58 C128 48, 140 46, 146 52 C152 50, 158 56, 154 62 C148 66, 128 66, 126 58 Z"
            fill="rgba(241,245,249,0.75)"
          />
          {/* Cerobong asap */}
          <polygon points="140,56 154,56 158,128 136,128" fill="#78350f" />
          <rect x="138" y="64" width="18" height="5" fill="#f59e0b" />
          <polygon points="116,68 128,68 131,128 113,128" fill="#92400e" />
          {/* Gedung pabrik atap gergaji (sawtooth roof) */}
          <path d="M44 102 L68 84 L68 102 L92 84 L92 102 L116 84 L116 144 L44 144 Z" fill="url(#brickWall)" stroke="#78350f" strokeWidth="1.5" />
          <path d="M44 102 L68 84 L92 84 L116 84" fill="none" stroke="url(#metalRoof)" strokeWidth="4" />
          {/* Gedung kontrol samping */}
          <rect x="116" y="106" width="54" height="38" rx="3" fill="#b45309" stroke="#78350f" strokeWidth="1.5" />
          {/* Jendela kaca menyala */}
          <rect x="54" y="114" width="12" height="16" rx="2" fill="#fef08a" />
          <rect x="74" y="114" width="12" height="16" rx="2" fill="#fef08a" />
          <rect x="94" y="114" width="12" height="16" rx="2" fill="#fde047" />
          <rect x="128" y="116" width="14" height="12" rx="2" fill="#bae6fd" />
          <rect x="148" y="116" width="14" height="12" rx="2" fill="#bae6fd" />
          {/* Roda gigi (gear) simbol mekanisasi */}
          <circle cx="176" cy="136" r="14" fill="#475569" stroke="#cbd5e1" strokeWidth="2.5" strokeDasharray="4 3" />
          <circle cx="176" cy="136" r="5" fill="#f8fafc" />
        </svg>
      );

    case "pembangunan-wilayah":
      return (
        <svg viewBox="0 0 220 180" className="w-full h-auto drop-shadow-[0_10px_12px_rgba(30,20,10,0.3)]">
          <defs>
            <linearGradient id="islandGrass" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#86efac" />
              <stop offset="100%" stopColor="#16a34a" />
            </linearGradient>
          </defs>
          {/* Pulau organik dengan lekukan teluk */}
          <path
            d="M22 134 C28 106, 82 96, 134 102 C178 108, 204 126, 196 146 C188 164, 134 166, 88 162 C44 158, 16 152, 22 134 Z"
            fill="url(#islandGrass)"
            stroke="#15803d"
            strokeWidth="2"
          />
          {/* Jalan raya melengkung menghubungkan kota dan pemukiman */}
          <path
            d="M44 146 Q106 130 176 142"
            fill="none"
            stroke="#475569"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M44 146 Q106 130 176 142"
            fill="none"
            stroke="#f8fafc"
            strokeWidth="1.2"
            strokeDasharray="5 5"
          />
          {/* Gedung perkotaan modern */}
          <rect x="118" y="64" width="26" height="62" rx="3" fill="#0ea5e9" stroke="#0369a1" strokeWidth="1.5" />
          <rect x="124" y="72" width="5" height="6" fill="#e0f2fe" />
          <rect x="133" y="72" width="5" height="6" fill="#e0f2fe" />
          <rect x="124" y="84" width="5" height="6" fill="#e0f2fe" />
          <rect x="133" y="84" width="5" height="6" fill="#e0f2fe" />
          <rect x="124" y="96" width="5" height="6" fill="#e0f2fe" />
          <rect x="133" y="96" width="5" height="6" fill="#e0f2fe" />
          <rect x="148" y="80" width="22" height="46" rx="3" fill="#38bdf8" stroke="#0284c7" strokeWidth="1.5" />
          {/* Rumah-rumah pemukiman */}
          <polygon points="50,104 68,88 86,104" fill="#ef4444" />
          <rect x="54" y="104" width="28" height="24" rx="2" fill="#fef3c7" stroke="#d97706" strokeWidth="1.2" />
          <rect x="64" y="114" width="8" height="14" fill="#92400e" />
          <polygon points="84,112 98,98 112,112" fill="#f97316" />
          <rect x="88" y="112" width="20" height="18" rx="2" fill="#fffbeb" stroke="#d97706" strokeWidth="1.2" />
          {/* Pepohonan ruang terbuka hijau */}
          <circle cx="42" cy="118" r="10" fill="#15803d" />
          <circle cx="176" cy="116" r="11" fill="#15803d" />
          <circle cx="184" cy="122" r="8" fill="#22c55e" />
        </svg>
      );

    case "masyarakat-5-0":
      return (
        <svg viewBox="0 0 180 210" className="w-full h-auto drop-shadow-[0_14px_18px_rgba(15,10,5,0.45)]">
          <defs>
            <linearGradient id="phoneBody" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <linearGradient id="phoneScreen" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6d28d9" />
              <stop offset="50%" stopColor="#4f46e5" />
              <stop offset="100%" stopColor="#0ea5e9" />
            </linearGradient>
          </defs>
          {/* Bodi Smartphone sedikit miring realistis */}
          <g transform="rotate(-8 90 105)">
            <rect x="38" y="16" width="104" height="178" rx="18" fill="url(#phoneBody)" stroke="#64748b" strokeWidth="2.5" />
            <rect x="45" y="24" width="90" height="162" rx="12" fill="url(#phoneScreen)" />
            {/* Dynamic Island */}
            <rect x="74" y="30" width="32" height="7" rx="3.5" fill="#0f172a" />
            {/* UI AI & Smart Society di layar */}
            <circle cx="90" cy="84" r="24" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
            <circle cx="90" cy="84" r="12" fill="#e0f2fe" />
            <path d="M62 126 H118" stroke="rgba(255,255,255,0.5)" strokeWidth="4" strokeLinecap="round" />
            <path d="M72 140 H108" stroke="rgba(255,255,255,0.35)" strokeWidth="4" strokeLinecap="round" />
            {/* Kartu widget kecil */}
            <rect x="54" y="152" width="32" height="22" rx="5" fill="rgba(255,255,255,0.22)" />
            <rect x="94" y="152" width="32" height="22" rx="5" fill="rgba(255,255,255,0.22)" />
          </g>
        </svg>
      );

    case "ekonomi-hijau":
      return (
        <svg viewBox="0 0 220 180" className="w-full h-auto drop-shadow-[0_10px_12px_rgba(30,20,10,0.3)]">
          <defs>
            <linearGradient id="ecoHill" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4ade80" />
              <stop offset="100%" stopColor="#15803d" />
            </linearGradient>
          </defs>
          {/* Bukit hijau organik */}
          <path
            d="M24 146 C44 114, 102 104, 154 116 C188 124, 204 140, 194 154 C180 166, 48 168, 24 146 Z"
            fill="url(#ecoHill)"
            stroke="#166534"
            strokeWidth="2"
          />
          {/* Panel surya miring */}
          <polygon points="122,138 166,130 176,148 130,154" fill="#1e3a8a" stroke="#93c5fd" strokeWidth="1.5" />
          <line x1="144" y1="134" x2="152" y2="151" stroke="#60a5fa" strokeWidth="1" />
          <line x1="126" y1="146" x2="171" y2="139" stroke="#60a5fa" strokeWidth="1" />
          {/* Turbin angin utama */}
          <line x1="82" y1="134" x2="82" y2="62" stroke="#f8fafc" strokeWidth="5" strokeLinecap="round" />
          <g transform="translate(82, 62)">
            <path d="M0 0 C-6 -14, -4 -34, 0 -42 C4 -34, 6 -14, 0 0 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            <path d="M0 0 C14 6, 32 14, 38 22 C28 20, 12 10, 0 0 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            <path d="M0 0 C-14 8, -30 18, -36 26 C-26 22, -12 12, 0 0 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            <circle cx="0" cy="0" r="4.5" fill="#16a34a" />
          </g>
          {/* Turbin angin sekunder */}
          <line x1="126" y1="126" x2="126" y2="82" stroke="#f1f5f9" strokeWidth="3.5" strokeLinecap="round" />
          <g transform="translate(126, 82) scale(0.68)">
            <path d="M0 0 C-6 -14, -4 -34, 0 -42 C4 -34, 6 -14, 0 0 Z" fill="#f8fafc" />
            <path d="M0 0 C14 6, 32 14, 38 22 C28 20, 12 10, 0 0 Z" fill="#f8fafc" />
            <path d="M0 0 C-14 8, -30 18, -36 26 C-26 22, -12 12, 0 0 Z" fill="#f8fafc" />
            <circle cx="0" cy="0" r="4.5" fill="#16a34a" />
          </g>
        </svg>
      );

    case "kerja-sama-internasional":
    default:
      return (
        <svg viewBox="0 0 210 180" className="w-full h-auto drop-shadow-[0_12px_16px_rgba(15,10,5,0.42)]">
          <defs>
            <linearGradient id="leatherFolder" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#9f1239" />
              <stop offset="100%" stopColor="#4c0519" />
            </linearGradient>
          </defs>
          {/* Map dokumen diplomasi */}
          <g transform="rotate(7 105 95)">
            <rect x="28" y="34" width="146" height="114" rx="10" fill="url(#leatherFolder)" stroke="#fda4af" strokeWidth="1.5" />
            {/* Kertas perjanjian sedikit keluar */}
            <rect x="40" y="22" width="122" height="22" rx="3" fill="#fffbeb" stroke="#e2e8f0" strokeWidth="1" />
            {/* Stempel emas diplomasi */}
            <circle cx="101" cy="90" r="24" fill="none" stroke="#fde047" strokeWidth="2.5" strokeDasharray="4 2" />
            <circle cx="101" cy="90" r="16" fill="rgba(253,224,71,0.18)" />
            <path d="M90 90 L98 98 L113 82" fill="none" stroke="#fef08a" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            {/* Pita penanda */}
            <rect x="148" y="34" width="10" height="114" fill="#fbbf24" opacity="0.85" />
          </g>
        </svg>
      );
  }
}
