"use client";

import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: "What makes Zero Agent different from other agent frameworks?",
    a: "Most agent frameworks ship with a fixed set of tools — if the tool doesn't fit, the agent fails or hallucinates. Zero Agent separates tool memory from experience memory. Your agents remember what strategy worked (confidence 0.6–0.9), which tools failed, and what to do differently. They generate new tools when needed, auto-improve broken ones, and adapt their approach across 5 strategies — all without human intervention.",
  },
  {
    q: "How does the experience memory work?",
    a: "Every task run produces a structured ExperienceRecord stored as local JSON (or optionally on 0G Storage). Each record includes: task description, strategy chosen, tool used, quality score (0–100, computed deterministically), reflection data (what worked/failed/improvement needed), and a memory note for future runs. The StrategyAdapter uses term-extraction similarity search against past records to pick better approaches over time. Results are truncated to 500 characters for efficient storage.",
  },
  {
    q: "What is the Tool Improver and when does it run?",
    a: "ToolImprover automatically creates an improved variant when an existing tool fails execution OR when post-task reflection flags improvementNeeded. It sends the original code + failure reason to the LLM, gets back an improved version with proper semver patch bumping (e.g., 1.0.0 → 1.0.1), runs it through sandbox evaluation, and only persists it if it passes the 70% quality threshold. This is conservative by design — improvements are only kept after they prove themselves.",
  },
  {
    q: "Do I need 0G, ENS, or AXL to use Zero Agent?",
    a: "No. Every integration has a working offline/local path: local JSON storage for experiences and tools, Node.js VM sandboxing, no external dependencies required, and simulated AXL fallback for demo mode. 0G Storage/Compute, ENS identity (Sepolia), and Gensyn AXL P2P communication are opt-in integrations activated via a single private key. The framework works fully offline for development and evaluation.",
  },
  {
    q: "How secure is the sandbox? What stops generated code from doing bad things?",
    a: "The default sandbox uses isolated-vm with a 16MB memory limit. Generated code goes through 6 layers of security: (1) dangerous global nullification (require, process, eval, Function all removed), (2) fetch bridge serialization through JSON ExternalCopy, (3) hostname allowlist filtering, (4) response size capped at 1MB, (5) per-request timeout (default 3s), and (6) 14 import-safety regex patterns that block require(), child_process, eval, Proxy, __proto__, and more. Tool sharing between agents via AXL runs the same safety checks before accepting foreign code.",
  },
  {
    q: "What languages does Zero Agent support? How do I install it?",
    a: "ZeroAgent is written in TypeScript for Node.js 20+. It's distributed as the @zero-agents/core npm package (MIT licensed, free forever). Generated tools are also TypeScript that execute in the isolated VM sandbox. Install with: npm install @zero-agents/core. Create an agent in 5 lines: new SelfEvolvingAgent({ name: 'my-agent', capabilities: ['research'], openAiKey: process.env.OPENAI_API_KEY }).then(agent => agent.run('Fetch the ETH price')). No paid tier required — the core framework is fully open source.",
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
