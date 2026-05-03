"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SparklesText } from "@/components/ui/sparkles-text";
import { 
  BrainCircuit, 
  Database,
  Cpu,
  Wrench,
  RefreshCcw,
  Globe
} from "lucide-react";

const agents = [
  {
    icon: Database,
    name: "Experience Memory",
    description: "Stores structured records of every task outcome — strategy used, quality score, reflection notes, and what to do differently next time.",
    capabilities: ["Task History", "Quality Scoring", "Pattern Recognition"],
  },
  {
    icon: BrainCircuit,
    name: "Strategy Adapter",
    description: "Analyzes past experiences and available tools before each run to pick the optimal approach — reuse, generate, improve, delegate, or reject.",
    capabilities: ["Decision Engine", "Context-Aware", "Zero Waste"],
  },
  {
    icon: Cpu,
    name: "Evolution Engine",
    description: "Generates new tools from scratch when no existing tool fits. Uses LLM inference via 0G Compute or OpenAI, then sandbox-tests and evaluates.",
    capabilities: ["LLM Generation", "Sandbox Testing", "Auto-Evaluation"],
  },
  {
    icon: Wrench,
    name: "Tool Improver",
    description: "Takes a failed tool and creates an improved variant. Runs through sandbox evaluation and only persists if it passes quality thresholds.",
    capabilities: ["Auto-Healing", "Conservative Updates", "Quality Gates"],
  },
  {
    icon: RefreshCcw,
    name: "Reflection Engine",
    description: "Turns every completed task into structured learning data — deterministic post-task analysis without external API calls.",
    capabilities: ["Post-Task Analysis", "Learning Data", "Strategy Hints"],
  },
  {
    icon: Globe,
    name: "Identity & Comms",
    description: "ENS-based on-chain identity for agent discovery, plus Gensyn AXL for P2P task delegation and tool sharing between agents.",
    capabilities: ["ENS Identity", "AXL P2P", "Agent Discovery"],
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
            Six composable modules that work together to create agents that learn from experience, 
            adapt their strategy, and improve their own tools — all without human intervention.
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
