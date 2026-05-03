import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary/[0.02] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-6 pt-20 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-16">
          <div className="md:col-span-4 lg:col-span-5 flex flex-col items-start">
            <a href="/" className="font-serif text-[32px] font-medium text-foreground tracking-tight mb-6 flex items-center md:justify-start gap-1">
              Zero Agent<span className="text-primary font-bold">.</span>
            </a>
            <p className="font-sans text-[16px] text-muted-foreground leading-relaxed max-w-sm mb-8">
              A memory-driven TypeScript framework for building self-evolving AI agents 
              that learn from experience, adapt their strategy, and improve their own tools.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-border/60 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all duration-300" aria-label="Twitter">
                <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-border/60 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/30 hover:bg-foreground/5 transition-all duration-300" aria-label="GitHub">
                <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-border/60 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/30 hover:bg-foreground/5 transition-all duration-300" aria-label="Discord">
                <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.055 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.075.075 0 0 1 .078.009c.12.099.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>
              </a>
            </div>
          </div>
          
          <div className="md:col-span-8 lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 md:pl-8 lg:pl-0">
            <div className="flex flex-col gap-6">
              <h4 className="font-sans text-[13px] font-semibold text-foreground tracking-widest uppercase">Framework</h4>
              <nav className="flex flex-col gap-4">
                <a href="#features" className="font-sans text-[15px] text-muted-foreground hover:text-primary transition-colors duration-200">Features</a>
                <a href="#agents" className="font-sans text-[15px] text-muted-foreground hover:text-primary transition-colors duration-200">Modules</a>
                <a href="#pricing" className="font-sans text-[15px] text-muted-foreground hover:text-primary transition-colors duration-200">Pricing</a>
                <a href="#faq" className="font-sans text-[15px] text-muted-foreground hover:text-primary transition-colors duration-200">FAQ</a>
              </nav>
            </div>
            <div className="flex flex-col gap-6">
              <h4 className="font-sans text-[13px] font-semibold text-foreground tracking-widest uppercase">Resources</h4>
              <nav className="flex flex-col gap-4">
                <a href="#" className="font-sans text-[15px] text-muted-foreground hover:text-foreground transition-colors duration-200">Documentation</a>
                <a href="#" className="font-sans text-[15px] text-muted-foreground hover:text-foreground transition-colors duration-200">API Reference</a>
                <a href="#" className="font-sans text-[15px] text-muted-foreground hover:text-foreground transition-colors duration-200">Examples</a>
                <a href="#" className="font-sans text-[15px] text-muted-foreground hover:text-foreground transition-colors duration-200">Blog</a>
              </nav>
            </div>
            <div className="flex flex-col gap-6">
              <h4 className="font-sans text-[13px] font-semibold text-foreground tracking-widest uppercase">Legal</h4>
              <nav className="flex flex-col gap-4">
                <a href="#" className="font-sans text-[15px] text-muted-foreground hover:text-foreground transition-colors duration-200">Terms of Service</a>
                <a href="#" className="font-sans text-[15px] text-muted-foreground hover:text-foreground transition-colors duration-200">Privacy Policy</a>
                <a href="#" className="font-sans text-[15px] text-muted-foreground hover:text-foreground transition-colors duration-200">License (MIT)</a>
              </nav>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border/50 flex flex-col-reverse md:flex-row justify-between items-center gap-6">
          <p className="font-sans text-[14px] text-muted-foreground/80">
            &copy; {new Date().getFullYear()} Zero Agent. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-[14px] text-muted-foreground">
            <span>Built for</span>
            <div className="flex items-center gap-1.5 font-medium text-foreground relative group cursor-default">
              <span className="w-2 h-2 rounded-full bg-primary relative">
                <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75" />
              </span>
              ETHGlobal Open Agents 2026
              <div className="absolute bottom-0 left-4 right-0 h-[1.5px] bg-primary/50 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
