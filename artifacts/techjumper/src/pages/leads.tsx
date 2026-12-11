import { useEffect } from 'react';

import { SiteNav } from '@/components/layout/SiteNav';
import { CatererHowItWorks } from '@/components/sections/CatererHowItWorks';
import { CatererLeadsHero } from '@/components/sections/CatererLeadsHero';
import { ComparisonSection } from '@/components/sections/ComparisonSection';
import { GetStarted } from '@/components/sections/GetStarted';
import { LeadCoverageSection } from '@/components/sections/LeadCoverageSection';
import { PricingSection } from '@/components/sections/PricingSection';
import { RoiSection } from '@/components/sections/RoiSection';
import { TechJumperHero } from '@/components/sections/TechJumperHero';

export default function Leads() {
  useEffect(() => {
    document.title = 'TechJumper | Leads for Caterers';
  }, []);

  return (
    <div className="tj-page relative min-h-screen bg-background selection:bg-primary/20 selection:text-primary">
      <SiteNav />
      <main id="main-content">
        <CatererLeadsHero />
        <CatererHowItWorks />
        <TechJumperHero />
        <ComparisonSection />
        <LeadCoverageSection />
        <RoiSection />
        <PricingSection />
        <GetStarted />
      </main>
    </div>
  );
}
