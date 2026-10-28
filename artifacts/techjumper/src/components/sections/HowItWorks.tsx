import { Reveal, Eyebrow } from './Reveal';

const steps = [
  {
    n: '01',
    title: 'Diagnose',
    body: 'We find the one workflow costing you the most, in time, in turnaround, or in revenue that slips away.',
  },
  {
    n: '02',
    title: 'Build',
    body: 'Configured to your exact systems and terminology. Nothing ripped out, nothing replaced. It fits the way you already work.',
  },
  {
    n: '03',
    title: 'Run',
    body: 'It operates quietly in the background, measured against the outcomes we agreed on before we started.',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 px-6 py-32 md:px-12 bg-background">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-20">
          <Eyebrow>How it works</Eyebrow>
          <h2 className="text-4xl md:text-6xl font-serif tracking-tighter leading-[0.95] max-w-3xl">
            Three steps.<br /><span className="text-muted-foreground">One problem at a time.</span>
          </h2>
        </Reveal>

        <ol className="flex flex-col border-t border-border">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.1}>
              <li className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 border-b border-border py-10 md:py-14" data-testid={`step-${s.n}`}>
                <div className="md:col-span-2 font-serif text-5xl md:text-7xl tracking-tighter text-muted-foreground/40 transition-colors group-hover:text-primary">
                  {s.n}
                </div>
                <h3 className="md:col-span-4 text-3xl md:text-4xl font-serif tracking-tight self-center">{s.title}</h3>
                <p className="md:col-span-6 text-lg text-muted-foreground leading-relaxed self-center">{s.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
