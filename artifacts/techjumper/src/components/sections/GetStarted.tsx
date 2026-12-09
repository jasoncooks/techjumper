import { motion, useReducedMotion } from 'framer-motion';
import { Check, ShieldCheck } from 'lucide-react';
import { OutcomeSelectorCta } from '@/components/sections/OutcomeSelectorCta';

interface GetStartedProps {
  selectedIds: string[];
  onToggleId: (id: string) => void;
}

export function GetStarted({ selectedIds, onToggleId }: GetStartedProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="get-started"
      tabIndex={-1}
      aria-label="Get started"
      className="relative overflow-hidden metal-hero px-5 py-16 text-center outline-none sm:px-6 sm:py-24"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : 0.18 }}
          className="flex w-full flex-col items-center"
        >
          <OutcomeSelectorCta selectedIds={selectedIds} onToggleId={onToggleId} />

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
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
