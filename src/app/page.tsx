"use client";

import React, { useState } from "react";
import { AtlasDesk } from "@/components/atlas/AtlasDesk";
import { FloatingHud } from "@/components/navigation/FloatingHud";
import { ConceptMapModal } from "@/components/navigation/ConceptMapModal";

export default function HomePage() {
  const [isConceptMapOpen, setIsConceptMapOpen] = useState(false);

  return (
    <main className="relative min-h-screen overflow-hidden">
      <FloatingHud onOpenConceptMap={() => setIsConceptMapOpen(true)} />
      <AtlasDesk />
      <ConceptMapModal
        open={isConceptMapOpen}
        onClose={() => setIsConceptMapOpen(false)}
      />
    </main>
  );
}
