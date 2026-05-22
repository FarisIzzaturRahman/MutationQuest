"use client";

import React from "react";
import { getAminoAcidProperty } from "../../lib/aminoAcidProperties";
import { motion } from "framer-motion";
import { AlertTriangle, StopCircle } from "lucide-react";

interface AminoAcidBeadProps {
  name: string;
  index: number;
  isMutated?: boolean;
  isFrameshifted?: boolean;
  isTruncated?: boolean;
  onClick?: () => void;
  onHover?: (name: string | null) => void;
}

export function AminoAcidBead({
  name,
  index,
  isMutated = false,
  isFrameshifted = false,
  isTruncated = false,
  onClick,
  onHover,
}: AminoAcidBeadProps) {
  const prop = getAminoAcidProperty(name);
  const isStop = name.toUpperCase() === "STOP";

  // Visual Styling Overrides
  let borderClass = prop.borderClass;
  let bgClass = "bg-slate-900";
  let textClass = prop.textClass;
  let shadowClass = prop.bgGlowClass;

  if (isStop) {
    bgClass = "bg-rose-950/40";
    borderClass = "border-rose-500/50";
    textClass = "text-rose-400";
    shadowClass = "shadow-[0_0_15px_rgba(244,63,94,0.25)]";
  } else if (isFrameshifted) {
    // Wild warning styling for frameshifted residues
    bgClass = "bg-amber-950/20";
    borderClass = "border-amber-500/50 border-dashed animate-pulse";
    textClass = "text-amber-300 font-bold";
    shadowClass = "shadow-[0_0_12px_rgba(245,158,11,0.15)]";
  } else if (isMutated) {
    // Bright indigo/purple highlights for substitution changes
    bgClass = "bg-indigo-950/40";
    borderClass = "border-indigo-400 border-2";
    textClass = "text-indigo-200 font-extrabold";
    shadowClass = "shadow-[0_0_20px_rgba(99,102,241,0.4)] scale-[1.08]";
  } else {
    // Normal category styling
    switch (prop.category) {
      case "nonpolar":
        bgClass = "bg-sky-950/30";
        break;
      case "polar":
        bgClass = "bg-amber-950/20";
        break;
      case "acidic":
        bgClass = "bg-rose-950/20";
        break;
      case "basic":
        bgClass = "bg-violet-950/20";
        break;
    }
  }

  if (isTruncated) {
    bgClass = "bg-slate-950 opacity-20 border-slate-900";
    borderClass = "border-slate-800 border-dashed";
    textClass = "text-slate-600 line-through select-none";
    shadowClass = "shadow-none";
  }

  return (
    <div className="flex flex-col items-center select-none relative">
      {/* Position tag above */}
      <span className="text-[8px] font-black text-slate-500 mb-1.5 uppercase tracking-wide">
        Res {index + 1}
      </span>

      {/* Sphere bead */}
      <motion.div
        whileHover={!isTruncated ? { scale: 1.12, rotate: 2 } : {}}
        onClick={() => !isTruncated && onClick?.()}
        onMouseEnter={() => !isTruncated && onHover?.(name)}
        onMouseLeave={() => onHover?.(null)}
        className={`
          relative w-12 h-12 rounded-full border flex items-center justify-center font-bold text-xs cursor-pointer shadow-lg transition-all duration-300
          ${bgClass} ${borderClass} ${textClass} ${shadowClass}
        `}
      >
        {/* Glossy sphere highlight bubble */}
        {!isTruncated && (
          <span className="absolute top-1 left-1.5 w-2.5 h-1 bg-white/20 rounded-full rotate-[-15deg] pointer-events-none" />
        )}

        {isStop ? (
          <StopCircle className="w-5 h-5 animate-pulse text-rose-500" />
        ) : isFrameshifted ? (
          <div className="flex flex-col items-center">
            <span>{name}</span>
            <AlertTriangle className="absolute -top-1 -right-1 w-3.5 h-3.5 fill-amber-500 text-slate-950" />
          </div>
        ) : (
          <span>{name}</span>
        )}
      </motion.div>
    </div>
  );
}
export default AminoAcidBead;
