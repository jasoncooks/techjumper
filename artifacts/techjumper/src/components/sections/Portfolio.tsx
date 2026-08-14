import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const companies = [
  {
    name: 'YieldOps',
    category: 'FinOps for SaaS',
    description: 'Automated revenue recognition and financial operations for subscription businesses. Replaces messy spreadsheets with precision tooling.',
    url: '#',
    status: 'Acquired',
  },
  {
    name: 'ShipFlow',
    category: 'Logistics Automation',
    description: 'API-first fulfillment orchestration. Connects niche e-commerce platforms to regional 3PLs with zero custom integration code.',
    url: '#',
    status: 'Active',
  },
  {
    name: 'Metrician',
    category: 'Data Observability',
    description: 'Anomaly detection for data pipelines. Alerts data teams before broken pipelines cause downstream executive dashboard failures.',
    url: '#',
    status: 'Active',
  },
  {
    name: 'Draftboard',
    category: 'Async Communication',
    description: 'Deep-work first communication for remote engineering teams. Replaces synchronous chat with structured, documented decisions.',
    url: '#',
    status: 'Incubating',
  },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="px-6 py-32 md:px-12 bg-muted/30 border-y border-border">
      <div className="mx-auto max-w-7xl">
        <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif tracking-tight text-foreground mb-4">Portfolio</h2>
            <p className="text-lg text-muted-foreground max-w-2xl">B2B software businesses held to a higher standard of profitability.</p>
          </motion.div>
        </div>

        <div className="flex flex-col border-t border-border">
          {companies.map((company, index) => (
            <motion.a
              key={index}
              href={company.url}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group flex flex-col lg:flex-row lg:items-center justify-between border-b border-border py-12 transition-colors hover:bg-card px-4 -mx-4"
            >
              <div className="flex flex-col lg:w-1/3 pr-8 mb-6 lg:mb-0">
                <div className="flex items-center gap-4 mb-2">
                  <h3 className="text-3xl font-serif">{company.name}</h3>
                  <span className={`text-xs px-2 py-1 uppercase tracking-wider font-medium border ${
                    company.status === 'Active' ? 'bg-primary/10 text-primary border-primary/20' : 
                    company.status === 'Incubating' ? 'bg-orange-500/10 text-orange-600 border-orange-500/20' : 
                    'bg-foreground/5 text-foreground/60 border-foreground/10'
                  }`}>
                    {company.status}
                  </span>
                </div>
                <span className="text-sm text-primary font-medium tracking-wide uppercase">{company.category}</span>
              </div>
              
              <div className="lg:w-1/2 pr-8 mb-6 lg:mb-0">
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {company.description}
                </p>
              </div>

              <div className="lg:w-1/6 flex justify-end">
                <div className="h-12 w-12 rounded-full border border-border flex items-center justify-center transition-all group-hover:bg-primary group-hover:border-primary group-hover:text-primary-foreground">
                  <ArrowUpRight className="h-5 w-5" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
