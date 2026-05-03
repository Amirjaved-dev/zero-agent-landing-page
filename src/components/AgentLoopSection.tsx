export function AgentLoopSection() {
  const steps = [
    {
      event: "search",
      label: "Search registry",
      description: "Search existing tools and experience memory for reusable capabilities",
      color: "text-accent-teal",
    },
    {
      event: "strategy",
      label: "Select strategy",
      description: "Deterministic adapter picks: reuse, generate, or improve",
      color: "text-accent-amber",
    },
    {
      event: "generating",
      label: "Generate tool",
      description: "LLM writes a self-contained async JavaScript function",
      color: "text-primary",
    },
    {
      event: "sandboxing",
      label: "Sandbox & evaluate",
      description: "Execute in isolated-vm, score against auto-generated test cases",
      color: "text-primary",
    },
    {
      event: "saving",
      label: "Persist & store",
      description: "Save passing tools to 0G Storage with content-addressed hashes",
      color: "text-accent-teal",
    },
    {
      event: "reflecting",
      label: "Reflect & learn",
      description: "Score quality, record experience, recommend future strategy",
      color: "text-accent-amber",
    },
  ];

  return (
    <section className="bg-surface-dark px-6 py-24">
      <div className="max-w-[1200px] mx-auto">
        <h2
          className="text-on-dark mb-4"
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(28px, 4vw, 48px)",
            fontWeight: 400,
            lineHeight: 1.1,
            letterSpacing: "-1px",
          }}
        >
          The evolution loop
        </h2>
        <p
          className="text-on-dark-soft mb-12 max-w-lg"
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "18px",
            fontWeight: 500,
            lineHeight: 1.4,
          }}
        >
          Every task flows through a deterministic pipeline. Tools that pass
          live forever. Tools that fail get improved automatically.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <div
              key={step.event}
              className="bg-surface-dark-elevated rounded-lg p-8 relative"
            >
              <div
                className="absolute top-6 right-6 text-muted-soft"
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "32px",
                  fontWeight: 400,
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </div>
              <span
                className={`inline-block bg-surface-dark rounded-pill px-3 py-1 mb-4 ${step.color}`}
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "12px",
                  fontWeight: 500,
                }}
              >
                {step.event}
              </span>
              <h3
                className="text-on-dark mb-2"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "18px",
                  fontWeight: 500,
                  lineHeight: 1.4,
                }}
              >
                {step.label}
              </h3>
              <p
                className="text-on-dark-soft"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "14px",
                  fontWeight: 400,
                  lineHeight: 1.55,
                }}
              >
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
