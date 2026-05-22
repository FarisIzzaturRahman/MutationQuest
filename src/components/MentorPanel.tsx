"use client";

import React, { useState } from "react";
import { MentorResponse, MentorContext, generateMentorExplanation } from "../lib/mentorUtils";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, HelpCircle, MessageSquare, Lightbulb, RefreshCw, Layers } from "lucide-react";

interface MentorPanelProps {
  mentorContext: MentorContext;
  onSelectQuest: (questId: string) => void;
}

export function MentorPanel({ mentorContext, onSelectQuest }: MentorPanelProps) {
  const [explainSimpler, setExplainSimpler] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const response = generateMentorExplanation(mentorContext);
  const { classification } = mentorContext.mutationResult || {};

  // Simple, kid-friendly molecular analogies for "Explain Simpler" toggle
  const getSimplerAnalogy = (classif: typeof classification | "no_start" | "incomplete") => {
    if (!mentorContext.sequence) {
      return "Hello! Think of mRNA as a cooking recipe. Nucleotides are the individual letters. We need letters to spell words (codons) that tell us what ingredients (amino acids) to add to our delicious protein cake!";
    }
    
    // Check start codon first
    const hasStartCodon = mentorContext.sequence.toUpperCase().startsWith("AUG");
    if (!hasStartCodon && mentorContext.sequence.length >= 3) {
      return "Without AUG at the start, the ribosome is like a delivery truck sitting at a dark red light. It refuses to drive! We need that AUG green light to get our protein factory moving.";
    }

    // Check incomplete codon
    const lastCodon = mentorContext.codons[mentorContext.codons.length - 1];
    if (lastCodon && !lastCodon.isComplete) {
      return "An incomplete codon is like a word missing its final letter (e.g. spelling 'ca' instead of 'cat'). The ribosome gets confused and ignores it until you supply the final letter!";
    }

    switch (classif) {
      case "silent":
        return "Think of this like changing a word's spelling from 'color' to 'colour'. It looks slightly different on paper, but it tells the cell to build the exact same thing! No harm done.";
      case "missense":
        return "This is like swapping salt for sugar in a cookie recipe. You still get a cookie, but it tastes completely different! Swapping one amino acid can warp the whole protein's shape.";
      case "nonsense":
        return "This is like putting a giant FULL STOP right in the middle of a sentence. The ribosome stops reading the recipe immediately, leaving you with half a cookie. The cell usually throws it away!";
      case "frameshift":
        return "Oh, absolute chaos! Because codons are read in groups of three, adding or deleting one letter shifts all letters over. E.g. 'THE CAT ATE' becomes 'HEC ATA TE...'. It turns into absolute gibberish!";
      case "stop_loss":
        return "This is like removing the red stop light at the end of the street. The driver (ribosome) ignores the normal finish line and keeps building a massive, chaotic, super-long protein chain!";
      case "in_frame_insertion":
        return "This is like throwing a few extra toppings onto your pizza. The rest of the pizza is fine, but you've added extra pieces that change the bulk!";
      case "in_frame_deletion":
        return "This is like leaving cheese off your burger. The burger still holds together, but you are missing a piece!";
      default:
        return "Think of your sequence as a sentence. Mutating is like correcting typos. Every typo changes the final message slightly. Let's try some point mutations and see!";
    }
  };

  const analogyText = getSimplerAnalogy(classification);

  // Avatar icon configuration based on Dr. Codo's mood
  const getAvatarConfig = (mood: MentorResponse["mood"]) => {
    switch (mood) {
      case "excited":
        return {
          emoji: "🤩",
          color: "bg-pink-500/20 border-pink-500/40 text-pink-300 ring-pink-500/30",
          glow: "shadow-[0_0_20px_rgba(236,72,153,0.3)]",
          label: "Dr. Codo is Thrilled!"
        };
      case "surprised":
        return {
          emoji: "😲",
          color: "bg-amber-500/20 border-amber-500/40 text-amber-300 ring-amber-500/30",
          glow: "shadow-[0_0_20px_rgba(245,158,11,0.3)]",
          label: "Dr. Codo is Fascinated!"
        };
      case "sad":
        return {
          emoji: "😢",
          color: "bg-sky-500/20 border-sky-500/40 text-sky-300 ring-sky-500/30",
          glow: "shadow-[0_0_20px_rgba(14,165,233,0.2)]",
          label: "Dr. Codo is Concerned"
        };
      case "thinking":
        return {
          emoji: "🧐",
          color: "bg-indigo-500/20 border-indigo-500/40 text-indigo-300 ring-indigo-500/30",
          glow: "shadow-[0_0_20px_rgba(99,102,241,0.3)]",
          label: "Dr. Codo is Analyzing..."
        };
      default: // happy
        return {
          emoji: "👨‍🔬",
          color: "bg-emerald-500/20 border-emerald-500/40 text-emerald-300 ring-emerald-500/30",
          glow: "shadow-[0_0_20px_rgba(16,185,129,0.2)]",
          label: "Dr. Codo is Happy!"
        };
    }
  };

  const avatar = getAvatarConfig(response.mood);

  // Trigger a random quest
  const handleRandomQuestTrigger = () => {
    const quests = ["quest-2", "quest-3", "quest-4", "quest-5", "quest-6"];
    const rand = quests[Math.floor(Math.random() * quests.length)];
    onSelectQuest(rand);
  };

  return (
    <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 shadow-2xl backdrop-blur-xl h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-2 mb-5">
          <MessageSquare className="w-5 h-5 text-indigo-400" />
          <h2 className="text-lg font-bold text-slate-100">
            AI Mentor Panel
          </h2>
        </div>

        {/* Dr. Codo Profile row */}
        <div className="flex items-center gap-4 mb-5">
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            className={`
              w-16 h-16 rounded-2xl border-2 flex items-center justify-center text-3xl select-none ring-4
              ${avatar.color} ${avatar.glow}
            `}
          >
            {avatar.emoji}
          </motion.div>
          <div>
            <h3 className="font-bold text-slate-200 text-sm">Dr. Codo</h3>
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
              {avatar.label}
            </span>
          </div>
        </div>

        {/* Speech Bubble */}
        <div className="relative bg-slate-950/60 border border-slate-800 rounded-2xl p-5 mb-5 shadow-inner">
          {/* Bubble tail pointed up */}
          <div className="absolute top-4 -left-1.5 w-3 h-3 bg-slate-950 border-l border-b border-slate-800 rotate-45" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={explainSimpler ? "simpler" : "normal"}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="text-xs leading-relaxed text-slate-200"
            >
              {explainSimpler ? (
                <div className="space-y-2">
                  <span className="text-[9px] font-bold text-indigo-400 uppercase tracking-widest block">
                    🌈 Analogy Mode Enabled
                  </span>
                  <p>{analogyText}</p>
                </div>
              ) : (
                <p>{response.text}</p>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Quick biological tip */}
          {response.tip && !explainSimpler && (
            <div className="mt-3.5 pt-3.5 border-t border-slate-800/80 flex gap-2">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
              <p className="text-[10px] leading-normal text-slate-400 italic">
                {response.tip}
              </p>
            </div>
          )}
        </div>

        {/* Hint text if requested */}
        {showHint && mentorContext.activeQuestId && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="p-4 bg-indigo-950/20 border border-indigo-500/10 rounded-xl mb-5 flex gap-2"
          >
            <Lightbulb className="w-4.5 h-4.5 text-amber-400 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-300">
              <span className="font-bold text-slate-200 block mb-0.5">Quest Hint:</span>
              {generateMentorExplanation(mentorContext).tip}
            </div>
          </motion.div>
        )}
      </div>

      {/* Action panel */}
      <div className="flex flex-wrap gap-2.5 pt-4 border-t border-slate-800">
        <button
          onClick={() => setExplainSimpler(!explainSimpler)}
          className={`
            flex-1 min-w-[120px] py-2.5 rounded-xl text-[11px] font-bold transition-all flex items-center justify-center gap-1 cursor-pointer
            ${
              explainSimpler
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                : "border border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700"
            }
          `}
        >
          <Sparkles className="w-3.5 h-3.5" />
          {explainSimpler ? "Molecular Mode" : "Simplify Analogy"}
        </button>

        {mentorContext.activeQuestId && (
          <button
            onClick={() => setShowHint(!showHint)}
            className={`
              flex-1 min-w-[100px] py-2.5 rounded-xl text-[11px] font-bold transition-all flex items-center justify-center gap-1 cursor-pointer
              ${
                showHint
                  ? "bg-amber-600 text-white shadow-md shadow-amber-600/20"
                  : "border border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700"
              }
            `}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            {showHint ? "Hide Hint" : "Reveal Hint"}
          </button>
        )}

        <button
          onClick={handleRandomQuestTrigger}
          className="flex-1 min-w-[120px] py-2.5 bg-slate-900 border border-slate-800 hover:border-indigo-500/40 text-slate-300 rounded-xl text-[11px] font-bold transition-all flex items-center justify-center gap-1 cursor-pointer"
        >
          <RefreshCw className="w-3 h-3 text-indigo-400" />
          Give Challenge
        </button>
      </div>
    </div>
  );
}
