"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

interface ProgressContextValue {
  completedSlugs: string[];
  showLabels: boolean;
  isHydrated: boolean;
  markCompleted: (slug: string) => void;
  toggleCompleted: (slug: string) => void;
  isCompleted: (slug: string) => boolean;
  toggleLabels: () => void;
  resetProgress: () => void;
}

const STORAGE_KEY_PROGRESS = "atlas_belajar_completed_v1";
const STORAGE_KEY_LABELS = "atlas_belajar_show_labels_v1";

const ProgressContext = createContext<ProgressContextValue | undefined>(
  undefined
);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [completedSlugs, setCompletedSlugs] = useState<string[]>([]);
  const [showLabels, setShowLabels] = useState<boolean>(true);
  const [isHydrated, setIsHydrated] = useState<boolean>(false);

  // Muat data dari localStorage hanya di sisi klien
  useEffect(() => {
    try {
      const savedProgress = window.localStorage.getItem(STORAGE_KEY_PROGRESS);
      if (savedProgress) {
        const parsed = JSON.parse(savedProgress);
        if (Array.isArray(parsed)) {
          setCompletedSlugs(parsed);
        }
      }

      const savedLabels = window.localStorage.getItem(STORAGE_KEY_LABELS);
      if (savedLabels !== null) {
        setShowLabels(savedLabels === "true");
      }
    } catch {
      // Abaikan jika akses localStorage dibatasi browser
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // Simpan perubahan progres ke localStorage
  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY_PROGRESS,
        JSON.stringify(completedSlugs)
      );
    } catch {
      // Abaikan error kuota/privasi
    }
  }, [completedSlugs, isHydrated]);

  // Simpan preferensi label panduan ke localStorage
  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY_LABELS, String(showLabels));
    } catch {
      // Abaikan error kuota/privasi
    }
  }, [showLabels, isHydrated]);

  const markCompleted = (slug: string) => {
    setCompletedSlugs((prev) => (prev.includes(slug) ? prev : [...prev, slug]));
  };

  const toggleCompleted = (slug: string) => {
    setCompletedSlugs((prev) =>
      prev.includes(slug)
        ? prev.filter((item) => item !== slug)
        : [...prev, slug]
    );
  };

  const isCompleted = (slug: string) => completedSlugs.includes(slug);

  const toggleLabels = () => setShowLabels((prev) => !prev);

  const resetProgress = () => setCompletedSlugs([]);

  return (
    <ProgressContext.Provider
      value={{
        completedSlugs,
        showLabels,
        isHydrated,
        markCompleted,
        toggleCompleted,
        isCompleted,
        toggleLabels,
        resetProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error("useProgress harus digunakan di dalam ProgressProvider");
  }
  return context;
}
