"use client";

import React from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";

interface NucleotideTileProps {
  base: string;
  onClick?: () => void;
  onDelete?: () => void;
  highlighted?: boolean;
  size?: "sm" | "md" | "lg";
  index?: number;
}

export function NucleotideTile({
  base,
  onClick,
  onDelete,
  highlighted = false,
  size = "md",
  index,
}: NucleotideTileProps) {
  const upperBase = base.toUpperCase();

  const getStyles = () => {
    switch (upperBase) {
      case "A":
        return {
          bg: "bg-rose-500/10 border-rose-500/40 text-rose-300 shadow-rose-950/20",
          glow: "shadow-[0_0_12px_rgba(244,63,94,0.15)]",
          badge: "bg-rose-500 text-rose-950",
          colorClass: "rose"
        };
      case "U":
        return {
          bg: "bg-amber-500/10 border-amber-500/40 text-amber-300 shadow-amber-950/20",
          glow: "shadow-[0_0_12px_rgba(245,158,11,0.15)]",
          badge: "bg-amber-500 text-amber-950",
          colorClass: "amber"
        };
      case "G":
        return {
          bg: "bg-emerald-500/10 border-emerald-500/40 text-emerald-300 shadow-emerald-950/20",
          glow: "shadow-[0_0_12px_rgba(16,185,129,0.15)]",
          badge: "bg-emerald-500 text-emerald-950",
          colorClass: "emerald"
        };
      case "C":
        return {
          bg: "bg-sky-500/10 border-sky-500/40 text-sky-300 shadow-sky-950/20",
          glow: "shadow-[0_0_12px_rgba(14,165,233,0.15)]",
          badge: "bg-sky-500 text-sky-950",
          colorClass: "sky"
        };
      case "T":
        return {
          bg: "bg-indigo-500/10 border-indigo-500/40 text-indigo-300 shadow-indigo-950/20",
          glow: "shadow-[0_0_12px_rgba(99,102,241,0.15)]",
          badge: "bg-indigo-500 text-indigo-950",
          colorClass: "indigo"
        };
      default:
        return {
          bg: "bg-slate-500/10 border-slate-500/40 text-slate-300 shadow-slate-950/20",
          glow: "shadow-none",
          badge: "bg-slate-500 text-slate-950",
          colorClass: "slate"
        };
    }
  };

  const style = getStyles();

  const sizeClasses = {
    sm: "w-8 h-8 text-xs border rounded-lg",
    md: "w-11 h-11 text-base border-2 rounded-xl",
    lg: "w-14 h-14 text-lg border-2 rounded-2xl",
  };

  return (
    <motion.div
      initial={{ scale: 0.3, opacity: 0, y: 15 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 0.5, opacity: 0, y: -10 }}
      whileHover={{ scale: onClick || onDelete ? 1.08 : 1 }}
      transition={{ type: "spring", stiffness: 350, damping: 20 }}
      className={`
        relative flex items-center justify-center font-bold tracking-tight select-none
        ${sizeClasses[size]} 
        ${style.bg} 
        ${highlighted ? `${style.glow} border-indigo-400 scale-[1.05] ring-2 ring-indigo-500/30` : ""}
        ${onClick ? "cursor-pointer active:scale-95" : ""}
      `}
      onClick={onClick}
    >
      <span>{upperBase}</span>

      {/* Index indicator */}
      {typeof index === "number" && (
        <span className="absolute -bottom-5 text-[9px] font-medium text-slate-500">
          {index + 1}
        </span>
      )}

      {/* Delete Overlay Button */}
      {onDelete && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-slate-900 border border-slate-700 hover:border-rose-500 hover:text-rose-400 text-slate-400 rounded-full flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-2.5 h-2.5" />
        </button>
      )}
    </motion.div>
  );
}
