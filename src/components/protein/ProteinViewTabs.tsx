"use client";

import React from "react";
import { Code, Layers, Video, ShieldAlert } from "lucide-react";

export type ProteinViewMode = "code" | "2d" | "3d" | "compare";

interface ProteinViewTabsProps {
  activeMode: ProteinViewMode;
  onChangeMode: (mode: ProteinViewMode) => void;
  isMutated: boolean;
}

export function ProteinViewTabs({
  activeMode,
  onChangeMode,
  isMutated,
}: ProteinViewTabsProps) {
  const tabs = [
    { id: "code" as const, label: "Code View", icon: <Code className="w-3.5 h-3.5" /> },
    { id: "2d" as const, label: "2D Peptide Chain", icon: <Layers className="w-3.5 h-3.5" /> },
    { id: "3d" as const, label: "3D Folding Shape", icon: <Video className="w-3.5 h-3.5" /> },
    { id: "compare" as const, label: "Compare Mutation", icon: <ShieldAlert className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="flex flex-wrap gap-1.5 p-1 bg-slate-950/60 border border-slate-800 rounded-2xl max-w-2xl">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChangeMode(tab.id)}
          className={`
            px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer
            ${
              activeMode === tab.id
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                : "text-slate-400 hover:text-slate-200"
            }
          `}
        >
          {tab.icon}
          {tab.label}
          {tab.id === "compare" && isMutated && (
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping inline-block" />
          )}
        </button>
      ))}
    </div>
  );
}
export default ProteinViewTabs;
