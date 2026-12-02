import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ProgressProvider } from "@/context/ProgressContext";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Atlas Belajar Interaktif — Eksplorasi Dunia & Perubahan Global",
  description:
    "Media pembelajaran interaktif berbasis peta atlas untuk mempelajari Globalisasi, Masyarakat 5.0, Pembangunan Wilayah, Revolusi Industri, Ekonomi Hijau, dan Kerja Sama Internasional.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${plusJakarta.variable} ${playfair.variable}`}>
      <body className="min-h-screen bg-[#f5efe6] font-sans text-slate-900 antialiased selection:bg-amber-200 selection:text-slate-950">
        <ProgressProvider>{children}</ProgressProvider>
      </body>
    </html>
  );
}
