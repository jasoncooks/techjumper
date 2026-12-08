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
      className="relative overflow-hidden bg-background px-6 pt-12 pb-20 text-center sm:pt-16 sm:pb-24"
    >
      {/* Warm, soft ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[360px] w-[760px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-primary/[0.08] blur-[120px]"
      />

      <div className="mx-auto flex w-full max-w-4xl flex-col items-center">
        <motion.span
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-foreground shadow-2xs"
        >
          <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
          Any Industry · Any Use Case · Built for Real Teams
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : 0.05 }}
          className="text-balance font-serif text-4xl font-bold tracking-tight text-foreground sm:text-6xl md:text-[4.5rem] md:leading-[1.04]"
        >
          Business Outcomes{' '}
          <span className="text-primary">in a Box.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : 0.12 }}
          className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl"
        >
          We take the busywork off your plate and turn it into dependable, behind-the-scenes
          systems. No confusing tech speak, no new tools to learn—just measurable results plugged
          straight into how you already work.
        </motion.p>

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
              Works for any vertical
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="size-3.5 text-primary" aria-hidden="true" />
              Free 20-minute discovery call
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="size-3.5 text-primary" aria-hidden="true" />
              100% money-back guarantee
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
