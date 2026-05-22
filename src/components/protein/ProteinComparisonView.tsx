"use client";

import React from "react";
import { MutationResult } from "../../lib/mutationUtils";
import { getAminoAcidProperty } from "../../lib/aminoAcidProperties";
import { getProteinLength, getPropertyChange } from "../../lib/proteinVisualizationUtils";
import { ShieldCheck, Flame, AlertOctagon, HelpCircle, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface ProteinComparisonViewProps {
  originalAAs: string[];
  mutatedAAs: string[];
  mutationResult: MutationResult | null;
}

export function ProteinComparisonView({
  originalAAs,
  mutatedAAs,
  mutationResult,
}: ProteinComparisonViewProps) {
  if (!mutationResult) {
    return (
      <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-8 text-center text-slate-500 flex flex-col items-center justify-center min-h-[300px]">
        <HelpCircle className="w-10 h-10 opacity-30 mb-2 text-indigo-400" />
        <h3 className="text-xs font-bold text-slate-400 uppercase">Comparison Chamber Ready</h3>
        <p className="text-[11px] max-w-sm mt-1 leading-normal">
          First create a mutation using the molecular mutation controls below, then return here to view a side-by-side structural comparison.
        </p>
      </div>
    );
  }

  const { classification, originalAminoAcid, mutatedAminoAcid } = mutationResult;

  const originalLength = getProteinLength(originalAAs);
  const mutatedLength = getProteinLength(mutatedAAs);

  const getMutantMessage = () => {
    switch (classification) {
      case "silent":
        return {
          title: "Silent Preserved Structure",
          text: "The nucleotide sequence changed, but it translates to the exact same amino acid chain! The protein structure is completely unchanged.",
          style: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
          icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
        };
      case "missense":
        let changeLabel = "";
        if (originalAminoAcid && mutatedAminoAcid) {
          const detail = getPropertyChange(originalAminoAcid.short, mutatedAminoAcid.short);
          changeLabel = `[ ${originalAminoAcid.short} ] to [ ${mutatedAminoAcid.short} ] altered the chemical category from ${detail.originalCategoryLabel} to ${detail.mutatedCategoryLabel}.`;
        }
        return {
          title: "Missense Residue Swap",
          text: `One amino acid was substituted in the sequence. ${changeLabel} This can reshape the local folding structure depending on active site coordinates.`,
          style: "bg-amber-500/10 text-amber-300 border-amber-500/20",
          icon: <AlertOctagon className="w-5 h-5 text-amber-400" />,
        };
      case "nonsense":
        return {
          title: "Nonsense Early Truncation",
          text: `A codon was mutated into an early STOP signal. Ribosomal translation stopped too early, yielding a shorter, likely nonfunctional protein (length cut from ${originalLength} to ${mutatedLength}).`,
          style: "bg-rose-500/10 text-rose-300 border-rose-500/20",
          icon: <AlertOctagon className="w-5 h-5 text-rose-400 animate-pulse" />,
        };
      case "frameshift":
        return {
          title: "Frameshift Coding Chaos",
          text: "The base reading frame shifted, scrambing every codon downstream of the mutation. The entire chemical sequence of the protein after this point has changed!",
          style: "bg-rose-500/15 text-rose-300 border-rose-500/30 animate-pulse",
          icon: <Flame className="w-5 h-5 text-rose-400" />,
        };
      case "stop_loss":
        return {
          title: "Stop-Loss Extension",
          text: "The standard STOP codon was deleted or mutated. The ribosome keeps translating downstream nucleotides, producing an abnormally long peptide tail.",
          style: "bg-fuchsia-500/10 text-fuchsia-300 border-fuchsia-500/20",
          icon: <AlertOctagon className="w-5 h-5 text-fuchsia-400" />,
        };
      case "in_frame_deletion":
      case "in_frame_insertion":
        return {
          title: "In-Frame Indel",
          text: "Three bases (or multiples of 3) were inserted or deleted. This preserves the reading frame but directly adds or removes amino acid loops from the structure.",
          style: "bg-sky-500/10 text-sky-300 border-sky-500/20",
          icon: <ShieldCheck className="w-5 h-5 text-sky-400" />,
        };
      default:
        return {
          title: "Mutation Variant",
          text: "A mutation was successfully synthesized. Study the side-by-side details below.",
          style: "bg-slate-800/80 text-slate-300 border-slate-700",
          icon: <HelpCircle className="w-5 h-5 text-slate-400" />,
        };
    }
  };

  const message = getMutantMessage();

  return (
    <div className="space-y-6">
      {/* Educational message banner */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`p-4 rounded-xl border flex gap-3 items-start ${message.style}`}
      >
        <div className="shrink-0 mt-0.5">{message.icon}</div>
        <div>
          <h4 className="font-extrabold text-xs uppercase tracking-wider mb-0.5">
            {message.title}
          </h4>
          <p className="text-xs leading-relaxed opacity-90">{message.text}</p>
        </div>
      </motion.div>

      {/* Side-by-side dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left: Original Protein */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
            <span className="text-xs font-black text-slate-400 uppercase tracking-wide">
              Wild-Type (Original)
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-slate-950 font-bold text-slate-500 border border-slate-800">
              Normal Strand
            </span>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-slate-950/40 border border-slate-800/60 rounded-xl">
              <span className="text-[8px] font-bold text-slate-500 uppercase">Peptide Length</span>
              <p className="text-sm font-black text-slate-200">{originalLength} aa</p>
            </div>
            <div className="p-3 bg-slate-950/40 border border-slate-800/60 rounded-xl">
              <span className="text-[8px] font-bold text-slate-500 uppercase">STOP Codon</span>
              <p className="text-sm font-black text-slate-200">
                {originalAAs.includes("Stop") ? "Position " + (originalAAs.indexOf("Stop") + 1) : "None"}
              </p>
            </div>
          </div>

          {/* Connected mini chain list */}
          <div className="space-y-1">
            <span className="text-[9px] font-bold text-slate-500 uppercase">Peptide Chain:</span>
            <div className="flex flex-wrap gap-1.5 p-3 bg-slate-950/40 border border-slate-800 rounded-xl max-h-[120px] overflow-y-auto">
              {originalAAs.map((aa, idx) => {
                const prop = getAminoAcidProperty(aa);
                return (
                  <span
                    key={idx}
                    className={`text-[10px] font-bold px-2 py-0.5 rounded border ${prop.colorClass}`}
                  >
                    {aa}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Mutant Protein */}
        <div className="bg-slate-900/60 border border-slate-850 rounded-2xl p-5 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-800/85 pb-2">
            <span className="text-xs font-black text-indigo-300 uppercase tracking-wide">
              Mutant (Synthesized)
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-500/10 font-bold text-indigo-400 border border-indigo-500/20">
              Altered Strand
            </span>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-slate-950/40 border border-slate-800/65 rounded-xl">
              <span className="text-[8px] font-bold text-slate-500 uppercase">Peptide Length</span>
              <p className={`text-sm font-black ${originalLength !== mutatedLength ? "text-rose-400 font-extrabold" : "text-slate-200"}`}>
                {mutatedLength} aa
                {originalLength !== mutatedLength && (
                  <span className="text-[10px] font-medium ml-1">
                    ({mutatedLength > originalLength ? `+${mutatedLength - originalLength}` : `${mutatedLength - originalLength}`})
                  </span>
                )}
              </p>
            </div>
            <div className="p-3 bg-slate-950/40 border border-slate-800/65 rounded-xl">
              <span className="text-[8px] font-bold text-slate-500 uppercase">STOP Codon</span>
              <p className="text-sm font-black text-slate-200">
                {mutatedAAs.includes("Stop") ? "Position " + (mutatedAAs.indexOf("Stop") + 1) : "None"}
              </p>
            </div>
          </div>

          {/* Connected mini chain list */}
          <div className="space-y-1">
            <span className="text-[9px] font-bold text-slate-500 uppercase">Peptide Chain:</span>
            <div className="flex flex-wrap gap-1.5 p-3 bg-slate-950/40 border border-slate-800 rounded-xl max-h-[120px] overflow-y-auto">
              {mutatedAAs.map((aa, idx) => {
                const prop = getAminoAcidProperty(aa);
                const isChanged = originalAAs[idx] !== aa;
                return (
                  <span
                    key={idx}
                    className={`text-[10px] font-bold px-2 py-0.5 rounded border transition-all ${
                      isChanged
                        ? "bg-rose-500/20 text-rose-300 border-rose-500/50 shadow-[0_0_8px_rgba(244,63,94,0.2)] animate-pulse"
                        : prop.colorClass
                    }`}
                  >
                    {aa}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

      </div>

      {/* Specific Chemical comparison panel (for Missense variants) */}
      {classification === "missense" && originalAminoAcid && mutatedAminoAcid && (
        <div className="p-5 bg-indigo-950/15 border border-indigo-500/20 rounded-2xl space-y-4">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-indigo-400 block">
            Biochemical Transition Analysis
          </span>
          <div className="flex flex-col sm:flex-row items-center gap-6 justify-center py-2">
            
            {/* Original AA */}
            <div className="text-center bg-slate-950/50 border border-slate-850 p-4 rounded-xl w-36">
              <span className="text-[9px] text-slate-500 uppercase block font-bold">Original</span>
              <span className="text-lg font-black text-slate-200 block">{originalAminoAcid.short}</span>
              <span className="text-[10px] font-medium text-slate-400 capitalize">
                {getAminoAcidProperty(originalAminoAcid.short).categoryLabel}
              </span>
            </div>

            <ArrowRight className="w-6 h-6 text-indigo-400 shrink-0 hidden sm:block animate-pulse" />

            {/* Mutated AA */}
            <div className="text-center bg-indigo-950/40 border border-indigo-500/30 p-4 rounded-xl w-36 shadow-lg">
              <span className="text-[9px] text-indigo-400 uppercase block font-bold">Mutated</span>
              <span className="text-lg font-black text-indigo-200 block">{mutatedAminoAcid.short}</span>
              <span className="text-[10px] font-bold text-indigo-300 capitalize">
                {getAminoAcidProperty(mutatedAminoAcid.short).categoryLabel}
              </span>
            </div>

          </div>
          
          <p className="text-xs text-slate-300 text-center italic leading-relaxed max-w-xl mx-auto border-t border-slate-900 pt-3">
            {getPropertyChange(originalAminoAcid.short, mutatedAminoAcid.short).beginnerExplanation}
          </p>
        </div>
      )}
    </div>
  );
}
export default ProteinComparisonView;
