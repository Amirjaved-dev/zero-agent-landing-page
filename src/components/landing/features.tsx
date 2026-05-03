import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const features = [
  {
    id: 'memory',
    heading: 'Agents that remember every task.',
    sub: 'Experience Memory stores structured records of every run — strategy used, tool name, quality score (0–100, computed deterministically without API calls), reflection data, and memory notes. Uses DJB2 hash-based IDs for deduplication. Your agent never starts from zero.',
    align: 'left',
  },
  {
    id: 'strategy',
    heading: 'Picks the right approach before acting.',
    sub: 'Strategy Adapter analyzes past experiences and available tools using term-extraction similarity search across 26 stop words. Confidence ranges from 0.6 (nothing found) to 0.9 (proven high-quality reuse). Five strategies: reuse, generate, improve, delegate via AXL, or reject.',
    align: 'right',
  },
  {
    id: 'generate',
    heading: 'Generates tools when none exist.',
    sub: 'EvolutionEngine creates tools via LLM inference through 0G Compute (decentralized) or OpenAI fallback. Each generated tool goes through sandbox testing with a 70% pass threshold, up to 3 retry attempts with iterative feedback. Temperature locked at 0.2 for deterministic output.',
    align: 'left',
  },
  {
    id: 'improve',
    heading: 'Auto-improves failed tools.',
    sub: 'ToolImprover takes a failed tool, sends its code + error reason to the LLM, gets back an improved version with proper semver patch bumping (1.0.0 → 1.0.1), runs it through sandbox evaluation, and only persists if it passes quality gates. Conservative by design.',
    align: 'right',
  },
  {
    id: 'identity',
    heading: 'ENS-native agent identity on Sepolia.',
    sub: 'Every agent gets on-chain identity through 5 ENS text records under the zeroagent.* namespace — description, capabilities (JSON array), tool registry pointer (0G root hash), AXL peer ID, and project URL. Auto-detects wallet ENS name via reverse lookup.',
    align: 'center',
  },
];

