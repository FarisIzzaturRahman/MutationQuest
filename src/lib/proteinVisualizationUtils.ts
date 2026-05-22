import { CodonTranslation } from "./sequenceUtils";
import { getAminoAcidProperty } from "./aminoAcidProperties";

export type Coordinates3D = [number, number, number];

/**
 * Extract amino acid abbreviation chain from active visual translations.
 * Includes the terminating Stop codon if translated.
 */
export function getProteinChainFromTranslation(translation: CodonTranslation[]): string[] {
  const chain: string[] = [];
  for (const item of translation) {
    if (item.isComplete && item.isTranslated && item.aminoAcid) {
      chain.push(item.aminoAcid.short);
      if (item.aminoAcid.isStop) {
        break;
      }
    }
  }
  return chain;
}

/**
 * Returns number of residues, ignoring the stop codon.
 */
export function getProteinLength(aminoAcids: string[]): number {
  return aminoAcids.filter((aa) => aa.toUpperCase() !== "STOP").length;
}

/**
 * Compare two chains and return index positions of mutated residues.
 * For frameshift, marks all index positions from the first point of difference downstream.
 */
export function findChangedResidues(
  originalAAs: string[],
  mutatedAAs: string[],
  isFrameshift: boolean = false
): number[] {
  const changedIndices: number[] = [];
  const maxLen = Math.max(originalAAs.length, mutatedAAs.length);
  let firstDiffFound = -1;

  for (let i = 0; i < maxLen; i++) {
    const orig = originalAAs[i];
    const mut = mutatedAAs[i];

    if (orig !== mut) {
      if (firstDiffFound === -1) {
        firstDiffFound = i;
      }
      if (!isFrameshift) {
        changedIndices.push(i);
      }
    }
  }

  // If frameshift, flag everything downstream of the first scrambled codon
  if (isFrameshift && firstDiffFound !== -1) {
    for (let i = firstDiffFound; i < mutatedAAs.length; i++) {
      changedIndices.push(i);
    }
  }

  return changedIndices;
}

/**
 * Evaluates the biochemical property shift between original and mutated amino acid.
 */
export function getPropertyChange(originalAA: string, mutatedAA: string) {
  const origProp = getAminoAcidProperty(originalAA);
  const mutProp = getAminoAcidProperty(mutatedAA);

  const sameCategory = origProp.category === mutProp.category;
  const categoryChanged = !sameCategory;

  let explanation = "";
  if (sameCategory) {
    explanation = `${originalAA} and ${mutatedAA} share the same biochemical category: ${origProp.categoryLabel}. The physical property is conserved, likely minimizing major structural disruptions.`;
  } else {
    explanation = `${originalAA} (${origProp.categoryLabel}) was swapped for ${mutatedAA} (${mutProp.categoryLabel}). Changing the chemical nature of this residue alters electrostatic charges and folding behavior!`;
  }

  return {
    sameCategory,
    categoryChanged,
    originalCategory: origProp.category,
    mutatedCategory: mutProp.category,
    originalCategoryLabel: origProp.categoryLabel,
    mutatedCategoryLabel: mutProp.categoryLabel,
    beginnerExplanation: explanation,
  };
}

/**
 * Generates deterministic 3D coordinates representing a stylized protein folding structure.
 * 
 * - Normal: smooth spring-like helical curves.
 * - Hydrophobic residues pull inward (representing core collapse).
 * - Polar/Charged residues push outward (solvation accessibility).
 * - Frameshift: Downstream residues get physically scrambled/irregular coordinates representing misfolding.
 */
export function generateProteinLikeCoordinates(
  aminoAcids: string[],
  mutationType: string,
  changedIndices: number[]
): Coordinates3D[] {
  const coords: Coordinates3D[] = [];
  const radiusBase = 2.0;
  const verticalSpacing = 0.85;

  for (let i = 0; i < aminoAcids.length; i++) {
    const aa = aminoAcids[i];
    const prop = getAminoAcidProperty(aa);

    let radius = radiusBase;
    let angle = i * 0.75;
    let y = i * verticalSpacing;

    // Apply folding bias based on chemical group
    if (prop.category === "nonpolar") {
      radius = radiusBase * 0.7; // Compact inside
    } else if (prop.category === "polar") {
      radius = radiusBase * 1.25; // Surface active
    } else if (prop.category === "acidic" || prop.category === "basic") {
      radius = radiusBase * 1.45; // Max outreach
    }

    // Frameshift Downstream Scrambler
    const isFrameshifted = mutationType === "frameshift" && changedIndices.some((idx) => i >= idx);
    if (isFrameshifted) {
      // Perturb angle and radius wildly to visually show molecular structural collapse
      angle = i * 1.6 + Math.sin(i * 4.0) * 0.8;
      radius = radiusBase * (1.1 + Math.cos(i * 2.5) * 0.55);
      y = i * verticalSpacing * 0.65; // Highly compressed or collapsed structure
    }

    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;

    coords.push([x, y, z]);
  }

  return coords;
}
