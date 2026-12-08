import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/sections/Hero';
import { WhatWeCanDo } from '@/components/sections/WhatWeCanDo';
import { TechStacks } from '@/components/sections/TechStacks';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { Contact } from '@/components/sections/Contact';

const footerLinks = [
  { href: '#what-we-do', label: 'What we do' },
  { href: '#tech-stack', label: 'Tech stack' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#contact', label: 'Contact' },
];

export default function Home() {
  const [selectedIds, setSelectedIds] = useState<string[]>(['save-hours']);

  const handleToggleId = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleSelectOutcomeFromServices = (outcomeId: string) => {
    setSelectedIds((prev) => (prev.includes(outcomeId) ? prev : [...prev, outcomeId]));
    document.getElementById('choose-outcome')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <div className="relative min-h-screen bg-background selection:bg-primary/20 selection:text-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero selectedIds={selectedIds} onToggleId={handleToggleId} />
        <WhatWeCanDo onSelectOutcome={handleSelectOutcomeFromServices} />
        <TechStacks />
        <HowItWorks />
        <Contact />
      </main>

      <footer className="border-t border-border bg-background px-5 py-12 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <a
              href="#top"
              aria-label="TechJumper home"
              className="inline-flex items-center gap-2.5 rounded-md py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <span className="metal-primary h-2 w-2 rounded-[2px]" aria-hidden="true" />
              <span className="font-serif text-sm font-bold tracking-tight text-foreground">
                TECHJUMPER
              </span>
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Friendly AI services for any industry and any workflow. We make the repetitive parts
              of your business run a little smoother.
            </p>
            <a
              href="mailto:partners@techjumper.com"
              className="mt-4 inline-flex rounded-md text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              partners@techjumper.com
            </a>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Explore
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="rounded-md text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Get started
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href="#choose-outcome"
                  className="rounded-md text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  Book a discovery call
                </a>
              </li>
              <li>
                <a
                  href="#tech-stack"
                  className="rounded-md text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  See our tech stack
                </a>
              </li>
              <li>
                <a
                  href="#how-it-works"
                  className="rounded-md text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  How the guarantee works
                </a>
              </li>
              <li className="text-muted-foreground">Boston, MA</li>
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>&copy; TechJumper. All rights reserved.</p>
          <p>Inference for half the cost of software · Any industry, any workflow.</p>
          <a
            href="#top"
            className="rounded-md transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
