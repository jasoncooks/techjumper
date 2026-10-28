import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100dvh] flex-col justify-center px-6 pt-28 pb-16 md:px-12 bg-background overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 opacity-[0.03] mix-blend-overlay bg-[url('https://upload.wikimedia.org/wikipedia/commons/7/76/1k_Dissolve_Noise_Texture.png')] bg-repeat" />
      {/* Faint measurement grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35] [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_70%)]"
        style={{
          backgroundImage:
            'linear-gradient(hsl(var(--border)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--border)) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <motion.div style={{ y: y1, opacity }} className="relative z-10 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.1 }}
          className="mb-8 flex items-center gap-4 text-primary font-medium tracking-widest uppercase text-xs"
        >
          <span className="h-px w-8 bg-primary block" />
          Precision operations for specialized industries
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.2 }}
          className="text-[2.75rem] leading-[0.95] sm:text-[4rem] md:text-[6rem] lg:text-[7.5rem] font-serif tracking-tighter break-words"
        >
          Built for your stack.<br />
          <span className="text-muted-foreground">Measured in outcomes.</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.3 }}
          className="mt-12"
        >
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed">
            Digital operations for specialized industries that plug into the software you already run. Measured in hours back, faster turnaround, and revenue captured.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center justify-between gap-8 bg-foreground text-background px-6 py-4 hover:bg-primary transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring"
              data-testid="link-hero-contact"
            >
              <span className="font-medium tracking-wide uppercase text-sm">Bring us a problem</span>
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#industries"
              className="group inline-flex items-center gap-4 px-2 py-4 text-sm font-medium uppercase tracking-wide outline-none hover:text-primary transition-colors"
              data-testid="link-hero-industries"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                <ArrowDownRight className="h-4 w-4" />
              </span>
              Explore industries
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
