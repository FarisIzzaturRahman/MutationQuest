"use client";

import React from "react";
import { getAminoAcidProperty } from "../../lib/aminoAcidProperties";
import { Dna } from "lucide-react";

interface AminoAcidInfoCardProps {
  shortName: string;
}

export function AminoAcidInfoCard({ shortName }: AminoAcidInfoCardProps) {
  const prop = getAminoAcidProperty(shortName);

  return (
    <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5 shadow-2xl space-y-4">
      <div className="flex items-start justify-between">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500 block">
            Residue Chemistry
          </span>
          <h4 className="text-lg font-black text-slate-100 flex items-center gap-2">
            {prop.full}
            <span className="text-xs px-2 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-bold uppercase tracking-wider">
              {prop.short}
            </span>
          </h4>
        </div>

        <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold border ${prop.colorClass}`}>
          {prop.categoryLabel}
        </span>
      </div>

      <p className="text-xs leading-relaxed text-slate-300">
        {prop.description}
      </p>

      {prop.encodedBy.length > 0 && (
        <div className="pt-3 border-t border-slate-900 flex flex-col gap-1.5">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
            <Dna className="w-3.5 h-3.5" />
            Encoded Codons ({prop.encodedBy.length})
          </span>
          <div className="flex flex-wrap gap-1.5">
            {prop.encodedBy.map((codon) => (
              <span
                key={codon}
                className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400"
              >
                {codon}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
export default AminoAcidInfoCard;
