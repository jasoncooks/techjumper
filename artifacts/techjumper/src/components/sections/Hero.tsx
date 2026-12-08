import { motion, useReducedMotion } from 'framer-motion';
import { Check, ShieldCheck } from 'lucide-react';
import { OutcomeSelectorCta } from '@/components/sections/OutcomeSelectorCta';

interface HeroProps {
  selectedIds: string[];
  onToggleId: (id: string) => void;
}

export function Hero({ selectedIds, onToggleId }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="top"
      aria-label="Hero"
      className="relative overflow-hidden metal-hero px-5 pt-10 pb-16 text-center sm:px-6 sm:pt-16 sm:pb-24"
    >
      {/* Cool chrome-emerald bloom with a steel counter-light. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[380px] w-[320px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-[hsl(152_72%_46%/0.22)] blur-[110px] sm:w-[640px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/2 -z-10 h-[300px] w-[760px] -translate-x-1/2 rounded-full bg-[hsl(210_26%_62%/0.10)] blur-[120px]"
      />

      <div className="mx-auto flex w-full max-w-5xl flex-col items-center">
        <motion.h1
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : 0.05 }}
          className="text-balance font-serif text-4xl font-bold tracking-tight text-foreground sm:text-6xl md:text-[4.5rem] md:leading-[1.04]"
        >
          Delivered Outcomes, <span className="chrome-text">50%</span> cheaper than frontier AI and 100% cheaper than software subscriptions
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : 0.18 }}
          className="mt-9 flex w-full flex-col items-center"
        >
          <OutcomeSelectorCta selectedIds={selectedIds} onToggleId={onToggleId} />

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Check className="size-3.5 text-primary" aria-hidden="true" />
              Works for any industry
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="size-3.5 text-primary" aria-hidden="true" />
              Free discovery call
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="size-3.5 text-primary" aria-hidden="true" />
              100% money-back guarantee
            </span>
          </div>

          <p className="mt-3 text-xs text-muted-foreground">
            No pressure. No jargon. Just a real conversation about what&apos;s slowing you down.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
