import { Check, Minus } from 'lucide-react';

import { Reveal, WordsPullUpMultiStyle, type StyledSegment } from './primitives';

const HEADING_SEGMENTS: StyledSegment[] = [
  { text: 'What if winning a customer', className: 'font-normal' },
  { text: 'cost half as much?', className: 'hirael-serif italic text-primary' },
];

interface OldGroup {
  title: string;
  items: string[];
}

const OLD_GROUPS: OldGroup[] = [
  {
    title: 'Lead Intake',
    items: ['$10,000 marketing retainer', 'Webflow subscription'],
  },
  {
    title: 'Lead Management',
    items: ['$6,400 CRM Subscription', '$2,000 Software'],
  },
  {
    title: 'Lead Follow-Up',
    items: ['$3,500 follow-up service', '$1,200 outreach software'],
  },
  {
    title: 'Lead Booking',
    items: ['$4,800 for someone to book appointments', 'Scheduling software subscription'],
  },
];

const NEW_ITEMS = [
  'AI tools capture every lead',
  'Instant follow-up, no one has to be at a desk',
  'Intake handled for you',
  'Appointments booked on the calendar',
  'Every lead on hand gets worked',
];

export function HiraelComparison() {
  return (
    <section id="compare" className="scroll-mt-24 bg-background px-4 py-20 sm:px-6 sm:py-28 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
          <h2 className="text-3xl leading-[0.98] tracking-[-0.02em] text-foreground sm:text-4xl sm:leading-[0.95] md:text-5xl">
            <WordsPullUpMultiStyle segments={HEADING_SEGMENTS} />
          </h2>
          <p className="text-sm leading-relaxed text-[#9ca3af] sm:text-base">
            Lead conversion is now cheaper and easier
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          <Reveal className="h-full">
            <div className="flex h-full flex-col gap-6 rounded-[2rem] border border-border bg-card/60 p-6 sm:p-8">
              <span className="inline-flex w-fit items-center rounded-full border border-border px-3 py-1 text-xs text-[#9ca3af] tabular-nums">
                2021
              </span>

              <div className="flex flex-col gap-8">
                {OLD_GROUPS.map((group) => (
                  <div key={group.title} className="flex flex-col gap-3">
                    <h3 className="text-[10px] font-medium tracking-[0.2em] text-[#9ca3af] uppercase">
                      {group.title}
                    </h3>
                    <ul className="flex flex-col gap-2.5">
                      {group.items.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm text-[#9ca3af]">
                          <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full border border-border">
                            <Minus className="size-3" aria-hidden="true" />
                          </span>
                          <span className="line-through">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="h-full">
            <div className="relative h-full overflow-hidden rounded-[2rem] border border-primary/40 bg-card p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_70%_at_50%_0%,rgba(52,211,153,0.14),transparent_65%)]"
              />

              <div className="relative flex h-full flex-col gap-6">
                <span className="inline-flex w-fit items-center rounded-full border border-primary/40 px-3 py-1 text-xs text-primary tabular-nums">
                  2027
                </span>

                <ul className="flex flex-col gap-3.5">
                  {NEW_ITEMS.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-foreground">
                      <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <Check className="size-3" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