function MemoryVisual() {
  const [experiences, setExperiences] = useState([
    { task: 'Fetch ETH price', score: 92, status: 'success' },
    { task: 'Summarize research', score: 88, status: 'success' },
    { task: 'Parse JSON output', score: 75, status: 'improved' },
    { task: 'Scrape webpage', score: 0, status: 'failed' },
    { task: 'Generate report', score: 95, status: 'success' },
  ]);

  return (
    <div className="bg-card border border-border rounded-2xl p-6 space-y-4 w-full max-w-[380px]">
      <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Experience Memory</div>
      <div className="space-y-2.5">
        {experiences.map((exp) => (
          <div
            key={exp.task}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg ${
              exp.status === 'success' ? 'bg-emerald-500/5' :
              exp.status === 'improved' ? 'bg-primary/5' :
              'bg-destructive/5'
            }`}
          >
            <div
              className={`w-2 h-2 rounded-full shrink-0 ${
                exp.status === 'success' ? 'bg-emerald-500' :
                exp.status === 'improved' ? 'bg-primary' :
                'bg-destructive'
              }`}
              aria-hidden="true"
            />
            <span className="text-sm font-sans flex-1 truncate">{exp.task}</span>
            <span className={`text-xs font-mono tabular-nums ${
              exp.status === 'success' ? 'text-emerald-600 dark:text-emerald-400' :
              exp.status === 'improved' ? 'text-primary' :
              'text-muted-foreground/40'
            }`}>
              {exp.score > 0 ? `${exp.score}/100` : '—'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function StrategyVisual() {
  const strategies = [
    { name: 'Reuse Tool', prob: 92, color: 'bg-emerald-500' },
    { name: 'Generate New', prob: 68, color: 'bg-primary' },
    { name: 'Improve Existing', prob: 34, color: 'bg-accent' },
    { name: 'Delegate (AXL)', prob: 15, color: 'bg-amber-500' },
    { name: 'Reject Task', prob: 5, color: 'bg-muted-foreground/30' },
  ];
  return (
    <div className="bg-card border border-border rounded-2xl p-6 space-y-4 w-full max-w-[400px]">
      <div className="flex items-center justify-between">
        <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Strategy Selection</div>
        <div className="text-[10px] font-medium bg-primary/10 text-primary px-2 py-0.5 rounded-full">Adaptive</div>
      </div>
      <div className="space-y-3">
        {strategies.map((s) => (
          <div key={s.name} className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-sans truncate">{s.name}</span>
              <span className="text-xs font-mono text-muted-foreground tabular-nums">{s.prob}%</span>
            </div>
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${s.color}`}
                style={{ width: `${s.prob}%` }}
                role="progressbar"
                aria-valuenow={s.prob}
                aria-valuemin={0}
                aria-valuemax={100}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function GenerateVisual() {
  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden w-full max-w-[440px] shadow-whisper">
      <div className="flex items-center gap-2 px-5 py-3.5 border-b border-border bg-background/50">
        <div className="w-3 h-3 rounded-full bg-primary" aria-hidden="true" />
        <div className="w-3 h-3 rounded-full bg-ring" aria-hidden="true" />
        <div className="w-3 h-3 rounded-full bg-muted-foreground/25" aria-hidden="true" />
        <span className="text-xs font-medium text-muted-foreground ml-auto tracking-wide">tool-generator.ts</span>
      </div>

      <div className="p-6 space-y-5">
        <div className="space-y-1">
          <h4 className="font-serif text-lg font-medium text-foreground">Evolution Engine</h4>
          <span className="inline-block text-[11px] font-medium bg-primary/10 text-primary px-2 py-0.5 rounded-full">
            Active Generation
          </span>
        </div>

        <div className="rounded-xl bg-background border border-border p-4 space-y-2">
          <div className="text-[11px] font-semibold text-primary uppercase tracking-wider flex items-center gap-1.5">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
            Generate
          </div>
          <p className="font-sans text-sm text-muted-foreground leading-relaxed">
            LLM generates a self-contained async execute() function. Tries 0G Compute first, falls back to OpenAI gpt-4o-mini. Temperature: 0.2.
          </p>
        </div>

        <div className="rounded-xl bg-background border border-border p-4 space-y-2">
          <div className="text-[11px] font-semibold text-accent uppercase tracking-wider flex items-center gap-1.5">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" /></svg>
            Sandbox & Evaluate
          </div>
          <p className="font-sans text-sm text-muted-foreground leading-relaxed">
            Runs in isolated-vm (16MB limit). Evaluated against LLM-generated test cases. Pass threshold: 70%.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'Max Attempts', items: ['3 retries', 'Iterative feedback'] },
            { label: 'Timeout', items: ['120s hard limit', '30s per test case'] },
          ].map((block) => (
            <div key={block.label} className="rounded-xl bg-background border border-border p-3.5 space-y-2">
              <div className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">{block.label}</div>
              <ul className="space-y-1">
                {block.items.map((item) => (
                  <li key={item} className="flex items-start gap-1.5 text-xs text-foreground/70">
                    <span className="text-primary mt-0.5 shrink-0">&bull;</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ImproveVisual() {
  const [tools, setTools] = useState([
    { name: 'fetch-price.tool', improved: false },
    { name: 'parse-json.tool', improved: true },
    { name: 'scrape-web.tool', improved: false },
    { name: 'format-output.tool', improved: false },
  ]);

  const toggle = (idx: number) => {
    setTools((prev) =>
      prev.map((t, i) => (i === idx ? { ...t, improved: !t.improved } : t))
    );
  };

  return (
    <div className="bg-card border border-border rounded-2xl p-6 space-y-4 w-full max-w-[400px] shadow-whisper">
      <div className="flex items-center justify-between">
        <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Tool Improver</div>
        <span className="text-[11px] font-medium bg-amber-500/10 text-amber-600 dark:text-amber-400 px-2.5 py-0.5 rounded-full">
          Semver Patch
        </span>
      </div>

      <div className="space-y-2">
        {tools.map((tool) => (
          <button
            key={tool.name}
            type="button"
            onClick={() => toggle(tools.indexOf(tool))}
            className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl border transition-all duration-200 cursor-pointer group ${
              tool.improved
                ? 'bg-primary/5 border-primary/20'
                : 'bg-background border-border hover:border-muted-foreground/30'
            }`}
          >
            <div
              className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-all duration-200 ${
                tool.improved
                  ? 'border-primary bg-primary'
                  : 'border-border group-hover:border-muted-foreground/50'
              }`}
              aria-hidden="true"
            >
              {tool.improved && (
                <svg
                  className="w-3 h-3 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={3}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
            <div className="flex-1 min-w-0 text-left">
              <div className={`text-sm font-sans font-mono truncate ${
                tool.improved ? 'text-primary' : 'text-foreground'
              }`}>
                {tool.name}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function IdentityVisual() {
  return (
    <div className="w-full max-w-[520px] space-y-5">
      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-whisper">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-border bg-background/40">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
            <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-sans font-semibold text-foreground truncate">research-agent.eth</div>
            <div className="text-xs text-muted-foreground truncate">ENS Identity Record</div>
          </div>
          <span className="text-[11px] font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2.5 py-1 rounded-full">Verified</span>
        </div>

        <div className="p-5 space-y-4">
          <h4 className="font-serif text-base font-medium text-foreground">
            On-Agent Identity
          </h4>
          <p className="font-sans text-sm text-muted-foreground leading-relaxed">
            Public ENS text records on Sepolia store agent description, capabilities, 
            tool registry pointer (0G root hash), AXL peer ID, and project URL.
          </p>

          <div className="rounded-xl bg-background border border-border p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-primary uppercase tracking-wider">Records</span>
              <span className="text-[10px] font-mono bg-secondary text-muted-foreground px-2 py-0.5 rounded">Sepolia</span>
            </div>
            <div className="space-y-1.5 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-primary shrink-0" aria-hidden="true" />
                description &amp; capabilities
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-primary shrink-0" aria-hidden="true" />
                zeroagent.toolRegistry (0G)
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-accent shrink-0" aria-hidden="true" />
                <span className="text-accent font-medium">zeroagent.axlPeerId (P2P)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center gap-6 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <img src="https://cdn.simpleicons.org/ethereum/627eea" alt="" className="w-4 h-4" />
          Ethereum / Sepolia
        </span>
        <span className="w-px h-3 bg-border" aria-hidden="true" />
        <span className="inline-flex items-center gap-1.5">
          <span className="w-4 h-4 rounded bg-primary/20 flex items-center justify-center text-[8px] font-bold text-primary">0G</span>
          Storage
        </span>
      </div>
    </div>
  );
}

const visuals: Record<string, React.FC> = {
  memory: MemoryVisual,
  strategy: StrategyVisual,
  generate: GenerateVisual,
  improve: ImproveVisual,
  identity: IdentityVisual,
};

export default function Features() {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const updateLines = () => {
      if (!svgRef.current || !containerRef.current) return;
      const svg = svgRef.current;
      const containerRect = containerRef.current.getBoundingClientRect();
      svg.setAttribute('width', String(containerRect.width));
      svg.setAttribute('height', String(containerRect.height));

      let paths = '';
      for (let i = 0; i < cardRefs.current.length - 1; i++) {
        const current = cardRefs.current[i];
        const next = cardRefs.current[i + 1];
        if (!current || !next) continue;

        const curRect = current.getBoundingClientRect();
        const nextRect = next.getBoundingClientRect();

        const x1 = curRect.left + curRect.width / 2 - containerRect.left;
        const y1 = curRect.bottom - containerRect.top;
        const x2 = nextRect.left + nextRect.width / 2 - containerRect.left;
        const y2 = nextRect.top - containerRect.top;
        const midX = containerRect.width / 2;
        const midY = (y1 + y2) / 2;

        paths += `<path class="feature-line" d="M${x1},${y1} C${x1},${midY} ${midX},${midY} ${midX},${midY} C${midX},${midY} ${x2},${midY} ${x2},${y2}" fill="none" stroke="var(--primary)" stroke-width="1.8" stroke-dasharray="5 5" opacity="0.6" />`;
        paths += `<circle class="feature-dot-start" cx="${x1}" cy="${y1}" r="3.5" fill="var(--primary)" />`;
        paths += `<circle class="feature-dot-end" cx="${x2}" cy="${y2}" r="3.5" fill="var(--primary)" />`;
        paths += `<circle class="feature-dot-mid" cx="${midX}" cy="${midY}" r="3.5" fill="var(--background)" stroke="var(--primary)" stroke-width="2" />`;
      }
      svg.innerHTML = paths;
    };

    updateLines();
    window.addEventListener('resize', updateLines);
    return () => window.removeEventListener('resize', updateLines);
  }, []);

  useGSAP(() => {
    if (!sectionRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<SVGPathElement>('.feature-line').forEach((path) => {
        const length = path.getTotalLength?.() ?? 500;
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.2,
          ease: "none",
          scrollTrigger: {
            trigger: path,
            start: "top 80%",
            end: "bottom 40%",
            scrub: 1,
          },
        });
      });

      gsap.utils.toArray<SVGCircleElement>('.feature-dot-mid').forEach((dot) => {
        gsap.from(dot, {
          scale: 0,
          opacity: 0,
          transformOrigin: "center center",
          duration: 0.4,
          ease: "back.out(2)",
          scrollTrigger: {
            trigger: dot,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('.feature-row-left').forEach((row) => {
        gsap.from(row, {
          x: -50,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: row,
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('.feature-row-right').forEach((row) => {
        gsap.from(row, {
          x: 50,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: row,
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('.feature-row-center').forEach((row) => {
        gsap.from(row, {
          y: 35,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: row,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });
      });

      gsap.from('.features-heading', {
        y: 30,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: '.features-heading',
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      });
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} id="features" className="bg-background relative">
      <div ref={containerRef} className="relative z-10 max-w-[1100px] mx-auto px-6 pt-28 pb-8">
        <svg
          ref={svgRef}
          className="absolute inset-0 pointer-events-none overflow-visible"
          style={{ top: 0, left: 0 }}
          aria-hidden="true"
        />

        <h2 className="font-serif text-section-heading text-foreground text-center mx-auto mb-20 max-w-2xl relative z-10 features-heading">
          One framework.
          <br />
          Zero forgetting.
        </h2>
      </div>

      {features.map((feature, idx) => {
        const Visual = visuals[feature.id];
        const isCentered = feature.align === 'center';
        const isLeft = feature.align === 'left';
        const rowClass = isCentered ? 'feature-row-center' : isLeft ? 'feature-row-left' : 'feature-row-right';

        return (
          <div key={feature.id} className={`relative py-16 md:py-20 ${idx === features.length - 1 ? 'pb-28 md:pb-32' : ''}`}>
            <div className={`max-w-[1100px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center ${isCentered ? 'md:flex md:flex-col' : isLeft ? '' : 'md:direction-rtl'} ${rowClass}`}>
              {!isCentered && isLeft && (
                <div className="flex flex-col gap-5">
                  <h3 className="font-serif text-subheading-large text-foreground leading-snug">
                    {feature.heading}
                  </h3>
                  <p className="font-sans text-base text-muted-foreground leading-relaxed max-w-md">
                    {feature.sub}
                  </p>
                </div>
              )}

              <div
                ref={(el) => { cardRefs.current[idx] = el; }}
                className={`${isCentered ? 'mx-auto' : isLeft ? 'mx-auto md:mx-0' : 'mx-auto md:mx-0'}`}
              >
                {Visual && <Visual />}
              </div>

              {!isCentered && !isLeft && (
                <div className="flex flex-col gap-5">
                  <h3 className="font-serif text-subheading-large text-foreground leading-snug">
                    {feature.heading}
                  </h3>
                  <p className="font-sans text-base text-muted-foreground leading-relaxed max-w-md">
                    {feature.sub}
                  </p>
                </div>
              )}

              {isCentered && (
                <div className="mt-8 text-center max-w-lg mx-auto">
                  <h3 className="font-serif text-subheading-large text-foreground leading-snug mb-3">
                    {feature.heading}
                  </h3>
                  <p className="font-sans text-base text-muted-foreground leading-relaxed">
                    {feature.sub}
                  </p>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </section>
  );
}
