"use client";

import React, { useState } from "react";
import { NucleotideTile } from "./NucleotideTile";
import { normalizeSequence } from "../lib/sequenceUtils";
import { RotateCcw, Trash2, Shuffle, Sparkles, HelpCircle as HelpIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Impure helper pulled outside React component to maintain strict hook rendering purity
function generateRandomSequence(): string {
  const bases = ["A", "U", "G", "C"];
  const codonCount = Math.floor(Math.random() * 3) + 4; // 4 to 6 codons
  let randomSeq = "AUG"; // Starts with AUG
  for (let i = 0; i < (codonCount - 2) * 3; i++) {
    randomSeq += bases[Math.floor(Math.random() * bases.length)];
  }
  // Randomly select UAA, UAG, or UGA for the stop codon
  const stops = ["UAA", "UAG", "UGA"];
  randomSeq += stops[Math.floor(Math.random() * stops.length)];
  return randomSeq;
}

interface SequenceBuilderProps {
  sequence: string;
  onChange: (newSeq: string) => void;
  onTConversion: (hasConverted: boolean) => void;
}

export function SequenceBuilder({ sequence, onChange, onTConversion }: SequenceBuilderProps) {
  const [textInput, setTextInput] = useState("");
  const [showDirectInput, setShowDirectInput] = useState(false);
  const [notification, setNotification] = useState<{ text: string; type: "success" | "warn" | "info" } | null>(null);

  // Append a base to the sequence
  const appendBase = (base: "A" | "U" | "G" | "C") => {
    const updated = sequence + base;
    onChange(updated);
    setTextInput(updated);
    triggerNotification(`Added base: ${base}`, "info");
  };

  // Remove the last base
  const handleUndo = () => {
    if (sequence.length === 0) return;
    const updated = sequence.slice(0, -1);
    onChange(updated);
    setTextInput(updated);
    triggerNotification("Removed last base", "info");
  };

  // Clear everything
  const handleClear = () => {
    onChange("");
    setTextInput("");
    triggerNotification("Cleared sequence", "warn");
  };

  // Load standard demo sequence
  const handleLoadDemo = () => {
    const demo = "AUGGAAUUUCCGUAA";
    onChange(demo);
    setTextInput(demo);
    triggerNotification("Loaded standard demo sequence!", "success");
  };

  // Load a random sequence (multiples of 3, around 9-18 bases long)
  const handleLoadRandom = () => {
    const randomSeq = generateRandomSequence();
    onChange(randomSeq);
    setTextInput(randomSeq);
    triggerNotification("Generated a randomized valid mRNA sequence!", "success");
  };

  // Handle manual typing/pasting
  const handleTextInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setTextInput(val);

    const { normalized, convertedT, invalidCharsRemoved } = normalizeSequence(val);
    onChange(normalized);
    onTConversion(convertedT);

    if (convertedT && invalidCharsRemoved) {
      triggerNotification("Converted 'T' to 'U' & removed invalid letters.", "warn");
    } else if (convertedT) {
      triggerNotification("DNA 'T' detected! Converted to RNA 'U'.", "warn");
    } else if (invalidCharsRemoved) {
      triggerNotification("Removed non-RNA characters.", "info");
    }
  };

  const triggerNotification = (text: string, type: "success" | "warn" | "info") => {
    setNotification({ text, type });
    setTimeout(() => {
      setNotification(null);
    }, 2500);
  };

  return (
    <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 shadow-2xl backdrop-blur-xl relative">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-400" />
            Nucleotide Playground
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Construct mRNA strands by tapping base tiles or writing direct nucleotide codes.
          </p>
        </div>

        {/* Quick controls */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={handleLoadDemo}
            className="px-3 py-1.5 rounded-lg border border-indigo-500/20 bg-indigo-500/5 hover:bg-indigo-500/10 text-indigo-300 text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
          >
            Load Demo
          </button>
          <button
            onClick={handleLoadRandom}
            className="px-3 py-1.5 rounded-lg border border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/10 text-emerald-300 text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" />
            Randomize
          </button>
          <button
            onClick={() => setShowDirectInput(!showDirectInput)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              showDirectInput
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                : "border border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            {showDirectInput ? "Tactile Mode" : "Keyboard Input"}
          </button>
        </div>
      </div>

      {/* Main Builder Surface */}
      <div className="mb-6">
        <AnimatePresence mode="wait">
          {!showDirectInput ? (
            <motion.div
              key="tiles"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="min-h-[100px] flex items-center flex-wrap gap-x-2 gap-y-7 p-4 bg-slate-950/40 border border-slate-800/80 rounded-xl overflow-x-auto relative shadow-inner"
            >
              {sequence.length === 0 ? (
                <div className="flex flex-col items-center justify-center w-full text-slate-500 text-center select-none py-2">
                  <HelpIcon className="w-6 h-6 opacity-30 mb-1" />
                  <span className="text-xs">mRNA strand is empty. Add bases below!</span>
                </div>
              ) : (
                sequence.split("").map((base, idx) => (
                  <NucleotideTile
                    key={idx}
                    base={base}
                    index={idx}
                    onDelete={() => {
                      const updated = sequence.slice(0, idx) + sequence.slice(idx + 1);
                      onChange(updated);
                      setTextInput(updated);
                    }}
                  />
                ))
              )}
            </motion.div>
          ) : (
            <motion.div
              key="keyboard"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="relative"
            >
              <textarea
                value={textInput}
                onChange={handleTextInputChange}
                placeholder="Paste or type nucleotide sequence here (e.g. AUGGAAUUUCCGUAA or DNA sequence ATGGAATTTCCGTAA)"
                className="w-full min-h-[100px] bg-slate-950/60 border border-slate-800 rounded-xl p-4 text-slate-200 text-sm font-mono tracking-widest placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none uppercase"
              />
              <span className="absolute bottom-3 right-3 text-[10px] text-slate-500 font-bold bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                {sequence.length} bases
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Input Keys (A, U, G, C buttons) */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => appendBase("A")}
            className="w-14 h-14 rounded-2xl bg-rose-500/10 border-2 border-rose-500/40 hover:bg-rose-500 hover:text-rose-950 hover:shadow-lg hover:shadow-rose-500/20 text-rose-300 font-extrabold text-xl flex items-center justify-center transition-all cursor-pointer"
          >
            A
          </button>
          <button
            onClick={() => appendBase("U")}
            className="w-14 h-14 rounded-2xl bg-amber-500/10 border-2 border-amber-500/40 hover:bg-amber-500 hover:text-amber-950 hover:shadow-lg hover:shadow-amber-500/20 text-amber-300 font-extrabold text-xl flex items-center justify-center transition-all cursor-pointer"
          >
            U
          </button>
          <button
            onClick={() => appendBase("G")}
            className="w-14 h-14 rounded-2xl bg-emerald-500/10 border-2 border-emerald-500/40 hover:bg-emerald-500 hover:text-emerald-950 hover:shadow-lg hover:shadow-emerald-500/20 text-emerald-300 font-extrabold text-xl flex items-center justify-center transition-all cursor-pointer"
          >
            G
          </button>
          <button
            onClick={() => appendBase("C")}
            className="w-14 h-14 rounded-2xl bg-sky-500/10 border-2 border-sky-500/40 hover:bg-sky-500 hover:text-sky-950 hover:shadow-lg hover:shadow-sky-500/20 text-sky-300 font-extrabold text-xl flex items-center justify-center transition-all cursor-pointer"
          >
            C
          </button>
        </div>

        {/* Builder Utilities */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleUndo}
            disabled={sequence.length === 0}
            className="px-4 py-3 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:pointer-events-none text-slate-200 border border-slate-700 rounded-xl flex items-center gap-1.5 text-xs font-bold transition-all cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Undo Last
          </button>
          <button
            onClick={handleClear}
            disabled={sequence.length === 0}
            className="px-4 py-3 bg-rose-950/20 hover:bg-rose-950/40 border border-rose-500/20 disabled:opacity-40 disabled:pointer-events-none text-rose-300 rounded-xl flex items-center gap-1.5 text-xs font-bold transition-all cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Reset All
          </button>
        </div>
      </div>

      {/* Floating Notifications */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className={`
              absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-2 rounded-xl text-xs font-semibold shadow-xl border
              ${
                notification.type === "success"
                  ? "bg-emerald-950 border-emerald-500/30 text-emerald-300 shadow-emerald-950/40"
                  : notification.type === "warn"
                  ? "bg-amber-950 border-amber-500/30 text-amber-300 shadow-amber-950/40"
                  : "bg-slate-900 border-slate-700 text-slate-300 shadow-slate-950/40"
              }
            `}
          >
            {notification.text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
