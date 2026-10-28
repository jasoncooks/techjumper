import { motion } from 'framer-motion';
import { Target, Zap, Coins, Users } from 'lucide-react';

const principles = [
  {
    icon: Target,
    title: 'Product-Market Fit',
    description: 'We do not scale until it hurts not to. Every product must prove its absolute necessity before we pour fuel on the fire. No forced growth.',
  },
  {
    icon: Zap,
    title: 'Time to Value',
    description: 'B2B software is a tool, not a lifestyle. We optimize for the shortest possible path between sign-up and the user solving their problem.',
  },
  {
    icon: Coins,
    title: 'Capital Efficiency',
    description: 'Profitability is not a delayed milestone; it is the baseline. We operate with extreme financial discipline and shared overhead.',
  },
  {
    icon: Users,
    title: 'Founder-led DNA',
    description: 'Our companies are run by operators, not managers. We empower technical founders to do their best work without administrative burden.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }
  },
};

export function Principles() {
  return (
    <section id="principles" className="px-6 py-32 md:px-12 bg-background">
      <div className="mx-auto max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-serif tracking-tight text-foreground mb-4">Core Principles</h2>
          <p className="text-lg text-muted-foreground max-w-2xl">The immutable laws that govern how we build, evaluate, and operate our companies.</p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16"
        >
          {principles.map((principle, index) => {
            const Icon = principle.icon;
            return (
              <motion.div key={index} variants={itemVariants} className="group">
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center border border-border bg-card text-foreground transition-colors group-hover:border-primary group-hover:text-primary">
                  <Icon className="h-5 w-5 stroke-[1.5]" />
                </div>
                <h3 className="mb-4 text-xl font-serif font-medium">{principle.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {principle.description}
                </p>
                <div className="mt-8 h-px w-full bg-border transition-colors group-hover:bg-primary/20" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
