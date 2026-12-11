import { Check, Cpu, Layers, type LucideIcon } from 'lucide-react';

import { FeatureCard, NoiseOverlay, WordsPullUp } from './primitives';

interface InfoCard {
  index: number;
  number: string;
  title: string;
  Icon: LucideIcon;
  items: string[];
}

const INFO_CARDS: InfoCard[] = [
  {
    index: 0,
    number: '01',
    title: 'Inference and data, put to work.',
    Icon: Cpu,
    items: [
      'Inference does the repetitive work that software only stores.',
      'Your own data is the input. You do not start from a blank system.',
      'You pay for a completed outcome, not another subscription to manage.',
    ],
  },
  {
    index: 1,
    number: '02',
    title: 'Make the most of the systems you already have.',
    Icon: Layers,
    items: [
      'Start with the systems and records already in place.',
      'Work the opportunities that are already on hand.',
      'Add only what is needed to finish the outcome.',
    ],
  },
];

export function HiraelFeatures() {
  return (
    <section id="thesis" className="relative min-h-screen scroll-mt-24 overflow-hidden bg-background py-20 sm:py-28 md:py-32">
      <NoiseOverlay variant="bg" className="opacity-[0.15]" />

      <div className="relative mx-auto flex max-w-[1480px] flex-col gap-12 px-4 md:gap-16">
        <div className="flex flex-col items-center gap-1 text-center">
          <WordsPullUp
            text="Make the most of the systems you already have."
            className="justify-center text-xl font-normal text-white sm:text-2xl md:text-3xl lg:text-4xl"
          />
          <WordsPullUp
            text="Most businesses already have leads, records, and tools."
            className="justify-center text-xl font-normal text-[#9ca3af] sm:text-2xl md:text-3xl lg:text-4xl"
          />
        </div>

        <div className="grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-1 lg:h-[480px]">
          {INFO_CARDS.map((card) => (
            <FeatureCard
              key={card.number}
              index={card.index}
              className="min-h-[300px] bg-card lg:h-full lg:min-h-0"
            >
              <div className="flex h-full flex-col gap-4 p-5">
                <div className="flex items-start justify-between">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 sm:size-12">
                    <card.Icon className="size-5 text-primary sm:size-6" aria-hidden="true" />
                  </div>
                  <span className="text-[10px] text-[#9ca3af] tabular-nums">{card.number}</span>
                </div>

                <h3 className="text-base font-medium text-foreground">{card.title}</h3>

                <ul className="flex flex-col gap-2">
                  {card.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-[#9ca3af] sm:text-sm">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-primary" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FeatureCard>
          ))}
        </div>
      </div>
    </section>
  );
}
