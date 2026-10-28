import { motion } from 'framer-motion';
import { Eyebrow } from './Reveal';

const companies = [
  {
    name: 'Starter',
    category: 'Golf Events',
    description: 'Golf outings and charity tournaments for courses and event organizers, from outing requests and registrations to foursomes, sponsorships, and payments.',
    status: 'Active',
  },
  {
    name: 'Total Golf School',
    category: 'Education',
    description: 'Helping beginner golfers build confidence on the course through structured lessons, clear progress, and a supportive community.',
    status: 'Active',
  },
];

export function Portfolio() {
  return (
    <section id="ventures" className="scroll-mt-20 px-6 py-32 md:px-12 bg-background">
      <div className="mx-auto max-w-7xl">
        <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <Eyebrow>Ventures</Eyebrow>
            <h2 className="text-4xl md:text-5xl font-serif tracking-tight text-foreground mb-4">Ventures</h2>
            <p className="text-lg text-muted-foreground max-w-2xl">Businesses we run ourselves. Each one solves a specific problem for a specific industry, in the language that industry already speaks.</p>
          </motion.div>
        </div>

        <div className="flex flex-col border-t border-border">
          {companies.map((company, index) => (
            <motion.div
              key={company.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group flex flex-col lg:flex-row lg:items-center justify-between border-b border-border py-12 transition-colors hover:bg-card px-4 -mx-4"
              data-testid={`row-venture-${index}`}
            >
              <div className="flex flex-col lg:w-1/3 pr-8 mb-6 lg:mb-0">
                <div className="flex items-center gap-4 mb-2">
                  <h3 className="text-3xl font-serif">{company.name}</h3>
                  <span className="text-xs px-2 py-1 uppercase tracking-wider font-medium border bg-primary/10 text-primary border-primary/20">
                    {company.status}
                  </span>
                </div>
                <span className="text-sm text-primary font-medium tracking-wide uppercase">{company.category}</span>
              </div>
              <div className="lg:w-1/2 pr-8 mb-6 lg:mb-0">
                <p className="text-muted-foreground leading-relaxed text-lg">{company.description}</p>
              </div>
              <div className="lg:w-1/6 flex justify-end">
                <span className="font-serif text-4xl tracking-tighter text-muted-foreground/30 transition-colors group-hover:text-primary">0{index + 1}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
