"use client";

import React from "react";
import { DiagramIllustrationKey } from "@/data/types";

interface DiagramIllustrationProps {
  illustrationKey: DiagramIllustrationKey;
  caption?: string;
  compact?: boolean;
}

export function DiagramIllustration({
  illustrationKey,
  caption,
  compact = false,
}: DiagramIllustrationProps) {
  const renderSvg = () => {
    switch (illustrationKey) {
      case "sos-pola-perubahan":
        return (
          <svg viewBox="0 0 460 250" className="h-auto w-full">
            <rect width="460" height="250" rx="18" fill="#eff6ff" />
            {/* 1. Linier */}
            <rect x="16" y="18" width="134" height="214" rx="14" fill="#ffffff" stroke="#bfdbfe" strokeWidth="1.5" />
            <text x="83" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e3a8a">Pola Linier</text>
            <path d="M36 188 L128 74" stroke="#2563eb" strokeWidth="3.5" strokeLinecap="round" />
            <polygon points="128,74 115,79 124,88" fill="#2563eb" />
            <circle cx="48" cy="173" r="5" fill="#93c5fd" />
            <circle cx="83" cy="130" r="6" fill="#3b82f6" />
            <circle cx="116" cy="89" r="7" fill="#1d4ed8" />
            <text x="83" y="214" textAnchor="middle" fontSize="10" fill="#475569">Tradisional → Modern</text>

            {/* 2. Multilinier */}
            <rect x="163" y="18" width="134" height="214" rx="14" fill="#ffffff" stroke="#bfdbfe" strokeWidth="1.5" />
            <text x="230" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e3a8a">Multilinier</text>
            <path d="M188 188 Q220 140 274 166" fill="none" stroke="#60a5fa" strokeWidth="2.5" />
            <path d="M188 188 Q216 125 276 118" fill="none" stroke="#2563eb" strokeWidth="3" />
            <path d="M188 188 Q212 105 270 72" fill="none" stroke="#1d4ed8" strokeWidth="3" />
            <circle cx="188" cy="188" r="6" fill="#0f172a" />
            <circle cx="270" cy="72" r="5" fill="#1d4ed8" />
            <circle cx="276" cy="118" r="5" fill="#2563eb" />
            <circle cx="274" cy="166" r="5" fill="#60a5fa" />
            <text x="230" y="214" textAnchor="middle" fontSize="10" fill="#475569">Banyak Jalur & Tahap</text>

            {/* 3. Siklus */}
            <rect x="310" y="18" width="134" height="214" rx="14" fill="#ffffff" stroke="#bfdbfe" strokeWidth="1.5" />
            <text x="377" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e3a8a">Pola Siklus</text>
            <circle cx="377" cy="128" r="42" fill="none" stroke="#2563eb" strokeWidth="3" strokeDasharray="18 8" />
            <circle cx="377" cy="86" r="7" fill="#16a34a" />
            <circle cx="414" cy="148" r="7" fill="#f59e0b" />
            <circle cx="340" cy="148" r="7" fill="#e11d48" />
            <text x="377" y="72" textAnchor="middle" fontSize="9" fontWeight="600" fill="#15803d">Lahir</text>
            <text x="418" y="170" textAnchor="middle" fontSize="9" fontWeight="600" fill="#b45309">Tumbuh</text>
            <text x="336" y="170" textAnchor="middle" fontSize="9" fontWeight="600" fill="#be123c">Runtuh</text>
            <text x="377" y="214" textAnchor="middle" fontSize="10" fill="#475569">Berulang Mengikuti Zaman</text>
          </svg>
        );

      case "sos-hukum-tiga-tahap":
        return (
          <svg viewBox="0 0 460 250" className="h-auto w-full">
            <rect width="460" height="250" rx="18" fill="#eef2ff" />
            <text x="230" y="34" textAnchor="middle" fontSize="14" fontWeight="700" fill="#312e81">
              Hukum Tiga Tahap — Auguste Comte
            </text>
            {/* Step 1 */}
            <rect x="24" y="138" width="122" height="86" rx="14" fill="#c7d2fe" stroke="#6366f1" strokeWidth="1.5" />
            <text x="85" y="164" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e1b4b">1. Teologis</text>
            <text x="85" y="184" textAnchor="middle" fontSize="10" fill="#312e81">Kepercayaan &</text>
            <text x="85" y="198" textAnchor="middle" fontSize="10" fill="#312e81">Supranatural</text>

            {/* Step 2 */}
            <rect x="169" y="96" width="122" height="128" rx="14" fill="#818cf8" stroke="#4f46e5" strokeWidth="1.5" />
            <text x="230" y="124" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">2. Metafisik</text>
            <text x="230" y="146" textAnchor="middle" fontSize="10" fill="#eef2ff">Filsafat Abstrak &</text>
            <text x="230" y="160" textAnchor="middle" fontSize="10" fill="#eef2ff">Konsep Absolut</text>

            {/* Step 3 */}
            <rect x="314" y="54" width="122" height="170" rx="14" fill="#4338ca" stroke="#312e81" strokeWidth="1.5" />
            <text x="375" y="84" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">3. Positivis</text>
            <text x="375" y="106" textAnchor="middle" fontSize="10" fill="#e0e7ff">Ilmiah, Empiris,</text>
            <text x="375" y="120" textAnchor="middle" fontSize="10" fill="#e0e7ff">& Logika Rasional</text>

            {/* Arrows */}
            <path d="M148 158 L166 144" stroke="#4338ca" strokeWidth="3" strokeLinecap="round" />
            <path d="M293 116 L311 102" stroke="#312e81" strokeWidth="3" strokeLinecap="round" />
          </svg>
        );

      case "sos-sistem-dunia":
        return (
          <svg viewBox="0 0 460 250" className="h-auto w-full">
            <rect width="460" height="250" rx="18" fill="#f0f9ff" />
            <text x="230" y="28" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0c4a6e">
              Teori Sistem Dunia (Immanuel Wallerstein)
            </text>
            <circle cx="230" cy="136" r="92" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="2" strokeDasharray="6 4" />
            <circle cx="230" cy="136" r="62" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
            <circle cx="230" cy="136" r="32" fill="#0369a1" />
            <text x="230" y="133" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">CORE</text>
            <text x="230" y="147" textAnchor="middle" fontSize="9" fill="#e0f2fe">(G7 / Maju)</text>
            <text x="230" y="92" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369a1">SEMI-PERIPHERY (G20)</text>
            <text x="230" y="61" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0284c7">PERIPHERY (Pemasok SDA)</text>
            {/* Panah arus modal & bahan mentah */}
            <path d="M84 136 H134" stroke="#0284c7" strokeWidth="2.5" />
            <text x="60" y="128" textAnchor="middle" fontSize="9" fontWeight="600" fill="#0f172a">SDA &</text>
            <text x="60" y="140" textAnchor="middle" fontSize="9" fontWeight="600" fill="#0f172a">Tenaga Kerja</text>
            <path d="M326 136 H376" stroke="#d97706" strokeWidth="2.5" />
            <text x="404" y="128" textAnchor="middle" fontSize="9" fontWeight="600" fill="#b45309">Modal &</text>
            <text x="404" y="140" textAnchor="middle" fontSize="9" fontWeight="600" fill="#b45309">Teknologi</text>
          </svg>
        );

      case "sos-generasi-digital":
        return (
          <svg viewBox="0 0 460 250" className="h-auto w-full">
            <rect width="460" height="250" rx="18" fill="#f5f3ff" />
            <text x="230" y="34" textAnchor="middle" fontSize="13" fontWeight="700" fill="#4c1d95">
              Spektrum Teori Generasi di Era Digital
            </text>
            <line x1="40" y1="126" x2="420" y2="126" stroke="#8b5cf6" strokeWidth="4" strokeLinecap="round" />
            {[
              { x: 65, title: "Baby Boomer", yr: "1946–1964", desc: "Konservatif" },
              { x: 175, title: "Gen X", yr: "1965–1980", desc: "Awal PC/TV" },
              { x: 285, title: "Gen Y", yr: "1981–1994", desc: "Email/Medsos" },
              { x: 395, title: "Gen Z", yr: "1995–2010", desc: "Digital Native" },
            ].map((g, i) => (
              <g key={i}>
                <circle cx={g.x} cy="126" r="11" fill="#6d28d9" stroke="#ffffff" strokeWidth="3" />
                <rect x={g.x - 48} y={i % 2 === 0 ? 54 : 152} width="96" height="54" rx="10" fill="#ffffff" stroke="#c4b5fd" />
                <text x={g.x} y={i % 2 === 0 ? 73 : 171} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#3b0764">{g.title}</text>
                <text x={g.x} y={i % 2 === 0 ? 87 : 185} textAnchor="middle" fontSize="9" fill="#6d28d9">{g.yr}</text>
                <text x={g.x} y={i % 2 === 0 ? 100 : 198} textAnchor="middle" fontSize="9" fill="#475569">{g.desc}</text>
              </g>
            ))}
          </svg>
        );

      case "sos-prinsip-5r":
        return (
          <svg viewBox="0 0 460 250" className="h-auto w-full">
            <rect width="460" height="250" rx="18" fill="#f0fdf4" />
            <text x="230" y="34" textAnchor="middle" fontSize="14" fontWeight="700" fill="#14532d">
              Alur Prinsip 5R Pengelolaan Lingkungan
            </text>
            {[
              { x: 48, lbl: "Refuse", sub: "Tolak", bg: "#15803d" },
              { x: 138, lbl: "Reduce", sub: "Kurangi", bg: "#16a34a" },
              { x: 228, lbl: "Reuse", sub: "Pakai Ulang", bg: "#22c55e" },
              { x: 318, lbl: "Repair", sub: "Perbaiki", bg: "#059669" },
              { x: 408, lbl: "Recycle", sub: "Daur Ulang", bg: "#0d9488" },
            ].map((r, i) => (
              <g key={i}>
                <circle cx={r.x} cy="128" r="34" fill={r.bg} />
                <text x={r.x} y="125" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">{r.lbl}</text>
                <text x={r.x} y="141" textAnchor="middle" fontSize="9" fill="#dcfce7">{r.sub}</text>
                {i < 4 && (
                  <path d={`M${r.x + 36} 128 H${r.x + 52}`} stroke="#166534" strokeWidth="2.5" />
                )}
              </g>
            ))}
            <text x="230" y="210" textAnchor="middle" fontSize="11" fill="#166534">
              Prioritas dari Kiri (Pencegahan) → Kanan (Pengolahan Akhir)
            </text>
          </svg>
        );

      case "sos-tahap-pemberdayaan":
        return (
          <svg viewBox="0 0 460 250" className="h-auto w-full">
            <rect width="460" height="250" rx="18" fill="#fffbeb" />
            <text x="230" y="32" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#78350f">
              Siklus 4 Tahap Pemberdayaan Komunitas
            </text>
            <rect x="42" y="54" width="160" height="66" rx="12" fill="#ffffff" stroke="#f59e0b" strokeWidth="2" />
            <text x="122" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="#92400e">1. Identifikasi (SWOT)</text>
            <text x="122" y="98" textAnchor="middle" fontSize="9.5" fill="#475569">Potensi, Masalah & Peluang</text>

            <rect x="258" y="54" width="160" height="66" rx="12" fill="#ffffff" stroke="#f59e0b" strokeWidth="2" />
            <text x="338" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="#92400e">2. Perencanaan</text>
            <text x="338" y="98" textAnchor="middle" fontSize="9.5" fill="#475569">Proposal, Jadwal, Tugas, RAB</text>

            <rect x="258" y="156" width="160" height="66" rx="12" fill="#ffffff" stroke="#16a34a" strokeWidth="2" />
            <text x="338" y="182" textAnchor="middle" fontSize="11" fontWeight="700" fill="#166534">3. Pelaksanaan</text>
            <text x="338" y="200" textAnchor="middle" fontSize="9.5" fill="#475569">Sosialisasi, Diskusi, Praktik</text>

            <rect x="42" y="156" width="160" height="66" rx="12" fill="#ffffff" stroke="#2563eb" strokeWidth="2" />
            <text x="122" y="182" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e40af">4. Monitoring & Evaluasi</text>
            <text x="122" y="200" textAnchor="middle" fontSize="9.5" fill="#475569">Survei, Observasi, FGD, Laporan</text>

            {/* Panah Siklus */}
            <path d="M204 87 H252" stroke="#d97706" strokeWidth="3" />
            <path d="M338 122 V150" stroke="#16a34a" strokeWidth="3" />
            <path d="M254 189 H206" stroke="#2563eb" strokeWidth="3" />
            <path d="M122 152 V124" stroke="#64748b" strokeWidth="2.5" strokeDasharray="4 3" />
          </svg>
        );

      case "geo-von-thunen":
        return (
          <svg viewBox="0 0 460 250" className="h-auto w-full">
            <rect width="460" height="250" rx="18" fill="#f0fdf4" />
            <text x="230" y="26" textAnchor="middle" fontSize="13" fontWeight="700" fill="#14532d">
              Model Zona Sewa Tanah — J.H. von Thünen
            </text>
            <circle cx="150" cy="140" r="88" fill="#dcfce7" stroke="#22c55e" strokeWidth="1.5" />
            <circle cx="150" cy="140" r="66" fill="#bbf7d0" stroke="#16a34a" strokeWidth="1.5" />
            <circle cx="150" cy="140" r="44" fill="#86efac" stroke="#15803d" strokeWidth="1.5" />
            <circle cx="150" cy="140" r="22" fill="#0f172a" />
            <text x="150" y="143" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#ffffff">PASAR</text>

            {/* Legenda Kanan */}
            <rect x="260" y="54" width="180" height="168" rx="12" fill="#ffffff" stroke="#bbf7d0" />
            <text x="274" y="78" fontSize="10.5" fontWeight="700" fill="#0f172a">● Pusat Kota / Pasar</text>
            <text x="274" y="102" fontSize="10" fill="#15803d">● Zona 1: Susu & Sayur</text>
            <text x="274" y="124" fontSize="10" fill="#166534">● Zona 2: Hutan Kayu</text>
            <text x="274" y="146" fontSize="10" fill="#14532d">● Zona 3: Biji-bijian</text>
            <text x="274" y="168" fontSize="10" fill="#475569">● Zona 4: Peternakan</text>
            <text x="274" y="198" fontSize="9.5" fontWeight="600" fill="#b45309">Makin jauh → sewa turun,</text>
            <text x="274" y="211" fontSize="9.5" fontWeight="600" fill="#b45309">biaya angkut naik.</text>
          </svg>
        );

      case "geo-segitiga-weber":
        return (
          <svg viewBox="0 0 460 250" className="h-auto w-full">
            <rect width="460" height="250" rx="18" fill="#fffbeb" />
            <text x="230" y="28" textAnchor="middle" fontSize="13" fontWeight="700" fill="#78350f">
              Segitiga Lokasi Optimum — Alfred Weber
            </text>
            {[
              { ox: 20, title: "IM < 1 (Dekat Pasar)", px: 68, py: 90, col: "#2563eb" },
              { ox: 165, title: "IM > 1 (Dekat Bahan)", px: 68, py: 158, col: "#d97706" },
              { ox: 310, title: "IM = 1 (Netral)", px: 68, py: 128, col: "#16a34a" },
            ].map((item, idx) => (
              <g key={idx} transform={`translate(${item.ox}, 44)`}>
                <rect width="130" height="186" rx="12" fill="#ffffff" stroke="#fde68a" />
                <polygon points="65,34 22,140 108,140" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
                <text x="65" y="26" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1e3a8a">M (Pasar)</text>
                <text x="20" y="154" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#78350f">R1</text>
                <text x="110" y="154" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#78350f">R2</text>
                <circle cx={item.px} cy={item.py} r="8" fill={item.col} stroke="#ffffff" strokeWidth="2" />
                <text x={item.px} y={item.py + 3} textAnchor="middle" fontSize="8" fontWeight="700" fill="#fff">P</text>
                <text x="65" y="174" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#334155">{item.title}</text>
              </g>
            ))}
          </svg>
        );

      case "geo-christaller-hex":
        return (
          <svg viewBox="0 0 460 250" className="h-auto w-full">
            <rect width="460" height="250" rx="18" fill="#ecfeff" />
            <text x="230" y="28" textAnchor="middle" fontSize="13" fontWeight="700" fill="#164e63">
              Central Place Theory (Heksagonal — Walter Christaller)
            </text>
            {/* Heksagon Pusat */}
            <polygon points="230,62 282,92 282,152 230,182 178,152 178,92" fill="#a5f3fc" stroke="#0891b2" strokeWidth="2.5" />
            {/* Heksagon Sekitar */}
            <polygon points="126,62 178,92 178,152 126,182 74,152 74,92" fill="#cffafe" stroke="#06b6d4" strokeWidth="1.5" />
            <polygon points="334,62 386,92 386,152 334,182 282,152 282,92" fill="#cffafe" stroke="#06b6d4" strokeWidth="1.5" />
            <circle cx="230" cy="122" r="10" fill="#0e7490" />
            <circle cx="126" cy="122" r="6" fill="#0891b2" />
            <circle cx="334" cy="122" r="6" fill="#0891b2" />
            <text x="230" y="146" textAnchor="middle" fontSize="10" fontWeight="700" fill="#164e63">Pusat Orde Tinggi</text>
            <text x="230" y="216" textAnchor="middle" fontSize="10.5" fill="#0e7490">
              Ditentukan oleh Threshold (batas ambang) & Range (jarak jangkau)
            </text>
          </svg>
        );

      case "geo-struktur-kota":
        return (
          <svg viewBox="0 0 460 250" className="h-auto w-full">
            <rect width="460" height="250" rx="18" fill="#f8fafc" />
            <text x="230" y="26" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">
              3 Model Struktur Keruangan Kota
            </text>
            {/* 1. Konsentris Burgess */}
            <g transform="translate(18, 42)">
              <rect width="132" height="190" rx="12" fill="#ffffff" stroke="#cbd5e1" />
              <circle cx="66" cy="96" r="50" fill="#e0f2fe" stroke="#0284c7" />
              <circle cx="66" cy="96" r="36" fill="#bae6fd" stroke="#0284c7" />
              <circle cx="66" cy="96" r="22" fill="#7dd3fc" stroke="#0284c7" />
              <circle cx="66" cy="96" r="10" fill="#0369a1" />
              <text x="66" y="166" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0f172a">Konsentris</text>
              <text x="66" y="180" textAnchor="middle" fontSize="9" fill="#64748b">Ernest Burgess (1924)</text>
            </g>
            {/* 2. Sektoral Hoyt */}
            <g transform="translate(164, 42)">
              <rect width="132" height="190" rx="12" fill="#ffffff" stroke="#cbd5e1" />
              <circle cx="66" cy="96" r="50" fill="#fef3c7" stroke="#d97706" />
              <path d="M66 96 L66 46 A50 50 0 0 1 112 76 Z" fill="#f59e0b" />
              <path d="M66 96 L112 76 A50 50 0 0 1 92 138 Z" fill="#fcd34d" />
              <path d="M66 96 L30 130 A50 50 0 0 1 26 66 Z" fill="#fbbf24" />
              <circle cx="66" cy="96" r="11" fill="#92400e" />
              <text x="66" y="166" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0f172a">Sektoral</text>
              <text x="66" y="180" textAnchor="middle" fontSize="9" fill="#64748b">Homer Hoyt (1939)</text>
            </g>
            {/* 3. Inti Berganda Harris & Ullman */}
            <g transform="translate(310, 42)">
              <rect width="132" height="190" rx="12" fill="#ffffff" stroke="#cbd5e1" />
              <rect x="20" y="52" width="36" height="36" rx="6" fill="#bbf7d0" stroke="#16a34a" />
              <rect x="60" y="52" width="52" height="24" rx="6" fill="#86efac" stroke="#16a34a" />
              <rect x="60" y="80" width="26" height="34" rx="6" fill="#15803d" />
              <rect x="90" y="80" width="22" height="58" rx="6" fill="#4ade80" stroke="#16a34a" />
              <rect x="20" y="92" width="36" height="46" rx="6" fill="#dcfce7" stroke="#16a34a" />
              <rect x="60" y="118" width="26" height="20" rx="6" fill="#22c55e" />
              <text x="66" y="166" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0f172a">Inti Berganda</text>
              <text x="66" y="180" textAnchor="middle" fontSize="9" fill="#64748b">Harris & Ullman (1949)</text>
            </g>
          </svg>
        );

      case "geo-revolusi-1-4":
        return (
          <svg viewBox="0 0 460 250" className="h-auto w-full">
            <rect width="460" height="250" rx="18" fill="#fff7ed" />
            <text x="230" y="34" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#9a3412">
              Alur Evolusi Revolusi Industri 1.0 → 4.0
            </text>
            {[
              { x: 24, era: "1.0", yr: "1760–1840", t: "Mesin Uap", s: "Mekanisasi", bg: "#fed7aa" },
              { x: 132, era: "2.0", yr: "1870–1914", t: "Listrik", s: "Assembly Line", bg: "#fdba74" },
              { x: 240, era: "3.0", yr: "1969–2000", t: "Komputer", s: "Otomatisasi", bg: "#fb923c" },
              { x: 348, era: "4.0", yr: "2011–Kini", t: "AI & IoT", s: "Smart Factory", bg: "#ea580c" },
            ].map((item, i) => (
              <g key={i}>
                <rect x={item.x} y={142 - i * 24} width="92" height={84 + i * 24} rx="12" fill={item.bg} stroke="#c2410c" strokeWidth="1.5" />
                <text x={item.x + 46} y={164 - i * 24} textAnchor="middle" fontSize="15" fontWeight="800" fill={i === 3 ? "#fff" : "#7c2d12"}>
                  {item.era}
                </text>
                <text x={item.x + 46} y={180 - i * 24} textAnchor="middle" fontSize="9" fill={i === 3 ? "#ffedd5" : "#9a3412"}>
                  {item.yr}
                </text>
                <text x={item.x + 46} y={198 - i * 24} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={i === 3 ? "#fff" : "#431407"}>
                  {item.t}
                </text>
                <text x={item.x + 46} y={212 - i * 24} textAnchor="middle" fontSize="9" fill={i === 3 ? "#ffedd5" : "#7c2d12"}>
                  {item.s}
                </text>
              </g>
            ))}
          </svg>
        );

      case "geo-masyarakat-1-5":
        return (
          <svg viewBox="0 0 460 250" className="h-auto w-full">
            <rect width="460" height="250" rx="18" fill="#f5f3ff" />
            <text x="230" y="32" textAnchor="middle" fontSize="13" fontWeight="700" fill="#4c1d95">
              5 Tahapan Peradaban Manusia (Keidanren Jepang)
            </text>
            {[
              { x: 18, n: "1.0", lbl: "Berburu", col: "#ddd6fe" },
              { x: 106, n: "2.0", lbl: "Agraris", col: "#c4b5fd" },
              { x: 194, n: "3.0", lbl: "Industri", col: "#a78bfa" },
              { x: 282, n: "4.0", lbl: "Informasi", col: "#8b5cf6" },
              { x: 370, n: "5.0", lbl: "Super Cerdas", col: "#5b21b6" },
            ].map((s, i) => (
              <g key={i}>
                <rect x={s.x} y={150 - i * 22} width="76" height={76 + i * 22} rx="11" fill={s.col} />
                <text x={s.x + 38} y={176 - i * 22} textAnchor="middle" fontSize="13" fontWeight="800" fill={i >= 3 ? "#fff" : "#2e1065"}>{s.n}</text>
                <text x={s.x + 38} y={196 - i * 22} textAnchor="middle" fontSize="9.5" fontWeight="600" fill={i >= 3 ? "#ede9fe" : "#4c1d95"}>{s.lbl}</text>
              </g>
            ))}
          </svg>
        );

      case "geo-smart-city-flow":
        return (
          <svg viewBox="0 0 460 250" className="h-auto w-full">
            <rect width="460" height="250" rx="18" fill="#eef2ff" />
            <text x="230" y="30" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1e1b4b">
              Alur Konvergensi Ruang Fisik ↔ Ruang Siber (Society 5.0)
            </text>
            <rect x="28" y="64" width="146" height="132" rx="16" fill="#ffffff" stroke="#6366f1" strokeWidth="2" />
            <text x="101" y="92" textAnchor="middle" fontSize="12" fontWeight="700" fill="#312e81">Ruang Fisik</text>
            <text x="101" y="116" textAnchor="middle" fontSize="10" fill="#475569">• Smart Home / IoT</text>
            <text x="101" y="134" textAnchor="middle" fontSize="10" fill="#475569">• Sensor Lalu Lintas</text>
            <text x="101" y="152" textAnchor="middle" fontSize="10" fill="#475569">• Satelit & PetaBencana</text>
            <text x="101" y="176" textAnchor="middle" fontSize="10" fontWeight="700" fill="#4338ca">Manusia sebagai Pusat</text>

            <rect x="286" y="64" width="146" height="132" rx="16" fill="#4338ca" />
            <text x="359" y="94" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">Ruang Siber</text>
            <text x="359" y="118" textAnchor="middle" fontSize="10" fill="#e0e7ff">• Cloud & Big Data</text>
            <text x="359" y="136" textAnchor="middle" fontSize="10" fill="#e0e7ff">• Analisis AI</text>
            <text x="359" y="154" textAnchor="middle" fontSize="10" fill="#e0e7ff">• Prediksi & Solusi</text>

            <path d="M180 106 H278" stroke="#2563eb" strokeWidth="3.5" />
            <text x="230" y="98" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1d4ed8">Data Sensor →</text>
            <path d="M278 156 H180" stroke="#16a34a" strokeWidth="3.5" />
            <text x="230" y="174" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#15803d">← Umpan Balik AI</text>
          </svg>
        );

      case "geo-paradigma-kerjasama":
        return (
          <svg viewBox="0 0 460 250" className="h-auto w-full">
            <rect width="460" height="250" rx="18" fill="#fff1f2" />
            <text x="230" y="32" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#881337">
              3 Paradigma Kerja Sama Antarnegara
            </text>
            {[
              { x: 20, t: "Realisme", b: "#be123c", p1: "Egoisme & Anarki", p2: "Security Dilemma", p3: "Balance of Power" },
              { x: 165, t: "Liberalisme", b: "#0284c7", p1: "Sifat Manusia Baik", p2: "Kooperatif & Damai", p3: "Kebaikan Bersama" },
              { x: 310, t: "Konstruktivisme", b: "#059669", p1: "Pengalaman Sejarah", p2: "Komunitas Keamanan", p3: "Peaceful Changes" },
            ].map((p, i) => (
              <g key={i} transform={`translate(${p.x}, 52)`}>
                <rect width="130" height="172" rx="14" fill="#ffffff" stroke={p.b} strokeWidth="2" />
                <rect width="130" height="38" rx="12" fill={p.b} />
                <text x="65" y="24" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">{p.t}</text>
                <text x="65" y="72" textAnchor="middle" fontSize="9.5" fill="#334155">• {p.p1}</text>
                <text x="65" y="102" textAnchor="middle" fontSize="9.5" fill="#334155">• {p.p2}</text>
                <text x="65" y="132" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={p.b}>• {p.p3}</text>
              </g>
            ))}
          </svg>
        );

      default:
        // Fallback visual skematis cerah untuk kunci diagram lainnya
        return (
          <svg viewBox="0 0 460 250" className="h-auto w-full">
            <rect width="460" height="250" rx="18" fill="#f8fafc" />
            <circle cx="115" cy="125" r="56" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
            <circle cx="230" cy="125" r="56" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
            <circle cx="345" cy="125" r="56" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
            <text x="115" y="129" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e3a8a">Konsep</text>
            <text x="230" y="129" textAnchor="middle" fontSize="11" fontWeight="700" fill="#14532d">Proses</text>
            <text x="345" y="129" textAnchor="middle" fontSize="11" fontWeight="700" fill="#78350f">Dampak</text>
          </svg>
        );
    }
  };

  return (
    <figure
      className={`overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm ${
        compact ? "p-2" : "p-3.5"
      }`}
    >
      {renderSvg()}
      {caption && (
        <figcaption className="mt-2.5 text-center text-xs font-medium text-slate-600">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
