import { AminoAcid, getAminoAcid } from "./codonTable";
import { translateSequence, CodonTranslation } from "./sequenceUtils";

export type MutationOperation = "substitution" | "insertion" | "deletion" | "random";

export type MutationClassification =
  | "silent"
  | "missense"
  | "nonsense"
  | "frameshift"
  | "in_frame_insertion"
  | "in_frame_deletion"
  | "stop_loss"
  | "no_change"
  | "unknown";

export type MutationResult = {
  originalSequence: string;
  mutatedSequence: string;
  operation: MutationOperation;
  position: number; // 0-indexed position in nucleotide sequence
  changedCodonIndex?: number;
  originalCodon?: string;
  mutatedCodon?: string;
  originalAminoAcid?: AminoAcid | null;
  mutatedAminoAcid?: AminoAcid | null;
  classification: MutationClassification;
  explanation: string;
  impactLevel: "low" | "moderate" | "high" | "very_high" | "unknown";
};

/**
 * Estimates the biological impact of a mutation.
 */
export function estimateProteinImpact(
  classification: MutationClassification
): "low" | "moderate" | "high" | "very_high" | "unknown" {
  switch (classification) {
    case "no_change":
    case "silent":
      return "low";
    case "in_frame_insertion":
    case "in_frame_deletion":
      return "moderate";
    case "missense":
      return "moderate";
    case "stop_loss":
      return "high";
    case "nonsense":
      return "high";
    case "frameshift":
      return "very_high";
    default:
      return "unknown";
  }
}

/**
 * Classifies a mutation and explains its biological significance.
 */
export function classifyMutation(
  original: string,
  mutated: string,
  operation: MutationOperation,
  position: number
): MutationResult {
  const originalTranslations = translateSequence(original);
  const mutatedTranslations = translateSequence(mutated);

  if (original === mutated) {
    return {
      originalSequence: original,
      mutatedSequence: mutated,
      operation,
      position,
      classification: "no_change",
      explanation: "No change detected in the nucleotide sequence. The protein remains exactly the same.",
      impactLevel: "low",
    };
  }

  // Check length differences for indels
  const lengthDiff = mutated.length - original.length;

  if (lengthDiff !== 0) {
    if (Math.abs(lengthDiff) % 3 !== 0) {
      // Frameshift
      return {
        originalSequence: original,
        mutatedSequence: mutated,
        operation,
        position,
        classification: "frameshift",
        explanation: `Deleting or inserting bases in a number not divisible by 3 shifts the reading frame. Every single codon downstream of position ${position + 1} is now read differently, completely altering the remaining protein chain and often introducing a premature stop codon.`,
        impactLevel: "very_high",
      };
    } else {
      // In-frame indel
      const isInsertion = lengthDiff > 0;
      const classification = isInsertion ? "in_frame_insertion" : "in_frame_deletion";
      const word = isInsertion ? "inserted" : "deleted";
      const count = Math.abs(lengthDiff) / 3;

      return {
        originalSequence: original,
        mutatedSequence: mutated,
        operation,
        position,
        classification,
        explanation: `An in-frame change has occurred: exactly ${Math.abs(lengthDiff)} nucleotides (${count} codon${count > 1 ? "s" : ""}) were ${word}. The reading frame remains intact, but the protein will now ${isInsertion ? "have extra" : "miss"} amino acids at this position.`,
        impactLevel: "moderate",
      };
    }
  }

  // Substitution (length stays same)
  // Let's identify which nucleotide position changed
  let firstDiffPos = position;
  if (firstDiffPos < 0 || firstDiffPos >= original.length) {
    // search manually
    firstDiffPos = 0;
    while (firstDiffPos < original.length && original[firstDiffPos] === mutated[firstDiffPos]) {
      firstDiffPos++;
    }
  }

  const changedCodonIndex = Math.floor(firstDiffPos / 3);

  const origCodonObj = originalTranslations[changedCodonIndex];
  const mutCodonObj = mutatedTranslations[changedCodonIndex];

  const origCodon = origCodonObj?.codon || "";
  const mutCodon = mutCodonObj?.codon || "";

  const origAA = origCodonObj?.aminoAcid || null;
  const mutAA = mutCodonObj?.aminoAcid || null;

  let classification: MutationClassification = "unknown";
  let explanation = "";

  if (origAA && mutAA) {
    if (origAA.short === mutAA.short) {
      classification = "silent";
      explanation = `Silent mutation! The codon changed from ${origCodon} to ${mutCodon}, but both translate to ${origAA.full} (${origAA.short}). This is because the genetic code is redundant. There is no change to the resulting protein sequence.`;
    } else if (origAA.isStop && !mutAA.isStop) {
      classification = "stop_loss";
      explanation = `Stop-loss mutation! The original stop codon ${origCodon} was mutated to ${mutCodon} (${mutAA.full}). The ribosome will fail to stop here and keep translating downstream bases, resulting in an abnormally long protein.`;
    } else if (!origAA.isStop && mutAA.isStop) {
      classification = "nonsense";
      explanation = `Nonsense mutation! The codon for ${origAA.full} (${origCodon}) was mutated to a Stop signal (${mutCodon}). This prematurely terminates translation, slicing the protein short and likely rendering it non-functional.`;
    } else {
      classification = "missense";
      explanation = `Missense mutation! The codon changed from ${origCodon} to ${mutCodon}, causing the amino acid to swap from ${origAA.full} (${origAA.short}) to ${mutAA.full} (${mutAA.short}). This single amino acid change could affect the protein's overall fold and function.`;
    }
  } else {
    // If one of the codons is incomplete or invalid
    classification = "silent";
    explanation = "The mutation occurred in an incomplete codon. It does not affect a fully translated amino acid yet.";
  }

  return {
    originalSequence: original,
    mutatedSequence: mutated,
    operation,
    position: firstDiffPos,
    changedCodonIndex,
    originalCodon: origCodon,
    mutatedCodon: mutCodon,
    originalAminoAcid: origAA,
    mutatedAminoAcid: mutAA,
    classification,
    explanation,
    impactLevel: estimateProteinImpact(classification),
  };
}

/**
 * High-level helper to describe why a mutation classification matters.
 */
export function getWhyItMatters(classification: MutationClassification): string {
  switch (classification) {
    case "silent":
      return "Silent mutations are usually completely harmless and go unnoticed, making up a large portion of benign genetic variation in our genomes.";
    case "missense":
      return "Missense mutations can range from harmless to severe. For example, sickle cell anemia is caused by a single missense mutation in the hemoglobin gene (Glu to Val).";
    case "nonsense":
      return "Nonsense mutations often lead to severe genetic disorders because they truncate essential proteins, rendering them unstable or non-functional. The cell often destroys these shortened proteins.";
    case "frameshift":
      return "Frameshift mutations are almost always highly disruptive. Shifting the frame changes the whole chemical recipe of the protein downstream and usually creates a premature stop codon shortly after.";
    case "in_frame_insertion":
    case "in_frame_deletion":
      return "In-frame changes can add or remove functional pieces of a protein without scrambling the rest of it. In diseases like Cystic Fibrosis, the deletion of a single codon (Phe508) causes protein misfolding.";
    case "stop_loss":
      return "Stop-loss mutations create longer proteins. The extra length can interfere with protein degradation or affect its structural interactions, occasionally leading to cellular dysfunction.";
    default:
      return "Every mutation changes the genetic blueprint in a unique way. Whether a mutation is harmful, beneficial, or neutral depends on where it falls and how it affects the final protein folding.";
  }
}
