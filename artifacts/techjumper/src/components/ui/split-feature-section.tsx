import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';

import { cn } from '@/lib/utils';

export interface SplitFeatureSectionProps {
  id: string;
  icon: ReactNode;
  heading: string;
  body: string;
  points: string[];
  /** Places the colored panel on the right at desktop widths. */
  reverse?: boolean;
}

export function SplitFeatureSection({
  id,
  icon,
  heading,
  body,
  points,
  reverse = false,
}: SplitFeatureSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: prefersReducedMotion ? 0 : 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-64px' },
    transition: { duration: prefersReducedMotion ? 0 : 0.4, delay: prefersReducedMotion ? 0 : delay },
  });

  return (
    <section
      id={id}
      aria-label={heading}
      className="scroll-mt-24 bg-background px-5 py-10 sm:px-6 sm:py-24"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-4 sm:gap-6 md:grid-cols-2">
        <motion.div
          {...rise(0)}
          className={cn(
            'flex flex-col justify-center rounded-3xl border border-primary-border bg-primary p-4 text-primary-foreground sm:p-10',
            reverse && 'md:order-2',
          )}
        >
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-primary-foreground/10 text-primary-foreground [&>svg]:size-5 sm:size-14 sm:[&>svg]:size-7">
            {icon}
          </span>
          <h2 className="mt-5 font-serif text-2xl font-semibold tracking-tight sm:mt-6 sm:text-3xl">
            {heading}
          </h2>
          <p className="mt-3 max-w-prose text-[15px] leading-relaxed text-primary-foreground/85 sm:mt-4 sm:text-base">
            {body}
          </p>
        </motion.div>

        <motion.div
          {...rise(0.08)}
          className={cn(
            'rounded-3xl border border-border bg-card p-4 shadow-sm sm:p-10',
            reverse && 'md:order-1',
          )}
        >
          <ul className="flex h-full flex-col justify-center gap-4 sm:gap-5">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent text-primary-text sm:size-6">
                  <Check className="size-3.5 sm:size-3.5" strokeWidth={2.5} aria-hidden="true" />
                </span>
                <span className="text-[15px] leading-relaxed text-foreground sm:text-base">
                  {point}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
