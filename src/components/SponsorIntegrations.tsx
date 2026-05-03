const sponsors = [
  {
    name: "0G",
    description: "Storage & Compute",
    details: [
      "0G Storage for permanent tool persistence with content-addressed blobs and on-chain root hash pointers",
      "0G Compute via serving broker as the primary LLM backend for tool generation",
      "OpenAI gpt-4o-mini fallback when 0G Compute is unavailable",
    ],
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    name: "ENS",
    description: "Agent Identity",
    details: [
      "On-chain agent profiles via ENS text records on Sepolia",
      "Stores description, capabilities, tool registry hash, and AXL peer ID",
      "Cross-agent discovery by ENS name and capability-based lookup",
    ],
    color: "text-accent-teal",
    bgColor: "bg-accent-teal/10",
  },
  {
    name: "Gensyn AXL",
    description: "P2P Communication",
    details: [
      "HTTP client for task delegation and result sharing between agents",
      "Tool library sharing with defense-in-depth code safety validation",
      "Polling-based message reception with deduplication and timeout handling",
    ],
    color: "text-accent-amber",
    bgColor: "bg-accent-amber/10",
  },
];

export function SponsorIntegrations() {
  return (
    <section className="bg-canvas px-6 py-24" id="sponsors">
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
          Built for the decentralized web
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
          ZeroAgent integrates with 0G, ENS, and Gensyn AXL for storage,
          identity, and inter-agent communication.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sponsors.map((sponsor) => (
            <div
              key={sponsor.name}
              className="bg-canvas border border-hairline rounded-lg p-8 flex flex-col"
            >
              <span
                className={`inline-block ${sponsor.bgColor} ${sponsor.color} rounded-pill px-3 py-1 mb-5 w-fit`}
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "13px",
                  fontWeight: 500,
                }}
              >
                {sponsor.description}
              </span>
              <h3
                className={`${sponsor.color} mb-4`}
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "28px",
                  fontWeight: 400,
                  lineHeight: 1.2,
                  letterSpacing: "-0.3px",
                }}
              >
                {sponsor.name}
              </h3>
              <ul className="space-y-3 flex-1">
                {sponsor.details.map((detail) => (
                  <li
                    key={detail}
                    className="text-body flex items-start gap-2.5"
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: "14px",
                      fontWeight: 400,
                      lineHeight: 1.55,
                    }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-muted mt-2 flex-shrink-0"
                    />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
