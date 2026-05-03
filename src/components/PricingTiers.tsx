const tiers = [
  {
    name: "Free",
    price: "$0",
    period: "/mo",
    featured: false,
    features: [
      "Access to Claude Haiku",
      "Limited Claude Sonnet usage",
      "Basic file uploads",
      "Community support",
    ],
    cta: "Get started",
  },
  {
    name: "Pro",
    price: "$20",
    period: "/mo",
    featured: true,
    features: [
      "All models including Opus",
      "5x more Claude Sonnet usage",
      "Priority access to new features",
      "Projects & extended thinking",
      "Claude Code access",
    ],
    cta: "Start free trial",
  },
  {
    name: "Team",
    price: "$30",
    period: "/user/mo",
    featured: false,
    features: [
      "Everything in Pro",
      "Admin console & member management",
      "Usage analytics & billing",
      "Centralized billing",
      "SSO integration",
    ],
    cta: "Start free trial",
  },
];

export function PricingTiers() {
  return (
    <section className="bg-surface-soft px-6 py-24">
      <div className="max-w-[1200px] mx-auto">
        <h2
          className="text-ink text-center mb-4"
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(28px, 4vw, 48px)",
            fontWeight: 400,
            lineHeight: 1.1,
            letterSpacing: "-1px",
          }}
        >
          Simple, transparent pricing
        </h2>
        <p
          className="text-body text-center max-w-lg mx-auto mb-12"
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "18px",
            fontWeight: 500,
            lineHeight: 1.4,
          }}
        >
          Start free. Upgrade when you need more power.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-lg p-8 flex flex-col ${
                tier.featured
                  ? "bg-surface-dark text-on-dark"
                  : "bg-canvas border border-hairline text-ink"
              }`}
            >
              <h3
                className={`mb-2 ${
                  tier.featured ? "text-on-dark" : "text-ink"
                }`}
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "22px",
                  fontWeight: 500,
                  lineHeight: 1.3,
                }}
              >
                {tier.name}
              </h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span
                  className={tier.featured ? "text-on-dark" : "text-ink"}
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "28px",
                    fontWeight: 400,
                    lineHeight: 1.2,
                    letterSpacing: "-0.3px",
                  }}
                >
                  {tier.price}
                </span>
                <span
                  className={tier.featured ? "text-on-dark-soft" : "text-muted"}
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "16px",
                  }}
                >
                  {tier.period}
                </span>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      className="flex-shrink-0 mt-0.5"
                    >
                      <path
                        d="M13.333 4L6 11.333 2.667 8"
                        stroke={
                          tier.featured
                            ? "var(--color-accent-teal)"
                            : "var(--color-success)"
                        }
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span
                      className={
                        tier.featured ? "text-on-dark-soft" : "text-body"
                      }
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontSize: "16px",
                        fontWeight: 400,
                        lineHeight: 1.55,
                      }}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#"
                className={`rounded-md px-5 py-2.5 h-10 flex items-center justify-center text-center transition-colors ${
                  tier.featured
                    ? "bg-primary text-on-primary hover:bg-primary-active"
                    : "bg-canvas text-ink border border-hairline hover:border-hairline-soft"
                }`}
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "14px",
                  fontWeight: 500,
                }}
              >
                {tier.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
