import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'wouter';

export function HomeHero() {
  const prefersReducedMotion = useReducedMotion();

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: prefersReducedMotion ? 0 : 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: prefersReducedMotion ? 0 : 0.5, delay: prefersReducedMotion ? 0 : delay },
  });

  return (
    <section className="relative isolate flex min-h-[480px] flex-col items-center justify-center overflow-hidden bg-background px-5 py-16 sm:min-h-[620px] sm:px-6 sm:py-32">
      <div
        aria-hidden="true"
        className="tj-dot-bg tj-dot-fade pointer-events-none absolute inset-0 -z-10"
      />

      <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <motion.span {...rise(0)} className="tj-eyebrow">
          <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
          TechJumper
        </motion.span>

        <motion.h1
          {...rise(0.08)}
          className="mt-6 max-w-4xl text-balance font-serif text-[clamp(2.35rem,8.5vw,2.85rem)] font-bold tracking-[-0.045em] text-foreground sm:mt-8 sm:text-[clamp(3rem,6.5vw,5.25rem)]"
          style={{ lineHeight: 1.02 }}
        >
          We do the work your software can't.
        </motion.h1>

        <motion.p
          {...rise(0.16)}
          className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:mt-7 sm:text-lg"
        >
          TechJumper uses AI and the tools you already have to finish real work, like answering leads, chasing quotes and winning back customers. You pay for results, for about half the price of software.
        </motion.p>

        <motion.div
          {...rise(0.24)}
          className="mt-8 flex w-full flex-col items-stretch gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:justify-center"
        >
          <a href="#products" className="tj-btn tj-btn-primary group w-full sm:w-auto">
            See what we can finish for you
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
          <Link href="/leads" className="tj-btn tj-btn-secondary w-full sm:w-auto">
            Leads
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
