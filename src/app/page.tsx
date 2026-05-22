"use client";

import React, { useState, useEffect, useRef } from "react";
import { HeroSection } from "../components/HeroSection";
import { QuestMap } from "../components/QuestMap";
import { SequenceBuilder } from "../components/SequenceBuilder";
import { CodonViewer } from "../components/CodonViewer";
import { AminoAcidChain } from "../components/AminoAcidChain";
import { MutationControls } from "../components/MutationControls";
import { MutationComparison } from "../components/MutationComparison";
import { MutationResultCard } from "../components/MutationResultCard";
import { MentorPanel } from "../components/MentorPanel";
import { ConceptCard } from "../components/ConceptCard";
import { EducationalDisclaimer } from "../components/EducationalDisclaimer";
import { ProteinVisualizationChamber } from "../components/protein/ProteinVisualizationChamber";

import { QUESTS } from "../data/quests";
import { translateSequence } from "../lib/sequenceUtils";
import { classifyMutation, MutationOperation, MutationResult } from "../lib/mutationUtils";
import { checkQuestSuccess } from "../lib/questUtils";
import { MentorContext } from "../lib/mentorUtils";

import { FlaskConical, Layers, CheckCircle2, ChevronRight, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function GamePage() {
  // --- Game State ---
  const [sequence, setSequence] = useState<string>("AUGGAAUUUCCGUAA");
  const [mutatedSequence, setMutatedSequence] = useState<string>("AUGGAAUUUCCGUAA");
  const [isMutated, setIsMutated] = useState<boolean>(false);
  const [mutationResult, setMutationResult] = useState<MutationResult | null>(null);

  const [activeQuestId, setActiveQuestId] = useState<string | null>(null);
  const [completedQuests, setCompletedQuests] = useState<string[]>([]);
  const [questCompleted, setQuestCompleted] = useState<boolean>(false);

  const [showCelebration, setShowCelebration] = useState<boolean>(false);

  // --- Scroll Refs ---
  const questMapRef = useRef<HTMLDivElement>(null);
  const sandboxRef = useRef<HTMLDivElement>(null);
  const visualizationRef = useRef<HTMLDivElement>(null);

  const [isVisualizationOpen, setIsVisualizationOpen] = useState<boolean>(false);

  // --- Biological Computations ---
  const originalCodons = translateSequence(sequence);
  const currentCodons = translateSequence(mutatedSequence);

  // Build the context for Dr. Codo (AI Mentor)
  const mentorContext: MentorContext = {
    sequence: isMutated ? mutatedSequence : sequence,
    codons: isMutated ? currentCodons : originalCodons,
    mutationResult: isMutated ? mutationResult : null,
    activeQuestId,
    questCompleted,
  };

  // Trigger celebration on quest complete
  useEffect(() => {
    if (questCompleted) {
      const timer = setTimeout(() => {
        setShowCelebration(true);
      }, 0);
      const dismissTimer = setTimeout(() => {
        setShowCelebration(false);
      }, 4000);
      return () => {
        clearTimeout(timer);
        clearTimeout(dismissTimer);
      };
    }
  }, [questCompleted]);

  // --- Handlers ---
  const handleStartQuestMap = () => {
    questMapRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleStartSandbox = () => {
    setActiveQuestId(null);
    setQuestCompleted(false);
    setSequence("AUGGAAUUUCCGUAA");
    setMutatedSequence("AUGGAAUUUCCGUAA");
    setIsMutated(false);
    setMutationResult(null);
    sandboxRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Handles nucleotide edits in sequence builder
  const handleSequenceChange = (newSeq: string) => {
    setSequence(newSeq);

    if (!isMutated) {
      setMutatedSequence(newSeq);
    } else {
      // Direct edits reset active mutation view so they see the fresh base strand
      setIsMutated(false);
      setMutatedSequence(newSeq);
      setMutationResult(null);
    }

    // Validate Quest immediately for direct builder edits (e.g. Level 1 starts with AUG, or level 6 edits)
    if (activeQuestId) {
      const isSuccess = checkQuestSuccess(activeQuestId, newSeq, newSeq, null);
      if (isSuccess) {
        setQuestCompleted(true);
        if (!completedQuests.includes(activeQuestId)) {
          setCompletedQuests((prev) => [...prev, activeQuestId]);
        }
      } else {
        setQuestCompleted(false);
      }
    }
  };

  // Handles applying mutations from control panel
  const handleApplyMutation = (
    operation: MutationOperation,
    position: number,
    base: string
  ) => {
    let updated = sequence;

    if (operation === "substitution") {
      if (position >= 0 && position < sequence.length) {
        updated = sequence.slice(0, position) + base + sequence.slice(position + 1);
      }
    } else if (operation === "insertion") {
      if (position >= 0 && position <= sequence.length) {
        updated = sequence.slice(0, position) + base + sequence.slice(position);
      }
    } else if (operation === "deletion") {
      if (position >= 0 && position < sequence.length) {
        updated = sequence.slice(0, position) + sequence.slice(position + 1);
      }
    }

    setMutatedSequence(updated);
    setIsMutated(true);

    const result = classifyMutation(sequence, updated, operation, position);
    setMutationResult(result);

    // Validate if the applied mutation solves the current active Quest
    if (activeQuestId) {
      const isSuccess = checkQuestSuccess(activeQuestId, sequence, updated, result);
      if (isSuccess) {
        setQuestCompleted(true);
        if (!completedQuests.includes(activeQuestId)) {
          setCompletedQuests((prev) => [...prev, activeQuestId]);
        }
      } else {
        setQuestCompleted(false);
      }
    }
  };

  const handleResetMutation = () => {
    setMutatedSequence(sequence);
    setIsMutated(false);
    setMutationResult(null);
    if (activeQuestId && activeQuestId !== "quest-1") {
      setQuestCompleted(false);
    }
  };

  const handleSelectQuest = (questId: string) => {
    const selected = QUESTS.find((q) => q.id === questId);
    if (!selected) return;

    setActiveQuestId(questId);
    setQuestCompleted(false);
    setIsMutated(false);
    setMutationResult(null);

    // Load initial sequence defined for this quest level
    setSequence(selected.initialSequence);
    setMutatedSequence(selected.initialSequence);

    // Scroll automatically into builder workstation
    sandboxRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleResetQuests = () => {
    setCompletedQuests([]);
    setActiveQuestId(null);
    setQuestCompleted(false);
    setIsMutated(false);
    setMutationResult(null);
  };

  const handleNextQuest = () => {
    if (!activeQuestId) return;
    const currentIndex = QUESTS.findIndex((q) => q.id === activeQuestId);
    if (currentIndex < QUESTS.length - 1) {
      handleSelectQuest(QUESTS[currentIndex + 1].id);
    } else {
      // Completed last quest! Go sandbox
      handleStartSandbox();
    }
  };

  const activeQuest = QUESTS.find((q) => q.id === activeQuestId);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Top Navbar */}
      <header className="border-b border-slate-900 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={handleStartSandbox}>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-white shadow-md shadow-indigo-500/20">
              🧬
            </div>
            <span className="font-black text-sm uppercase tracking-wider text-slate-200">
              Mutation Quest
            </span>
          </div>

          <nav className="hidden sm:flex items-center gap-6 text-xs font-bold text-slate-400">
            <button
              onClick={handleStartQuestMap}
              className="hover:text-indigo-400 transition-colors cursor-pointer"
            >
              Quest Map
            </button>
            <button
              onClick={handleStartSandbox}
              className="hover:text-indigo-400 transition-colors cursor-pointer"
            >
              Chamber Sandbox
            </button>
            <a
              href="#library"
              className="hover:text-indigo-400 transition-colors"
            >
              Educational Library
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <HeroSection onStartQuest={handleStartQuestMap} onTrySandbox={handleStartSandbox} />

      {/* Quest Map Area */}
      <div ref={questMapRef} className="max-w-6xl mx-auto px-6 py-12 w-full space-y-8">
        <QuestMap
          activeQuestId={activeQuestId}
          completedQuests={completedQuests}
          onSelectQuest={handleSelectQuest}
          onResetQuests={handleResetQuests}
        />
      </div>

      {/* Main Builder Workstation & Lab */}
      <div ref={sandboxRef} className="max-w-6xl mx-auto px-6 py-8 w-full space-y-8">
        
        {/* Active Quest Context Banner */}
        {activeQuest && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`
              p-5 rounded-2xl border flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all
              ${
                questCompleted
                  ? "bg-emerald-950/20 border-emerald-500/40 shadow-[0_0_20px_rgba(16,185,129,0.1)]"
                  : "bg-indigo-950/20 border-indigo-500/30"
              }
            `}
          >
            <div className="space-y-1.5 max-w-3xl">
              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block">
                Active Level: {activeQuest.title}
              </span>
              <p className="text-xs text-slate-300 leading-relaxed">
                <strong className="text-slate-100">Story Prompt:</strong> {activeQuest.story}
              </p>
              <div className="text-xs text-slate-300">
                <span className="font-bold text-slate-100">Objective:</span>{" "}
                <span className="text-indigo-300">{activeQuest.objective}</span>
              </div>
            </div>

            <div className="shrink-0 flex items-center gap-2">
              {questCompleted ? (
                <div className="flex items-center gap-3">
                  <div className="px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Complete!
                  </div>
                  <button
                    onClick={handleNextQuest}
                    className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 shadow-md text-white rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
                  >
                    Next Quest
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <span className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 text-xs font-bold animate-pulse">
                  In Progress
                </span>
              )}
            </div>
          </motion.div>
        )}

        {/* Workspace: Sequence Builder & Dr Codo Mentor Panel side by side */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 space-y-8">
            {/* Sequence Builder Panel */}
            <SequenceBuilder
              sequence={sequence}
              onChange={handleSequenceChange}
              onTConversion={() => {}}
            />

            {/* Translation Deck (Codons and Amino Acids chain) */}
            <div className="space-y-6">
              <div>
                <h3 className="text-xs font-semibold uppercase text-slate-400 tracking-wider mb-2">
                  Codon Triplet Viewer
                </h3>
                <CodonViewer
                  codons={isMutated ? currentCodons : originalCodons}
                  highlightedCodonIndex={isMutated ? mutationResult?.changedCodonIndex : undefined}
                />
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase text-slate-400 tracking-wider mb-2">
                  Synthesized Protein Chain
                </h3>
                <AminoAcidChain
                  codons={isMutated ? currentCodons : originalCodons}
                  highlightedAAIndex={isMutated ? mutationResult?.changedCodonIndex : undefined}
                />
              </div>
            </div>

            {/* Large Protein Visualization CTA */}
            <div className="pt-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setIsVisualizationOpen(true);
                  setTimeout(() => {
                    visualizationRef.current?.scrollIntoView({ behavior: "smooth" });
                  }, 100);
                }}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2 cursor-pointer border border-indigo-400/25"
              >
                <Layers className="w-4 h-4 animate-pulse" />
                Visualize Protein Chamber
                <ArrowUpRight className="w-3.5 h-3.5" />
              </motion.button>
            </div>
          </div>

          {/* AI Mentor Column */}
          <div className="h-full">
            <MentorPanel
              mentorContext={mentorContext}
              onSelectQuest={handleSelectQuest}
            />
          </div>
        </div>

        {/* Mutation Chamber: Controls, Comparison, Result Analysis */}
        <div className="border-t border-slate-900/80 pt-10">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
              <FlaskConical className="w-6 h-6 text-indigo-400 animate-pulse" />
              Molecular Mutation Lab
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Select nucleotides on the slider, apply base changes, and study how codons alter.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {/* Control Panel */}
            <div>
              <MutationControls
                sequence={sequence}
                onApplyMutation={handleApplyMutation}
                onResetMutation={handleResetMutation}
                isMutated={isMutated}
              />
            </div>

            {/* Alignment / Comparison Panel */}
            <div>
              <MutationComparison
                originalSeq={sequence}
                mutatedSeq={mutatedSequence}
                mutationResult={mutationResult}
              />
            </div>

            {/* Analysis Result Card */}
            <div>
              <MutationResultCard result={mutationResult} />
            </div>
          </div>
        </div>

        {/* Protein Visualization Chamber Panel */}
        <AnimatePresence>
          {isVisualizationOpen && (
            <motion.div
              ref={visualizationRef}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-slate-900/80 pt-8 overflow-hidden"
            >
              <ProteinVisualizationChamber
                originalCodons={originalCodons}
                mutatedCodons={currentCodons}
                mutationResult={mutationResult}
                isMutated={isMutated}
                onBackToLab={() => sandboxRef.current?.scrollIntoView({ behavior: "smooth" })}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Concept Library Deck */}
      <div id="library" className="bg-slate-950/40 py-8">
        <ConceptCard />
      </div>

      {/* Footer & Disclaimer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-8 px-6 text-center mt-auto">
        <EducationalDisclaimer />
        <div className="text-[10px] text-slate-600 mt-4 max-w-6xl mx-auto">
          🧬 Mutation Quest: From Codon to Protein © {new Date().getFullYear()} — Made with love for science education.
        </div>
      </footer>

      {/* Full-screen Quest Solver Overlay Celebration */}
      <AnimatePresence>
        {showCelebration && activeQuest && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-6 text-center"
          >
            <motion.div
              initial={{ scale: 0.8, rotate: -5 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.8, rotate: 5 }}
              className="bg-gradient-to-br from-slate-900 to-indigo-950 border border-emerald-500/40 rounded-3xl p-8 max-w-md w-full shadow-2xl space-y-6 relative overflow-hidden"
            >
              {/* Decorative glows */}
              <div className="absolute -top-12 -left-12 w-24 h-24 bg-emerald-500/20 rounded-full blur-xl animate-pulse" />
              <div className="absolute -bottom-12 -right-12 w-24 h-24 bg-indigo-500/20 rounded-full blur-xl animate-pulse" />

              <div className="w-20 h-20 bg-emerald-500/10 border-2 border-emerald-400 rounded-full flex items-center justify-center text-4xl mx-auto animate-bounce shadow-lg shadow-emerald-500/15">
                🎉
              </div>

              <div className="space-y-2">
                <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest block">
                  Level Challenge Solved!
                </span>
                <h3 className="text-2xl font-black text-slate-100">
                  {activeQuest.title}
                </h3>
              </div>

              <p className="text-xs leading-relaxed text-slate-300">
                {activeQuest.successDescription}
              </p>

              <div className="flex flex-col gap-2.5 pt-4">
                <button
                  onClick={() => {
                    setShowCelebration(false);
                    handleNextQuest();
                  }}
                  className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 shadow-lg text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer"
                >
                  Continue Journey
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setShowCelebration(false)}
                  className="w-full py-2.5 border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  Review Lab Work
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
