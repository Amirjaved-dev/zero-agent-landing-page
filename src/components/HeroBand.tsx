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
            Agents that build their own tools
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
            ZeroAgent is a TypeScript framework for self-evolving AI agents.
            Start with zero tools. Your agent generates, tests, and stores
            capabilities at runtime — then reuses and improves them forever.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#quickstart"
              className="bg-primary text-on-primary hover:bg-primary-active transition-colors rounded-md px-5 py-2.5 h-10 flex items-center"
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
              className="bg-canvas text-ink border border-hairline hover:border-hairline-soft transition-colors rounded-md px-5 py-2.5 h-10 flex items-center"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "14px",
                fontWeight: 500,
              }}
            >
              View on GitHub
            </a>
          </div>
        </div>

        <div className="bg-surface-dark rounded-xl p-8 text-on-dark overflow-hidden">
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
              agent.ts
            </span>
          </div>
          <div className="overflow-x-auto">
            <pre
              className="text-on-dark"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "13px",
                lineHeight: 1.7,
              }}
            >
              <code>
                <span className="text-muted-soft">{"import "}</span>
                <span className="text-on-dark">{"{ SelfEvolvingAgent "}</span>
                <span className="text-muted-soft">{"} "}</span>
                <span className="text-muted-soft">{"from "}</span>
                <span className="text-accent-amber">{"'@zero-agents/core'"}</span>
                <span className="text-on-dark-soft">{";"}</span>
                {"\n\n"}
                <span className="text-muted-soft">{"const "}</span>
                <span className="text-on-dark">{"agent "}</span>
                <span className="text-on-dark-soft">{"= "}</span>
                <span className="text-muted-soft">{"new "}</span>
                <span className="text-accent-teal">{"SelfEvolvingAgent"}</span>
                <span className="text-on-dark-soft">{"({"}</span>
                {"\n"}
                <span className="text-on-dark">{"  name"}</span>
                <span className="text-on-dark-soft">{": "}</span>
                <span className="text-accent-amber">{"'research-agent.eth'"}</span>
                <span className="text-on-dark-soft">{","}</span>
                {"\n"}
                <span className="text-on-dark">{"  capabilities"}</span>
                <span className="text-on-dark-soft">{": "}</span>
                <span className="text-on-dark-soft">{"["}</span>
                <span className="text-accent-amber">{"'research'"}</span>
                <span className="text-on-dark-soft">{", "}</span>
                <span className="text-accent-amber">{"'summarization'"}</span>
                <span className="text-on-dark-soft">{"]"}</span>
                <span className="text-on-dark-soft">{","}</span>
                {"\n"}
                <span className="text-on-dark-soft">{"});"}</span>
                {"\n\n"}
                <span className="text-on-dark">{"agent"}</span>
                <span className="text-on-dark-soft">{"."}</span>
                <span className="text-accent-teal">{"on"}</span>
                <span className="text-on-dark-soft">{"("}</span>
                <span className="text-accent-amber">{"'step'"}</span>
                <span className="text-on-dark-soft">{", "}</span>
                <span className="text-on-dark-soft">{"(e) => "}</span>
                <span className="text-on-dark">{"console"}</span>
                <span className="text-on-dark-soft">{"."}</span>
                <span className="text-accent-teal">{"log"}</span>
                <span className="text-on-dark-sock">{"(e.type))"}</span>
                <span className="text-on-dark-soft">{";"}</span>
                {"\n\n"}
                <span className="text-muted-soft">{"const "}</span>
                <span className="text-on-dark">{"result "}</span>
                <span className="text-on-dark-soft">{"= "}</span>
                <span className="text-muted-soft">{"await "}</span>
                <span className="text-on-dark">{"agent"}</span>
                <span className="text-on-dark-soft">{"."}</span>
                <span className="text-accent-teal">{"run"}</span>
                <span className="text-on-dark-soft">{"({"}</span>
                {"\n"}
                <span className="text-on-dark">{"  description"}</span>
                <span className="text-on-dark-soft">{": "}</span>
                <span className="text-accent-amber">{"'Fetch ETH price'"}</span>
                <span className="text-on-dark-soft">{","}</span>
                {"\n"}
                <span className="text-on-dark-soft">{"});"}</span>
              </code>
            </pre>
          </div>
          <div className="flex items-center gap-4 mt-5 pt-4 border-t border-surface-dark-elevated">
            <span
              className="text-success flex items-center gap-1.5"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "13px",
                fontWeight: 500,
              }}
            >
              <span className="w-2 h-2 rounded-full bg-success inline-block" />
              strategy: generate_new_tool
            </span>
            <span
              className="text-on-dark-soft"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "13px",
              }}
            >
              saved to 0G Storage
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
