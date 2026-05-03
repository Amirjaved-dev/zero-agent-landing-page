const models = [
  {
    name: "Claude Opus",
    badge: "Most capable",
    description:
      "Our most powerful model for complex tasks requiring deep analysis, creative writing, and nuanced reasoning. Best for research, strategy, and high-stakes work.",
    accent: "text-primary",
  },
  {
    name: "Claude Sonnet",
    badge: "Best balance",
    description:
      "The ideal balance of speed and intelligence. Handles most professional tasks with ease — from coding to analysis to drafting documents.",
    accent: "text-accent-teal",
  },
  {
    name: "Claude Haiku",
    badge: "Fastest",
    description:
      "Our fastest model, optimized for straightforward tasks at scale. Perfect for classification, extraction, and high-volume, low-latency use cases.",
    accent: "text-accent-amber",
  },
];

export function ModelComparisonCards() {
  return (
    <section className="bg-canvas px-6 py-24">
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
          Which problem are you up against?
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
          Three models, three strengths. Choose the right Claude for the job.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {models.map((model) => (
            <div
              key={model.name}
              className="bg-canvas border border-hairline rounded-lg p-8 flex flex-col"
            >
              <span
                className="bg-surface-card text-ink rounded-pill px-3 py-1 inline-block w-fit mb-5"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "13px",
                  fontWeight: 500,
                }}
              >
                {model.badge}
              </span>
              <h3
                className={`${model.accent} mb-3`}
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "18px",
                  fontWeight: 500,
                  lineHeight: 1.4,
                }}
              >
                {model.name}
              </h3>
              <p
                className="text-body mb-6 flex-1"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "16px",
                  fontWeight: 400,
                  lineHeight: 1.55,
                }}
              >
                {model.description}
              </p>
              <a
                href="#"
                className="text-primary hover:underline"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "16px",
                  fontWeight: 400,
                }}
              >
                Learn more
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
