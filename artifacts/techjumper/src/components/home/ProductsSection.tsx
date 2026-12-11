import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Users } from 'lucide-react';
import { Link } from 'wouter';

export function ProductsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="products"
      aria-label="Products"
      className="scroll-mt-24 bg-background px-5 pb-16 pt-4 sm:px-6 sm:pb-24 sm:pt-6"
    >
      <div className="mx-auto w-full max-w-6xl border-t border-border pt-10 sm:pt-12">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-64px' }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
        >
          <h2 className="font-serif text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            Products
          </h2>

          <div className="mt-5 max-w-md">
            <Link
              href="/leads"
              className="tj-card group flex items-center gap-4 rounded-xl p-4 transition-colors hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:p-5"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent text-primary">
                <Users className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-serif text-base font-semibold tracking-tight text-foreground">
                  Leads
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                  Every inquiry answered in under a minute and followed up until it books.
                </span>
              </span>
              <ArrowUpRight
                className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                aria-hidden="true"
              />
            </Link>

            <p className="mt-4 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
              More coming
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
