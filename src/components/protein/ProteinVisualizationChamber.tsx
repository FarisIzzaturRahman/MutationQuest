"use client";

import React, { useState } from "react";
import { ProteinViewTabs, ProteinViewMode } from "./ProteinViewTabs";
import { Protein2DChain } from "./Protein2DChain";
import { Protein3DViewer } from "./Protein3DViewer";
import { ProteinComparisonView } from "./ProteinComparisonView";
import { ProteinImpactPanel } from "./ProteinImpactPanel";
import { StructureDisclaimer } from "./StructureDisclaimer";

import { MutationResult } from "../../lib/mutationUtils";
import { CodonTranslation } from "../../lib/sequenceUtils";
import { getProteinChainFromTranslation, findChangedResidues } from "../../lib/proteinVisualizationUtils";
import { getAminoAcidProperty } from "../../lib/aminoAcidProperties";

import { motion, AnimatePresence } from "framer-motion";
import { Activity, ArrowLeft } from "lucide-react";

interface ProteinVisualizationChamberProps {
  originalCodons: CodonTranslation[];
  mutatedCodons: CodonTranslation[];
  mutationResult: MutationResult | null;
  isMutated: boolean;
  onBackToLab?: () => void;
}

export function ProteinVisualizationChamber({
  originalCodons,
  mutatedCodons,
  mutationResult,
  isMutated,
  onBackToLab,
}: ProteinVisualizationChamberProps) {
  const [activeMode, setActiveMode] = useState<ProteinViewMode>("code");

  const originalAAs = getProteinChainFromTranslation(originalCodons);
  const mutatedAAs = getProteinChainFromTranslation(mutatedCodons);

  const isFrameshift = mutationResult?.classification === "frameshift";
  const changedIndices = findChangedResidues(originalAAs, mutatedAAs, isFrameshift);

  // --- Dynamic Dr. Codo dialogue based on visual tabs and mutations ---
  const getCodoSpeech = () => {
    if (activeMode === "code") {
      return "Welcome to the Protein Visualization Chamber! You have already built the mRNA code. Now let’s see how that codon code translates into a chain of amino acids.";
    }
    if (activeMode === "2d") {
      return "Each bead represents one amino acid. Proteins are made from amino acids connected in a specific order. Hover over any bead to see its chemical properties!";
    }
    if (activeMode === "3d") {
      return "This 3D model is a simplified learning view. Real proteins fold in complex, crowded ways, but this helps you imagine how sequence changes can affect shape.";
    }
    
    // Compare Mode dialogues
    if (!isMutated) {
      return "Apply a mutation in the Molecular Chamber below first, then toggle this tab to compare structural changes side-by-side!";
    }

    const { classification, originalAminoAcid, mutatedAminoAcid } = mutationResult || {};
    switch (classification) {
      case "silent":
        return "Look closely: the nucleotide changed, but the amino acid bead stayed the same. That is why the protein chain did not change. Reassuring, right?";
      case "missense":
        let chemNote = "";
        if (originalAminoAcid && mutatedAminoAcid) {
          const origChem = getAminoAcidProperty(originalAminoAcid.short);
          const mutChem = getAminoAcidProperty(mutatedAminoAcid.short);
          if (origChem.category !== mutChem.category) {
            chemNote = ` You swapped ${originalAminoAcid.short} (${origChem.categoryLabel}) for ${mutatedAminoAcid.short} (${mutChem.categoryLabel})!`;
          }
        }
        return `One amino acid bead changed.${chemNote} Swapping residues alters local electrical charges, which can reshape the entire folded protein.`;
      case "nonsense":
        return "The STOP signal appeared too early. The protein chain became shorter because translation stopped too soon, leaving a truncated, half-built protein.";
      case "frameshift":
        return "Because codons are read in groups of three, inserting or deleting nucleotides shifts every codon after that. That is why the downstream mutant protein scrambles!";
      case "stop_loss":
        return "The STOP signal disappeared! The ribosome ignores the normal finish line and keeps adding amino acids, producing an abnormally long protein.";
      default:
        return "You have successfully synthesized a mutant structure. Compare the wild-type and mutated proteins side-by-side to understand variant pathology!";
    }
  };

  return (
    <div className="bg-slate-950/80 border border-slate-900 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden backdrop-blur-md space-y-8">
      {/* Background visual accents */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-indigo-500/10 rounded-full blur-[60px] pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-purple-500/5 rounded-full blur-[65px] pointer-events-none" />

      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-900">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 mb-2.5">
            <Activity className="w-3.5 h-3.5 animate-pulse text-indigo-400" />
            Active Visualization Suite
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
            Protein Visualization Chamber
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            From Code $\rightarrow$ Chain $\rightarrow$ Shape. Experience how genetic spelling edits remodel molecular structure.
          </p>
        </div>

        {/* Tab switcher */}
        <ProteinViewTabs
          activeMode={activeMode}
          onChangeMode={setActiveMode}
          isMutated={isMutated}
        />
      </div>

      {/* Main double column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Left / Center: Interactive visual render area */}
        <div className="lg:col-span-2 space-y-6">
          <AnimatePresence mode="wait">
            
            {/* 1. Code View */}
            {activeMode === "code" && (
              <motion.div
                key="code-view"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-5"
              >
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500 block">
                  Genetic Code Sequence
                </span>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-950/60 border border-slate-850 rounded-xl">
                    <span className="text-[9px] font-bold text-slate-500 uppercase block mb-1">Codon Counts</span>
                    <p className="text-lg font-black text-slate-200">
                      {isMutated ? mutatedCodons.length : originalCodons.length} triplets
                    </p>
                  </div>
                  <div className="p-4 bg-slate-950/60 border border-slate-850 rounded-xl">
                    <span className="text-[9px] font-bold text-slate-500 uppercase block mb-1">STOP Codon Status</span>
                    <p className="text-lg font-black text-slate-200">
                      {(isMutated ? mutatedAAs : originalAAs).includes("Stop") ? "Terminated normally" : "No stop marker detected"}
                    </p>
                  </div>
                </div>

                {/* Codons ribbon */}
                <div className="p-5 bg-slate-950/40 border border-slate-855 rounded-xl flex flex-wrap gap-2.5">
                  {(isMutated ? mutatedCodons : originalCodons).map((codon, idx) => (
                    <div
                      key={idx}
                      className={`
                        flex flex-col items-center px-3 py-2 rounded-lg border font-mono text-xs font-bold
                        ${
                          codon.isTranslated && !codon.aminoAcid?.isStop
                            ? "bg-indigo-950/20 border-indigo-500/20 text-indigo-300"
                            : codon.aminoAcid?.isStop
                            ? "bg-rose-950/20 border-rose-500/30 text-rose-400"
                            : "bg-slate-900 border-slate-800 text-slate-500"
                        }
                      `}
                    >
                      <span>{codon.codon}</span>
                      <span className="text-[8px] mt-1 text-slate-400 uppercase font-sans">
                        {codon.aminoAcid?.short || "???"}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* 2. 2D Bead Chain View */}
            {activeMode === "2d" && (
              <motion.div
                key="2d-view"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <Protein2DChain
                  aminoAcids={isMutated ? mutatedAAs : originalAAs}
                  changedResidueIndices={changedIndices}
                  mutationType={isMutated ? mutationResult?.classification : undefined}
                  isMutatedView={isMutated}
                />
              </motion.div>
            )}

            {/* 3. 3D Shape View */}
            {activeMode === "3d" && (
              <motion.div
                key="3d-view"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <Protein3DViewer
                  aminoAcids={isMutated ? mutatedAAs : originalAAs}
                  changedResidueIndices={changedIndices}
                  mutationType={isMutated ? mutationResult?.classification : undefined}
                  isMutatedView={isMutated}
                />
              </motion.div>
            )}

            {/* 4. Compare View */}
            {activeMode === "compare" && (
              <motion.div
                key="compare-view"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <ProteinComparisonView
                  originalAAs={originalAAs}
                  mutatedAAs={mutatedAAs}
                  mutationResult={mutationResult}
                />
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* Right sidebar: Dr. Codo Speech & Impact Analysis */}
        <div className="space-y-6">
          
          {/* Dr. Codo mini-panel */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 relative shadow-inner">
            <div className="flex items-center gap-3 mb-3.5">
              <span className="w-10 h-10 border border-emerald-500/40 bg-emerald-500/10 text-xl rounded-xl flex items-center justify-center select-none ring-2 ring-emerald-500/20 shadow-lg shadow-emerald-500/10">
                👨‍🔬
              </span>
              <div>
                <h4 className="text-xs font-bold text-slate-200 leading-none">Dr. Codo</h4>
                <span className="text-[8px] font-bold text-emerald-400 uppercase tracking-widest block mt-0.5">
                  Chamber Mode
                </span>
              </div>
            </div>

            <div className="bg-slate-950/60 border border-slate-850 rounded-xl p-3.5 text-[11px] leading-relaxed text-slate-300 relative shadow-inner">
              <div className="absolute top-3 -left-1.5 w-2.5 h-2.5 bg-slate-950 border-l border-b border-slate-850 rotate-45" />
              <p>{getCodoSpeech()}</p>
            </div>
          </div>

          {/* Impact Cascade panel */}
          <ProteinImpactPanel mutationResult={isMutated ? mutationResult : null} />

        </div>
      </div>

      {/* Bottom disclaimer & triggers */}
      <div className="pt-6 border-t border-slate-900 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <StructureDisclaimer />

        {onBackToLab && (
          <button
            onClick={onBackToLab}
            className="px-5 py-3 rounded-xl border border-slate-800 hover:border-slate-700 bg-slate-900 text-slate-300 hover:text-slate-200 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Mutation Lab
          </button>
        )}
      </div>
    </div>
  );
}
export default ProteinVisualizationChamber;
