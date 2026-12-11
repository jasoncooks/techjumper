import { useEffect } from 'react';

import { BeliefsSection } from '@/components/home/BeliefsSection';
import { HomeHero } from '@/components/home/HomeHero';
import { ProductsSection } from '@/components/home/ProductsSection';
import { SiteNav } from '@/components/layout/SiteNav';

export default function CompanyHome() {
  useEffect(() => {
    document.title = 'TechJumper';
  }, []);

  return (
    <div className="tj-page theme-green relative min-h-screen bg-background selection:bg-primary/20 selection:text-primary">
      <SiteNav />
      <main id="main-content">
        <HomeHero />
        <BeliefsSection />
        <ProductsSection />
      </main>

      <footer className="border-t border-border px-5 py-10 text-xs leading-5 sm:px-6 sm:py-8 sm:leading-4">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 text-muted-foreground">
          <span className="font-serif font-bold uppercase tracking-[0.16em] text-foreground">TechJumper</span>
          <span>Built to finish the work.</span>
        </div>
      </footer>
    </div>
  );
}
