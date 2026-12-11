import { ArrowRight, PhoneCall, Rocket, ShieldCheck, Wrench } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/ui/reveal';

const steps = [
  {
    step: 'Step one',
    icon: PhoneCall,
    title: 'Start with a free discovery call',
    body: 'Tell us what is slowing your team down or costing you business. We ask plain questions, poke at the messy parts, and point out the quickest wins.',
    note: 'You leave with a plain-English shortlist—even if you never hire us.',
  },
  {
    step: 'Step two',
    icon: Wrench,
    title: 'We agree on the outcome',
    body: 'Before any work starts, we write down what success looks like, what it will take, and when it will be ready. Our team builds it behind the scenes and connects it cleanly to your tools.',
    note: 'You know the scope and timeline before we begin.',
  },
  {
    step: 'Step three',
    icon: Rocket,
    title: 'Go live with real support',
    body: 'We launch with your team, test the tricky edges, and stay close while everyone gets comfortable. Then we keep an eye on it as your business grows.',
    note: 'You get a working system and a team that knows how to use it.',
  },
];

export function HowItWorks() {
  const scrollToBooking = () => {
    document.getElementById('choose-outcome')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="scroll-mt-20 border-t border-border bg-muted/40 px-5 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-5xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Badge
            variant="outline"
            className="rounded-full bg-card px-3.5 py-1 text-xs font-medium text-primary-text"
          >
            How it works
          </Badge>
          <h2
            id="how-it-works-heading"
            className="mt-4 text-balance font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl"
          >
            A friendly call. A clear plan. A real safety net.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            No pressure, no jargon, no surprises. Here&apos;s exactly what working together looks
            like.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.step} delay={index * 0.07} className="h-full">
                <div
                  data-testid={`card-step-${index + 1}`}
                  className="metal-card flex h-full flex-col rounded-2xl border border-border p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary-text">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-lg font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                  <p className="mt-auto border-t border-border/70 pt-3.5 text-xs font-medium text-primary-text">
                    {step.note}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1} className="mt-8">
          <div
            data-testid="card-guarantee"
            className="metal-card flex flex-col items-start justify-between gap-6 rounded-3xl border border-primary/25 p-6 sm:flex-row sm:items-center sm:p-8"
          >
            <div className="flex items-start gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground">
                <ShieldCheck className="size-6" aria-hidden="true" />
              </span>
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-primary-text">
                  Our promise
                </span>
                <h3 className="mt-1 font-serif text-xl font-semibold text-foreground sm:text-2xl">
                  100% Money-Back Guarantee
                </h3>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  We define the business outcome together before work begins. If we don&apos;t hit
                  what we promised, you get your money back—no fine print, no awkward
                  conversations.
                </p>
              </div>
            </div>

            <Button
              type="button"
              onClick={scrollToBooking}
              data-testid="button-guarantee-cta"
              className="w-full shrink-0 rounded-full sm:w-auto"
            >
              <span>Book a discovery call</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
