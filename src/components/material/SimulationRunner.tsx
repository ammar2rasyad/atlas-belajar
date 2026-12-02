"use client";

import React, { useState } from "react";
import { SimulationId } from "@/data/types";

interface SimulationRunnerProps {
  simulationId: SimulationId;
  title: string;
  description: string;
}

export function SimulationRunner({
  simulationId,
  title,
  description,
}: SimulationRunnerProps) {
  const [valA, setValA] = useState(60);
  const [valB, setValB] = useState(50);
  const [era, setEra] = useState(1);

  // State khusus kalkulator Geografi (Gravitasi & Weber)
  const [popA, setPopA] = useState(500000);
  const [popB, setPopB] = useState(200000);
  const [dist, setDist] = useState(50);
  const [rawWeight, setRawWeight] = useState(120);
  const [finalWeight, setFinalWeight] = useState(80);

  const renderBody = () => {
    switch (simulationId) {
      case "geo-wilayah-gravitasi-weber": {
        const interaction = Math.round((popA * popB) / (dist * dist));
        const im = Number((rawWeight / Math.max(1, finalWeight)).toFixed(2));
        const weberLoc =
          im > 1
            ? "Dekat Bahan Baku (IM > 1)"
            : im < 1
            ? "Dekat Pasar / Market (IM < 1)"
            : "Netral di Tengah (IM = 1)";

        return (
          <div className="grid gap-6 md:grid-cols-2">
            {/* Kalkulator Gravitasi */}
            <div className="space-y-3 rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4">
              <h3 className="text-xs font-bold uppercase text-emerald-900">
                1. Kalkulator Interaksi Wilayah (Gravitasi)
              </h3>
              <label className="block text-xs text-slate-700">
                Penduduk Kota A: <strong>{popA.toLocaleString("id-ID")}</strong>
                <input type="range" min={50000} max={2000000} step={50000} value={popA} onChange={(e) => setPopA(Number(e.target.value))} className="mt-1 w-full accent-emerald-600" />
              </label>
              <label className="block text-xs text-slate-700">
                Penduduk Kota B: <strong>{popB.toLocaleString("id-ID")}</strong>
                <input type="range" min={50000} max={2000000} step={50000} value={popB} onChange={(e) => setPopB(Number(e.target.value))} className="mt-1 w-full accent-emerald-600" />
              </label>
              <label className="block text-xs text-slate-700">
                Jarak A–B: <strong>{dist} km</strong>
                <input type="range" min={10} max={200} step={5} value={dist} onChange={(e) => setDist(Number(e.target.value))} className="mt-1 w-full accent-emerald-600" />
              </label>
              <div className="rounded-xl bg-white p-3 text-center">
                <p className="text-[11px] text-slate-500">Kekuatan Interaksi (I_AB)</p>
                <p className="text-xl font-extrabold text-emerald-900">
                  {interaction.toLocaleString("id-ID")}
                </p>
              </div>
            </div>

            {/* Kalkulator Weber */}
            <div className="space-y-3 rounded-2xl border border-amber-200 bg-amber-50/50 p-4">
              <h3 className="text-xs font-bold uppercase text-amber-900">
                2. Lokasi Optimum Industri (Alfred Weber)
              </h3>
              <label className="block text-xs text-slate-700">
                Berat Bahan Baku (ton): <strong>{rawWeight}</strong>
                <input type="range" min={20} max={200} step={10} value={rawWeight} onChange={(e) => setRawWeight(Number(e.target.value))} className="mt-1 w-full accent-amber-600" />
              </label>
              <label className="block text-xs text-slate-700">
                Berat Produk Akhir (ton): <strong>{finalWeight}</strong>
                <input type="range" min={20} max={200} step={10} value={finalWeight} onChange={(e) => setFinalWeight(Number(e.target.value))} className="mt-1 w-full accent-amber-600" />
              </label>
              <div className="rounded-xl bg-white p-3 text-center">
                <p className="text-[11px] text-slate-500">Indeks Material (IM = {im})</p>
                <p className="mt-0.5 text-sm font-extrabold text-amber-900">{weberLoc}</p>
              </div>
            </div>
          </div>
        );
      }

      case "geo-revolusi-industri-era": {
        const eras = [
          { id: 1, name: "Industri 1.0", tech: "Mesin Uap (James Watt)", output: "25 unit/jam", role: "Operator mekanik dasar" },
          { id: 2, name: "Industri 2.0", tech: "Listrik & Assembly Line", output: "120 unit/jam", role: "Spesialis lini perakitan" },
          { id: 3, name: "Industri 3.0", tech: "Komputer & Robotika", output: "480 unit/jam", role: "Teknisi otomasi & PLC" },
          { id: 4, name: "Industri 4.0", tech: "AI, IoT & Smart Factory", output: "1.500 unit/jam", role: "Analis data & ahli sistem" },
        ];
        const cur = eras.find((e) => e.id === era) ?? eras[0];
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {eras.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setEra(item.id)}
                  className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
                    era === item.id
                      ? "border-amber-500 bg-amber-500 text-slate-950"
                      : "border-slate-200 bg-white text-slate-700 hover:border-amber-300"
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-sm">
              <p className="font-bold text-slate-900">{cur.name} — {cur.tech}</p>
              <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-lg bg-white p-2.5">
                  <span className="text-slate-500">Kapasitas Produksi</span>
                  <p className="mt-0.5 font-bold text-amber-800">{cur.output}</p>
                </div>
                <div className="rounded-lg bg-white p-2.5">
                  <span className="text-slate-500">Peran Tenaga Kerja</span>
                  <p className="mt-0.5 font-bold text-slate-800">{cur.role}</p>
                </div>
              </div>
            </div>
          </div>
        );
      }

      default: {
        const score = Math.round(valA * 0.55 + valB * 0.45);
        const status =
          score >= 75
            ? "Sangat Adaptif & Berkelanjutan"
            : score >= 50
            ? "Cukup Seimbang, Perlu Penguatan"
            : "Rentan Ketimpangan / Risiko Tinggi";
        return (
          <div className="space-y-4">
            <label className="block text-xs font-semibold text-slate-700">
              Variabel 1 — Kesiapan SDM / Literasi / Kebijakan: <strong>{valA}%</strong>
              <input type="range" min={10} max={100} value={valA} onChange={(e) => setValA(Number(e.target.value))} className="mt-1 w-full accent-blue-600" />
            </label>
            <label className="block text-xs font-semibold text-slate-700">
              Variabel 2 — Pemerataan Akses / Kearifan Lokal / Ekologi: <strong>{valB}%</strong>
              <input type="range" min={10} max={100} value={valB} onChange={(e) => setValB(Number(e.target.value))} className="mt-1 w-full accent-emerald-600" />
            </label>
            <div className="rounded-2xl bg-slate-50 p-4 text-center">
              <p className="text-xs text-slate-500">Indeks Keseimbangan Simulasi</p>
              <p className="text-3xl font-extrabold text-slate-900">{score}/100</p>
              <p className="mt-1 text-xs font-bold text-blue-700">{status}</p>
            </div>
          </div>
        );
      }
    }
  };

  return (
    <section className="rounded-3xl border border-amber-200 bg-white p-6 shadow-sm">
      <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-800">
        Simulasi Interaktif
      </span>
      <h2 className="mt-2 font-serif text-xl font-bold text-slate-900">{title}</h2>
      <p className="mb-4 mt-1 text-sm text-slate-600">{description}</p>
      {renderBody()}
    </section>
  );
}
