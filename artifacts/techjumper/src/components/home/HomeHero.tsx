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
    <section className="relative isolate flex min-h-[560px] flex-col items-center justify-center bg-background px-5 py-20 sm:px-6 sm:py-28">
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
          className="mt-8 max-w-4xl text-balance font-serif font-semibold tracking-tight text-foreground"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 4.75rem)', lineHeight: 1.05, letterSpacing: '-0.03em' }}
        >
          Completed Outcomes for Half the price of Software
        </motion.h1>

        <motion.p
          {...rise(0.16)}
          className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          We finish the work, for about half the price of the software.
        </motion.p>

        <motion.div
          {...rise(0.24)}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#products"
            className="group inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            See the products
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
          <Link
            href="/leads"
            className="inline-flex h-12 items-center rounded-full border border-border bg-card px-6 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Leads
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
