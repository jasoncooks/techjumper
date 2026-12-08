import { useState } from 'react';
import { Hero } from '@/components/sections/Hero';

export default function Home() {
  const [selectedIds, setSelectedIds] = useState<string[]>(['save-hours']);

  const handleToggleId = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <div className="relative min-h-screen bg-background selection:bg-primary/20 selection:text-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
      >
        Skip to content
      </a>

      <main id="main-content">
        <Hero selectedIds={selectedIds} onToggleId={handleToggleId} />
      </main>
    </div>
  );
}
