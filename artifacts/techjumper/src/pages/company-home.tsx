import { useEffect } from 'react';

import { HiraelAbout } from '@/components/home/hirael/HiraelAbout';
import { HiraelFeatures } from '@/components/home/hirael/HiraelFeatures';
import { HiraelFooter } from '@/components/home/hirael/HiraelFooter';
import { HiraelHero } from '@/components/home/hirael/HiraelHero';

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
      </main>
      <HiraelFooter />
    </div>
  );
}
