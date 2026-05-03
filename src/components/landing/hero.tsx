'use client';

import React, { useRef, useState, useCallback } from 'react';
import Link from 'next/link';
import { ShimmerButton } from "@/components/ui/shimmer-button";
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ContainerTextFlip } from '@/components/ui/container-text-flip';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }, []);

  const handleMouseEnter = () => setIsHovering(true);
  const handleMouseLeave = () => {
    setIsHovering(false);
    setMousePos({ x: -1000, y: -1000 });
  };

  useGSAP(() => {
    if (!heroRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-badge", {
        y: -20,
        opacity: 0,
        duration: 0.6,
      })
        .from(".hero-headline", {
          y: 30,
          opacity: 0,
          duration: 0.8,
        }, "-=0.35")
        .from(".hero-sub", {
          y: 20,
          opacity: 0,
          duration: 0.6,
        }, "-=0.4")
        .from(".hero-cta", {
          y: 15,
          opacity: 0,
          duration: 0.5,
          stagger: 0.08,
        }, "-=0.3");
    });
  }, { scope: heroRef });

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage:
            'radial-gradient(circle, var(--foreground) 1.2px, transparent 1.2px)',
          backgroundSize: '28px 28px',
          opacity: isHovering ? 0.28 : 0,
          transition: 'opacity 500ms ease-out',
        }}
      />

      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{ opacity: isHovering ? 1 : 0, transition: 'opacity 600ms ease-out' }}
      >
        <div className="absolute -top-[20%] -right-[15%] w-[70%] h-[70%] rounded-full bg-primary/8 blur-[120px]" />
        <div className="absolute -bottom-[30%] -left-[10%] w-[60%] h-[60%] rounded-full bg-accent/6 blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] rounded-full bg-primary/[0.03] blur-[160px]" />
      </div>

      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundColor: 'var(--background)',
          WebkitMaskImage: isHovering
            ? `radial-gradient(circle ${Math.min(320, window.innerWidth * 0.25)}px at ${mousePos.x}px ${mousePos.y}px, transparent 65%, black 100%)`
            : undefined,
          maskImage: isHovering
            ? `radial-gradient(circle ${Math.min(320, window.innerWidth * 0.25)}px at ${mousePos.x}px ${mousePos.y}px, transparent 65%, black 100%)`
            : undefined,
          transition: 'background-color 300ms ease',
        }}
      >
        {!isHovering && (
          <div className="absolute inset-0 bg-background" />
        )}
      </div>

      <div ref={heroRef} className="relative z-10 w-full max-w-[1100px] mx-auto px-6 pt-24 pb-16">
        <div className="flex justify-center mb-6 hero-badge">
          <span className="inline-flex items-center gap-2 font-sans text-xs text-muted-foreground bg-card/80 border border-border rounded-full px-3.5 py-1 shadow-whisper backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" aria-hidden="true" />
            Built for ETHGlobal Open Agents 2026
          </span>
        </div>

        <div className="text-center max-w-[880px] mx-auto mb-8">
          <h1 className="font-serif text-[clamp(1.85rem,4.5vw,3.25rem)] text-foreground leading-[1.13] tracking-tight mb-5 hero-headline">
            Your agents fail because they
            <br />
            forget everything.{' '}
            <span className="text-primary">
              <ContainerTextFlip
                words={["fix it.", "learn.", "evolve."]}
                interval={2500}
                animationDuration={500}
                className="!p-0 !shadow-none !bg-transparent !border-none !rounded-none inline align-baseline"
                textClassName="text-primary"
              />
            </span>
          </h1>
          <p className="font-sans text-[15px] md:text-base text-muted-foreground leading-relaxed max-w-xl mx-auto hero-sub">
            Zero Agent is a memory-driven TypeScript framework for self-evolving AI agents.
            It remembers every task, reuses what worked, improves what failed,
            and adapts its strategy — automatically.
          </p>
        </div>

        <div className="flex flex-row items-center justify-center gap-3 mb-14 hero-cta">
          <Link href="https://github.com/Amirjaved-dev/zero-agents">
            <ShimmerButton className="shadow-2xl min-h-[50px]" background="var(--primary)" shimmerColor="#ffffff" borderRadius="12px">
              <span className="font-sans text-base font-medium text-primary-foreground px-4">
                Start Building
              </span>
            </ShimmerButton>
          </Link>
          <a
            href="https://github.com/Amirjaved-dev/zero-agents"
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans bg-card text-foreground px-7 py-3.5 rounded-lg shadow-ring-warm hover:shadow-hover-ring transition-shadow text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-transparent min-h-[48px] inline-flex items-center"
          >
            Read the docs &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
