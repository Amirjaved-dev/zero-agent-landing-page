export function HeroBand() {
  return (
    <section className="bg-canvas px-6 py-24 md:py-24">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div className="flex flex-col gap-6">
          <h1
            className="text-ink"
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(32px, 5vw, 64px)",
              fontWeight: 400,
              lineHeight: 1.05,
              letterSpacing: "-1.5px",
            }}
          >
            Meet your thinking partner
          </h1>
          <p
            className="text-body max-w-lg"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "18px",
              fontWeight: 500,
              lineHeight: 1.4,
            }}
          >
            Claude helps you think deeper, write better, and build faster. An AI
            assistant designed to be helpful, harmless, and honest.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#"
              className="bg-primary text-on-primary hover:bg-primary-active transition-colors rounded-md px-5 py-2.5 h-10 flex items-center"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "14px",
                fontWeight: 500,
              }}
            >
              Try Claude for free
            </a>
            <a
              href="#"
              className="bg-canvas text-ink border border-hairline hover:border-hairline-soft transition-colors rounded-md px-5 py-2.5 h-10 flex items-center"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "14px",
                fontWeight: 500,
              }}
            >
              Read the research
            </a>
          </div>
        </div>

        <div className="bg-surface-dark rounded-xl p-8 text-on-dark overflow-hidden">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-3 h-3 rounded-full bg-muted-soft" />
            <div className="w-3 h-3 rounded-full bg-muted-soft" />
            <div className="w-3 h-3 rounded-full bg-muted-soft" />
            <span
              className="text-on-dark-soft ml-3"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "13px",
                fontWeight: 500,
              }}
            >
              claude-sonnet-4-20250514
            </span>
          </div>
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="white"
                >
                  <path d="M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10L12 2Z" />
                </svg>
              </div>
              <div
                className="text-on-dark leading-relaxed"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "15px",
                }}
              >
                Here&apos;s a refactored version of your function that reduces
                time complexity from O(n&sup2;) to O(n log n):
              </div>
            </div>
            <div className="bg-surface-dark-soft rounded-lg p-5 overflow-x-auto">
              <pre
                className="text-on-dark"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "13px",
                  lineHeight: 1.6,
                }}
              >
                <code>
                  <span className="text-muted-soft">{"function "}</span>
                  <span className="text-accent-teal">{"mergeSort"}</span>
                  <span className="text-on-dark-soft">{"(arr) {"}</span>
                  {"\n"}
                  <span className="text-muted-soft">{"  if "}</span>
                  <span className="text-on-dark-soft">{"(arr.length <= "}</span>
                  <span className="text-accent-amber">{"1"}</span>
                  <span className="text-on-dark-soft">{") "}</span>
                  <span className="text-muted-soft">{"return "}</span>
                  <span className="text-on-dark-soft">{"arr;"}</span>
                  {"\n"}
                  <span className="text-muted-soft">{"  const "}</span>
                  <span className="text-on-dark">{"mid"}</span>
                  <span className="text-on-dark-soft">{" = "}</span>
                  <span className="text-on-dark">{"arr"}</span>
                  <span className="text-on-dark-soft">{"."}</span>
                  <span className="text-accent-teal">{"length"}</span>
                  <span className="text-on-dark-soft">{" / "}</span>
                  <span className="text-accent-amber">{"2"}</span>
                  <span className="text-on-dark-soft">{";"}</span>
                  {"\n"}
                  <span className="text-muted-soft">{"  return "}</span>
                  <span className="text-accent-teal">{"merge"}</span>
                  <span className="text-on-dark-soft">{"("}</span>
                  <span className="text-on-dark-soft">{"..."}</span>
                  <span className="text-accent-teal">{"left"}</span>
                  <span className="text-on-dark-soft">{", ..."}</span>
                  <span className="text-accent-teal">{"right"}</span>
                  <span className="text-on-dark-soft">{");"}</span>
                  {"\n"}
                  <span className="text-on-dark-soft">{"}"}</span>
                </code>
              </pre>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <span
                className="text-success flex items-center gap-1.5"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "13px",
                  fontWeight: 500,
                }}
              >
                <span className="w-2 h-2 rounded-full bg-success inline-block" />
                Response complete
              </span>
              <span
                className="text-on-dark-soft"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "13px",
                }}
              >
                1.2s
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
