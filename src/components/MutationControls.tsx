"use client";

import React, { useState, useEffect } from "react";
import { MutationOperation } from "../lib/mutationUtils";
import { Zap, Play, RotateCcw, AlertCircle, Info } from "lucide-react";

interface MutationControlsProps {
  sequence: string;
  onApplyMutation: (
    operation: MutationOperation,
    position: number,
    base: string
  ) => void;
  onResetMutation: () => void;
  isMutated: boolean;
}

export function MutationControls({
  sequence,
  onApplyMutation,
  onResetMutation,
  isMutated,
}: MutationControlsProps) {
  const [operation, setOperation] = useState<MutationOperation>("substitution");
  const [position, setPosition] = useState<number>(0);
  const [selectedBase, setSelectedBase] = useState<string>("A");

  // Keep position clamped inside bounds when sequence length changes
  useEffect(() => {
    if (sequence.length === 0) {
      const timer = setTimeout(() => setPosition(0), 0);
      return () => clearTimeout(timer);
    } else if (position >= sequence.length) {
      // Clamp to last position based on operation type
      const timer = setTimeout(() => {
        setPosition(Math.max(0, sequence.length - 1));
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [sequence.length, position]);

  const maxPosition = sequence.length > 0 
    ? (operation === "insertion" ? sequence.length : sequence.length - 1) 
    : 0;

  const currentBaseAtPosition = sequence && position < sequence.length ? sequence[position] : "";

  const handleApply = () => {
    if (!sequence) return;
    onApplyMutation(operation, position, selectedBase);
  };

  const handleRandom = () => {
    if (!sequence) return;
    const ops: MutationOperation[] = ["substitution", "insertion", "deletion"];
    const randomOp = ops[Math.floor(Math.random() * ops.length)];
    
    // Deletion requires at least 1 base
    const finalOp = randomOp === "deletion" && sequence.length <= 1 ? "substitution" : randomOp;
    
    const randomPos = finalOp === "insertion" 
      ? Math.floor(Math.random() * (sequence.length + 1))
      : Math.floor(Math.random() * sequence.length);

    const bases = ["A", "U", "G", "C"];
    let randomBase = bases[Math.floor(Math.random() * bases.length)];
    
    // Avoid substituting with the same base
    if (finalOp === "substitution" && sequence[randomPos] === randomBase) {
      const remainingBases = bases.filter(b => b !== sequence[randomPos]);
      randomBase = remainingBases[Math.floor(Math.random() * remainingBases.length)];
    }

    onApplyMutation(finalOp, randomPos, randomBase);
  };

  const baseColors = (base: string) => {
    switch (base) {
      case "A": return "border-rose-500/40 text-rose-300 bg-rose-500/10 hover:bg-rose-500/20";
      case "U": return "border-amber-500/40 text-amber-300 bg-amber-500/10 hover:bg-amber-500/20";
      case "G": return "border-emerald-500/40 text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20";
      case "C": return "border-sky-500/40 text-sky-300 bg-sky-500/10 hover:bg-sky-500/20";
      default: return "border-slate-500 text-slate-300 bg-slate-500/10";
    }
  };

  const activeBaseBorder = (base: string) => {
    if (selectedBase !== base) return "";
    switch (base) {
      case "A": return "ring-2 ring-rose-500/80 bg-rose-500/30 text-rose-100 border-rose-500";
      case "U": return "ring-2 ring-amber-500/80 bg-amber-500/30 text-amber-100 border-amber-500";
      case "G": return "ring-2 ring-emerald-500/80 bg-emerald-500/30 text-emerald-100 border-emerald-500";
      case "C": return "ring-2 ring-sky-500/80 bg-sky-500/30 text-sky-100 border-sky-500";
      default: return "";
    }
  };

  if (!sequence) {
    return (
      <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 shadow-2xl backdrop-blur-xl h-full flex flex-col items-center justify-center text-center text-slate-500">
        <AlertCircle className="w-10 h-10 opacity-30 mb-2 text-indigo-400" />
        <h3 className="font-bold text-slate-400 text-sm">Lab Chamber Inactive</h3>
        <p className="text-xs max-w-xs mt-1">
          Please add nucleotides or load a demo sequence in the playground to unlock the Mutation Lab.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 shadow-2xl backdrop-blur-xl flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
              <Zap className="w-5 h-5 text-indigo-400" />
              Mutation Chamber
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Simulate variants and model protein impact.
            </p>
          </div>
        </div>

        {/* Operation Picker Tabs */}
        <div className="grid grid-cols-3 gap-1 p-1 bg-slate-950/60 border border-slate-800 rounded-xl mb-5">
          {(["substitution", "insertion", "deletion"] as const).map((op) => (
            <button
              key={op}
              onClick={() => {
                setOperation(op);
                if (op === "insertion" && position > sequence.length) {
                  setPosition(sequence.length);
                } else if (op !== "insertion" && position >= sequence.length) {
                  setPosition(Math.max(0, sequence.length - 1));
                }
              }}
              className={`
                py-2 rounded-lg text-xs font-bold capitalize transition-all cursor-pointer
                ${
                  operation === op
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                    : "text-slate-400 hover:text-slate-200"
                }
              `}
            >
              {op}
            </button>
          ))}
        </div>

        {/* Position Slider & Indicator */}
        <div className="space-y-3 mb-5">
          <div className="flex justify-between items-center text-xs font-semibold">
            <span className="text-slate-400">Target Position:</span>
            <span className="text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
              {operation === "insertion" ? (
                <span>Slot {position + 1} (out of {sequence.length + 1})</span>
              ) : (
                <span>Base {position + 1}: <strong className="font-extrabold text-indigo-300">{currentBaseAtPosition}</strong></span>
              )}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <input
              type="range"
              min={0}
              max={maxPosition}
              value={position}
              onChange={(e) => setPosition(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>

          {/* Slider ticks context */}
          <div className="flex justify-between text-[9px] font-bold text-slate-600">
            <span>START (5{"'"})</span>
            <span>END (3{"'"})</span>
          </div>
        </div>

        {/* Nucleotide selection (for substitution and insertion) */}
        {operation !== "deletion" && (
          <div className="space-y-2 mb-5">
            <span className="text-xs font-semibold text-slate-400 block">
              {operation === "substitution" ? "Substitute to base:" : "Insert base:"}
            </span>
            <div className="flex gap-3">
              {["A", "U", "G", "C"].map((base) => (
                <button
                  key={base}
                  onClick={() => setSelectedBase(base)}
                  className={`
                    w-10 h-10 rounded-xl border font-bold text-sm flex items-center justify-center transition-all cursor-pointer
                    ${baseColors(base)} ${activeBaseBorder(base)}
                  `}
                >
                  {base}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Explain selected mutation */}
        <div className="p-3.5 bg-slate-950/40 border border-slate-800 rounded-xl flex gap-2 mb-5">
          <Info className="w-4.5 h-4.5 text-indigo-400 shrink-0 mt-0.5" />
          <p className="text-[11px] leading-relaxed text-slate-400">
            {operation === "substitution" && (
              <span>
                <strong>Substitution</strong> replaces the single base <strong>{currentBaseAtPosition}</strong> at index <strong>{position + 1}</strong> with <strong>{selectedBase}</strong>. This is a point mutation.
              </span>
            )}
            {operation === "insertion" && (
              <span>
                <strong>Insertion</strong> will squeeze an extra base <strong>{selectedBase}</strong> into slot <strong>{position + 1}</strong>. This increases sequence length and shifts the reading frame unless it is a multiple of 3.
              </span>
            )}
            {operation === "deletion" && (
              <span>
                <strong>Deletion</strong> will excise the base <strong>{currentBaseAtPosition}</strong> from position <strong>{position + 1}</strong>. This shortens sequence length and shifts the reading frame.
              </span>
            )}
          </p>
        </div>
      </div>

      {/* Primary Actions */}
      <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-slate-800">
        <button
          onClick={handleApply}
          className="flex-1 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-lg shadow-indigo-600/30 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          Apply Mutation
        </button>

        <button
          onClick={handleRandom}
          className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Zap className="w-3.5 h-3.5 text-amber-400" />
          Random Spike
        </button>

        {isMutated && (
          <button
            onClick={onResetMutation}
            className="px-4 py-3 bg-rose-950/20 border border-rose-500/20 hover:bg-rose-950/40 text-rose-300 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        )}
      </div>
    </div>
  );
}
