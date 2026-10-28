import { ArrowRight } from 'lucide-react';
import { Reveal, Eyebrow } from './Reveal';

const industries = [
  {
    code: 'IND / 01',
    name: 'Golf operations',
    stack: ['Golf Genius', 'Tee sheets', 'Tournament schedules', 'Outing schedules', 'Member billing', 'Payment processors'],
    outcomes: ['Every outing request answered', 'Pairings and payments reconciled', 'Sponsors tracked'],
  },
  {
    code: 'IND / 02',
    name: 'Accounting firms',
    stack: ['QuickBooks', 'Client books', 'Bank feeds', 'Month-end close', 'Bank reconciliations', 'AP / AR'],
    outcomes: ['Faster close', 'Cleaner books', 'Fewer catch-up weekends'],
  },
  {
    code: 'IND / 03',
    name: 'Architecture firms',
    stack: ['Drawing sets', 'RFIs', 'Submittals', 'Specs'],
    outcomes: ['Faster RFI and submittal turnaround', 'Nothing lost between consultants'],
  },
];

function Chip({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center border border-border bg-muted/40 px-2 py-1 text-[11px] font-medium uppercase tracking-wider text-foreground/70">
      {children}
    </span>
  );
}

export function Industries() {
  return (
    <section id="industries" className="scroll-mt-20 px-6 py-32 md:px-12 bg-muted/30 border-y border-border">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-20 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow>Industries</Eyebrow>
            <h2 className="text-4xl md:text-6xl font-serif tracking-tighter leading-[0.95]">Built for your stack</h2>
          </div>
          <p className="lg:col-span-5 text-lg text-muted-foreground leading-relaxed">
            We start inside the tools and vocabulary a trade already runs on. No new platform to learn, no migration project.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-border">
          {industries.map((ind, i) => (
            <Reveal key={ind.name} delay={i * 0.08} className="border-r border-b border-border bg-card p-8 md:p-10 flex flex-col">
              <article data-testid={`card-industry-${i}`} className="flex flex-col h-full">
                <div className="text-xs tracking-widest uppercase text-muted-foreground mb-6">{ind.code}</div>
                <h3 className="text-3xl md:text-4xl font-serif tracking-tight mb-8">{ind.name}</h3>
                <div className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-3">Works with</div>
                <div className="flex flex-wrap gap-2 mb-10">
                  {ind.stack.map((s) => <Chip key={s}>{s}</Chip>)}
                </div>
                <div className="mt-auto border-t border-border pt-6">
                  <div className="text-xs font-medium tracking-widest uppercase text-primary mb-4">Outcomes</div>
                  <ul className="space-y-2">
                    {ind.outcomes.map((o) => (
                      <li key={o} className="flex items-start gap-3 text-lg">
                        <span className="mt-[0.65rem] h-1.5 w-1.5 shrink-0 bg-primary" />
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}

          <Reveal delay={0.24} className="border-r border-b border-border bg-foreground text-background p-8 md:p-10 flex flex-col">
            <div className="text-xs tracking-widest uppercase text-background/60 mb-6">IND / 0X</div>
            <h3 className="text-3xl md:text-4xl font-serif tracking-tight mb-6">Your industry next</h3>
            <p className="text-lg text-background/70 leading-relaxed mb-8 max-w-md">
              Specialized software. Repeatable workflows. A process everyone knows by heart and nobody has time for. That is where we fit.
            </p>
            <div className="flex flex-wrap gap-2 mb-10">
              {['Your software', 'Your terminology', 'Your workflow'].map((s) => (
                <span key={s} className="border border-background/20 px-2 py-1 text-[11px] font-medium uppercase tracking-wider text-background/70">{s}</span>
              ))}
            </div>
            <a
              href="#contact"
              className="group mt-auto inline-flex items-center justify-between border border-background/30 px-6 py-4 hover:bg-primary hover:border-primary transition-colors outline-none"
              data-testid="link-industry-next"
            >
              <span className="font-medium tracking-wide uppercase text-sm">Tell us about yours</span>
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
