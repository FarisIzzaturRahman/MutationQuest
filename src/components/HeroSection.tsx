"use client";

import React from "react";
import { Play, FlaskConical, Sparkles, Star } from "lucide-react";
import { motion } from "framer-motion";

interface HeroSectionProps {
  onStartQuest: () => void;
  onTrySandbox: () => void;
}

export function HeroSection({ onStartQuest, onTrySandbox }: HeroSectionProps) {
  return (
    <div className="relative overflow-hidden py-16 md:py-24 border-b border-slate-900 bg-slate-950">
      {/* Decorative background radial glows */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[350px] h-[350px] bg-indigo-500/10 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 -translate-y-1/2 w-[300px] h-[300px] bg-rose-500/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12 relative z-10">
        
        {/* Pitch / Text description */}
        <div className="flex-1 text-center md:text-left space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Bioinformatics Educational Game
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-black tracking-tight text-white leading-tight"
          >
            Mutation Quest:
            <span className="block bg-gradient-to-r from-indigo-400 via-purple-400 to-rose-400 bg-clip-text text-transparent">
              From Codon to Protein
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-sm md:text-base leading-relaxed max-w-xl mx-auto md:mx-0"
          >
            Welcome to the molecular editing lab! Demystify the genetic code as a complete beginner. Build mRNA letters, translate them into amino acid chains, and trigger mutations to see how one tiny spelling change scrambles the entire recipe of life.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row justify-center md:justify-start gap-4"
          >
            <button
              onClick={onStartQuest}
              className="px-6 py-3.5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-lg shadow-indigo-600/30 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Start Quest Levels
            </button>
            <button
              onClick={onTrySandbox}
              className="px-6 py-3.5 border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <FlaskConical className="w-4 h-4 text-emerald-400" />
              Try Mutation Sandbox
            </button>
          </motion.div>
        </div>

        {/* Playful Molecular interactive Graphic */}
        <div className="flex-1 w-full flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, rotate: -15, scale: 0.9 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
            className="relative w-72 h-72 rounded-3xl bg-gradient-to-br from-indigo-950/40 to-slate-950 border border-slate-800 flex items-center justify-center shadow-2xl"
          >
            {/* Spinning orbital halos */}
            <div className="absolute inset-4 rounded-full border border-indigo-500/10 animate-[spin_10s_linear_infinite]" />
            <div className="absolute inset-8 rounded-full border border-dashed border-rose-500/15 animate-[spin_18s_linear_infinite_reverse]" />
            <div className="absolute inset-16 rounded-full border border-emerald-500/10 animate-[spin_15s_linear_infinite]" />

            {/* Glowing Nucleotide beads in center representing translation */}
            <div className="flex flex-col gap-5 items-center">
              <div className="flex gap-2">
                <span className="w-8 h-8 rounded-full border border-rose-500/40 bg-rose-500/20 text-rose-300 flex items-center justify-center font-bold text-xs">A</span>
                <span className="w-8 h-8 rounded-full border border-amber-500/40 bg-amber-500/20 text-amber-300 flex items-center justify-center font-bold text-xs">U</span>
                <span className="w-8 h-8 rounded-full border border-emerald-500/40 bg-emerald-500/20 text-emerald-300 flex items-center justify-center font-bold text-xs">G</span>
              </div>
              <div className="h-0.5 w-12 border-t border-slate-700/60" />
              <div className="flex items-center gap-1 px-3 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-[10px] font-bold">
                <Star className="w-3.5 h-3.5 fill-current" />
                Met (Start)
              </div>
            </div>

            {/* Floating outer badges */}
            <div className="absolute -top-3 -right-3 px-3 py-1 bg-rose-500/10 text-rose-300 border border-rose-500/20 text-[9px] font-bold uppercase rounded-lg">
              Frameshift
            </div>
            <div className="absolute -bottom-4 -left-3 px-3 py-1 bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-[9px] font-bold uppercase rounded-lg">
              Redundancy
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
