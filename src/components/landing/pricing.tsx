"use client";

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { Check } from 'lucide-react';

const plans = [
  {
    name: "Community",
    description: "For open-source builders and experimenters.",
    price: "$0",
    interval: "/mo",
    features: [
      "Full framework access",
      "Local JSON memory",
      "Node.js VM sandbox",
      "Offline demo mode",
      "Community support",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Pro",
    description: "For teams building production agents.",
    price: "$29",
    interval: "/mo",
    features: [
      "Everything in Community",
      "0G Storage persistence",
      "0G Compute inference",
      "ENS identity management",
      "AXL P2P communication",
      "Priority GitHub support",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    description: "For organizations at scale.",
    price: "Custom",
    interval: "",
    features: [
      "Dedicated infrastructure",
      "Custom sandbox config",
      "SLA guarantee",
      "Onboarding & training",
      "Custom integrations",
    ],
    cta: "Contact Sales",
    popular: false,
  }
];

export default function Pricing() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-10%" });

  return (
    <section ref={sectionRef} id="pricing" className="bg-background py-32 border-b border-border relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/[0.04] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-section-heading text-foreground mb-6">
            Pay for what you ship, not for seats.
          </h2>
          <p className="font-sans text-lg md:text-[20px] text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Build self-evolving agents with an open-core model. The framework is free forever.
            Cloud integrations scale with your usage.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-[1100px] mx-auto">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.1 * idx, ease: [0.16, 1, 0.3, 1] }}
              className={`relative flex flex-col bg-card rounded-[32px] p-8 md:p-10 border ${
                plan.popular 
                  ? 'border-primary/40 shadow-2xl shadow-primary/10 ring-1 ring-primary/20 scale-100 md:scale-105 z-10' 
                  : 'border-border/50 hover:border-border scale-100 z-0'
              } transition-all duration-500 h-full`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
                  <span className="bg-primary text-primary-foreground font-sans text-xs font-semibold tracking-wide uppercase px-4 py-1.5 rounded-full shadow-sm">
                    Most Popular
                  </span>
                </div>
              )}

              {plan.popular && (
                <div className="absolute inset-0 rounded-[32px] bg-gradient-to-b from-primary/[0.04] to-transparent pointer-events-none" />
              )}

              <div className="relative z-10 mb-8 pb-8 border-b border-border/50">
                <h3 className="font-serif text-[28px] font-medium text-foreground mb-2">{plan.name}</h3>
                <p className="font-sans text-[15px] text-muted-foreground h-11">{plan.description}</p>
                <div className="flex items-baseline gap-1.5 mt-8">
                  <span className="font-sans text-[48px] font-medium tracking-tight text-foreground">{plan.price}</span>
                  <span className="font-sans text-[16px] text-muted-foreground font-medium">{plan.interval}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-10 flex-grow relative z-10">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3.5">
                    <div className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${plan.popular ? 'bg-primary/15 text-primary' : 'bg-muted text-muted-foreground'}`}>
                      <Check className="w-[12px] h-[12px]" strokeWidth={3} />
                    </div>
                    <span className={`font-sans text-[15px] leading-relaxed ${plan.popular ? 'text-secondary-foreground font-medium' : 'text-muted-foreground'}`}>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto relative z-10">
                {plan.popular ? (
                  <Link href="/register" className="block">
                    <ShimmerButton className="w-full min-h-[56px]" background="var(--primary)" shimmerColor="#ffffff" borderRadius="14px">
                      <span className="font-sans text-[16px] font-medium text-primary-foreground">
                        {plan.cta}
                      </span>
                    </ShimmerButton>
                  </Link>
                ) : plan.name === "Enterprise" ? (
                  <button className="w-full min-h-[56px] rounded-[14px] font-sans text-[16px] font-medium border border-border bg-card text-foreground hover:bg-secondary focus:ring-2 focus:ring-ring focus:ring-offset-2 transition-colors duration-300">
                    {plan.cta}
                  </button>
                ) : (
                  <Link href="/register" className="block">
                    <button className="w-full min-h-[56px] rounded-[14px] font-sans text-[16px] font-medium border border-border bg-card text-foreground hover:bg-secondary focus:ring-2 focus:ring-ring focus:ring-offset-2 transition-colors duration-300">
                      {plan.cta}
                    </button>
                  </Link>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
