export function QuickstartSection() {
  return (
    <section className="bg-surface-dark px-6 py-24" id="quickstart">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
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
            Start in 5 lines
          </h2>
          <p
            className="text-on-dark-soft mb-8"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "18px",
              fontWeight: 500,
              lineHeight: 1.4,
            }}
          >
            Install the framework, create an agent, give it a task. If no
            matching tool exists, it generates one. On the next similar task,
            it reuses it.
          </p>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div
                className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0 text-on-primary text-sm font-medium"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                1
              </div>
              <div>
                <h4
                  className="text-on-dark mb-1"
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "16px",
                    fontWeight: 500,
                  }}
                >
                  Install the package
                </h4>
                <code
                  className="text-accent-amber block"
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "14px",
                  }}
                >
                  npm i @zero-agents/core
                </code>
              </div>
            </div>
            <div className="flex gap-4">
              <div
                className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0 text-on-primary text-sm font-medium"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                2
              </div>
              <div>
                <h4
                  className="text-on-dark mb-1"
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "16px",
                    fontWeight: 500,
                  }}
                >
                  Create an agent
                </h4>
                <code
                  className="text-accent-amber block"
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "14px",
                  }}
                >
                  new SelfEvolvingAgent({"{ name, capabilities }"})
                </code>
              </div>
            </div>
            <div className="flex gap-4">
              <div
                className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0 text-on-primary text-sm font-medium"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                3
              </div>
              <div>
                <h4
                  className="text-on-dark mb-1"
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "16px",
                    fontWeight: 500,
                  }}
                >
                  Give it a task
                </h4>
                <code
                  className="text-accent-amber block"
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "14px",
                  }}
                >
                  agent.run({'{ description: "Fetch ETH price" }'})
                </code>
              </div>
            </div>
            <div className="flex gap-4">
              <div
                className="w-8 h-8 rounded-full bg-success flex items-center justify-center flex-shrink-0 text-on-primary text-sm font-medium"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                4
              </div>
              <div>
                <h4
                  className="text-on-dark mb-1"
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "16px",
                    fontWeight: 500,
                  }}
                >
                  Watch it evolve
                </h4>
                <p
                  className="text-on-dark-soft"
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "14px",
                    lineHeight: 1.55,
                  }}
                >
                  First run: generates, sandboxes, evaluates, and saves a new
                  tool. Second run: reuses it instantly.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-surface-dark-elevated rounded-lg p-6 overflow-x-auto">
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
              <span className="text-on-dark">{"pnpm demo"}</span>
            </div>
            <div
              className="text-muted-soft"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "13px",
                lineHeight: 1.6,
              }}
            >
              {"[search] No matching tools found"}
            </div>
            <div
              className="text-muted-soft"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "13px",
                lineHeight: 1.6,
              }}
            >
              {"[strategy] generate_new_tool (confidence: 0.6)"}
            </div>
            <div
              className="text-primary"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "13px",
                lineHeight: 1.6,
              }}
            >
              {"[generating] Generating tool via 0G Compute..."}
            </div>
            <div
              className="text-accent-amber"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "13px",
                lineHeight: 1.6,
              }}
            >
              {"[sandboxing] Smoke test passed (42ms)"}
            </div>
            <div
              className="text-accent-amber"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "13px",
                lineHeight: 1.6,
              }}
            >
              {"[evaluating] Score: 0.9 / 1.0"}
            </div>
            <div
              className="text-accent-teal"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "13px",
                lineHeight: 1.6,
              }}
            >
              {"[saving] Tool saved to 0G (hash: 0x7a3f...)"}
            </div>
            <div
              className="text-on-dark"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "13px",
                lineHeight: 1.6,
              }}
            >
              {"[executing] Result: { price: 3842.17 }"}
            </div>
            <div
              className="text-muted-soft"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "13px",
                lineHeight: 1.6,
              }}
            >
              {"[reflecting] Quality: 95 | Strategy: reuse"}
            </div>
            <div
              className="text-success"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "13px",
                lineHeight: 1.6,
              }}
            >
              {"[done] Task completed in 2.1s"}
            </div>
          </div>
          <div className="border-t border-surface-dark-soft mt-4 pt-4">
            <p
              className="text-on-dark-soft"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "12px",
                lineHeight: 1.6,
              }}
            >
              {"// Second run with same task:"}
            </p>
            <div className="space-y-1 mt-1">
              <div
                className="text-accent-teal"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "13px",
                  lineHeight: 1.6,
                }}
              >
                {"[search] Found: eth_price_fetcher (successRate: 1.0)"}
              </div>
              <div
                className="text-muted-soft"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "13px",
                  lineHeight: 1.6,
                }}
              >
                {"[strategy] reuse_existing_tool (confidence: 0.9)"}
              </div>
              <div
                className="text-success"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "13px",
                  lineHeight: 1.6,
                }}
              >
                {"[done] Task completed in 0.3s — reused cached tool"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
