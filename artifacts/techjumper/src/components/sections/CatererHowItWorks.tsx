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
      className="bg-background px-5 py-14 sm:px-6 sm:py-24"
    >
      <div className="mx-auto w-full max-w-5xl">
        <div className="text-center">
          <span className="tj-eyebrow">
            <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
            The process
          </span>
          <h2 className="mt-5 text-balance font-serif text-3xl font-bold leading-[1.05] tracking-[-0.035em] text-foreground sm:text-5xl sm:leading-[1.05]">
            How it works
          </h2>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-12 sm:gap-6 md:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="tj-card flex h-full flex-col rounded-2xl p-6 sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary font-serif text-sm font-semibold text-primary-foreground">
                    {step.number}
                  </span>
                  <Icon className="size-6 text-primary" aria-hidden="true" />
                </div>
                <h3 className="mt-8 text-lg font-semibold tracking-tight text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground sm:text-sm">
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
