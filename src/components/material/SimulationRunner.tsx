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
  const [valA, setValA] = useState(50);
  const [valB, setValB] = useState(50);
  const [era, setEra] = useState<number>(1);

  const renderSimulationBody = () => {
    switch (simulationId) {
      case "globalisasi-supply-chain": {
        const speed = Math.min(100, Math.round(valA * 0.7 + valB * 0.3));
        const localImpact = Math.max(10, 100 - Math.round(valA * 0.6));
        return (
          <div className="space-y-4">
            <div>
              <label className="flex justify-between text-xs font-semibold text-slate-700">
                <span>Keterbukaan Impor & Logistik Global</span>
                <span>{valA}%</span>
              </label>
              <input
                type="range"
                min={10}
                max={100}
                value={valA}
                onChange={(e) => setValA(Number(e.target.value))}
                className="mt-1 w-full accent-blue-600"
              />
            </div>
            <div>
              <label className="flex justify-between text-xs font-semibold text-slate-700">
                <span>Adopsi Infrastruktur Digital</span>
                <span>{valB}%</span>
              </label>
              <input
                type="range"
                min={10}
                max={100}
                value={valB}
                onChange={(e) => setValB(Number(e.target.value))}
                className="mt-1 w-full accent-blue-600"
              />
            </div>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="rounded-xl bg-blue-50 p-3">
                <p className="text-[11px] font-medium text-blue-700">Efisiensi Rantai Pasok</p>
                <p className="text-2xl font-bold text-blue-950">{speed}%</p>
              </div>
              <div className="rounded-xl bg-amber-50 p-3">
                <p className="text-[11px] font-medium text-amber-700">Kemandirian Produk Lokal</p>
                <p className="text-2xl font-bold text-amber-950">{localImpact}%</p>
              </div>
            </div>
          </div>
        );
      }

      case "revolusi-industri-timeline": {
        const eras = [
          { id: 1, name: "Industri 1.0", tech: "Mesin Uap & Mekanisasi", output: "25 unit/jam", workers: "Tenaga fisik dominan" },
          { id: 2, name: "Industri 2.0", tech: "Listrik & Lini Perakitan", output: "120 unit/jam", workers: "Spesialisasi kerja massal" },
          { id: 3, name: "Industri 3.0", tech: "Komputer & Otomatisasi", output: "480 unit/jam", workers: "Operator mesin & teknisi" },
          { id: 4, name: "Industri 4.0", tech: "AI, IoT & Pabrik Pintar", output: "1.500 unit/jam", workers: "Analis data & kolaborasi AI" },
        ];
        const current = eras.find((e) => e.id === era) ?? eras[0];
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
              <p className="font-bold text-slate-900">{current.name} — {current.tech}</p>
              <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-lg bg-white p-2.5">
                  <span className="text-slate-500">Kapasitas Produksi</span>
                  <p className="mt-0.5 font-bold text-amber-800">{current.output}</p>
                </div>
                <div className="rounded-lg bg-white p-2.5">
                  <span className="text-slate-500">Peran Tenaga Kerja</span>
                  <p className="mt-0.5 font-bold text-slate-800">{current.workers}</p>
                </div>
              </div>
            </div>
          </div>
        );
      }

      case "pembangunan-wilayah-zoning": {
        const greenSpace = Math.max(0, 100 - valA);
        const livability = Math.round(100 - Math.abs(valA - 55) * 1.2);
        return (
          <div className="space-y-4">
            <div>
              <label className="flex justify-between text-xs font-semibold text-slate-700">
                <span>Proporsi Zona Terbangun (Industri & Pemukiman)</span>
                <span>{valA}%</span>
              </label>
              <input
                type="range"
                min={20}
                max={90}
                value={valA}
                onChange={(e) => setValA(Number(e.target.value))}
                className="mt-1 w-full accent-emerald-600"
              />
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-slate-100 p-3">
                <p className="text-[11px] text-slate-600">Zona Terbangun</p>
                <p className="text-lg font-bold text-slate-900">{valA}%</p>
              </div>
              <div className="rounded-xl bg-emerald-50 p-3">
                <p className="text-[11px] text-emerald-700">Ruang Hijau</p>
                <p className="text-lg font-bold text-emerald-900">{greenSpace}%</p>
              </div>
              <div className="rounded-xl bg-blue-50 p-3">
                <p className="text-[11px] text-blue-700">Indeks Layak Huni</p>
                <p className="text-lg font-bold text-blue-900">{livability}/100</p>
              </div>
            </div>
          </div>
        );
      }

      case "ekonomi-hijau-energy": {
        const fossil = 100 - valA;
        const emission = Math.round(fossil * 0.9);
        return (
          <div className="space-y-4">
            <div>
              <label className="flex justify-between text-xs font-semibold text-slate-700">
                <span>Porsi Energi Terbarukan (Surya & Angin)</span>
                <span>{valA}%</span>
              </label>
              <input
                type="range"
                min={0}
                max={100}
                value={valA}
                onChange={(e) => setValA(Number(e.target.value))}
                className="mt-1 w-full accent-green-600"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-green-50 p-3">
                <p className="text-[11px] text-green-700">Energi Bersih</p>
                <p className="text-2xl font-bold text-green-950">{valA}%</p>
              </div>
              <div className="rounded-xl bg-rose-50 p-3">
                <p className="text-[11px] text-rose-700">Indeks Emisi Karbon</p>
                <p className="text-2xl font-bold text-rose-950">{emission} poin</p>
              </div>
            </div>
          </div>
        );
      }

      case "masyarakat-5-0-smart-city":
      case "kerja-sama-trade":
      default: {
        const synergy = Math.round((valA + valB) / 2);
        return (
          <div className="space-y-4">
            <div>
              <label className="flex justify-between text-xs font-semibold text-slate-700">
                <span>Integrasi Kebijakan & Kolaborasi</span>
                <span>{valA}%</span>
              </label>
              <input
                type="range"
                min={10}
                max={100}
                value={valA}
                onChange={(e) => setValA(Number(e.target.value))}
                className="mt-1 w-full accent-violet-600"
              />
            </div>
            <div>
              <label className="flex justify-between text-xs font-semibold text-slate-700">
                <span>Aksesibilitas & Pemerataan Manfaat</span>
                <span>{valB}%</span>
              </label>
              <input
                type="range"
                min={10}
                max={100}
                value={valB}
                onChange={(e) => setValB(Number(e.target.value))}
                className="mt-1 w-full accent-violet-600"
              />
            </div>
            <div className="rounded-xl bg-violet-50 p-3.5 text-center">
              <p className="text-xs font-medium text-violet-700">Skor Dampak Positif Sosial-Ekonomi</p>
              <p className="text-3xl font-extrabold text-violet-950">{synergy}/100</p>
            </div>
          </div>
        );
      }
    }
  };

  return (
    <section className="rounded-3xl border border-amber-200 bg-white p-6 shadow-sm">
      <div className="mb-4">
        <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-800">
          Simulasi Interaktif
        </span>
        <h2 className="mt-2 font-serif text-xl font-bold text-slate-900">
          {title}
        </h2>
        <p className="mt-1 text-sm text-slate-600">{description}</p>
      </div>
      {renderSimulationBody()}
    </section>
  );
}
