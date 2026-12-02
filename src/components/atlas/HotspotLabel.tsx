"use client";

import React from "react";
import { CheckCircle2 } from "lucide-react";
import { LabelAnchor } from "@/data/types";

interface HotspotLabelProps {
  title: string;
  shortHint: string;
  emoji: string;
  anchor: LabelAnchor;
  completed: boolean;
  visible: boolean;
}

const ANCHOR_CLASSES: Record<LabelAnchor, string> = {
  top: "bottom-[96%] left-1/2 -translate-x-1/2 mb-1.5",
  bottom: "top-[96%] left-1/2 -translate-x-1/2 mt-1.5",
  left: "right-[96%] top-1/2 -translate-y-1/2 mr-2",
  right: "left-[96%] top-1/2 -translate-y-1/2 ml-2",
};

export function HotspotLabel({
  title,
  shortHint,
  emoji,
  anchor,
  completed,
  visible,
}: HotspotLabelProps) {
  if (!visible) return null;

  return (
    <div
      className={`pointer-events-none absolute z-20 whitespace-nowrap transition-all duration-200 group-hover:scale-105 ${ANCHOR_CLASSES[anchor]}`}
    >
      <div
        className={`flex items-center gap-2 rounded-full border px-3 py-1.5 shadow-md backdrop-blur-md transition-colors ${
          completed
            ? "border-emerald-300 bg-emerald-50/95 text-emerald-950"
            : "border-amber-200/90 bg-white/95 text-slate-900 group-hover:border-amber-400"
        }`}
      >
        <span className="text-sm leading-none" aria-hidden="true">
          {emoji}
        </span>
        <div className="flex flex-col text-left">
          <span className="text-xs font-bold leading-tight tracking-tight">
            {title}
          </span>
          <span className="hidden text-[10px] font-medium text-slate-500 group-hover:block">
            {shortHint}
          </span>
        </div>

        {completed ? (
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
        ) : (
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-500" />
          </span>
        )}
      </div>
    </div>
  );
}
