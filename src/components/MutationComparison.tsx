"use client";

import React from "react";
import { translateSequence, CodonTranslation } from "../lib/sequenceUtils";
import { MutationResult } from "../lib/mutationUtils";
import { ShieldCheck, Info } from "lucide-react";

interface MutationComparisonProps {
  originalSeq: string;
  mutatedSeq: string;
  mutationResult: MutationResult | null;
}

export function MutationComparison({
  originalSeq,
  mutatedSeq,
  mutationResult,
}: MutationComparisonProps) {
  const originalCodons = translateSequence(originalSeq);
  const mutatedCodons = translateSequence(mutatedSeq);

  if (!mutatedSeq || !mutationResult || mutationResult.classification === "no_change") {
    return (
      <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 shadow-2xl backdrop-blur-xl flex flex-col items-center justify-center py-12 text-center text-slate-500">
        <ShieldCheck className="w-12 h-12 opacity-35 mb-2 text-indigo-400" />
        <h3 className="font-bold text-slate-400 text-sm">Comparison Engine Ready</h3>
        <p className="text-xs max-w-sm mt-1">
          Apply a mutation in the Chamber above to run a molecular sequence alignment and see original vs mutant changes highlighted in real-time.
        </p>
      </div>
    );
  }

  // Highlight index calculations
  const diffPosition = mutationResult.position;
  const changedCodonIndex = mutationResult.changedCodonIndex;

  // Let's render a side-by-side or stacked grid that aligns codons and bases
  return (
    <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 shadow-2xl backdrop-blur-xl">
      <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2 mb-5">
        <Info className="w-5 h-5 text-indigo-400" />
        Molecular Sequence Alignment
      </h2>

      <div className="space-y-6">
        {/* Nucleotide level comparison */}
        <div>
          <h3 className="text-xs font-semibold uppercase text-slate-400 tracking-wider mb-3">
            Nucleotide Alignment (5' → 3')
          </h3>
          <div className="space-y-2 font-mono text-sm">
            {/* Original Strand */}
            <div className="flex items-center gap-3">
              <span className="w-16 text-slate-500 font-sans text-xs font-bold shrink-0">Original:</span>
              <div className="flex flex-wrap gap-1 bg-slate-950/40 p-2 rounded-lg border border-slate-800/50 flex-1 overflow-x-auto">
                {originalSeq.split("").map((char, idx) => {
                  const isMutSite = idx === diffPosition;
                  return (
                    <span
                      key={`orig-${idx}`}
                      className={`
                        w-6 h-6 flex items-center justify-center rounded font-bold text-xs select-none
                        ${
                          isMutSite
                            ? "bg-rose-500/20 text-rose-300 border border-rose-500/40 shadow-sm"
                            : "text-slate-400"
                        }
                      `}
                    >
                      {char}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Mutant Strand */}
            <div className="flex items-center gap-3">
              <span className="w-16 text-slate-500 font-sans text-xs font-bold shrink-0">Mutant:</span>
              <div className="flex flex-wrap gap-1 bg-slate-950/40 p-2 rounded-lg border border-slate-800/50 flex-1 overflow-x-auto">
                {mutatedSeq.split("").map((char, idx) => {
                  // If substitution, highlight mutated site.
                  // For indels, highlight everything downstream or the changed boundary.
                  let isMutSite = false;
                  if (mutationResult.operation === "substitution") {
                    isMutSite = idx === diffPosition;
                  } else {
                    isMutSite = idx >= diffPosition;
                  }

                  return (
                    <span
                      key={`mut-${idx}`}
                      className={`
                        w-6 h-6 flex items-center justify-center rounded font-bold text-xs select-none
                        ${
                          isMutSite
                            ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 shadow-sm"
                            : "text-slate-400"
                        }
                      `}
                    >
                      {char}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Codon & Amino Acid Alignment */}
        <div>
          <h3 className="text-xs font-semibold uppercase text-slate-400 tracking-wider mb-3">
            Codon & Translation Alignment
          </h3>
          <div className="space-y-4">
            {/* Original translations */}
            <div className="flex flex-col md:flex-row md:items-center gap-3">
              <span className="w-16 text-slate-500 text-xs font-bold shrink-0">Original:</span>
              <div className="flex flex-wrap gap-3 p-3 bg-slate-950/40 border border-slate-800/50 rounded-xl flex-1">
                {originalCodons.map((codonObj, idx) => {
                  const isChangedCodon = idx === changedCodonIndex;
                  const isStop = codonObj.aminoAcid?.isStop;
                  const isStart = codonObj.aminoAcid?.isStart;

                  return (
                    <div
                      key={`orig-c-${idx}`}
                      className={`
                        flex flex-col items-center px-2 py-1 rounded-lg border transition-all
                        ${
                          isChangedCodon
                            ? "border-rose-500/30 bg-rose-500/5"
                            : "border-transparent"
                        }
                      `}
                    >
                      <span className="font-mono text-xs font-bold text-slate-400">
                        {codonObj.codon}
                      </span>
                      <span
                        className={`text-[10px] font-bold mt-1 ${
                          isStart
                            ? "text-emerald-400"
                            : isStop
                            ? "text-rose-400"
                            : !codonObj.isTranslated
                            ? "text-slate-600 line-through"
                            : "text-slate-300"
                        }`}
                      >
                        {codonObj.isComplete ? codonObj.aminoAcid?.short || "???" : "..."}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Mutant translations */}
            <div className="flex flex-col md:flex-row md:items-center gap-3">
              <span className="w-16 text-slate-500 text-xs font-bold shrink-0">Mutated:</span>
              <div className="flex flex-wrap gap-3 p-3 bg-slate-950/40 border border-slate-800/50 rounded-xl flex-1">
                {mutatedCodons.map((codonObj, idx) => {
                  // For substitution, highlight the single codon changed.
                  // For frameshift, highlight all downstream codons.
                  let isChangedCodon = false;
                  if (mutationResult.classification === "frameshift") {
                    isChangedCodon = idx >= (changedCodonIndex || 0);
                  } else {
                    isChangedCodon = idx === changedCodonIndex;
                  }

                  const isStop = codonObj.aminoAcid?.isStop;
                  const isStart = codonObj.aminoAcid?.isStart;

                  return (
                    <div
                      key={`mut-c-${idx}`}
                      className={`
                        flex flex-col items-center px-2 py-1 rounded-lg border transition-all
                        ${
                          isChangedCodon
                            ? "border-indigo-500/30 bg-indigo-500/5"
                            : "border-transparent"
                        }
                      `}
                    >
                      <span className="font-mono text-xs font-bold text-slate-400">
                        {codonObj.codon}
                      </span>
                      <span
                        className={`text-[10px] font-bold mt-1 ${
                          isStart
                            ? "text-emerald-400"
                            : isStop
                            ? "text-rose-400"
                            : !codonObj.isTranslated
                            ? "text-slate-600 line-through"
                            : "text-indigo-300"
                        }`}
                      >
                        {codonObj.isComplete ? codonObj.aminoAcid?.short || "???" : "..."}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
