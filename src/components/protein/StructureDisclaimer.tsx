"use client";

import React from "react";
import { HelpCircle } from "lucide-react";

export function StructureDisclaimer() {
  return (
    <div className="bg-indigo-950/20 border border-indigo-500/20 rounded-xl p-4 flex gap-3 text-xs text-indigo-300 max-w-4xl mx-auto my-4 shadow-inner">
      <HelpCircle className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
      <div>
        <span className="font-semibold text-indigo-200">Visualization Disclaimer:</span>{" "}
        This is an educational structural visualization, not an experimentally validated (PDB) or computationally predicted (AlphaFold) protein structure. Real protein impact depends on gene context, protein domain, organism, and experimental evidence.
      </div>
    </div>
  );
}
export default StructureDisclaimer;
