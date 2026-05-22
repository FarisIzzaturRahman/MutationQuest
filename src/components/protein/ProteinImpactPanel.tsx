"use client";

import React from "react";
import { MutationResult } from "../../lib/mutationUtils";
import { ImpactMeter } from "../ImpactMeter";
import { motion } from "framer-motion";
import { ArrowDown, HelpCircle, AlertCircle } from "lucide-react";

interface ProteinImpactPanelProps {
  mutationResult: MutationResult | null;
}

export function ProteinImpactPanel({ mutationResult }: ProteinImpactPanelProps) {
  if (!mutationResult) {
    return (
      <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5 text-center text-slate-500 h-full flex flex-col justify-center items-center">
        <HelpCircle className="w-8 h-8 opacity-30 mb-2 text-indigo-400" />
        <h3 className="text-xs font-bold text-slate-400 uppercase">Impact Pipeline Ready</h3>
        <p className="text-[11px] leading-relaxed max-w-xs mt-1">
          Apply a mutation in the Lab to view a step-by-step structural cascade report here.
        </p>
      </div>
    );
  }

  const {
    classification,
    operation,
    position,
    originalCodon,
    mutatedCodon,
    originalAminoAcid,
    mutatedAminoAcid,
    impactLevel,
  } = mutationResult;

  // Determine label details for each pipeline tier
  const isSilent = classification === "silent";
  const isNonsense = classification === "nonsense";
  const isFrameshift = classification === "frameshift";
  const isStopLoss = classification === "stop_loss";
  const isInFrame = classification === "in_frame_insertion" || classification === "in_frame_deletion";

  const getTierDetails = () => {
    // 1. Nucleotide level
    const ntText = `${operation.toUpperCase()} at position ${position + 1}`;
    
    // 2. Codon level
    let codonText = "Unchanged triplet structure";
    if (originalCodon && mutatedCodon) {
      codonText = `Triplet shifted from [ ${originalCodon} ] to [ ${mutatedCodon} ]`;
    } else if (isInFrame) {
      codonText = `Insert/Delete in-frame triplet blocks`;
    } else if (isFrameshift) {
      codonText = "Downstream triplet grouping shifted entirely!";
    }

    // 3. Amino Acid level
    let aaText = "No amino acid change";
    if (originalAminoAcid && mutatedAminoAcid) {
      if (isSilent) {
        aaText = `Same residue: [ ${originalAminoAcid.short} ] remains [ ${mutatedAminoAcid.short} ]`;
      } else if (isStopLoss) {
        aaText = `Stop signal [ ${originalAminoAcid.short} ] lost; replaced by [ ${mutatedAminoAcid.short} ]`;
      } else {
        aaText = `Residue altered: [ ${originalAminoAcid.short} ] to [ ${mutatedAminoAcid.short} ]`;
      }
    } else if (isInFrame) {
      aaText = `Residues added/deleted directly in sequence`;
    } else if (isFrameshift) {
      aaText = "Every downstream residue randomized!";
    }

    // 4. Protein Chain folding
    let foldText = "Structure remains perfectly stable";
    if (isSilent) {
      foldText = "Identical polypeptide chain. Native fold preserved.";
    } else if (isNonsense) {
      foldText = "Truncated chain! Early stop codon cuts protein folding short.";
    } else if (isFrameshift) {
      foldText = "Massive structural misfolding downstream of mutation point.";
    } else if (isStopLoss) {
      foldText = "Extended tail! Ribosome overshoots, adding structural clutter.";
    } else if (isInFrame) {
      foldText = "Slightly shorter/longer peptide chain. Core fold might survive.";
    } else { // Missense
      foldText = "One side-chain altered. May alter local electrostatic charges.";
    }

    // 5. Function
    let funcText = "Completely healthy functional native protein";
    if (isSilent) {
      funcText = "No biochemical impact. Normal biological function.";
    } else if (isNonsense || isFrameshift) {
      funcText = "High risk of total loss of function. Protein likely destroyed by cell.";
    } else if (isStopLoss) {
      funcText = "Unstable longer tail may interfere with receptor bindings.";
    } else if (isInFrame) {
      funcText = "Variable. Mild to severe impairment depending on functional binding pocket.";
    } else { // Missense
      funcText = "Altered activity. Could impair catalysis, binding affinity, or be benign.";
    }

    return { ntText, codonText, aaText, foldText, funcText };
  };

  const tiers = getTierDetails();

  const flowSteps = [
    { label: "1. Nucleotide Code", value: tiers.ntText },
    { label: "2. Codon Triplet", value: tiers.codonText, warning: isFrameshift },
    { label: "3. Amino Acid Residue", value: tiers.aaText, warning: isFrameshift || (originalAminoAcid?.short !== mutatedAminoAcid?.short && !isSilent) },
    { label: "4. Polypeptide Folding", value: tiers.foldText, danger: isNonsense || isFrameshift },
    { label: "5. Biological Function", value: tiers.funcText, danger: isNonsense || isFrameshift },
  ];

  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between h-full space-y-5">
      <div>
        <div className="flex items-center gap-2 mb-4">
          <AlertCircle className="w-5 h-5 text-indigo-400" />
          <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider">
            Cascade Impact Pipeline
          </h3>
        </div>

        {/* Pipeline steps */}
        <div className="space-y-3">
          {flowSteps.map((step, idx) => {
            const isLast = idx === flowSteps.length - 1;
            let borderStyle = "border-slate-800 bg-slate-950/40 text-slate-300";
            if (step.danger) {
              borderStyle = "border-rose-500/20 bg-rose-950/10 text-rose-200";
            } else if (step.warning) {
              borderStyle = "border-amber-500/20 bg-amber-950/10 text-amber-200";
            }

            return (
              <React.Fragment key={idx}>
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className={`p-3 rounded-xl border flex flex-col gap-0.5 text-xs ${borderStyle}`}
                >
                  <span className="text-[9px] font-extrabold uppercase text-slate-500 tracking-wider">
                    {step.label}
                  </span>
                  <p className="font-semibold text-[11px] leading-relaxed">
                    {step.value}
                  </p>
                </motion.div>
                {!isLast && (
                  <div className="flex justify-center py-0.5">
                    <ArrowDown className="w-3.5 h-3.5 text-slate-700 animate-bounce" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      <div className="pt-4 border-t border-slate-800/80">
        <ImpactMeter level={impactLevel} />
      </div>
    </div>
  );
}
export default ProteinImpactPanel;
