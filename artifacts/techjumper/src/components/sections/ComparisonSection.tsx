import { motion, useReducedMotion } from 'framer-motion';
import { Check, Minus } from 'lucide-react';

const oldWayItems = [
  '$20,000 for marketing software',
  '$20,000 for a marketing agency',
  'A full-time employee to answer, follow up, and book',
  'CRM and lead software subscriptions',
  'Ad spend just to keep the pipeline full',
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
    <section aria-label="Lead conversion then and now" className="bg-background px-5 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto w-full max-w-5xl">
        <motion.div
          {...rise}
          transition={{ duration: 0.4 }}
          className="text-center"
        >
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Lead Conversion Just Got Cheaper and Easier
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-4 sm:gap-6 md:grid-cols-2">
          <motion.div
            {...rise}
            transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : 0.08 }}
            className="rounded-2xl border border-border bg-muted/40 p-6 sm:p-8"
          >
            <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
              2021
            </span>
            <ul className="mt-6 space-y-4">
              {oldWayItems.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground">
                    <Minus className="size-3" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="text-sm leading-relaxed text-muted-foreground line-through decoration-muted-foreground/40">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            {...rise}
            transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : 0.16 }}
            className="rounded-2xl border border-primary/30 bg-card p-6 sm:p-8"
          >
            <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              2026
            </span>
            <ul className="mt-6 space-y-4">
              {newWayItems.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                    <Check className="size-3" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <span className="text-sm leading-relaxed text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          2021 figures are round illustrative examples, not quoted prices.
        </p>
      </div>
    </section>
  );
}
