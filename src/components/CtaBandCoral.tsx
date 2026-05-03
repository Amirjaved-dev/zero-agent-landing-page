export function CtaBandCoral() {
  return (
    <section className="px-6 py-16">
      <div className="max-w-[1200px] mx-auto">
        <div className="bg-primary rounded-lg p-16 text-center flex flex-col items-center gap-6">
          <h2
            className="text-on-primary"
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(24px, 3.5vw, 28px)",
              fontWeight: 400,
              lineHeight: 1.2,
              letterSpacing: "-0.3px",
            }}
          >
            Build agents that evolve
          </h2>
          <p
            className="text-on-primary opacity-90 max-w-md"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "16px",
              fontWeight: 400,
              lineHeight: 1.55,
            }}
          >
            ZeroAgent is an open-source TypeScript framework. Start with zero
            tools. Let your agents write their own capabilities.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#"
              className="bg-canvas text-ink hover:bg-surface-cream-strong transition-colors rounded-md px-5 py-2.5 h-10 inline-flex items-center"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "14px",
                fontWeight: 500,
              }}
            >
              npm i @zero-agents/core
            </a>
            <a
              href="#"
              className="bg-on-primary/15 text-on-primary border border-on-primary/30 hover:bg-on-primary/25 transition-colors rounded-md px-5 py-2.5 h-10 inline-flex items-center"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "14px",
                fontWeight: 500,
              }}
            >
              Star on GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
