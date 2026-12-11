import { CalendarCheck, Inbox, MessageSquare } from 'lucide-react';

const steps = [
  {
    number: '1',
    title: 'A lead comes in.',
    description: 'An inquiry arrives by form, email or a missed call.',
    icon: Inbox,
  },
  {
    number: '2',
    title: 'We text back in under a minute.',
    description: 'Day or night, every lead gets a fast, friendly reply.',
    icon: MessageSquare,
  },
  {
    number: '3',
    title: 'We follow up until they book.',
    description: 'Every open quote gets followed up so nothing slips.',
    icon: CalendarCheck,
  },
];

export function CatererHowItWorks() {
  return (
    <section
      aria-label="How it works"
      className="bg-background px-5 py-10 sm:px-6 sm:py-16"
    >
      <div className="mx-auto w-full max-w-5xl">
        <h2 className="text-center font-serif text-[1.625rem] font-semibold leading-tight tracking-tight text-balance text-foreground sm:text-4xl sm:leading-10">
          How it works
        </h2>

        <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-6 md:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="rounded-2xl border border-border bg-card p-5 sm:p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                    {step.number}
                  </span>
                  <Icon className="size-5 text-primary" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-semibold tracking-tight text-foreground">
                  {step.title}
                </h3>
                <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground sm:text-sm">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
