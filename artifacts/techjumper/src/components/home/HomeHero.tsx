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
    <section className="relative isolate flex min-h-[420px] flex-col items-center justify-center bg-background px-5 py-12 sm:min-h-[560px] sm:px-6 sm:py-28">
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <motion.span
          {...rise(0)}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground"
        >
          <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
          TechJumper
        </motion.span>

        <motion.h1
          {...rise(0.08)}
          className="mt-6 max-w-4xl text-balance font-serif text-[clamp(2rem,7.5vw,2.25rem)] font-semibold tracking-tight text-foreground sm:mt-8 sm:text-[clamp(2.5rem,6vw,4.75rem)]"
          style={{ lineHeight: 1.05, letterSpacing: '-0.03em' }}
        >
          We do the work your software can't.
        </motion.h1>

        <motion.p
          {...rise(0.16)}
          className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg"
        >
          TechJumper uses AI and the tools you already have to finish real work, like answering leads, chasing quotes and winning back customers. You pay for results, for about half the price of software.
        </motion.p>

        <motion.div
          {...rise(0.24)}
          className="mt-8 flex w-full flex-col items-stretch gap-3 sm:mt-9 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:justify-center"
        >
          <a
            href="#products"
            className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:w-auto"
          >
            See what we can finish for you
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
          <Link
            href="/leads"
            className="inline-flex h-12 w-full items-center justify-center rounded-full border border-border bg-card px-6 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:w-auto"
          >
            Leads
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
