import { motion, useReducedMotion } from 'framer-motion';
import { Check, ShieldCheck } from 'lucide-react';
import { OutcomeSelectorCta } from '@/components/sections/OutcomeSelectorCta';
import { workflowSteps } from '@/components/sections/TechJumperHero';
import { PipelineDemo } from '@/components/ui/agency-pipeline-hero';

export function GetStarted() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="get-started"
      tabIndex={-1}
      aria-label="Get started"
      className="relative overflow-hidden bg-background px-5 py-16 text-center outline-none sm:px-6 sm:py-24"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center">
        <motion.div
          id="how-it-works"
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : 0.18 }}
          className="flex w-full scroll-mt-24 flex-col items-center"
        >
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            How it works
          </h2>

          <PipelineDemo
            workflowSteps={workflowSteps}
            pipelineTitle="Estimate recovery pipeline"
            className="mt-8 w-full max-w-3xl text-left"
          />

          <div className="mt-8 flex w-full justify-center">
            <OutcomeSelectorCta />
          </div>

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
