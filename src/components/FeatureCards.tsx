const features = [
  {
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
      </svg>
    ),
    title: "Zero-to-tool in seconds",
    description:
      "Agents start with no tools. When a new task arrives, the EvolutionEngine generates a JavaScript function via LLM, sandboxes it, evaluates it, and permanently stores it — all in one loop.",
  },
  {
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    title: "Sandboxed execution",
    description:
      "Every generated tool runs in isolated-vm with a 16MB memory limit. No access to require, process, or filesystem. A limited fetch bridge is the only external capability.",
  },
  {
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 002 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    ),
    title: "Self-improving tools",
    description:
      "Failed tools trigger automatic improvement. The ToolImprover feeds failure context back to the LLM, generates a fixed version, evaluates it, and replaces the broken tool if it passes.",
  },
  {
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </svg>
    ),
    title: "0G-powered persistence",
    description:
      "Tools are permanently stored on 0G Storage as content-addressed blobs. The index lives on-chain via a root hash pointer. Any agent with the hash can retrieve tools from any machine.",
  },
  {
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87" />
        <path d="M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
    title: "P2P agent collaboration",
    description:
      "Agents discover each other via ENS, share tool libraries over Gensyn AXL, and delegate tasks across peers. Tool imports are validated with defense-in-depth code scanning.",
  },
  {
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    title: "Deterministic reflection",
    description:
      "Post-task learning requires zero API calls. The ReflectionEngine scores quality, identifies what failed, and recommends future strategies — all with pure formulaic logic.",
  },
];

export function FeatureCards() {
  return (
    <section className="bg-surface-soft px-6 py-24" id="features">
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
          The agent that writes its own code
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
          ZeroAgent doesn&apos;t come with predefined tools. It generates them
          on demand, tests them in isolation, and learns from every execution.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-surface-card rounded-lg p-8"
            >
              <div className="text-ink mb-5 w-fit">{feature.icon}</div>
              <h3
                className="text-ink mb-3"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "18px",
                  fontWeight: 500,
                  lineHeight: 1.4,
                }}
              >
                {feature.title}
              </h3>
              <p
                className="text-body"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "16px",
                  fontWeight: 400,
                  lineHeight: 1.55,
                }}
              >
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
