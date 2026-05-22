"use client";

import React from "react";
import { CodonTranslation } from "../lib/sequenceUtils";
import { motion } from "framer-motion";
import { HelpCircle, Star, ShieldAlert } from "lucide-react";

interface AminoAcidChainProps {
  codons: CodonTranslation[];
  highlightedAAIndex?: number;
}

export function AminoAcidChain({ codons, highlightedAAIndex }: AminoAcidChainProps) {
  // Extract only translated codons (up to and including the first stop codon)
  const translatedCodons = codons.filter((c) => c.isComplete && c.isTranslated);

  if (translatedCodons.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 border border-dashed border-slate-800 rounded-xl bg-slate-950/20 text-slate-500">
        <HelpCircle className="w-8 h-8 opacity-40 mb-2" />
        <p className="text-xs">No protein synthesized yet. Build a sequence starting with AUG!</p>
      </div>
    );
  }

  return (
    <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-md">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Synthesized Peptide Chain ({translatedCodons.filter(c => !c.aminoAcid?.isStop).length} residues)
        </h3>
        {translatedCodons.some(c => c.aminoAcid?.isStop) && (
          <span className="text-[10px] font-bold text-rose-400 bg-rose-500/10 border border-rose-500/20 px-2 py-0.5 rounded-full flex items-center gap-1">
            <ShieldAlert className="w-3 h-3" />
            Terminated Successfully
          </span>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-y-8 gap-x-2 py-4">
        {translatedCodons.map((codonObj, index) => {
          const aa = codonObj.aminoAcid;
          if (!aa) return null;

          const isFirst = index === 0;
          const isLast = index === translatedCodons.length - 1;
          const isHighlighted = highlightedAAIndex === codonObj.index;

          const isStart = aa.isStart;
          const isStop = aa.isStop;

          // Visual theme for the bead based on type
          let bgClass = "bg-indigo-600 text-white shadow-indigo-500/20";
          let borderClass = "border-indigo-400";
          let glowClass = "shadow-[0_0_15px_rgba(99,102,241,0.2)]";

          if (isStart) {
            bgClass = "bg-emerald-600 text-white shadow-emerald-500/20";
            borderClass = "border-emerald-400";
            glowClass = "shadow-[0_0_20px_rgba(16,185,129,0.3)]";
          } else if (isStop) {
            bgClass = "bg-rose-600 text-white shadow-rose-500/20";
            borderClass = "border-rose-400";
            glowClass = "shadow-[0_0_20px_rgba(244,63,94,0.3)]";
          }

          if (isHighlighted) {
            borderClass = "border-amber-400 ring-2 ring-amber-400/50";
            glowClass = "shadow-[0_0_25px_rgba(245,158,11,0.4)] scale-[1.08]";
          }

          return (
            <React.Fragment key={codonObj.index}>
              {/* Amino Acid Bead */}
              <div className="flex flex-col items-center">
                <motion.div
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 20,
                    delay: index * 0.05,
                  }}
                  className={`
                    relative w-14 h-14 rounded-full border-2 flex items-center justify-center font-bold text-xs select-none
                    ${bgClass} ${borderClass} ${glowClass} transition-all duration-300
                  `}
                >
                  {isStart && (
                    <Star className="absolute -top-1 -right-1 w-4 h-4 fill-amber-400 text-amber-400 animate-pulse" />
                  )}
                  {aa.short}

                  {/* Bubble effect highlight */}
                  <span className="absolute top-1 left-1.5 w-3 h-1.5 bg-white/30 rounded-full rotate-[-15deg] pointer-events-none" />
                </motion.div>

                {/* Sub-label showing codon and full name */}
                <div className="text-center mt-2 flex flex-col">
                  <span className="text-[10px] text-indigo-300 font-bold uppercase">
                    {aa.short}
                  </span>
                  <span className="text-[8px] text-slate-500 max-w-[80px] truncate" title={aa.full}>
                    {aa.full}
                  </span>
                </div>
              </div>

              {/* Peptide Bond Line between beads */}
              {!isLast && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="h-1 w-8 bg-gradient-to-r from-indigo-500/60 to-indigo-500/60 rounded self-center -mt-6"
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
