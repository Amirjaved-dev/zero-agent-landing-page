"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SparklesText } from "@/components/ui/sparkles-text";
import { 
  Database,
  BrainCircuit,
  Cpu,
  Wrench,
  RefreshCcw,
  Globe
} from "lucide-react";

const agents = [
  {
    icon: Database,
    name: "Experience Memory",
    description: "Stores structured ExperienceRecords with DJB2 hash-based IDs. Each record includes task, strategy, tool used, quality score (0–100 deterministic), reflection data, and memory note. Supports local JSON or optional 0G Storage persistence. Similarity search uses term extraction with 26 stop words.",
    capabilities: ["Task History", "Quality Scoring", "Pattern Recognition", "0G Persistence"],
  },
  {
    icon: BrainCircuit,
    name: "Strategy Adapter",
    description: "Selects from 5 strategies using term-extraction similarity search. Confidence ranges 0.6–0.9. Reuse is preferred when past quality score ≥80 with matching tool. Improvement triggers when same tool previously failed. Tools below 50% success rate auto-trigger regeneration.",
    capabilities: ["5 Strategies", "Confidence Scoring", "Term Extraction", "Zero Waste"],
  },
  {
    icon: Cpu,
    name: "Evolution Engine",
    description: "Generates tools via LLM through 0G Compute (decentralized) or OpenAI gpt-4o-mini fallback. Runs up to 3 attempts with iterative feedback on failure. Each tool must pass sandbox evaluation at 70% threshold. Temperature locked at 0.2 for deterministic output.",
    capabilities: ["0G Compute", "OpenAI Fallback", "Sandbox Testing", "Auto-Evaluation"],
  },
  {
    icon: Wrench,
    name: "Tool Improver",
    description: "Takes failed tools and generates improved versions via LLM with proper semver patch bumping (1.0.0 → 1.0.1). Sends original code + error reason as context. Improved tools must pass sandbox eval before persisting. Conservative — only keeps proven improvements.",
    capabilities: ["Semver Patching", "LLM Improvement", "Quality Gates", "Conservative Updates"],
  },
  {
    icon: RefreshCcw,
    name: "Reflection Engine",
    description: "Deterministic post-task analysis with zero API calls. Base score: 80 (+10 if tool used, +5 if under 5s). Detects failures by checking output for 'error' key. Flags improvementNeeded when score <70 or task failed. Recommends next strategy automatically.",
    capabilities: ["No API Needed", "Structured Learning", "Strategy Hints", "Score 0-100"],
  },
  {
    icon: Globe,
    name: "Identity & Communications",
    description: "ENS identity manager writes 5 text records on Sepolia (description, capabilities, toolRegistry, axlPeerId, url). AXL client enables P2P task delegation between agents with message deduplication (1,000 entry FIFO) and request-response correlation via polling.",
    capabilities: ["ENS Sepolia", "Gensyn AXL P2P", "Agent Discovery", "On-Chain Profile"],
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 20,
      mass: 1,
    },
  },
};

export default function OurAgents() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-10%" });

  return (
    <section 
      ref={sectionRef} 
      className="py-24 md:py-32 bg-background relative z-10 transition-colors duration-500 border-t border-border overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-foreground/[0.02] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col items-center relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mb-16 md:mb-20"
        >
          <h2 className="font-serif text-section-heading mb-6 tracking-tight text-foreground flex justify-center items-center gap-2">
            Framework <SparklesText sparklesCount={5} className="font-serif text-section-heading tracking-tight text-foreground h-[62px]">Modules</SparklesText>
          </h2>
          <p className="font-sans text-[20px] leading-[1.60] text-muted-foreground">
            13 composable modules that work together to create self-evolving agents. 
            MIT licensed, fully offline-capable, and built for production.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 w-full"
        >
          {agents.map((agent) => {
            const Icon = agent.icon;
            
            return (
              <motion.div 
                key={agent.name}
                variants={cardVariants}
                whileHover={{ y: -6, transition: { duration: 0.3, ease: "easeOut" } }}
                className="group relative flex flex-col bg-card rounded-2xl p-8 border border-border/50 hover:border-border transition-colors duration-500 cursor-default"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/[0.02] pointer-events-none" />
                
                <div className="relative mb-6 inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-b from-secondary to-secondary/40 shadow-inner ring-1 ring-border/50 group-hover:ring-border group-hover:text-foreground transition-all duration-300">
                  <Icon className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors duration-300 relative z-10" />
                  <div className="absolute inset-0 bg-primary/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl" />
                </div>
                
                <h3 className="font-serif text-[22px] font-medium leading-[1.3] text-foreground mb-3 tracking-tight">
                  {agent.name}
                </h3>
                
                <p className="text-muted-foreground font-sans text-[15px] leading-relaxed mb-8 flex-grow">
                  {agent.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto relative z-10">
                  {agent.capabilities.map((cap) => (
                    <span 
                      key={cap} 
                      className="font-sans text-[11px] tracking-wide text-muted-foreground group-hover:text-foreground/80 bg-secondary/30 group-hover:bg-secondary/60 px-3 py-1.5 rounded-full ring-1 ring-inset ring-border/50 transition-all duration-300"
                    >
                      {cap}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
