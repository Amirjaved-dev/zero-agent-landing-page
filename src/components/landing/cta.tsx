'use client';

import React, { useRef } from 'react';
import { ShimmerButton } from "@/components/ui/shimmer-button";
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function CTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      tl.from(".cta-heading", { y: 30, opacity: 0, duration: 0.6, ease: "power3.out" })
        .from(".cta-sub", { y: 20, opacity: 0, duration: 0.5 }, "-=0.35")
        .from(".cta-btn", {
          y: 15,
          opacity: 0,
          scale: 0.96,
          duration: 0.5,
          ease: "back.out(1.4)",
        }, "-=0.3");
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="bg-background py-32 md:py-40 relative overflow-hidden border-t border-border">
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, var(--foreground) 1px, transparent 0)',
          backgroundSize: '24px 24px',
        }}
      />
      <div className="relative max-w-[800px] mx-auto px-6 text-center">
        <h2 className="font-serif text-section-heading text-foreground mb-8 cta-heading">
          Stop building agents that forget.
        </h2>
        <p className="font-sans text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed cta-sub">
          Zero Agent gives your AI agents memory, strategy, and self-improvement — 
          all in ~13 composable TypeScript modules. MIT licensed, works offline, 
          production-ready on day one.
        </p>
        <div className="flex justify-center cta-btn relative z-10 min-h-[48px]">
          <a href="https://github.com/Amirjaved-dev/zero-agents" target="_blank" rel="noopener noreferrer">
            <ShimmerButton className="shadow-2xl" background="var(--primary)" shimmerColor="#ffffff" borderRadius="12px">
              <span className="font-sans text-base font-medium text-primary-foreground px-3 py-1 relative z-10">
                Get Started Free
              </span>
            </ShimmerButton>
          </a>
        </div>
      </div>
    </section>
  );
}
