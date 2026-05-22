export type AminoAcidCategory = "nonpolar" | "polar" | "acidic" | "basic" | "stop";

export type AminoAcidProperty = {
  short: string;
  full: string;
  category: AminoAcidCategory;
  categoryLabel: string;
  description: string;
  encodedBy: string[];
  colorClass: string;       // 2D tile style
  textClass: string;        // Text style
  borderClass: string;      // Border style
  bgGlowClass: string;      // Glow style
  rgbColor: [number, number, number]; // 3D sphere RGB color
};

export const AMINO_ACID_PROPERTIES: Record<string, AminoAcidProperty> = {
  Met: {
    short: "Met",
    full: "Methionine",
    category: "nonpolar",
    categoryLabel: "Nonpolar / hydrophobic",
    description: "The start signal for protein translation. Essential for initiation.",
    encodedBy: ["AUG"],
    colorClass: "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
    textClass: "text-emerald-400",
    borderClass: "border-emerald-500/40",
    bgGlowClass: "shadow-[0_0_15px_rgba(16,185,129,0.2)]",
    rgbColor: [0.06, 0.72, 0.5]
  },
  Ala: {
    short: "Ala",
    full: "Alanine",
    category: "nonpolar",
    categoryLabel: "Nonpolar / hydrophobic",
    description: "A small, highly versatile residue that prefers sitting inside the protein core.",
    encodedBy: ["GCU", "GCC", "GCA", "GCG"],
    colorClass: "bg-sky-500/10 text-sky-300 border-sky-500/30",
    textClass: "text-sky-400",
    borderClass: "border-sky-500/30",
    bgGlowClass: "shadow-[0_0_10px_rgba(14,165,233,0.15)]",
    rgbColor: [0.2, 0.6, 0.85]
  },
  Val: {
    short: "Val",
    full: "Valine",
    category: "nonpolar",
    categoryLabel: "Nonpolar / hydrophobic",
    description: "Branched hydrophobic side chain. Vital for stabilizing secondary structures.",
    encodedBy: ["GUU", "GUC", "GUA", "GUG"],
    colorClass: "bg-sky-500/10 text-sky-300 border-sky-500/30",
    textClass: "text-sky-400",
    borderClass: "border-sky-500/30",
    bgGlowClass: "shadow-[0_0_10px_rgba(14,165,233,0.15)]",
    rgbColor: [0.2, 0.6, 0.85]
  },
  Leu: {
    short: "Leu",
    full: "Leucine",
    category: "nonpolar",
    categoryLabel: "Nonpolar / hydrophobic",
    description: "One of the most abundant residues, stabilizing structural domains.",
    encodedBy: ["UUA", "UUG", "CUU", "CUC", "CUA", "CUG"],
    colorClass: "bg-sky-500/10 text-sky-300 border-sky-500/30",
    textClass: "text-sky-400",
    borderClass: "border-sky-500/30",
    bgGlowClass: "shadow-[0_0_10px_rgba(14,165,233,0.15)]",
    rgbColor: [0.2, 0.6, 0.85]
  },
  Ile: {
    short: "Ile",
    full: "Isoleucine",
    category: "nonpolar",
    categoryLabel: "Nonpolar / hydrophobic",
    description: "Hydrophobic isomer of leucine. Prefers internal beta-sheet domains.",
    encodedBy: ["AUU", "AUC", "AUA"],
    colorClass: "bg-sky-500/10 text-sky-300 border-sky-500/30",
    textClass: "text-sky-400",
    borderClass: "border-sky-500/30",
    bgGlowClass: "shadow-[0_0_10px_rgba(14,165,233,0.15)]",
    rgbColor: [0.2, 0.6, 0.85]
  },
  Phe: {
    short: "Phe",
    full: "Phenylalanine",
    category: "nonpolar",
    categoryLabel: "Nonpolar / hydrophobic",
    description: "Bulky aromatic ring. Strongly hydrophobic and critical for structural stacking.",
    encodedBy: ["UUU", "UUC"],
    colorClass: "bg-sky-500/10 text-sky-300 border-sky-500/30",
    textClass: "text-sky-400",
    borderClass: "border-sky-500/30",
    bgGlowClass: "shadow-[0_0_10px_rgba(14,165,233,0.15)]",
    rgbColor: [0.2, 0.6, 0.85]
  },
  Trp: {
    short: "Trp",
    full: "Tryptophan",
    category: "nonpolar",
    categoryLabel: "Nonpolar / hydrophobic",
    description: "The largest amino acid. Has a dual indole ring, often mediating binding complexes.",
    encodedBy: ["UGG"],
    colorClass: "bg-sky-500/10 text-sky-300 border-sky-500/30",
    textClass: "text-sky-400",
    borderClass: "border-sky-500/30",
    bgGlowClass: "shadow-[0_0_10px_rgba(14,165,233,0.15)]",
    rgbColor: [0.2, 0.6, 0.85]
  },
  Pro: {
    short: "Pro",
    full: "Proline",
    category: "nonpolar",
    categoryLabel: "Nonpolar / hydrophobic",
    description: "A rigid, cyclic ring. Creates sharp kinks and turns in the peptide backbone.",
    encodedBy: ["CCU", "CCC", "CCA", "CCG"],
    colorClass: "bg-sky-500/10 text-sky-300 border-sky-500/30",
    textClass: "text-sky-400",
    borderClass: "border-sky-500/30",
    bgGlowClass: "shadow-[0_0_10px_rgba(14,165,233,0.15)]",
    rgbColor: [0.2, 0.6, 0.85]
  },
  Gly: {
    short: "Gly",
    full: "Glycine",
    category: "nonpolar",
    categoryLabel: "Nonpolar / hydrophobic",
    description: "The smallest amino acid (just a hydrogen atom). Extremely flexible, fits tight turns.",
    encodedBy: ["GGU", "GGC", "GGA", "GGG"],
    colorClass: "bg-sky-500/10 text-sky-300 border-sky-500/30",
    textClass: "text-sky-400",
    borderClass: "border-sky-500/30",
    bgGlowClass: "shadow-[0_0_10px_rgba(14,165,233,0.15)]",
    rgbColor: [0.2, 0.6, 0.85]
  },
  Ser: {
    short: "Ser",
    full: "Serine",
    category: "polar",
    categoryLabel: "Polar / uncharged",
    description: "Features a highly reactive hydroxyl (-OH) group. Often targeted for phosphorylation.",
    encodedBy: ["UCU", "UCC", "UCA", "UCG", "AGU", "AGC"],
    colorClass: "bg-amber-500/10 text-amber-300 border-amber-500/30",
    textClass: "text-amber-400",
    borderClass: "border-amber-500/30",
    bgGlowClass: "shadow-[0_0_10px_rgba(245,158,11,0.15)]",
    rgbColor: [0.95, 0.6, 0.1]
  },
  Thr: {
    short: "Thr",
    full: "Threonine",
    category: "polar",
    categoryLabel: "Polar / uncharged",
    description: "Polar side-chain with a chiral carbon center. Often targeted for cell signaling.",
    encodedBy: ["ACU", "ACC", "ACA", "ACG"],
    colorClass: "bg-amber-500/10 text-amber-300 border-amber-500/30",
    textClass: "text-amber-400",
    borderClass: "border-amber-500/30",
    bgGlowClass: "shadow-[0_0_10px_rgba(245,158,11,0.15)]",
    rgbColor: [0.95, 0.6, 0.1]
  },
  Asn: {
    short: "Asn",
    full: "Asparagine",
    category: "polar",
    categoryLabel: "Polar / uncharged",
    description: "First discovered amino acid. Carries a polar amide group, vital for N-glycosylation.",
    encodedBy: ["AAU", "AAC"],
    colorClass: "bg-amber-500/10 text-amber-300 border-amber-500/30",
    textClass: "text-amber-400",
    borderClass: "border-amber-500/30",
    bgGlowClass: "shadow-[0_0_10px_rgba(245,158,11,0.15)]",
    rgbColor: [0.95, 0.6, 0.1]
  },
  Gln: {
    short: "Gln",
    full: "Glutamine",
    category: "polar",
    categoryLabel: "Polar / uncharged",
    description: "A major amine donor in metabolic pathways, essential for buffer regulation.",
    encodedBy: ["CAA", "CAG"],
    colorClass: "bg-amber-500/10 text-amber-300 border-amber-500/30",
    textClass: "text-amber-400",
    borderClass: "border-amber-500/30",
    bgGlowClass: "shadow-[0_0_10px_rgba(245,158,11,0.15)]",
    rgbColor: [0.95, 0.6, 0.1]
  },
  Tyr: {
    short: "Tyr",
    full: "Tyrosine",
    category: "polar",
    categoryLabel: "Polar / uncharged",
    description: "Aromatic ring with a polar hydroxyl. Critical in receptor kinase signal cascades.",
    encodedBy: ["UAU", "UAC"],
    colorClass: "bg-amber-500/10 text-amber-300 border-amber-500/30",
    textClass: "text-amber-400",
    borderClass: "border-amber-500/30",
    bgGlowClass: "shadow-[0_0_10px_rgba(245,158,11,0.15)]",
    rgbColor: [0.95, 0.6, 0.1]
  },
  Cys: {
    short: "Cys",
    full: "Cysteine",
    category: "polar",
    categoryLabel: "Polar / uncharged",
    description: "Contains a reactive thiol (-SH). Forms strong covalent disulfide bonds that lock protein fold structures.",
    encodedBy: ["UGU", "UGC"],
    colorClass: "bg-amber-500/10 text-amber-300 border-amber-500/30",
    textClass: "text-amber-400",
    borderClass: "border-amber-500/30",
    bgGlowClass: "shadow-[0_0_10px_rgba(245,158,11,0.15)]",
    rgbColor: [0.95, 0.6, 0.1]
  },
  Asp: {
    short: "Asp",
    full: "Aspartic acid",
    category: "acidic",
    categoryLabel: "Acidic / negatively charged",
    description: "Carboxyl group carrying a negative charge. Promotes electrostatic salt bridges.",
    encodedBy: ["GAU", "GAC"],
    colorClass: "bg-rose-500/10 text-rose-300 border-rose-500/30",
    textClass: "text-rose-400",
    borderClass: "border-rose-500/30",
    bgGlowClass: "shadow-[0_0_10px_rgba(244,63,94,0.15)]",
    rgbColor: [0.9, 0.2, 0.35]
  },
  Glu: {
    short: "Glu",
    full: "Glutamic acid",
    category: "acidic",
    categoryLabel: "Acidic / negatively charged",
    description: "Negatively charged residue, often mediating protein-water solubility and interactions.",
    encodedBy: ["GAA", "GAG"],
    colorClass: "bg-rose-500/10 text-rose-300 border-rose-500/30",
    textClass: "text-rose-400",
    borderClass: "border-rose-500/30",
    bgGlowClass: "shadow-[0_0_10px_rgba(244,63,94,0.15)]",
    rgbColor: [0.9, 0.2, 0.35]
  },
  Lys: {
    short: "Lys",
    full: "Lysine",
    category: "basic",
    categoryLabel: "Basic / positively charged",
    description: "Long aliphatic chain capped with a positive amine. Vital for histone epigenetics.",
    encodedBy: ["AAA", "AAG"],
    colorClass: "bg-violet-500/10 text-violet-300 border-violet-500/30",
    textClass: "text-violet-400",
    borderClass: "border-violet-500/30",
    bgGlowClass: "shadow-[0_0_10px_rgba(139,92,246,0.15)]",
    rgbColor: [0.55, 0.3, 0.9]
  },
  Arg: {
    short: "Arg",
    full: "Arginine",
    category: "basic",
    categoryLabel: "Basic / positively charged",
    description: "Highly basic guanidinium group. Maintains a permanent positive charge at cell pH.",
    encodedBy: ["CGU", "CGC", "CGA", "CGG", "AGA", "AGG"],
    colorClass: "bg-violet-500/10 text-violet-300 border-violet-500/30",
    textClass: "text-violet-400",
    borderClass: "border-violet-500/30",
    bgGlowClass: "shadow-[0_0_10px_rgba(139,92,246,0.15)]",
    rgbColor: [0.55, 0.3, 0.9]
  },
  His: {
    short: "His",
    full: "Histidine",
    category: "basic",
    categoryLabel: "Basic / positively charged",
    description: "An imidazole ring that can easily protonate or deprotonate. Critical inside active enzymes.",
    encodedBy: ["CAU", "CAC"],
    colorClass: "bg-violet-500/10 text-violet-300 border-violet-500/30",
    textClass: "text-violet-400",
    borderClass: "border-violet-500/30",
    bgGlowClass: "shadow-[0_0_10px_rgba(139,92,246,0.15)]",
    rgbColor: [0.55, 0.3, 0.9]
  },
  Stop: {
    short: "Stop",
    full: "Stop signal",
    category: "stop",
    categoryLabel: "Translation stop",
    description: "A stop signal recruit factor that releases the fully synthesized protein chain.",
    encodedBy: ["UAA", "UAG", "UGA"],
    colorClass: "bg-rose-600/20 text-rose-400 border-rose-500/40",
    textClass: "text-rose-500",
    borderClass: "border-rose-500/50",
    bgGlowClass: "shadow-[0_0_15px_rgba(244,63,94,0.25)]",
    rgbColor: [0.9, 0.1, 0.1]
  }
};

/**
 * Returns properties for a given amino acid abbreviation.
 */
export function getAminoAcidProperty(shortName: string): AminoAcidProperty {
  const property = AMINO_ACID_PROPERTIES[shortName];
  if (property) return property;

  // Fallback defaults in case of custom/unknown residues
  return {
    short: shortName,
    full: "Unknown Amino Acid",
    category: "nonpolar",
    categoryLabel: "Nonpolar / hydrophobic",
    description: "A custom or unspecified protein residue.",
    encodedBy: [],
    colorClass: "bg-slate-500/10 text-slate-300 border-slate-500/30",
    textClass: "text-slate-400",
    borderClass: "border-slate-500/30",
    bgGlowClass: "shadow-none",
    rgbColor: [0.5, 0.5, 0.5]
  };
}
