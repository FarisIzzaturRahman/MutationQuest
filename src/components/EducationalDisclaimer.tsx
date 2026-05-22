"use client";

import React from "react";
import { AlertCircle } from "lucide-react";

export function EducationalDisclaimer() {
  return (
    <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-4 flex gap-3 text-xs text-amber-200/80 max-w-4xl mx-auto my-6">
      <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
      <div>
        <span className="font-semibold text-amber-300">Educational Simulation Disclaimer:</span>{" "}
        This is an interactive educational tool designed to teach the fundamentals of transcription, translation, and basic mutation effects. Real-world biological consequences depend on complex factor gene contexts, protein domains, cellular localization, organism, and peer-reviewed experimental evidence. Do not use this tool for clinical or diagnostic interpretations.
      </div>
    </div>
  );
}
