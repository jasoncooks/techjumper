// Inspired by 21st.dev "Minimalist Spotlight Hero with Kinetic Typography"
import * as React from 'react';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';
import { ProposalRequestForm } from '@/components/sections/ProposalRequestForm';

const HEADLINE = 'Turn your digital footprint into ROI-ranked proposals.';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const { left, top } = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  };

  const spotlightBackground = useMotionTemplate`radial-gradient(560px circle at ${mouseX}px ${mouseY}px, hsl(var(--primary) / 0.11), transparent 80%)`;
  const words = React.useMemo(() => HEADLINE.split(/\s+/), []);

  return (
    <section
      id="top"
      aria-label="Hero"
      onMouseMove={handleMouseMove}
      className="group relative flex w-full flex-col items-center justify-center overflow-hidden bg-background px-6 pt-16 pb-20 text-center sm:pt-24 sm:pb-28"
    >
      {/* Ambient top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[320px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]"
      />

      {/* Mouse-reactive spotlight */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: spotlightBackground }}
        />
      )}

      <div className="mx-auto flex w-full max-w-4xl flex-col items-center">
        <motion.span
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/70 px-3.5 py-1 text-xs font-medium tracking-wide text-secondary-foreground"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
          Digital Footprint Scan · Plain-English Proposals
        </motion.span>

        <h1 className="text-balance font-serif text-4xl font-bold tracking-tight text-foreground sm:text-6xl md:text-[4.25rem] md:leading-[1.05]">
          {words.map((word, index) => (
            <motion.span
              key={`${word}-${index}`}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 14, filter: 'blur(8px)' }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0, filter: 'blur(0px)' }
              }
              transition={{
                duration: prefersReducedMotion ? 0.15 : 0.42,
                delay: prefersReducedMotion ? 0 : index * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mr-[0.24em] inline-block last:mr-0"
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.35,
            delay: prefersReducedMotion ? 0 : 0.15,
          }}
          className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl"
        >
          Enter your company URL. TechJumper scans your public digital footprint and delivers
          prioritized improvement proposals—ranked by projected ROI and written in your business&apos;s
          own language.
        </motion.p>

        <motion.div
          id="get-proposals"
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.35,
            delay: prefersReducedMotion ? 0 : 0.22,
          }}
          className="mt-10 flex w-full flex-col items-center scroll-mt-24"
        >
          <ProposalRequestForm idPrefix="hero" />

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Check className="size-3.5 text-primary" aria-hidden="true" />
              15-minute turnaround
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="size-3.5 text-primary" aria-hidden="true" />
              Typical 3–8x projected ROI
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="size-3.5 text-primary" aria-hidden="true" />
              Zero jargon, no sales call required
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
