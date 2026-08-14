import { motion } from 'framer-motion';

export function Thesis() {
  return (
    <section id="thesis" className="relative px-6 py-32 md:px-12 bg-foreground text-background">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8">
          
          <div className="md:col-span-4 flex flex-col justify-between">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-4xl md:text-5xl font-serif tracking-tight"
            >
              The Thesis
            </motion.h2>
            
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-12 hidden md:block"
            >
              <div className="text-xs font-mono tracking-widest text-muted-foreground uppercase mb-2">Since</div>
              <div className="text-3xl font-serif">2021</div>
            </motion.div>
          </div>

          <div className="md:col-span-8 md:col-start-6 flex flex-col gap-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
              className="text-2xl md:text-4xl font-light leading-snug"
            >
              The venture capital model is broken for 99% of software businesses. We believe the future belongs to lean teams building capital-efficient, highly profitable niche products.
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-lg text-muted-foreground/80 leading-relaxed"
            >
              <p>
                We don't chase unicorns. We build workhorses. Our portfolio companies focus on solving boring, painful problems for serious businesses. We prioritize time-to-value, cash flow, and absolute operational efficiency over top-line vanity metrics.
              </p>
              <p>
                By sharing infrastructure, go-to-market playbooks, and engineering resources across our portfolio, we dramatically lower the cost of maintaining and scaling B2B SaaS applications.
              </p>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
