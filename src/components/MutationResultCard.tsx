"use client";

import React from "react";
import { MutationResult, getWhyItMatters } from "../lib/mutationUtils";
import { ImpactMeter } from "./ImpactMeter";
import { motion } from "framer-motion";
import { ShieldCheck, Flame, BookOpen, AlertCircle } from "lucide-react";

interface MutationResultCardProps {
  result: MutationResult | null;
}

export function MutationResultCard({ result }: MutationResultCardProps) {
  if (!result) return null;

  const { classification, explanation, impactLevel, operation, position } = result;

  const getBadgeConfig = (classif: typeof classification) => {
    switch (classif) {
      case "no_change":
        return {
          text: "No Change",
          styles: "bg-slate-500/10 text-slate-400 border-slate-500/30",
          icon: <ShieldCheck className="w-5 h-5 text-slate-400" />
        };
      case "silent":
        return {
          text: "Silent Mutation",
          styles: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.1)]",
          icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />
        };
      case "missense":
        return {
          text: "Missense Mutation",
          styles: "bg-amber-500/10 text-amber-400 border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.1)]",
          icon: <AlertCircle className="w-5 h-5 text-amber-400" />
        };
      case "nonsense":
        return {
          text: "Nonsense Mutation",
          styles: "bg-orange-500/10 text-orange-400 border-orange-500/30 shadow-[0_0_15px_rgba(249,115,22,0.1)]",
          icon: <AlertCircle className="w-5 h-5 text-orange-400" />
        };
      case "frameshift":
        return {
          text: "Frameshift Mutation",
          styles: "bg-rose-500/10 text-rose-400 border-rose-500/30 animate-pulse shadow-[0_0_20px_rgba(244,63,94,0.15)]",
          icon: <Flame className="w-5 h-5 text-rose-400" />
        };
      case "in_frame_insertion":
        return {
          text: "In-Frame Insertion",
          styles: "bg-sky-500/10 text-sky-400 border-sky-500/30 shadow-[0_0_15px_rgba(14,165,233,0.1)]",
          icon: <BookOpen className="w-5 h-5 text-sky-400" />
        };
      case "in_frame_deletion":
        return {
          text: "In-Frame Deletion",
          styles: "bg-sky-500/10 text-sky-400 border-sky-500/30 shadow-[0_0_15px_rgba(14,165,233,0.1)]",
          icon: <BookOpen className="w-5 h-5 text-sky-400" />
        };
      case "stop_loss":
        return {
          text: "Stop-Loss Mutation",
          styles: "bg-fuchsia-500/10 text-fuchsia-400 border-fuchsia-500/30 shadow-[0_0_15px_rgba(217,70,239,0.1)]",
          icon: <AlertCircle className="w-5 h-5 text-fuchsia-400" />
        };
      default:
        return {
          text: "Variant Detected",
          styles: "bg-slate-500/10 text-slate-300 border-slate-700",
          icon: <AlertCircle className="w-5 h-5 text-slate-400" />
        };
    }
  };

  const badge = getBadgeConfig(classification);
  const realWorldContext = getWhyItMatters(classification);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 shadow-2xl backdrop-blur-xl h-full flex flex-col justify-between"
    >
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
            Analysis Report
          </span>
          <div className="text-[10px] text-slate-500 bg-slate-950/60 px-2 py-0.5 rounded border border-slate-800 font-bold capitalize">
            {operation} @ pos {position + 1}
          </div>
        </div>

        {/* Mutation Title Badge */}
        <div className={`flex items-center gap-2.5 p-4 rounded-xl border font-bold text-base ${badge.styles}`}>
          {badge.icon}
          <span>{badge.text}</span>
        </div>

        {/* Core explanation */}
        <div className="space-y-1">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
            Genetic Explainer
          </span>
          <p className="text-sm leading-relaxed text-slate-200">
            {explanation}
          </p>
        </div>

        {/* Impact Meter */}
        <ImpactMeter level={impactLevel} />

        {/* Real World context / Why it matters */}
        {classification !== "no_change" && (
          <div className="p-4 bg-indigo-950/20 border border-indigo-500/10 rounded-xl space-y-1.5">
            <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5" />
              Real-World Clinical Relevance
            </span>
            <p className="text-xs leading-relaxed text-slate-300">
              {realWorldContext}
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
