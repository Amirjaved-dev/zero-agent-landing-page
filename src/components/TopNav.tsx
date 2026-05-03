"use client";

import { useState } from "react";
import { SpikeMark } from "./SpikeMark";

const navLinks = [
  "Framework",
  "Features",
  "Quickstart",
  "Sponsors",
  "Docs",
  "GitHub",
];

export function TopNav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-canvas border-b border-hairline h-16">
      <div className="max-w-[1200px] mx-auto h-full flex items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <SpikeMark />
          <span
            className="text-ink"
            style={{ fontFamily: "var(--font-serif)", fontSize: "20px" }}
          >
            ZeroAgent
          </span>
          <span
            className="bg-primary text-on-primary rounded-pill px-2.5 py-0.5 ml-1"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "10px",
              fontWeight: 500,
              letterSpacing: "1.5px",
              textTransform: "uppercase",
            }}
          >
            Alpha
          </span>
        </div>

        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-muted hover:text-ink transition-colors"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "14px",
                fontWeight: 500,
                lineHeight: 1.4,
              }}
            >
              {link}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <a
            href="#"
            className="text-ink hover:text-body-strong transition-colors"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "14px",
              fontWeight: 500,
            }}
          >
            GitHub
          </a>
          <a
            href="#quickstart"
            className="bg-primary text-on-primary hover:bg-primary-active transition-colors rounded-md px-5 py-2.5 h-10 flex items-center"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "14px",
              fontWeight: 500,
            }}
          >
            Get Started
          </a>
        </div>

        <button
          className="md:hidden text-ink"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            {mobileOpen ? (
              <path
                d="M6 6L18 18M6 18L18 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ) : (
              <>
                <path
                  d="M4 7H20"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M4 12H20"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M4 17H20"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </>
            )}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-canvas border-b border-hairline px-6 py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-muted hover:text-ink transition-colors"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "16px",
                fontWeight: 500,
              }}
            >
              {link}
            </a>
          ))}
          <hr className="border-hairline" />
          <a
            href="#quickstart"
            className="bg-primary text-on-primary rounded-md px-5 py-3 text-center"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "14px",
              fontWeight: 500,
            }}
          >
            Get Started
          </a>
        </div>
      )}
    </nav>
  );
}
