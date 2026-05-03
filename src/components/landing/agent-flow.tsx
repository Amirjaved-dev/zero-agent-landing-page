"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Database, BrainCircuit, Cpu, Wrench, RefreshCcw, Send } from "lucide-react";

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const phases = [
  {
    icon: Database,
    title: "1. Receive Task",
    module: "SelfEvolvingAgent",
    description: "A TaskRequest comes in through handleTask() or run(). The agent detects trivial chat (greetings, capability questions) and responds directly. Otherwise it begins by searching ToolRegistry and ExperienceMemory for relevant context via term-extraction similarity search.",
  },
  {
    icon: BrainCircuit,
    title: "2. Select Strategy",
    module: "StrategyAdapter",
    description: "Analyzes past experiences (quality ≥80 = reuse, same tool failed = improve) and available tools against the task query. Returns one of 5 strategies with confidence 0.6–0.9. Tools below 50% success rate auto-trigger regeneration instead of reuse.",
  },
  {
    icon: Cpu,
    title: "3. Generate or Reuse",
    module: "EvolutionEngine",
    description: "If no tool matches or strategy says generate: EvolutionEngine calls ToolGenerator which tries 0G Compute broker first (decentralized LLM), then falls back to OpenAI gpt-4o-mini. Each attempt gets sandboxed, evaluated at 70% threshold, up to 3 retries with iterative feedback.",
  },
  {
    icon: Wrench,
    title: "4. Execute & Improve",
    module: "ToolSandbox + ToolImprover",
    description: "Runs the tool in isolated-vm sandbox (16MB memory limit, fetch bridge, dangerous globals nullified). If execution fails AND tool exists: ToolImprover generates semver-bumped improved variant → evaluate → persist → re-execute. All concurrent writes are serialized via promise-chain locks.",
  },
  {
    icon: RefreshCcw,
    title: "5. Reflect & Store",
    module: "ReflectionEngine + ExperienceMemory",
    description: "Deterministic reflection produces quality score (base 80 +10 tool bonus +5 speed bonus), what worked/failed, improvementNeeded flag, memory note, and recommended next strategy — all without external API calls. Result truncated to 500 chars and stored as an ExperienceRecord with DJB2 hash-based ID.",
  },
];

export default function AgentFlow() {
  const scrollWrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const track = trackRef.current;
    if (!track || !scrollWrapperRef.current) return;
    
    const getScrollAmount = () => -(track.scrollWidth - window.innerWidth);
    
    const tween = gsap.to(track, {
      x: getScrollAmount,
      ease: "none"
    });

    ScrollTrigger.create({
      trigger: scrollWrapperRef.current,
      start: "top top",
      end: () => `+=${getScrollAmount() * -1}`,
      pin: true,
      animation: tween,
      scrub: 1,
      invalidateOnRefresh: true
    });
    
  }, { scope: scrollWrapperRef });

  return (
    <section ref={scrollWrapperRef} className="bg-background relative z-10 border-t border-border overflow-hidden h-screen flex flex-col justify-center">
      
      <div className="w-full px-6 lg:px-12 max-w-4xl pt-16 md:pt-24 pb-12">
        <h2 className="font-serif text-[48px] leading-[1.10] tracking-tight text-foreground">
          The Self-Evolving Loop
        </h2>
        <p className="font-sans text-[20px] leading-[1.60] text-muted-foreground mt-4">
          From task receipt to stored experience — every run makes your agent smarter.
          13 composable modules, 0 external API dependencies for reflection.
        </p>
      </div>

      <div ref={trackRef} className="flex flex-nowrap items-center flex-grow w-full pl-6 lg:pl-12 pr-[50vw] pb-24">
        {phases.map((phase, i) => {
          const Icon = phase.icon;
          return (
            <div key={`conveyor-${i}`} className="w-[400px] md:w-[500px] flex-shrink-0 flex items-center">
              
              {i > 0 && (
                <div className="w-[80px] md:w-[120px] h-[2px] bg-border relative overflow-hidden flex-shrink-0">
                  <div className="absolute top-0 bottom-0 left-0 w-1/2 bg-primary"></div>
                </div>
              )}

              <div className="bg-card w-full border border-border p-8 rounded-2xl shadow-whisper relative">
                <div className="mb-6 inline-flex items-center justify-center p-4 rounded-xl bg-secondary text-foreground min-w-[64px] min-h-[64px]">
                  <Icon className="w-8 h-8 stroke-[1.5]" />
                </div>
                
                <div className="mb-4">
                  <span className="font-sans text-[14px] tracking-[0.12px] bg-background text-foreground px-3 py-1.5 rounded-full border border-border inline-block mb-4">
                    {phase.module}
                  </span>
                  <h3 className="font-serif text-[32px] font-medium leading-[1.20] text-card-foreground">
                    {phase.title}
                  </h3>
                </div>
                
                <p className="text-muted-foreground font-sans text-[16px] leading-[1.60]">
                  {phase.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
}
