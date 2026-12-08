import { PhoneCall, Wrench, Rocket, ShieldCheck, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const steps = [
  {
    number: '01',
    icon: PhoneCall,
    title: 'Free 20-Minute Discovery Call',
    body: 'Tell us what is slowing your team down or costing you business. No jargon, no hard sell—just an honest look at where the quickest, highest-value wins are.',
  },
  {
    number: '02',
    icon: Wrench,
    title: 'We Build Around Your Existing Tools',
    body: 'We agree on the exact outcome and timeline up front. Our team builds the solution behind the scenes and connects it cleanly to the software you already use.',
  },
  {
    number: '03',
    icon: Rocket,
    title: 'Go Live With Clear Results',
    body: 'We launch with full support for your team, track the before-and-after impact together, and keep everything running smoothly as your business grows.',
  },
];

export function HowItWorks() {
  const scrollToBooking = () => {
    document.getElementById('choose-outcome')?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  };

  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="border-t border-border bg-muted/40 px-6 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <Badge
            variant="outline"
            className="rounded-full bg-card px-3.5 py-1 text-xs font-medium text-primary"
          >
            How it works
          </Badge>
          <h2
            id="how-it-works-heading"
            className="mt-4 text-balance font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl"
          >
            Simple from day one. Zero risk.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Start with a friendly conversation, agree on measurable outcomes, and only pay when we
            deliver.
          </p>
        </div>

        {/* 3 Clean Steps */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                data-testid={`card-step-${step.number}`}
                className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-2xs"
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs font-semibold text-muted-foreground">
                    STEP {step.number}
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </div>
            );
          })}
        </div>

        {/* Prominent Money-Back Guarantee Card */}
        <div
          data-testid="card-guarantee"
          className="mt-8 flex flex-col items-start justify-between gap-6 rounded-3xl border border-primary/25 bg-card p-6 shadow-sm sm:flex-row sm:items-center sm:p-8"
        >
          <div className="flex items-start gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground">
              <ShieldCheck className="size-6" aria-hidden="true" />
            </span>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                Our Promise
              </span>
              <h3 className="mt-1 font-serif text-xl font-semibold text-foreground sm:text-2xl">
                100% Money-Back Guarantee
              </h3>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                We define the business outcome together before we write a single line of work. If
                we don&apos;t hit what we promised, you get your money back—no fine print, no
                awkward conversations.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToBooking}
            data-testid="button-guarantee-cta"
            className="group inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <span>Pick Your Outcome</span>
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
