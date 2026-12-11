import { motion, useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';

const beliefs = [
  {
    number: '01',
    text: 'Software stores the work. AI can finish it.',
  },
  {
    number: '02',
    text: 'Your existing data and tools are the starting point, not a new system.',
  },
  {
    number: '03',
    text: 'You should pay for results, not another subscription.',
  },
];

export function BeliefsSection() {
  const prefersReducedMotion = useReducedMotion();

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: prefersReducedMotion ? 0 : 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-64px' },
    transition: { duration: prefersReducedMotion ? 0 : 0.4, delay: prefersReducedMotion ? 0 : delay },
  });

  return (
    <section
      id="beliefs"
      aria-label="What we believe"
      className="scroll-mt-24 bg-background px-5 py-16 sm:px-6 sm:py-28"
    >
      <div className="mx-auto w-full max-w-6xl">
        <motion.div {...rise(0)} className="max-w-2xl">
          <span className="tj-eyebrow">
            <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
            Our principles
          </span>
          <h2
            className="mt-5 font-serif text-3xl font-bold leading-[1.05] tracking-[-0.035em] text-foreground sm:text-5xl"
          >
            What we believe
          </h2>
          <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Outcomes for about half the price of software.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-4 sm:mt-12 sm:gap-6 md:grid-cols-3">
          {beliefs.map((belief, index) => (
            <motion.article
              key={belief.number}
              {...rise(0.06 + index * 0.08)}
              className="tj-card flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-sm font-semibold tabular-nums tracking-[0.1em] text-primary">
                  {belief.number}
                </span>
                <span className="grid size-8 place-items-center rounded-full bg-accent text-primary">
                  <Check className="size-4" strokeWidth={2.5} aria-hidden="true" />
                </span>
              </div>
              <p className="mt-8 font-serif text-xl font-semibold leading-snug tracking-tight text-foreground sm:text-2xl">
                {belief.text}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
