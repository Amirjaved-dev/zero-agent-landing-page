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
            Ready to think deeper?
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
            Join millions of people who use Claude to write, analyze, and create.
            Free to start, powerful enough for anything.
          </p>
          <a
            href="#"
            className="bg-canvas text-ink hover:bg-surface-cream-strong transition-colors rounded-md px-5 py-2.5 h-10 inline-flex items-center"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "14px",
              fontWeight: 500,
            }}
          >
            Try Claude for free
          </a>
        </div>
      </div>
    </section>
  );
}
