import { motion, useReducedMotion } from 'framer-motion';
import { Check, Minus } from 'lucide-react';

const oldWayGroups = [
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

const newWayItems = [
  'AI tools capture every lead',
  'Instant follow-up, no one has to be at a desk',
  'Intake handled for you',
  'Appointments booked on the calendar',
  'Every lead on hand gets worked',
];

export function ComparisonSection() {
  const prefersReducedMotion = useReducedMotion();

  const rise = {
    initial: { opacity: 0, y: prefersReducedMotion ? 0 : 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-64px' },
  };

  return (
    <section aria-label="Lead conversion then and now" className="bg-background px-5 py-10 sm:px-6 sm:py-24">
      <div className="mx-auto w-full max-w-5xl">
        <motion.div
          {...rise}
          transition={{ duration: 0.4 }}
          className="text-center"
        >
          <h2 className="font-serif text-[1.625rem] font-semibold leading-tight tracking-tight text-balance text-foreground sm:text-4xl sm:leading-10 sm:[text-wrap:wrap]">
            What if winning a customer cost half as much?
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground sm:mt-3 sm:text-base">
            Lead conversion is now cheaper and easier
          </p>
        </motion.div>

        <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-6 md:grid-cols-2">
          <motion.div
            {...rise}
            transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : 0.08 }}
            className="rounded-2xl border border-border bg-muted/40 p-4 sm:p-8"
          >
            <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
              2021
            </span>
            <div className="mt-4 space-y-2 sm:mt-6 sm:space-y-5">
              {oldWayGroups.map((group) => (
                <div key={group.title}>
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-foreground">
                    {group.title}
                  </h3>
                  <ul className="mt-1 space-y-0 sm:mt-2.5 sm:space-y-2.5">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 py-1 sm:gap-3 sm:py-0">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground">
                          <Minus className="size-3" strokeWidth={2} aria-hidden="true" />
                        </span>
                        <span className="text-sm leading-tight text-muted-foreground line-through decoration-muted-foreground/40 sm:leading-relaxed">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            {...rise}
            transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : 0.16 }}
            className="rounded-2xl border border-primary/30 bg-card p-4 sm:p-8"
          >
            <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary-text">
              2027
            </span>
            <ul className="mt-4 space-y-2.5 sm:mt-6 sm:space-y-4">
              {newWayItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5 sm:gap-3">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                    <Check className="size-3" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <span className="text-[0.9375rem] leading-snug text-foreground sm:text-sm sm:leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
