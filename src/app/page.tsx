"use client";

import React, { useState } from "react";
import { SubjectId } from "@/data/types";
import { AtlasDesk } from "@/components/atlas/AtlasDesk";
import { FloatingHud } from "@/components/navigation/FloatingHud";
import { ConceptMapModal } from "@/components/navigation/ConceptMapModal";

export default function HomePage() {
  const [activeSubject, setActiveSubject] = useState<"all" | SubjectId>("all");
  const [isConceptMapOpen, setIsConceptMapOpen] = useState(false);

  return (
    <main className="relative min-h-screen overflow-hidden">
      <FloatingHud
        activeSubject={activeSubject}
        onChangeSubject={setActiveSubject}
        onOpenConceptMap={() => setIsConceptMapOpen(true)}
      />
      <AtlasDesk activeSubject={activeSubject} />
      <ConceptMapModal
        open={isConceptMapOpen}
        onClose={() => setIsConceptMapOpen(false)}
      />
    </main>
  );
}
