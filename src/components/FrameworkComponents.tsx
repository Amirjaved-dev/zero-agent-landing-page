const components = [
  {
    name: "SelfEvolvingAgent",
    description:
      "Central orchestrator that composes all subsystems. Extends EventEmitter for real-time step tracking.",
  },
  {
    name: "ToolRegistry",
    description:
      "Multi-level storage with local JSON fallback and 0G Storage backend. Fuzzy text search across tools.",
  },
  {
    name: "EvolutionEngine",
    description:
      "Retry loop for tool generation — generate, sandbox, evaluate, retry with feedback up to 3 times.",
  },
  {
    name: "ToolGenerator",
    description:
      "Generates JavaScript tool code from natural language via 0G Compute with OpenAI fallback.",
  },
  {
    name: "ToolSandbox",
    description:
      "Executes generated code in isolated-vm (16MB limit). Node vm fallback for development.",
  },
  {
    name: "ToolEvaluator",
    description:
      "LLM-driven test case generation with pass/fail scoring. Threshold: 70% pass rate.",
  },
  {
    name: "ExperienceMemory",
    description:
      "Records task outcomes separately from tools. Similarity search guides future strategy selection.",
  },
  {
    name: "StrategyAdapter",
    description:
      "Deterministic pre-task strategy selection: reuse, generate, improve, or reject — no LLM needed.",
  },
  {
    name: "ReflectionEngine",
    description:
      "Post-task quality scoring and strategy recommendation. Pure deterministic logic, zero API calls.",
  },
  {
    name: "ToolImprover",
    description:
      "Regenerates failed tools with failure context. Saves improved version after sandbox + evaluation.",
  },
  {
    name: "ENSIdentityManager",
    description:
      "On-chain agent identity via ENS text records on Sepolia. Auto-detects ENS from wallet address.",
  },
  {
    name: "AXLClient",
    description:
      "HTTP client for Gensyn AXL P2P network. Task delegation, result routing, and tool sharing.",
  },
];

export function FrameworkComponents() {
  return (
    <section className="bg-surface-soft px-6 py-24" id="framework">
      <div className="max-w-[1200px] mx-auto">
        <h2
          className="text-ink mb-4"
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(28px, 4vw, 48px)",
            fontWeight: 400,
            lineHeight: 1.1,
            letterSpacing: "-1px",
          }}
        >
          Every piece, importable
        </h2>
        <p
          className="text-body max-w-lg mb-12"
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "18px",
            fontWeight: 500,
            lineHeight: 1.4,
          }}
        >
          @zero-agents/core exports 12 composable modules. Use the
          SelfEvolvingAgent out of the box, or pick individual components for
          your own architecture.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {components.map((comp) => (
            <div
              key={comp.name}
              className="bg-surface-card rounded-lg p-6"
            >
              <code
                className="text-ink block mb-2"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "14px",
                  fontWeight: 400,
                }}
              >
                {comp.name}
              </code>
              <p
                className="text-body"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "14px",
                  fontWeight: 400,
                  lineHeight: 1.55,
                }}
              >
                {comp.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
