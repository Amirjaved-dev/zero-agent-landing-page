"use client";

import React from 'react';
import Link from 'next/link';
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full bg-background/90 backdrop-blur-md border-b border-border">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-serif text-[24px] font-medium text-near-black">
          Zero Agent
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="font-sans text-[16px] text-olive-gray hover:text-near-black transition-colors">How it works</a>
          <a href="#agents" className="font-sans text-[16px] text-olive-gray hover:text-near-black transition-colors">Agents</a>
          <a href="#pricing" className="font-sans text-[16px] text-olive-gray hover:text-near-black transition-colors">Pricing</a>
          <a href="#faq" className="font-sans text-[16px] text-olive-gray hover:text-near-black transition-colors">FAQ</a>
        </div>
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <Link href="/register">
            <ShimmerButton className="shadow-2xl h-[40px]" background="var(--primary)" shimmerColor="var(--primary)" borderRadius="12px">
              <span className="font-sans text-[15px] font-medium text-white">
                Get Started
              </span>
            </ShimmerButton>
          </Link>
        </div>
      </div>
    </nav>
  );
}
