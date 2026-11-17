// 21st.dev: "Grid Feature Cards" by efferd
import { Flag, Calculator, Ruler } from 'lucide-react';
import { FeatureCard } from '@/components/ui/grid-feature-cards';

const features = [
  {
    title: 'Golf operations',
    icon: Flag,
    description:
      'Golf Genius, tee sheets, tournament schedules, member billing and payment processors, wired together so events, billing and payments move in step.',
  },
  {
    title: 'Accounting firms',
    icon: Calculator,
    description:
      'QuickBooks, month-end close and reconciliations, structured so the close is faster, cleaner and easier to review.',
  },
  {
    title: 'Architecture firms',
    icon: Ruler,
    description:
      'RFIs, submittals and project paperwork, tracked, routed and kept consistent across every job.',
  },
];

export function Industries() {
  return (
    <section id="industries" className="scroll-mt-14 px-6 py-24 md:px-12 bg-muted/30 border-y border-border">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 max-w-2xl">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-primary">Industries</span>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">Narrow on purpose.</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            In each niche we learn the software, the calendar and the quirks, then build to fit. Depth beats breadth.
          </p>
        </div>
        <div className="grid grid-cols-1 divide-y divide-border border border-border bg-card md:grid-cols-3 md:divide-x md:divide-y-0">
          {features.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} className="p-8" />
          ))}
        </div>
      </div>
    </section>
  );
}
