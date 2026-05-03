import { SpikeMark } from "./SpikeMark";

const footerSections = [
  {
    title: "Product",
    links: ["Claude for individuals", "Claude for teams", "Claude for enterprise", "Claude Code", "Pricing", "API"],
  },
  {
    title: "Company",
    links: ["About us", "Research", "Careers", "News", "Blog", "Safety"],
  },
  {
    title: "Resources",
    links: ["Documentation", "API reference", "Status", "Security", "Trust center", "Support"],
  },
  {
    title: "Legal",
    links: ["Terms of service", "Privacy policy", "Cookie policy", "Acceptable use policy", "BAA"],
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
            Anthropic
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
            &copy; 2025 Anthropic. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {["X", "LinkedIn", "GitHub"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-on-dark-soft hover:text-on-dark transition-colors"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "13px",
                  fontWeight: 500,
                }}
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
