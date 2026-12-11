import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'wouter';

import { cn } from '@/lib/utils';

export interface ProductCardItem {
  title: string;
  description: string;
  href: string;
  icon: ReactNode;
}

interface ProductCardsGridProps {
  items: ProductCardItem[];
  className?: string;
}

export function ProductCardsGrid({ items, className }: ProductCardsGridProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className={cn('grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3', className)}>
      {items.map((item, index) => (
        <motion.div
          key={item.href}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-64px' }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.4,
            delay: prefersReducedMotion ? 0 : index * 0.08,
          }}
          className="h-full"
        >
          <Link
            href={item.href}
            className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-4 shadow-sm transition-colors hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:p-6"
          >
            <div>
              <span className="grid size-10 place-items-center rounded-xl bg-accent text-primary-text [&>svg]:size-4 sm:size-11 sm:[&>svg]:size-5">
                {item.icon}
              </span>
              <h3 className="mt-4 font-serif text-lg font-semibold text-card-foreground sm:mt-5">
                {item.title}
              </h3>
              <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground sm:text-sm">
                {item.description}
              </p>
            </div>

            <span className="mt-5 inline-flex min-h-11 items-center gap-1 text-[15px] font-medium text-primary-text sm:mt-6 sm:min-h-0 sm:text-sm">
              View {item.title}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </span>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
