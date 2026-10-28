import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/sections/Hero';
import { Industries } from '@/components/sections/Industries';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { Outcomes } from '@/components/sections/Outcomes';
import { Portfolio } from '@/components/sections/Portfolio';
import { Contact } from '@/components/sections/Contact';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background selection:bg-primary/20 selection:text-primary">
      <Navbar />
      <main>
        <Hero />
        <Industries />
        <HowItWorks />
        <Outcomes />
        <Portfolio />
        <Contact />
      </main>
      
      <footer className="px-6 py-12 md:px-12 border-t border-border bg-muted/20">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 bg-primary" />
            <span className="font-serif font-bold tracking-tighter text-lg">TECHJUMPER</span>
          </div>
          <div className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} TechJumper Holding Co. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
