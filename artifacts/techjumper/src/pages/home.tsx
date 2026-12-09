import { ComparisonSection } from '@/components/sections/ComparisonSection';
import { GetStarted } from '@/components/sections/GetStarted';
import { TechJumperHero } from '@/components/sections/TechJumperHero';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background selection:bg-primary/20 selection:text-primary">
      <main id="main-content">
        <TechJumperHero />
        <ComparisonSection />
        <GetStarted />
      </main>
    </div>
  );
}
