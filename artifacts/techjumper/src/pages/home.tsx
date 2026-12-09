import { ComparisonSection } from '@/components/sections/ComparisonSection';
import { GetStarted } from '@/components/sections/GetStarted';
import { KlyvBeamSection } from '@/components/sections/KlyvBeamSection';
import { TechJumperHero } from '@/components/sections/TechJumperHero';
import { WorkflowNodeSection } from '@/components/sections/WorkflowNodeSection';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background selection:bg-primary/20 selection:text-primary">
      <main id="main-content">
        <TechJumperHero />
        <ComparisonSection />
        <GetStarted />
        <KlyvBeamSection />
        <WorkflowNodeSection />
      </main>
    </div>
  );
}
