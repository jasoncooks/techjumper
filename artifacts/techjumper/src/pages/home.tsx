import { useState } from 'react';
import { GetStarted } from '@/components/sections/GetStarted';
import { TechJumperHero } from '@/components/sections/TechJumperHero';

export default function Home() {
  const [selectedIds, setSelectedIds] = useState<string[]>(['save-hours']);

  const handleToggleId = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <div className="relative min-h-screen bg-background selection:bg-primary/20 selection:text-primary">
      <main id="main-content">
        <TechJumperHero />
        <GetStarted selectedIds={selectedIds} onToggleId={handleToggleId} />
      </main>
    </div>
  );
}
