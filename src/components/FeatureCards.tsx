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
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      </svg>
    ),
    title: "Deep reasoning",
    description:
      "Claude thinks step-by-step through complex problems, catching nuances that simpler models miss. Built for work that requires genuine understanding.",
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
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M9 21V9" />
      </svg>
    ),
    title: "200K context window",
    description:
      "Process entire codebases, long documents, and complex datasets in a single conversation. No more splitting files or losing context.",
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
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <path d="M16 13H8M16 17H8M10 9H8" />
      </svg>
    ),
    title: "Safe by design",
    description:
      "Anthropic's research into AI safety is baked into every interaction. Claude is designed to be helpful, harmless, and honest by default.",
  },
];

export function FeatureCards() {
  return (
    <section className="bg-surface-soft px-6 py-24">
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
          Built for the work that matters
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
          Claude combines deep understanding with careful reasoning to help you
          tackle your hardest problems.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
