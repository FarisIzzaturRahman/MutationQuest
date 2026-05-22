"use client";

import React from "react";
import { Shield, AlertTriangle, AlertCircle, Skull } from "lucide-react";

type ImpactLevel = "low" | "moderate" | "high" | "very_high" | "unknown";

interface ImpactMeterProps {
  level: ImpactLevel;
}

export function ImpactMeter({ level }: ImpactMeterProps) {
  const getImpactDetails = (lvl: ImpactLevel) => {
    switch (lvl) {
      case "low":
        return {
          label: "Low Impact",
          color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
          progressColor: "bg-emerald-500 shadow-emerald-500/50",
          widthClass: "w-[25%]",
          icon: <Shield className="w-5 h-5 text-emerald-400" />,
          description: "No change to the amino acid sequence. Protein folds and functions normally."
        };
      case "moderate":
        return {
          label: "Moderate Impact",
          color: "text-amber-400 bg-amber-500/10 border-amber-500/20",
          progressColor: "bg-amber-500 shadow-amber-500/50",
          widthClass: "w-[50%]",
          icon: <AlertTriangle className="w-5 h-5 text-amber-400" />,
          description: "One amino acid swapped, or an in-frame indel. The protein might still fold but have altered chemical activity."
        };
      case "high":
        return {
          label: "High Impact",
          color: "text-orange-400 bg-orange-500/10 border-orange-500/20",
          progressColor: "bg-orange-500 shadow-orange-500/50",
          widthClass: "w-[75%]",
          icon: <AlertCircle className="w-5 h-5 text-orange-400" />,
          description: "A premature stop codon appeared or a stop was lost. Protein is cut short (truncated) or extended, often destroying its function."
        };
      case "very_high":
        return {
          label: "Very High Impact",
          color: "text-rose-400 bg-rose-500/10 border-rose-500/20",
          progressColor: "bg-rose-500 shadow-rose-500/50",
          widthClass: "w-[100%]",
          icon: <Skull className="w-5 h-5 text-rose-400" />,
          description: "Frameshift mutation. Scrambles all downstream amino acids and alters the entire code. High chance of protein destruction."
        };
      default:
        return {
          label: "Unknown Impact",
          color: "text-slate-400 bg-slate-500/10 border-slate-500/20",
          progressColor: "bg-slate-500",
          widthClass: "w-[5%]",
          icon: <InfoIcon className="w-5 h-5 text-slate-400" />,
          description: "No mutation applied yet. Start by editing nucleotides in the lab!"
        };
    }
  };

  const details = getImpactDetails(level);

  return (
    <div className="bg-slate-950/40 border border-slate-800 rounded-xl p-4 shadow-inner">
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
          Protein Disruption Index
        </span>
        <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${details.color}`}>
          {details.icon}
          {details.label}
        </div>
      </div>

      {/* Progress Bar container */}
      <div className="h-3 w-full bg-slate-800/80 rounded-full overflow-hidden p-0.5 border border-slate-700/50 mb-3">
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out shadow-lg ${details.progressColor} ${details.widthClass}`}
        />
      </div>

      <p className="text-xs leading-relaxed text-slate-300">
        {details.description}
      </p>
    </div>
  );
}

function InfoIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      {...props}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 111.086 1.086L13 13.5H12" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9h.008v.008H12V9zM21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}
