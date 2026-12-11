import { ArrowRight, Check } from 'lucide-react';

import { cn } from '@/lib/utils';

import { FeatureCard, WordsPullUpMultiStyle, type StyledSegment } from './primitives';

const BOOKING_HREF = `${import.meta.env.BASE_URL}leads#get-started`;

const HEADING_SEGMENTS: StyledSegment[] = [
  { text: 'You pay for a', className: 'font-normal' },
  { text: 'completed outcome,', className: 'hirael-serif italic text-primary' },
  { text: 'not another subscription to manage.', className: 'font-normal' },
];

interface Tier {
  name: string;
  blurb: string;
  features: string[];
  cta: string;
  popular?: boolean;
}

const TIERS: Tier[] = [
  {
    name: 'Agent-Based',
    blurb: 'Pay per used agent and select from our suite.',
    features: ['Pay per used agent', 'Select from our suite'],
    cta: 'Get started',
  },
  {
    name: 'Subscription-Based',
    blurb:
      'Pay us a monthly subscription to build alongside you, unlocking all of our pre-defined agents and service hours to build them with you.',
    features: [
      'Monthly subscription',
      'Build alongside you',
      'All of our pre-defined agents',
      'Service hours to build them with you',
    ],
    cta: 'Get started',
    popular: true,
  },
  {
    name: 'Custom',
    blurb: 'A setup scoped to your business, built around the agents and service you need.',
    features: ['Scoped to your business', 'The agents and service you need'],
    cta: 'Talk to us',
  },
];

export function HiraelPricing() {
  return (
    <section id="pricing" className="scroll-mt-24 bg-background px-4 py-20 sm:px-6 sm:py-28 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
          <span className="text-[10px] font-medium tracking-[0.24em] text-primary uppercase sm:text-xs">
            Pricing
          </span>
          <h2 className="text-3xl leading-[0.98] tracking-[-0.02em] text-foreground sm:text-4xl sm:leading-[0.95] md:text-5xl">
            <WordsPullUpMultiStyle segments={HEADING_SEGMENTS} />
          </h2>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-3 md:gap-5">
          {TIERS.map((tier, index) => (
            <FeatureCard
              key={tier.name}
              index={index}
              className={cn(
                'h-full border bg-card',
                tier.popular ? 'border-primary/50 md:-mt-4' : 'border-border',
              )}
            >
              <div className="flex h-full flex-col gap-6 p-6 sm:p-8">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-[10px] font-medium tracking-[0.2em] text-[#9ca3af] uppercase">
                    {tier.name}
                  </h3>
                  {tier.popular ? (
                    <span className="rounded-full bg-primary px-3 py-1 text-[10px] font-medium tracking-[0.12em] text-primary-foreground uppercase">
                      Popular
                    </span>
                  ) : null}
                </div>

                <p className="text-sm leading-relaxed text-[#9ca3af]">{tier.blurb}</p>

                <ul className="flex flex-col gap-2.5">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-foreground">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-2">
                  {tier.popular ? (
                    <a
                      href={BOOKING_HREF}
                      className="group inline-flex w-fit items-center gap-2 rounded-full bg-primary py-1.5 ps-5 pe-1.5 text-sm font-medium text-primary-foreground transition-all duration-300 hover:gap-3"
                    >
                      {tier.cta}
                      <span className="flex size-9 items-center justify-center rounded-full bg-background transition-transform duration-300 group-hover:scale-110">
                        <ArrowRight className="size-4 text-primary" aria-hidden="true" />
                      </span>
                    </a>
                  ) : (
                    <a
                      href={BOOKING_HREF}
                      className="inline-flex w-fit items-center justify-center rounded-full border border-border px-5 py-2.5 text-sm text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                    >
                      {tier.cta}
                    </a>
                  )}
                </div>
              </div>
            </FeatureCard>
          ))}
        </div>

        <div className="flex items-center justify-center gap-2 text-xs text-[#9ca3af]">
          <Check className="size-3.5 text-primary" aria-hidden="true" />
          <span>Free discovery call</span>
        </div>
      </div>
    </section>
  );
}
