export type AminoAcid = {
  short: string;
  full: string;
  isStart?: boolean;
  isStop?: boolean;
};

export const AMINO_ACID_MAP: Record<string, AminoAcid> = {
  Phe: { short: "Phe", full: "Phenylalanine" },
  Leu: { short: "Leu", full: "Leucine" },
  Ser: { short: "Ser", full: "Serine" },
  Tyr: { short: "Tyr", full: "Tyrosine" },
  Stop: { short: "Stop", full: "Stop signal", isStop: true },
  Cys: { short: "Cys", full: "Cysteine" },
  Trp: { short: "Trp", full: "Tryptophan" },
  Pro: { short: "Pro", full: "Proline" },
  His: { short: "His", full: "Histidine" },
  Gln: { short: "Gln", full: "Glutamine" },
  Arg: { short: "Arg", full: "Arginine" },
  Ile: { short: "Ile", full: "Isoleucine" },
  Met: { short: "Met", full: "Methionine", isStart: true },
  Thr: { short: "Thr", full: "Threonine" },
  Asn: { short: "Asn", full: "Asparagine" },
  Lys: { short: "Lys", full: "Lysine" },
  Val: { short: "Val", full: "Valine" },
  Ala: { short: "Ala", full: "Alanine" },
  Asp: { short: "Asp", full: "Aspartic acid" },
  Glu: { short: "Glu", full: "Glutamic acid" },
  Gly: { short: "Gly", full: "Glycine" }
};

export const CODON_TABLE: Record<string, string> = {
  UUU: "Phe", UUC: "Phe", UUA: "Leu", UUG: "Leu",
  UCU: "Ser", UCC: "Ser", UCA: "Ser", UCG: "Ser",
  UAU: "Tyr", UAC: "Tyr", UAA: "Stop", UAG: "Stop",
  UGU: "Cys", UGC: "Cys", UGA: "Stop", UGG: "Trp",
  CUU: "Leu", CUC: "Leu", CUA: "Leu", CUG: "Leu",
  CCU: "Pro", CCC: "Pro", CCA: "Pro", CCG: "Pro",
  CAU: "His", CAC: "His", CAA: "Gln", CAG: "Gln",
  CGU: "Arg", CGC: "Arg", CGA: "Arg", CGG: "Arg",
  AUU: "Ile", AUC: "Ile", AUA: "Ile", AUG: "Met",
  ACU: "Thr", ACC: "Thr", ACA: "Thr", ACG: "Thr",
  AAU: "Asn", AAC: "Asn", AAA: "Lys", AAG: "Lys",
  AGU: "Ser", AGC: "Ser", AGA: "Arg", AGG: "Arg",
  GUU: "Val", GUC: "Val", GUA: "Val", GUG: "Val",
  GCU: "Ala", GCC: "Ala", GCA: "Ala", GCG: "Ala",
  GAU: "Asp", GAC: "Asp", GAA: "Glu", GAG: "Glu",
  GGU: "Gly", GGC: "Gly", GGA: "Gly", GGG: "Gly"
};

/**
 * Returns the amino acid abbreviation and details for a given codon string (e.g. "AUG").
 */
export function getAminoAcid(codon: string): AminoAcid | null {
  const upperCodon = codon.toUpperCase();
  const aaShort = CODON_TABLE[upperCodon];
  if (!aaShort) return null;
  const details = AMINO_ACID_MAP[aaShort];
  if (!details) return null;

  // Add customized start tag for AUG
  if (upperCodon === "AUG") {
    return { ...details, isStart: true };
  }
  return details;
}
