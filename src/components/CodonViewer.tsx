"use client";

import React, { useState } from "react";
import { CodonTranslation } from "../lib/sequenceUtils";
import { NucleotideTile } from "./NucleotideTile";
import { motion } from "framer-motion";
import { HelpCircle } from "lucide-react";

interface CodonViewerProps {
  codons: CodonTranslation[];
  highlightedCodonIndex?: number;
}

export function CodonViewer({ codons, highlightedCodonIndex }: CodonViewerProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  if (codons.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 border border-dashed border-slate-800 rounded-xl bg-slate-950/20 text-slate-500">
        <HelpCircle className="w-8 h-8 opacity-40 mb-2" />
        <p className="text-xs">No sequence entered yet. Add some bases above to see codon triplets!</p>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-6 items-center justify-start p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-md">
      {codons.map((codonObj, cIndex) => {
        const isHighlighted = highlightedCodonIndex === cIndex;
        const isHovered = hoveredIndex === cIndex;
        const isStart = codonObj.aminoAcid?.isStart;
        const isStop = codonObj.aminoAcid?.isStop;

        // Custom borders and badges for start/stop codons
        let codonBorderClass = "border-slate-800 bg-slate-950/40";
        let badge = null;

        if (codonObj.isComplete) {
          if (isStart) {
            codonBorderClass = "border-emerald-500/40 bg-emerald-950/20 shadow-[0_0_15px_rgba(16,185,129,0.05)]";
            badge = <span className="absolute -top-2.5 left-2 px-1.5 py-0.5 rounded text-[8px] font-extrabold uppercase tracking-wide bg-emerald-500 text-emerald-950">START</span>;
          } else if (isStop) {
            codonBorderClass = "border-rose-500/40 bg-rose-950/20 shadow-[0_0_15px_rgba(244,63,94,0.05)]";
            badge = <span className="absolute -top-2.5 left-2 px-1.5 py-0.5 rounded text-[8px] font-extrabold uppercase tracking-wide bg-rose-500 text-rose-950">STOP</span>;
          } else if (!codonObj.isTranslated) {
            codonBorderClass = "border-slate-800/50 bg-slate-950/10 opacity-50";
            badge = <span className="absolute -top-2.5 left-2 px-1.5 py-0.5 rounded text-[8px] font-bold bg-slate-800 text-slate-400">SILENT</span>;
          }
        } else {
          codonBorderClass = "border-dashed border-slate-700/50 bg-slate-950/10 opacity-60";
          badge = <span className="absolute -top-2.5 left-2 px-1.5 py-0.5 rounded text-[8px] font-medium bg-slate-900 border border-slate-800 text-slate-500">INCOMPLETE</span>;
        }

        if (isHighlighted) {
          codonBorderClass = "border-indigo-500 bg-indigo-950/20 ring-2 ring-indigo-500/20 shadow-[0_0_15px_rgba(99,102,241,0.2)]";
        }

        return (
          <div
            key={codonObj.index}
            className="relative"
            onMouseEnter={() => setHoveredIndex(cIndex)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {badge}

            {/* Codon Block Capsule */}
            <motion.div
              layout
              className={`
                flex items-center gap-1.5 px-3 py-4 rounded-xl border transition-all duration-300
                ${codonBorderClass}
              `}
            >
              {codonObj.codon.split("").map((base, bIndex) => (
                <NucleotideTile
                  key={bIndex}
                  base={base}
                  size="sm"
                  highlighted={isHighlighted}
                />
              ))}

              {/* Pad incomplete codon visually */}
              {codonObj.codon.length < 3 &&
                Array.from({ length: 3 - codonObj.codon.length }).map((_, padIdx) => (
                  <div
                    key={`pad-${padIdx}`}
                    className="w-8 h-8 border border-dashed border-slate-800 text-slate-700 rounded-lg flex items-center justify-center font-bold text-xs bg-slate-950/20"
                  >
                    _
                  </div>
                ))}
            </motion.div>

            {/* Micro Codon Translation Label below capsule */}
            <div className="text-center mt-1.5 flex flex-col items-center">
              <span className="text-[10px] text-slate-500 font-semibold tracking-wider">
                Codon {codonObj.index + 1}
              </span>
              <span
                className={`text-xs font-bold mt-0.5 ${
                  isStart
                    ? "text-emerald-400"
                    : isStop
                    ? "text-rose-400"
                    : !codonObj.isTranslated
                    ? "text-slate-500 line-through"
                    : "text-indigo-300"
                }`}
              >
                {codonObj.isComplete
                  ? codonObj.aminoAcid?.short || "???"
                  : "..."}
              </span>
            </div>

            {/* Hover Tooltip/Detail Card */}
            {isHovered && codonObj.isComplete && codonObj.aminoAcid && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="absolute z-30 bottom-full left-1/2 -translate-x-1/2 mb-3 w-48 p-3 bg-slate-950 border border-slate-800 rounded-xl shadow-2xl text-left pointer-events-none"
              >
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-xs font-bold text-slate-100">{codonObj.codon}</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 font-bold uppercase tracking-wider">
                    {codonObj.aminoAcid.short}
                  </span>
                </div>
                <div className="text-[11px] text-slate-300">
                  <span className="font-semibold text-slate-400">Chemical Name:</span>{" "}
                  <span className="text-slate-200">{codonObj.aminoAcid.full}</span>
                </div>
                <div className="text-[10px] mt-1 text-slate-400 leading-normal">
                  {isStart && "Universal Translation START codon."}
                  {isStop && "Ribosome release stop signal."}
                  {!isStart && !isStop && codonObj.isTranslated && "Translated into peptide chain."}
                  {!codonObj.isTranslated && "Ignored because it sits after a stop signal."}
                </div>
              </motion.div>
            )}
          </div>
        );
      })}
    </div>
  );
}
