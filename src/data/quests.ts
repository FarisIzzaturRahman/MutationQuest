export type Quest = {
  id: string;
  title: string;
  story: string;
  objective: string;
  hint: string;
  initialSequence: string;
  mutantSequence?: string; // Optional pre-loaded mutant sequence for specific quests
  successDescription: string;
};

export const QUESTS: Quest[] = [
  {
    id: "quest-1",
    title: "Start the Protein Factory",
    story: "The ribosome (the cell's protein-building machine) is hovering around the mRNA strand, but it refuses to start assembly without a green light! You need to build a sequence that begins with the universal START codon.",
    objective: "Build or modify a sequence so that the very first codon is AUG (Methionine).",
    hint: "Clear the sequence and click the 'A', 'U', 'G' buttons in order to start with AUG, or insert 'A', 'U', 'G' at the beginning.",
    initialSequence: "",
    successDescription: "Awesome! The ribosome detected the AUG codon, locked onto the mRNA, and recruited Methionine to start the protein chain!"
  },
  {
    id: "quest-2",
    title: "The Silent Switch",
    story: "Cellular messages can have secret codes! Sometimes you can change the letters on the mRNA without changing the actual amino acid in the protein chain. Can you trigger a silent mutation?",
    objective: "Apply a substitution mutation where the codon changes but the translated amino acid remains identical.",
    hint: "Load the demo sequence (AUGGAAUUUCCGUAA). The second codon is GAA (Glu). Try substituting the third base of this codon (index 5, which is 'A') with 'G' to make it GAG. Both GAA and GAG translate to Glutamic Acid (Glu)!",
    initialSequence: "AUGGAAUUUCCGUAA",
    successDescription: "Brilliant! You created a Silent Mutation. The sequence changed, but the protein structure remains completely unaffected. This is due to the redundancy of the genetic code."
  },
  {
    id: "quest-3",
    title: "One Letter, New Ingredient",
    story: "A single nucleotide change can swap out a vital ingredient in the protein recipe, altering the whole structure. This is called a missense mutation. Let's create one!",
    objective: "Apply a substitution mutation that changes exactly one amino acid to a different amino acid.",
    hint: "Load the demo sequence. Select substitution, choose the second codon (e.g. GAA at index 3, 4, or 5), and mutate the middle base 'A' at index 4 to 'C'. This changes GAA (Glu) to GCA (Ala)!",
    initialSequence: "AUGGAAUUUCCGUAA",
    successDescription: "Success! You caused a Missense Mutation. Changing Glu to Ala shifts the local chemical property, which is how variants like sickle cell anemia arise!"
  },
  {
    id: "quest-4",
    title: "Premature Stop Disaster",
    story: "A spelling mistake can put a full-stop in the middle of a sentence! A nonsense mutation introduces a premature stop codon, causing the ribosome to drop off early and leave behind a broken, half-made protein.",
    objective: "Mutate an amino-acid-encoding codon into a STOP codon (UAA, UAG, or UGA).",
    hint: "Load the demo sequence. GAA (index 3-5) can be turned into a stop codon UAA by substituting the first base 'G' at index 3 with 'U'.",
    initialSequence: "AUGGAAUUUCCGUAA",
    successDescription: "Oh no (but congrats)! You created a Nonsense Mutation. The ribosome hit UAA at codon 2 and stopped immediately. The protein is now just 1 amino acid long instead of 4!"
  },
  {
    id: "quest-5",
    title: "Reading Frame Chaos",
    story: "Ribosomes read mRNA in tight triplets. If you insert or delete just one single nucleotide, you throw off the whole alignment! Every codon downstream will be grouped incorrectly, resulting in total chaos.",
    objective: "Perform an insertion or deletion of a single nucleotide to trigger a frameshift mutation.",
    hint: "Load the demo sequence. Select the Deletion operation and delete the 'G' or 'A' at position 3 or 4. Watch how every single codon after that point shifts!",
    initialSequence: "AUGGAAUUUCCGUAA",
    successDescription: "Spectacular chaos! You triggered a Frameshift Mutation. Because you deleted one letter, the ribosome's reading frame shifted, scrambing all downstream amino acids!"
  },
  {
    id: "quest-6",
    title: "Rescue the Protein",
    story: "A mutated gene has a premature stop codon in the middle, leaving the cell without a crucial functional protein. Can you act as a gene editor and rescue this protein to make it longer and functional again?",
    objective: "Edit the broken mutated sequence so that it translates to a longer protein chain (at least 3 amino acids long, starting with Met).",
    hint: "The initial sequence has a premature UAA stop codon in the second position (AUG UAA UUU CCG UAA). Use the substitution tool to edit that UAA codon. Change the first U at index 3 to G (making it GAA) or C (making it CAA), and see the protein chain get restored!",
    initialSequence: "AUGUAAUUUCCGUAA", // Met Stop Phe Pro Stop
    successDescription: "Heroic work! You edited out the premature stop codon, allowing the ribosome to read through and synthesize a full-length, functional protein!"
  }
];
