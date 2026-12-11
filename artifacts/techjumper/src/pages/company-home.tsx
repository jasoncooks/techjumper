import { useEffect } from 'react';

import { HiraelAbout } from '@/components/home/hirael/HiraelAbout';
import { HiraelComparison } from '@/components/home/hirael/HiraelComparison';
import { HiraelCtaBand } from '@/components/home/hirael/HiraelCtaBand';
import { HiraelFeatures } from '@/components/home/hirael/HiraelFeatures';
import { HiraelFooter } from '@/components/home/hirael/HiraelFooter';
import { HiraelHero } from '@/components/home/hirael/HiraelHero';
import { HiraelPricing } from '@/components/home/hirael/HiraelPricing';
import { HiraelProcess } from '@/components/home/hirael/HiraelProcess';
import { HiraelProducts } from '@/components/home/hirael/HiraelProducts';
import { HiraelRoi } from '@/components/home/hirael/HiraelRoi';
import { HiraelTools } from '@/components/home/hirael/HiraelTools';

export default function CompanyHome() {
  useEffect(() => {
    document.title = 'TechJumper';
  }, []);

  return (
    <div className="dark relative min-h-screen bg-background text-foreground selection:bg-primary/20 selection:text-primary">
      <main id="main-content">
        <HiraelHero />
        <HiraelAbout />
        <HiraelFeatures />
        <HiraelProcess />
        <HiraelProducts />
        <HiraelComparison />
        <HiraelRoi />
        <HiraelTools />
        <HiraelPricing />
        <HiraelCtaBand />
      </main>
      <HiraelFooter />
    </div>
  );
}
