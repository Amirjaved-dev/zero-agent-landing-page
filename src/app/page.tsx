"use client";

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from '@/components/landing/navbar';
import Hero from '@/components/landing/hero';
import Features from '@/components/landing/features';
import OurAgents from '@/components/landing/our-agents';
import AgentFlow from '@/components/landing/agent-flow';
import Pricing from '@/components/landing/pricing';
import FAQ from '@/components/landing/faq';
import CTA from '@/components/landing/cta';
import Footer from '@/components/landing/footer';
import TextHoverEffectDemo from '@/components/text-hover-effect-demo';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function Home() {
  const containerRef = useRef<HTMLElement>(null);

  return (
    <main ref={containerRef} className="min-h-screen bg-background overflow-hidden">
      <Navbar />
      <Hero />
      <Features />
      <OurAgents />
      <AgentFlow />
      <Pricing />
      <FAQ />
      <CTA />
      <Footer />
      <TextHoverEffectDemo />
    </main>
  );
}
