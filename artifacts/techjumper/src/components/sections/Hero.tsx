import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowDownRight } from 'lucide-react';

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100dvh] flex-col justify-center px-6 pt-24 md:px-12 bg-background overflow-hidden"
    >
      {/* Background grain */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.03] mix-blend-overlay bg-[url('https://upload.wikimedia.org/wikipedia/commons/7/76/1k_Dissolve_Noise_Texture.png')] bg-repeat" />

      <motion.div
        style={{ y: y1, opacity }}
        className="relative z-10 max-w-5xl"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="mb-8 flex items-center gap-4 text-primary font-medium tracking-widest uppercase text-xs"
        >
          <span className="h-px w-8 bg-primary block" />
          Holding Company
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="text-[4rem] leading-[0.9] font-serif md:text-[8rem] lg:text-[10rem] tracking-tighter"
        >
          Bootstrapped Products<br />
          <span className="text-muted-foreground">for Simple Problems.</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="mt-12 flex flex-col md:flex-row md:items-end justify-between gap-8 max-w-4xl"
        >
          <p className="max-w-xl text-lg md:text-2xl font-light text-foreground/80 leading-relaxed">
            TechJumper is a lean, founder-led holding company. We assemble, scale, and hold highly profitable B2B software companies for the long term. No VC. No hype. Just conviction.
          </p>

          <a
            href="#thesis"
            className="group flex h-16 w-16 items-center justify-center rounded-full border border-border bg-card transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground outline-none shrink-0"
          >
            <ArrowDownRight className="h-6 w-6 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
