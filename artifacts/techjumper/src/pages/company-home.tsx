import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Cpu, Layers, Users } from 'lucide-react';

import { HomeHero } from '@/components/home/HomeHero';
import { SiteNav } from '@/components/layout/SiteNav';
import { ProductCardsGrid, type ProductCardItem } from '@/components/ui/product-cards-grid';
import { SplitFeatureSection } from '@/components/ui/split-feature-section';

const products: ProductCardItem[] = [
  {
    title: 'Leads',
    description: 'Every lead gets sorted, worked, and covered.',
    href: '/leads',
    icon: <Users aria-hidden="true" />,
  },
];

export default function CompanyHome() {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    document.title = 'TechJumper';
  }, []);

  const rise = {
    initial: { opacity: 0, y: prefersReducedMotion ? 0 : 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-64px' },
    transition: { duration: prefersReducedMotion ? 0 : 0.4 },
  };

  return (
    <div className="relative min-h-screen bg-background selection:bg-primary/20 selection:text-primary">
      <SiteNav />
      <main id="main-content">
        <HomeHero />

        <SplitFeatureSection
          id="inference"
          icon={<Cpu aria-hidden="true" />}
          heading="Inference and data, put to work"
          body="TechJumper uses inference and the data a business already has to complete the work. The result is a finished outcome, at about half the price of software."
          points={[
            'Inference does the repetitive work that software only stores.',
            'Your own data is the input. You do not start from a blank system.',
            'You pay for a completed outcome, not another subscription to manage.',
          ]}
        />

        <SplitFeatureSection
          id="thesis"
          icon={<Layers aria-hidden="true" />}
          heading="Make the most of the systems you already have"
          body="Most businesses already have leads, records, and tools. The opportunity is getting more out of what is already there, instead of buying another system to manage."
          points={[
            'Start with the systems and records already in place.',
            'Work the opportunities that are already on hand.',
            'Add only what is needed to finish the outcome.',
          ]}
          reverse
        />

        <section
          id="products"
          aria-label="Products"
          className="scroll-mt-24 bg-background px-5 py-10 sm:px-6 sm:py-24"
        >
          <div className="mx-auto w-full max-w-6xl">
            <motion.h2
              {...rise}
              className="font-serif text-2xl font-semibold tracking-tight text-foreground sm:text-4xl"
            >
              Products
            </motion.h2>
            <div className="mt-6 sm:mt-8">
              <ProductCardsGrid items={products} />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border px-5 py-10 text-xs leading-5 sm:px-6 sm:py-8 sm:leading-4">
        <div className="mx-auto w-full max-w-6xl text-muted-foreground">
          <img src="/techjumper-wordmark-dark.png" alt="TechJumper" className="h-6 w-auto" />
        </div>
      </footer>
    </div>
  );
}
