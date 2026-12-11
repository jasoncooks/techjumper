import { PhoneCall, Rocket, Wrench, type LucideIcon } from 'lucide-react';

import { FeatureCard, WordsPullUpMultiStyle, type StyledSegment } from './primitives';

const HEADING_SEGMENTS: StyledSegment[] = [
  { text: 'A friendly call.', className: 'font-normal' },
  { text: 'A clear plan.', className: 'hirael-serif italic text-primary' },
];

interface Step {
  number: string;
  label: string;
  title: string;
  body: string;
  note: string;
  Icon: LucideIcon;
}

const STEPS: Step[] = [
  {
    number: '01',
    label: 'Step one.',
    title: 'Start with a free discovery call',
    body: 'Tell us what is slowing your team down or costing you business. We ask plain questions, poke at the messy parts, and point out the quickest wins.',
    note: 'You leave with a plain-English shortlist, even if you never hire us.',
    Icon: PhoneCall,
  },
  {
    number: '02',
    label: 'Step two.',
    title: 'We agree on the outcome',
    body: 'Before any work starts, we write down what success looks like, what it will take, and when it will be ready. Our team builds it behind the scenes and connects it cleanly to your tools.',
    note: 'You know the scope and timeline before we begin.',
    Icon: Wrench,
  },
  {
    number: '03',
    label: 'Step three.',
    title: 'Go live with real support',
    body: 'We launch with your team, test the tricky edges, and stay close while everyone gets comfortable. Then we keep an eye on it as your business grows.',
    note: 'You get a working system and a team that knows how to use it.',
    Icon: Rocket,
  },
];

export function HiraelProcess() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-24 bg-background px-4 py-20 sm:px-6 sm:py-28 md:py-32"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <div className="flex max-w-2xl flex-col gap-5">
          <span className="text-[10px] font-medium tracking-[0.24em] text-primary uppercase sm:text-xs">
            How it works
          </span>
          <h2 className="text-3xl leading-[0.98] tracking-[-0.02em] text-foreground sm:text-4xl sm:leading-[0.95] md:text-5xl">
            <WordsPullUpMultiStyle segments={HEADING_SEGMENTS} className="justify-start" />
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-[#9ca3af] sm:text-base">
            No pressure, no jargon, no surprises. Here&apos;s exactly what working together looks like.
          </p>
        </div>

        <ol className="relative mt-2 flex flex-col gap-6 pl-10 md:grid md:grid-cols-3 md:gap-6 md:pl-0">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 left-3.5 w-px bg-border md:hidden"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 hidden h-px bg-border md:block"
          />

          {STEPS.map((step, index) => (
            <li key={step.number} className="relative md:pt-8">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 hidden h-8 w-px bg-border md:block"
              />
              <span
                aria-hidden="true"
                className="absolute -left-10 top-6 flex size-7 items-center justify-center rounded-full border border-border bg-background text-[10px] tabular-nums text-primary md:hidden"
              >
                {step.number}
              </span>
              <span
                aria-hidden="true"
                className="absolute -left-10 top-[38px] h-px w-10 bg-border md:hidden"
              />

              <FeatureCard index={index} className="h-full bg-card">
                <div className="flex h-full flex-col gap-5 p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-4xl leading-none font-light tracking-[-0.04em] text-primary tabular-nums sm:text-5xl">
                      {step.number}
                    </span>
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <step.Icon className="size-5 text-primary" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="flex flex-col gap-2">
                    <p className="text-[10px] font-medium tracking-[0.24em] text-[#9ca3af] uppercase">
                      {step.label}
                    </p>
                    <h3 className="text-lg font-medium text-foreground">{step.title}</h3>
                    <p className="text-sm leading-relaxed text-[#9ca3af]">{step.body}</p>
                  </div>

                  <p className="mt-auto border-t border-border pt-4 text-xs leading-relaxed text-primary">
                    {step.note}
                  </p>
                </div>
              </FeatureCard>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
