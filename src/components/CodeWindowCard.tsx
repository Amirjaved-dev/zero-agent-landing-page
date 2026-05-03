export function CodeWindowCard() {
  return (
    <section className="bg-surface-dark px-6 py-24">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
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
              Claude Code
            </h2>
            <p
              className="text-on-dark-soft mb-6"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "18px",
                fontWeight: 500,
                lineHeight: 1.4,
              }}
            >
              An agentic coding tool that lives in your terminal. Claude
              understands your codebase, writes production-quality code, and
              handles the tedious parts of development.
            </p>
            <a
              href="#"
              className="bg-surface-dark-elevated text-on-dark hover:bg-surface-dark-soft transition-colors rounded-md px-5 py-2.5 h-10 inline-flex items-center"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "14px",
                fontWeight: 500,
              }}
            >
              Try Claude Code
            </a>
          </div>

          <div className="bg-surface-dark-soft rounded-lg p-6 overflow-hidden">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-muted-soft" />
              <div className="w-3 h-3 rounded-full bg-muted-soft" />
              <div className="w-3 h-3 rounded-full bg-muted-soft" />
              <span
                className="text-on-dark-soft ml-3"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "12px",
                }}
              >
                terminal
              </span>
            </div>
            <div className="space-y-1">
              <div
                className="text-on-dark"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "13px",
                  lineHeight: 1.6,
                }}
              >
                <span className="text-accent-teal">{"$ "}</span>
                <span className="text-on-dark">{"claude"}</span>
              </div>
              <div
                className="text-on-dark-soft"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "13px",
                  lineHeight: 1.6,
                }}
              >
                {"Welcome to Claude Code. How can I help?"}
              </div>
              <div
                className="text-on-dark"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "13px",
                  lineHeight: 1.6,
                }}
              >
                <span className="text-accent-teal">{"> "}</span>
                <span className="text-on-dark">
                  {"Refactor the auth middleware to use JWT"}
                </span>
              </div>
              <div
                className="text-muted-soft"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "13px",
                  lineHeight: 1.6,
                }}
              >
                {"I'll refactor your auth middleware to use JWT..."}
              </div>
              <div
                className="text-muted-soft"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "13px",
                  lineHeight: 1.6,
                }}
              >
                {"Reading src/middleware/auth.ts..."}
              </div>
              <div
                className="text-success"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "13px",
                  lineHeight: 1.6,
                }}
              >
                {"Done. Updated 3 files, added JWT validation."}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
