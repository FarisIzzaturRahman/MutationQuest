import { MutationResult } from "./mutationUtils";
import { translateSequence } from "./sequenceUtils";

/**
 * Validates whether a quest's success condition has been met.
 * 
 * @param questId - The unique identifier of the quest
 * @param originalSeq - The starting mRNA sequence
 * @param mutatedSeq - The current edited/mutated mRNA sequence
 * @param mutationResult - The calculated mutation classification and analysis
 */
export function checkQuestSuccess(
  questId: string,
  originalSeq: string,
  mutatedSeq: string,
  mutationResult: MutationResult | null
): boolean {
  if (!mutatedSeq) return false;

  const originalTranslations = translateSequence(originalSeq);
  const mutatedTranslations = translateSequence(mutatedSeq);

  // Filter for amino acids that were actually successfully translated in the chain (before any Stop codon)
  const activeOriginalAAs = originalTranslations
    .filter((c) => c.isTranslated && c.aminoAcid && !c.aminoAcid.isStop)
    .map((c) => c.aminoAcid!.short);

  const activeMutatedAAs = mutatedTranslations
    .filter((c) => c.isTranslated && c.aminoAcid && !c.aminoAcid.isStop)
    .map((c) => c.aminoAcid!.short);

  switch (questId) {
    case "quest-1": {
      // Start the Protein Factory: First codon must be AUG (Start)
      if (mutatedSeq.length < 3) return false;
      const firstCodon = mutatedSeq.slice(0, 3).toUpperCase();
      return firstCodon === "AUG";
    }

    case "quest-2": {
      // The Silent Switch: Must be a silent mutation
      return mutationResult?.classification === "silent";
    }

    case "quest-3": {
      // One Letter, New Ingredient: Must be a missense mutation
      return mutationResult?.classification === "missense";
    }

    case "quest-4": {
      // Premature Stop Disaster: Must be a nonsense mutation
      return mutationResult?.classification === "nonsense";
    }

    case "quest-5": {
      // Reading Frame Chaos: Must be a frameshift mutation (length not divisible by 3)
      return mutationResult?.classification === "frameshift";
    }

    case "quest-6": {
      // Rescue the Protein: Restore protein translation length so that it yields at least 3 amino acids
      // The starting sequence is AUGHAA -> AUG UAA UUU CCG UAA (translates to only 1 amino acid Met due to UAA at position 2)
      // The user must modify/edit it so that it translates to at least 3 amino acids
      const mutatedActiveCount = activeMutatedAAs.length;
      const originalActiveCount = activeOriginalAAs.length;
      return (
        mutatedActiveCount >= 3 &&
        mutatedSeq.toUpperCase().startsWith("AUG") &&
        mutatedActiveCount > originalActiveCount
      );
    }

    default:
      return false;
  }
}
