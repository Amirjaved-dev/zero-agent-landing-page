"use client";

import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: "What makes Zero Agent different from other agent frameworks?",
    a: "Most agent frameworks ship with a fixed set of tools. Zero Agent separates tool memory from experience memory — your agents remember what strategy worked, which tools failed, and what to do differently next time. They can generate new tools, improve broken ones, and adapt their approach without human intervention.",
  },
  {
    q: "How does the experience memory work?",
    a: "Every task run produces a structured ExperienceRecord stored locally as JSON (or optionally on 0G Storage). Each record includes the task description, strategy chosen, tool used, quality score (0-100), reflection data, and a memory note for future runs. The StrategyAdapter uses this history to pick better approaches over time.",
  },
  {
    q: "What is the Tool Improver and when does it run?",
    a: "ToolImprover automatically creates an improved variant of a failed tool. It generates a new version using LLM inference, runs it through sandbox evaluation, and only persists it if it passes quality thresholds. This is conservative by design — improvements are only kept after they prove themselves.",
  },
  {
    q: "Do I need 0G, ENS, or AXL to use Zero Agent?",
    a: "No. The framework works fully offline with local JSON storage, Node.js VM sandboxing, and no external dependencies. 0G Storage/Compute, ENS identity, and AXL communication are opt-in integrations for production deployments that want decentralized persistence and P2P capabilities.",
  },
  {
    q: "What languages and runtimes does Zero Agent support?",
    a: "ZeroAgent is written in TypeScript for Node.js 20+. Generated tools are also TypeScript that execute in an isolated VM sandbox (with explicit fallback to Node's vm module). The framework itself is a library you import into any TypeScript or JavaScript project.",
  },
  {
    q: "Is Zero Agent open source?",
    a: "Yes. The @zero-agents/core package is MIT licensed and free to use forever. Cloud integrations (0G, hosted services) have separate pricing for teams that need managed infrastructure.",
  }
];

export default function FAQ() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-10%" });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleOpen = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section ref={sectionRef} id="faq" className="bg-background py-32 border-b border-border relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-primary/[0.02] rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[800px] mx-auto px-6 relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
           transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
           className="text-center mb-16"
        >
          <h2 className="font-serif text-section-heading text-foreground mb-6">
            Frequently asked questions
          </h2>
          <p className="font-sans text-[20px] text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Everything you need to know about the framework and how it works.
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 0.1 * idx, ease: "easeOut" }}
                className={`border rounded-[20px] overflow-hidden transition-all duration-300 ${
                  isOpen 
                    ? 'bg-card border-primary/20 shadow-md shadow-primary/5' 
                    : 'bg-background border-border/50 hover:border-border'
                }`}
              >
                <button 
                  onClick={() => toggleOpen(idx)}
                  className="w-full flex items-center justify-between p-6 md:p-8 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  aria-expanded={isOpen}
                >
                  <h3 className={`font-serif text-[20px] font-medium leading-tight transition-colors duration-300 pr-8 ${
                    isOpen ? 'text-foreground' : 'text-foreground/80'
                  }`}>
                    {faq.q}
                  </h3>
                  <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 ${
                    isOpen ? 'bg-primary/10 text-primary' : 'bg-secondary text-muted-foreground'
                  }`}>
                    {isOpen ? <Minus className="w-[18px] h-[18px]" strokeWidth={2.5} /> : <Plus className="w-[18px] h-[18px]" strokeWidth={2.5} />}
                  </div>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-6 md:px-8 pb-8 pt-0 font-sans text-[16px] text-muted-foreground leading-relaxed max-w-3xl">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
