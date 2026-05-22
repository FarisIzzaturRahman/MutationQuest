"use client";

import React, { useState } from "react";
import { BookOpen, HelpCircle, Dna, Layers, Zap, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type Concept = {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  icon: React.ReactNode;
  color: string;
};

export function ConceptCard() {
  const [activeCard, setActiveCard] = useState<string | null>(null);

  const concepts: Concept[] = [
    {
      id: "codon",
      title: "What is a Codon?",
      shortDesc: "The 3-letter words of the genetic code.",
      fullDesc: "A codon is a sequence of three consecutive nucleotides (e.g. AUG) in an mRNA molecule. The ribosome reads these triplets one by one during translation. Because each codon specifies a single amino acid, they act as the genetic dictionary's words.",
      icon: <Layers className="w-5 h-5" />,
      color: "from-sky-500 to-blue-600"
    },
    {
      id: "amino-acid",
      title: "What is an Amino Acid?",
      shortDesc: "The chemical building blocks of proteins.",
      fullDesc: "Amino acids are organic compounds that combine to form proteins. There are 20 standard amino acids. Each has a unique chemical side chain, making it polar, non-polar, acidic, or basic. The order of these blocks determines how the protein behaves.",
      icon: <Dna className="w-5 h-5" />,
      color: "from-emerald-500 to-teal-600"
    },
    {
      id: "protein",
      title: "What is a Protein?",
      shortDesc: "The cellular machines that do all the work.",
      fullDesc: "Proteins are large, complex molecules that play many critical roles in the body. They do most of the work in cells and are required for the structure, function, and regulation of the body's tissues and organs. They start as a linear chain and fold into complex 3D shapes.",
      icon: <BookOpen className="w-5 h-5" />,
      color: "from-violet-500 to-purple-600"
    },
    {
      id: "mutation",
      title: "What is a Mutation?",
      shortDesc: "Spelling errors in the genetic manual.",
      fullDesc: "A genetic mutation is a change in a gene's DNA or RNA sequence. Mutations can range in size from a single nucleotide change (point mutation) to the deletion or insertion of massive chromosomal sections. They can be silent, harmful, or occasionally beneficial!",
      icon: <Zap className="w-5 h-5" />,
      color: "from-rose-500 to-pink-600"
    },
    {
      id: "why-three",
      title: "Why Three Letters?",
      shortDesc: "A simple mathematical necessity.",
      fullDesc: "There are 4 nucleotides (A, U, G, C) and 20 amino acids. If codons were 1 letter, we could only represent 4 amino acids. If they were 2 letters, we'd get 4² = 16 combinations. A 3-letter triplet gives 4³ = 64 combinations, which is more than enough to cover all 20 amino acids!",
      icon: <HelpCircle className="w-5 h-5" />,
      color: "from-amber-500 to-orange-600"
    },
    {
      id: "redundancy",
      title: "Why Redundant?",
      shortDesc: "The body's genetic buffer system.",
      fullDesc: "Since there are 64 codons and only 20 amino acids, multiple codons code for the same amino acid. For example, GAA and GAG both code for Glutamic Acid. This redundancy helps shield organisms from mutations—some sequence changes will have zero effect on the protein!",
      icon: <Info className="w-5 h-5" />,
      color: "from-fuchsia-500 to-pink-600"
    }
  ];

  return (
    <div className="py-8 border-t border-slate-800/80">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-slate-100 flex items-center justify-center gap-2">
            <BookOpen className="w-6 h-6 text-indigo-400" />
            Learning Library
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Click on any card to flip it and explore the molecular mechanics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {concepts.map((concept) => (
            <div
              key={concept.id}
              className="relative h-44 cursor-pointer group"
              onClick={() => setActiveCard(activeCard === concept.id ? null : concept.id)}
            >
              <AnimatePresence initial={false} mode="wait">
                {activeCard !== concept.id ? (
                  <motion.div
                    key="front"
                    initial={{ opacity: 0, rotateY: -90 }}
                    animate={{ opacity: 1, rotateY: 0 }}
                    exit={{ opacity: 0, rotateY: 90 }}
                    transition={{ duration: 0.2 }}
                    className="absolute inset-0 bg-slate-900/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between hover:border-indigo-500/50 hover:bg-slate-900 transition-colors shadow-lg"
                  >
                    <div className="flex justify-between items-start">
                      <div className={`p-2 rounded-lg bg-gradient-to-br ${concept.color} text-white shadow-md`}>
                        {concept.icon}
                      </div>
                      <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Click to Flip</span>
                    </div>
                    <div className="mt-4">
                      <h3 className="font-semibold text-slate-200 group-hover:text-indigo-300 transition-colors text-sm md:text-base">
                        {concept.title}
                      </h3>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                        {concept.shortDesc}
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="back"
                    initial={{ opacity: 0, rotateY: 90 }}
                    animate={{ opacity: 1, rotateY: 0 }}
                    exit={{ opacity: 0, rotateY: -90 }}
                    transition={{ duration: 0.2 }}
                    className="absolute inset-0 bg-gradient-to-br from-slate-900 to-indigo-950/90 border border-indigo-500/30 rounded-xl p-5 flex flex-col justify-between shadow-2xl"
                  >
                    <div className="overflow-y-auto pr-1">
                      <h3 className="font-bold text-indigo-200 text-xs md:text-sm mb-1 flex items-center gap-1.5">
                        {concept.icon}
                        {concept.title}
                      </h3>
                      <p className="text-[11px] leading-relaxed text-slate-300">
                        {concept.fullDesc}
                      </p>
                    </div>
                    <span className="text-[9px] text-right font-bold text-indigo-400 tracking-wider mt-2 select-none uppercase">
                      Click to Return
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
