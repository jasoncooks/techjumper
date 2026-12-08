import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/sections/Hero';
import { RoiSection } from '@/components/sections/RoiSection';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { Contact } from '@/components/sections/Contact';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background selection:bg-primary/20 selection:text-primary">
      <Navbar />
      <main>
        <Hero />
        <RoiSection />
        <HowItWorks />
        <Contact />
      </main>
      <footer className="border-t border-border bg-background px-6 py-10">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 bg-primary" aria-hidden="true" />
            <span className="font-serif text-sm font-bold tracking-tighter text-foreground">
              TECHJUMPER
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            Digital footprint scans &amp; ROI-ranked improvement proposals.
          </p>
          <p className="text-xs text-muted-foreground">
            &copy; TechJumper Holding Co. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
