import { MutationResult } from "./mutationUtils";
import { CodonTranslation } from "./sequenceUtils";

export type MentorContext = {
  sequence: string;
  codons: CodonTranslation[];
  mutationResult: MutationResult | null;
  activeQuestId: string | null;
  questCompleted: boolean;
};

export type MentorResponse = {
  text: string;
  mood: "happy" | "thinking" | "surprised" | "sad" | "excited";
  tip: string;
};

/**
 * Deterministic AI Mentor engine (Dr. Codo) which generates 
 * friendly, educational advice based on the player's current work.
 * 
 * Future LLM integration can replace the internal logic of this function
 * with an API call using the provided `context`.
 */
export function generateMentorExplanation(context: MentorContext): MentorResponse {
  const { sequence, codons, mutationResult, activeQuestId, questCompleted } = context;

  // 1. Check for quest completion first!
  if (activeQuestId && questCompleted) {
    return {
      text: "FANTASTIC! You solved the challenge perfectly! Your sequence edits successfully satisfied the molecular target. I am so proud of your progress!",
      mood: "excited",
      tip: "Click on the next node in the Quest Map or try playing in the sandbox playground!"
    };
  }

  // 2. Check if sequence is empty
  if (!sequence) {
    if (activeQuestId === "quest-1") {
      return {
        text: "Ribosomes are waiting! We need to start the protein chain. In biology, every gene begins with the exact same start codon. Do you know which one it is?",
        mood: "thinking",
        tip: "Hint: Click the A, U, then G buttons to create the start codon (AUG)."
      };
    }
    return {
      text: "Hello! I'm Dr. Codo, your personal molecular guide. We have a blank mRNA strand here. Let's start building by clicking some nucleotide buttons below!",
      mood: "happy",
      tip: "Nucleotides A (Adenine), U (Uracil), G (Guanine), and C (Cytosine) are the letters of the RNA alphabet."
    };
  }

  // 3. Check for DNA 'T' conversion or suggestions
  if (sequence.includes("T")) {
    return {
      text: "Ah! I spotted a 'T' (Thymine) in your sequence. In DNA, we use Thymine, but in mRNA, Thymine is replaced by Uracil ('U'). Let's convert that T to U so our ribosome can read it!",
      mood: "surprised",
      tip: "Don't worry, the editor will convert 'T' to 'U' automatically."
    };
  }

  // 4. Check for lack of Start Codon (AUG) at the beginning
  const hasStartCodon = sequence.toUpperCase().startsWith("AUG");
  if (!hasStartCodon && sequence.length >= 3) {
    return {
      text: "Interesting sequence, but wait! The ribosome is scanning your mRNA, and it hasn't found a START codon (AUG) at the beginning. Without AUG, translation won't start in real life, so the ribosome might drift off!",
      mood: "thinking",
      tip: "Try starting your sequence with 'AUG' (Methionine) to give the ribosome its green light."
    };
  }

  // 5. Check for incomplete codon at the end
  const lastCodon = codons[codons.length - 1];
  const hasIncompleteCodon = lastCodon && !lastCodon.isComplete;
  if (hasIncompleteCodon) {
    return {
      text: `Oops! The last codon "${lastCodon.codon}" has only ${lastCodon.codon.length} letter${lastCodon.codon.length > 1 ? "s" : ""}. Remember, the genetic code is read in strict groups of THREE letters. The ribosome will ignore this incomplete piece.`,
      mood: "thinking",
      tip: "Add more nucleotides until you have a multiple of 3 to finish that last codon!"
    };
  }

  // 6. Respond to applied mutation
  if (mutationResult && mutationResult.classification !== "no_change") {
    const origCodon = mutationResult.originalCodon || "";
    const mutCodon = mutationResult.mutatedCodon || "";
    const origAA = mutationResult.originalAminoAcid?.short || "";
    const mutAA = mutationResult.mutatedAminoAcid?.short || "";

    switch (mutationResult.classification) {
      case "silent":
        return {
          text: `Aha! You changed the codon from ${origCodon} to ${mutCodon}, but the amino acid remained ${origAA}! This is a SILENT mutation. It's like correcting spelling from 'color' to 'colour'—different letters, but the meaning is identical.`,
          mood: "happy",
          tip: "Silent mutations usually happen on the third base of a codon (the wobble position)."
        };
      case "missense":
        return {
          text: `Look at that! Changing ${origCodon} to ${mutCodon} swapped the amino acid from ${origAA} to ${mutAA}. This is a MISSENSE mutation! Swapping even a single building block can alter the protein's final 3D shape and function.`,
          mood: "surprised",
          tip: "Sickle cell anemia is a famous example caused by a single missense mutation in hemoglobin."
        };
      case "nonsense":
        return {
          text: `Boom! A premature stop sign! Changing ${origCodon} to ${mutCodon} turned an amino acid into a STOP codon. This is a NONSENSE mutation. The ribosome stops translation right here, creating a truncated (cut-off) protein.`,
          mood: "sad",
          tip: "Nonsense mutations often result in severe genetic conditions because the cell breaks down incomplete proteins."
        };
      case "frameshift":
        return {
          text: "Oh wow, reading frame chaos! Adding or deleting a nucleotide has shifted how the ribosome groups every single letter downstream. Everything after the mutation is scrambled!",
          mood: "surprised",
          tip: "Because codons are read in threes, adding/deleting 1 or 2 bases alters all subsequent triplets."
        };
      case "in_frame_insertion":
        return {
          text: `You inserted bases in a multiple of 3! This is an in-frame insertion. The ribosome's reading frame did not shift, but you've added extra amino acids to the protein chain.`,
          mood: "thinking",
          tip: "This adds bulk to the protein. Depending on where it happens, it can be harmless or disrupt folding."
        };
      case "in_frame_deletion":
        return {
          text: `You deleted bases in a multiple of 3! This is an in-frame deletion. The reading frame is intact, but the final protein is missing one or more amino acids.`,
          mood: "thinking",
          tip: "Cystic Fibrosis is commonly caused by an in-frame deletion of one codon (Phe508) in the CFTR gene."
        };
      case "stop_loss":
        return {
          text: `Oh my, the stop codon is gone! Changing the stop codon ${origCodon} to ${mutCodon} means the ribosome will overshoot and continue translating downstream. This is a STOP-LOSS mutation.`,
          mood: "surprised",
          tip: "This creates abnormally long proteins that can be toxic or unstable inside the cell."
        };
      default:
        return {
          text: "The sequence was changed, but the exact classification is unique. Take a look at the codon blocks to see how they align!",
          mood: "happy",
          tip: "Review the comparison table to see nucleotide changes highlighted side by side."
        };
    }
  }

  // 7. Quest-specific guidance when no mutation has been done yet
  if (activeQuestId) {
    switch (activeQuestId) {
      case "quest-1":
        return {
          text: "We are trying to start translation! Let's get our green light by making sure the very first codon is AUG. Type or click 'A', 'U', 'G' at the beginning.",
          mood: "happy",
          tip: "Click 'Clear' first to start fresh, then click A -> U -> G."
        };
      case "quest-2":
        return {
          text: "We need a Silent Mutation. Let's start with AUGGAAUUUCCGUAA. Look at codon 2, 'GAA' (Glu). Can you change 'A' at index 5 to 'G' without changing the amino acid Glu?",
          mood: "thinking",
          tip: "Select 'Substitution', select position 5, and set it to 'G'. Then hit Apply!"
        };
      case "quest-3":
        return {
          text: "Let's cause a Missense Mutation! We want one amino acid to change. Select any base in the sequence and swap it to a different letter that alters the amino acid translation.",
          mood: "happy",
          tip: "Try changing position 4 ('A' in GAA) to 'C'. This transforms GAA (Glu) into GCA (Ala)!"
        };
      case "quest-4":
        return {
          text: "We need a Nonsense Mutation! We want to create an early Stop signal (UAA, UAG, UGA). Let's edit a codon so it turns into a stop codon.",
          mood: "thinking",
          tip: "Try changing the 'G' at position 3 (the start of GAA) to 'U', turning GAA into UAA (Stop)!"
        };
      case "quest-5":
        return {
          text: "Time for Frameshift Chaos! We want to delete or insert exactly 1 nucleotide. This will shift the ribosome's reading frame.",
          mood: "excited",
          tip: "Select 'Deletion' and delete any base, or choose 'Insertion' to add an extra base."
        };
      case "quest-6":
        return {
          text: "Let's perform Gene Therapy! The sequence has a premature UAA stop codon at position 2 (AUG UAA UUU CCG UAA). Edit that UAA to make a longer, functional protein!",
          mood: "thinking",
          tip: "Select position 3 (the first letter of UAA) and substitute it with 'G' to make it GAA (Glu), restoring the chain!"
        };
    }
  }

  // Default sandbox advice
  return {
    text: "You are doing great! The current protein sequence is Met followed by several amino acids. Try selecting a mutation operation in the panel below and apply it to see what happens!",
    mood: "happy",
    tip: "You can click on individual codons in the display to see what amino acid they code for, or check the Concept Cards for quick lessons."
  };
}
