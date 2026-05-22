import { getAminoAcid, AminoAcid } from "./codonTable";

export type CodonTranslation = {
  codon: string;
  aminoAcid: AminoAcid | null;
  index: number;
  isComplete: boolean;
  isTranslated: boolean;
};

/**
 * Normalizes sequence:
 * - Uppercases all letters
 * - Converts T to U (with a flag)
 * - Removes invalid non-RNA letters
 */
export function normalizeSequence(input: string): {
  normalized: string;
  convertedT: boolean;
  invalidCharsRemoved: boolean;
} {
  const upper = input.toUpperCase();
  let convertedT = false;
  let invalidCharsRemoved = false;
  let normalized = "";

  for (let i = 0; i < upper.length; i++) {
    const char = upper[i];
    if (char === "T") {
      normalized += "U";
      convertedT = true;
    } else if (char === "A" || char === "U" || char === "G" || char === "C") {
      normalized += char;
    } else if (/\s/.test(char) || char === "|") {
      // Ignore spaces or delimiters silently
    } else {
      invalidCharsRemoved = true;
    }
  }

  return { normalized, convertedT, invalidCharsRemoved };
}

/**
 * Splits a sequence into groups of 3 nucleotides.
 */
export function splitIntoCodons(sequence: string): string[] {
  const codons: string[] = [];
  for (let i = 0; i < sequence.length; i += 3) {
    codons.push(sequence.slice(i, i + 3));
  }
  return codons;
}

/**
 * Translates an individual codon.
 */
export function translateCodon(codon: string): {
  codon: string;
  aminoAcid: AminoAcid | null;
  isComplete: boolean;
  isStart: boolean;
  isStop: boolean;
} {
  const isComplete = codon.length === 3;
  if (!isComplete) {
    return {
      codon,
      aminoAcid: null,
      isComplete: false,
      isStart: false,
      isStop: false,
    };
  }
  const aminoAcid = getAminoAcid(codon);
  return {
    codon,
    aminoAcid,
    isComplete: true,
    isStart: aminoAcid?.isStart || false,
    isStop: aminoAcid?.isStop || false,
  };
}

/**
 * Translates an entire mRNA sequence.
 * Translation stops visually when a stop codon appears,
 * but downstream codons are still returned with isTranslated: false.
 */
export function translateSequence(sequence: string): CodonTranslation[] {
  const codonStrings = splitIntoCodons(sequence);
  const translations: CodonTranslation[] = [];
  let stopEncountered = false;

  for (let i = 0; i < codonStrings.length; i++) {
    const codon = codonStrings[i];
    const isComplete = codon.length === 3;
    let aminoAcid: AminoAcid | null = null;
    let isTranslated = false;

    if (isComplete) {
      if (!stopEncountered) {
        aminoAcid = getAminoAcid(codon);
        isTranslated = true;
        if (aminoAcid?.isStop) {
          stopEncountered = true;
        }
      } else {
        // Still fetch the amino acid but mark as not translated (due to stop codon upstream)
        aminoAcid = getAminoAcid(codon);
        isTranslated = false;
      }
    }

    translations.push({
      codon,
      aminoAcid,
      index: i,
      isComplete,
      isTranslated,
    });
  }

  return translations;
}
