"use client";

import React from "react";
import { QUESTS, Quest } from "../data/quests";
import { CheckCircle2, Circle, Compass, Award, Flame } from "lucide-react";
import { motion } from "framer-motion";

interface QuestMapProps {
  activeQuestId: string | null;
  completedQuests: string[];
  onSelectQuest: (questId: string) => void;
  onResetQuests: () => void;
}

export function QuestMap({
  activeQuestId,
  completedQuests,
  onSelectQuest,
  onResetQuests,
}: QuestMapProps) {
  return (
    <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 shadow-2xl backdrop-blur-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Compass className="w-5 h-5 text-indigo-400" />
            Molecular Quest Map
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Complete the 6 guided level challenges to master codon translation and mutations.
          </p>
        </div>

        {completedQuests.length > 0 && (
          <button
            onClick={onResetQuests}
            className="px-3.5 py-1.5 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-extrabold uppercase tracking-wider transition-colors cursor-pointer"
          >
            Reset Progress
          </button>
        )}
      </div>

      {/* Grid or Horizontal nodes */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-6 relative justify-items-center">
        {/* Node connectors for wide layouts (CSS lines in grid are tricky, we'll use horizontal spacing or simple borders) */}
        {QUESTS.map((quest, index) => {
          const isCompleted = completedQuests.includes(quest.id);
          const isActive = activeQuestId === quest.id;
          
          let nodeColor = "border-slate-800 bg-slate-950/40 text-slate-500 hover:border-slate-700";
          let textGlow = "text-slate-400";
          let badge = null;

          if (isCompleted) {
            nodeColor = "border-emerald-500/50 bg-emerald-950/20 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.15)] hover:border-emerald-400";
            textGlow = "text-emerald-300 font-semibold";
            badge = <CheckCircle2 className="absolute -top-1 -right-1 w-4 h-4 fill-emerald-500 text-emerald-950" />;
          } else if (isActive) {
            nodeColor = "border-indigo-500 bg-indigo-950/20 text-indigo-200 ring-2 ring-indigo-500/20 hover:border-indigo-400";
            textGlow = "text-indigo-300 font-bold";
            badge = (
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
              </span>
            );
          }

          return (
            <div
              key={quest.id}
              onClick={() => onSelectQuest(quest.id)}
              className="relative w-full max-w-[130px] flex flex-col items-center text-center cursor-pointer group select-none"
            >
              {/* Connector line for wide screens */}
              {index < QUESTS.length - 1 && (
                <div className="hidden md:block absolute top-7 left-[80px] w-[95px] h-0.5 border-t border-dashed border-slate-800/80 group-hover:border-indigo-500/20 z-0" />
              )}

              {/* Node Bead */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className={`
                  relative w-14 h-14 rounded-2xl border-2 flex items-center justify-center font-black text-sm z-10 transition-all duration-300
                  ${nodeColor}
                `}
              >
                {badge}
                <span>L{index + 1}</span>
              </motion.div>

              {/* Node labels */}
              <div className="mt-3 space-y-0.5">
                <h4 className={`text-[11px] leading-tight tracking-tight ${textGlow} group-hover:text-indigo-300 transition-colors`}>
                  {quest.title}
                </h4>
                <span className="text-[8px] text-slate-500 font-medium block max-w-[110px] mx-auto truncate" title={quest.objective}>
                  {quest.objective}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Completion Banner */}
      {completedQuests.length === QUESTS.length && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-6 p-4 bg-gradient-to-r from-emerald-950 to-indigo-950 border border-emerald-500/30 rounded-xl flex items-center gap-3"
        >
          <Award className="w-8 h-8 text-amber-400 shrink-0 animate-bounce" />
          <div>
            <h3 className="text-xs font-bold text-slate-100 uppercase tracking-wide">
              Level Master Achieved!
            </h3>
            <p className="text-[10px] text-slate-300 leading-normal">
              You completed all 6 challenges of the Molecular Quest! You have mastered codon translation, silent, missense, nonsense, stop-loss, and frameshift mutations. Try out custom edits in sandbox mode!
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
}
