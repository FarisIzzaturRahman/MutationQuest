"use client";

import React, { useState } from "react";
import { AminoAcidBead } from "./AminoAcidBead";
import { AminoAcidInfoCard } from "./AminoAcidInfoCard";
import { motion } from "framer-motion";
import { AlertCircle } from "lucide-react";

interface Protein2DChainProps {
  aminoAcids: string[];
  changedResidueIndices?: number[];
  mutationType?: string;
  isMutatedView?: boolean;
}

export function Protein2DChain({
  aminoAcids,
  changedResidueIndices = [],
  mutationType = "",
  isMutatedView = false,
}: Protein2DChainProps) {
  const [selectedResidue, setSelectedResidue] = useState<string | null>(aminoAcids[0] || null);

  if (aminoAcids.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 border border-dashed border-slate-800 rounded-2xl bg-slate-950/20 text-slate-500 text-center">
        <AlertCircle className="w-8 h-8 opacity-35 mb-2 text-indigo-400" />
        <p className="text-xs">No protein residues available. Build a sequence in the playground first!</p>
      </div>
    );
  }

  const isFrameshift = mutationType === "frameshift";

  return (
    <div className="space-y-6">
      {/* Scrollable Bead Chain View */}
      <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 shadow-inner backdrop-blur-md">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
            Polypeptide Primary Sequence (2D Bead View)
          </span>
          <span className="text-[9px] text-slate-500 font-bold bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
            Swipe/Scroll horizontally to view longer chain
          </span>
        </div>

        {/* Chain flex wrapper */}
        <div className="flex items-center gap-x-2 gap-y-6 overflow-x-auto py-6 px-4 border border-slate-800 bg-slate-950/40 rounded-xl">
          {aminoAcids.map((aa, idx) => {
            const isLast = idx === aminoAcids.length - 1;

            const isChanged = changedResidueIndices.includes(idx);
            const isFrameshifted = isFrameshift && isChanged;
            const isMutatedResidue = isMutatedView && isChanged && !isFrameshift;

            return (
              <React.Fragment key={idx}>
                {/* Amino Acid Bead node */}
                <AminoAcidBead
                  name={aa}
                  index={idx}
                  isMutated={isMutatedResidue}
                  isFrameshifted={isFrameshifted}
                  onClick={() => setSelectedResidue(aa)}
                  onHover={(hovered) => hovered && setSelectedResidue(hovered)}
                />

                {/* Peptide covalent bond connector line */}
                {!isLast && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.3, delay: idx * 0.04 }}
                    className={`h-0.5 w-8 shrink-0 self-center mt-3 ${
                      isFrameshifted
                        ? "bg-gradient-to-r from-amber-500/40 to-amber-500/40 border-t border-dashed border-amber-500/30"
                        : isMutatedView && isChanged
                        ? "bg-indigo-500"
                        : "bg-indigo-500/50"
                    }`}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Legend & Hover chemistry card row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {/* Chemical properties legend */}
        <div className="md:col-span-1 bg-slate-950/50 border border-slate-800/80 rounded-2xl p-5 space-y-3.5">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500 block">
            Chemical Group Guide
          </span>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <span className="w-3.5 h-3.5 rounded-full border border-sky-500/40 bg-sky-500/10" />
              <span>Nonpolar / Hydrophobic (Ala, Leu, Val...)</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <span className="w-3.5 h-3.5 rounded-full border border-amber-500/40 bg-amber-500/10" />
              <span>Polar / Hydrophilic (Ser, Cys, Tyr...)</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <span className="w-3.5 h-3.5 rounded-full border border-rose-500/40 bg-rose-500/10" />
              <span>Negatively Charged / Acidic (Asp, Glu)</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <span className="w-3.5 h-3.5 rounded-full border border-violet-500/40 bg-violet-500/10" />
              <span>Positively Charged / Basic (Lys, Arg, His)</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <span className="w-3.5 h-3.5 rounded-full border border-rose-500/40 bg-rose-600/20" />
              <span>Stop Translation marker</span>
            </div>
          </div>
        </div>

        {/* Hover detail card slot */}
        <div className="md:col-span-2">
          {selectedResidue ? (
            <motion.div
              key={selectedResidue}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <AminoAcidInfoCard shortName={selectedResidue} />
            </motion.div>
          ) : (
            <div className="bg-slate-950/40 border border-slate-900 border-dashed rounded-2xl p-6 text-center text-slate-500 text-xs">
              Hover or click on any amino acid bead in the chain to inspect its chemical group and biological details here.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
export default Protein2DChain;
