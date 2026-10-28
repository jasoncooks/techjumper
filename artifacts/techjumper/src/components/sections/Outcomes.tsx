import { Reveal, Eyebrow } from './Reveal';

const metrics = [
  { label: 'Hours back per week', desc: 'Time returned to owners and operators, tracked every week.' },
  { label: 'Days to close', desc: 'How long month-end takes, from first entry to final review.' },
  { label: 'Same-day response rate', desc: 'Share of outing requests answered the day they arrive.' },
  { label: 'Turnaround time', desc: 'Elapsed time on RFIs and submittals, from received to returned.' },
  { label: 'Revenue captured', desc: 'Bookings, balances and sponsorships that used to slip away.' },
  { label: 'Dropped balls', desc: 'Requests that fall through the cracks. The target is none.' },
];

export function Outcomes() {
  return (
    <section id="outcomes" className="scroll-mt-20 px-6 py-32 md:px-12 bg-muted/30 border-y border-border">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-20 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow>Outcomes we measure</Eyebrow>
            <h2 className="text-4xl md:text-6xl font-serif tracking-tighter leading-[0.95]">
              We agree on the number before we start, <span className="text-muted-foreground">and we report against it.</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-lg text-muted-foreground leading-relaxed">
            You pay for results you can see in your own systems. These are the measures we commit to.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-border">
          {metrics.map((m, i) => (
            <Reveal key={m.label} delay={(i % 3) * 0.08} className="group border-r border-b border-border bg-card p-8 md:p-10 transition-colors hover:bg-background">
              <div data-testid={`metric-${i}`}>
                <div className="flex items-center justify-between mb-10">
                  <span className="text-xs tracking-widest uppercase text-muted-foreground">Measure</span>
                  <span className="h-px w-10 bg-border transition-all group-hover:w-16 group-hover:bg-primary" />
                </div>
                <h3 className="text-2xl md:text-3xl font-serif tracking-tight mb-3">{m.label}</h3>
                <p className="text-muted-foreground leading-relaxed">{m.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
