import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/sections/Hero';
import { WhatWeCanDo } from '@/components/sections/WhatWeCanDo';
import { TechStacks } from '@/components/sections/TechStacks';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { Contact } from '@/components/sections/Contact';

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
      block: 'center',
    });
  };

  return (
    <div className="relative min-h-screen bg-background selection:bg-primary/20 selection:text-primary">
      <Navbar />
      <main>
        <Hero selectedIds={selectedIds} onToggleId={handleToggleId} />
        <WhatWeCanDo onSelectOutcome={handleSelectOutcomeFromServices} />
        <TechStacks />
        <HowItWorks />
        <Contact />
      </main>
      <footer className="border-t border-border bg-background px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-[2px] bg-primary" aria-hidden="true" />
            <span className="font-serif text-sm font-bold tracking-tight text-foreground">
              TECHJUMPER
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            Business Outcomes in a Box · Any industry, any workflow.
          </p>
          <p className="text-xs text-muted-foreground">
            &copy; TechJumper Holding Co. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
