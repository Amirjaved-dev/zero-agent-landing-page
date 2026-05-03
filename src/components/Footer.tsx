import { SpikeMark } from "./SpikeMark";

const footerSections = [
  {
    title: "Framework",
    links: ["@zero-agents/core", "SelfEvolvingAgent", "ToolRegistry", "EvolutionEngine", "Sandbox", "Storage"],
  },
  {
    title: "Integrations",
    links: ["0G Storage", "0G Compute", "ENS Identity", "Gensyn AXL", "OpenAI Fallback"],
  },
  {
    title: "Resources",
    links: ["Quickstart", "API Reference", "Architecture", "Demo Agent", "Dashboard"],
  },
  {
    title: "Community",
    links: ["GitHub", "ETHGlobal Open Agents", "Discord", "Contributing"],
  },
];

export function Footer() {
  return (
    <footer className="bg-surface-dark px-6 py-16">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex items-center gap-2 mb-12">
          <SpikeMark />
          <span
            className="text-on-dark"
            style={{ fontFamily: "var(--font-serif)", fontSize: "20px" }}
          >
            ZeroAgent
          </span>
          <span
            className="text-on-dark-soft ml-2"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "13px",
            }}
          >
            Self-evolving agents with 0G storage
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4
                className="text-on-dark mb-4"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "14px",
                  fontWeight: 500,
                }}
              >
                {section.title}
              </h4>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-on-dark-soft hover:text-on-dark transition-colors"
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontSize: "14px",
                        fontWeight: 400,
                        lineHeight: 1.55,
                      }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-surface-dark-elevated pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            className="text-on-dark-soft"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "14px",
              fontWeight: 400,
            }}
          >
            &copy; 2025 ZeroAgent. MIT License. Built for ETHGlobal Open Agents.
          </p>
          <div className="flex items-center gap-2">
            <span
              className="text-on-dark-soft"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "12px",
              }}
            >
              npm i @zero-agents/core
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
