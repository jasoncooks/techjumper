// Inspired by 21st.dev spotlight stat cards & bento tiles
import { Clock, TrendingUp, MessageSquareText, ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const stats = [
  {
    id: 'roi',
    value: '3–8x',
    label: 'Typical projected ROI',
    detail:
      'Every proposal is ranked by expected financial return—focusing on captured revenue, faster turnaround, and hours back.',
    icon: TrendingUp,
  },
  {
    id: 'turnaround',
    value: '15 min',
    label: 'Proposal turnaround',
    detail:
      'Go from entering your company website to a prioritized, dollar-framed action brief before your next meeting.',
    icon: Clock,
  },
  {
    id: 'language',
    value: '100%',
    label: 'In your own language',
    detail:
      'Written around your workflows, your software, and your customers—no vague buzzwords or generic consulting decks.',
    icon: MessageSquareText,
  },
];

const exampleProposals = [
  {
    rank: '01',
    title: 'Capture inquiries dropping off on booking & quote flows',
    impact: '6.4x est. ROI',
    payback: '< 30 days',
    tag: 'Highest return',
    summary:
      'Tighten mobile intake, remove redundant form fields, and trigger instant confirmation so qualified leads stop slipping away.',
  },
  {
    rank: '02',
    title: 'Connect scheduling, invoicing, and follow-up handoffs',
    impact: '4.5x est. ROI',
    payback: '< 45 days',
    tag: 'Quick win',
    summary:
      'Eliminate manual re-keying between your website, calendar, and billing software so every confirmed job moves straight to invoice.',
  },
  {
    rank: '03',
    title: 'Streamline repeat customer re-booking and reminders',
    impact: '3.2x est. ROI',
    payback: '< 60 days',
    tag: 'Compounding',
    summary:
      'Surface one-click re-booking and timely reminders across email and SMS to lift repeat business without extra admin work.',
  },
];

export function RoiSection() {
  return (
    <section
      aria-labelledby="roi-heading"
      className="border-y border-border bg-muted/35 px-6 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <Badge
            variant="outline"
            className="rounded-full bg-card px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-primary"
          >
            Built around ROI
          </Badge>
          <h2
            id="roi-heading"
            className="mt-4 text-balance font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl"
          >
            Clear numbers before you spend a dollar.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            We do not hand you a list of vague ideas. You get concrete improvement proposals ranked
            by projected return and payback window.
          </p>
        </div>

        {/* 3 Prominent ROI Stat Cards */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.id}
                data-testid={`card-roi-stat-${stat.id}`}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_8px_28px_hsl(var(--primary)/0.09)] sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-xl border border-border bg-primary/10 text-primary">
                    <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <ArrowUpRight
                    className="size-4 text-muted-foreground/50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-6">
                  <p
                    data-testid={`text-stat-value-${stat.id}`}
                    className="font-serif text-4xl font-bold tracking-tight text-primary sm:text-5xl"
                  >
                    {stat.value}
                  </p>
                  <h3 className="mt-2 text-base font-semibold text-foreground">{stat.label}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {stat.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Illustrative ROI-Ranked Proposal Preview */}
        <div
          data-testid="card-example-proposals"
          className="mt-8 overflow-hidden rounded-2xl border border-border bg-card shadow-xs"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/40 px-6 py-4">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
                What your brief looks like
              </span>
            </div>
            <span className="font-mono text-xs text-muted-foreground">
              Illustrative format · Ranked by projected return
            </span>
          </div>

          <div className="divide-y divide-border">
            {exampleProposals.map((item) => (
              <div
                key={item.rank}
                data-testid={`row-example-proposal-${item.rank}`}
                className="flex flex-col gap-3 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
              >
                <div className="flex items-start gap-4">
                  <span className="mt-0.5 font-mono text-xs font-semibold text-muted-foreground">
                    {item.rank}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-semibold text-foreground sm:text-base">
                        {item.title}
                      </h3>
                      <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary">
                        {item.tag}
                      </span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-4 pl-8 sm:flex-col sm:items-end sm:gap-1 sm:pl-0">
                  <span className="font-serif text-lg font-bold text-primary">{item.impact}</span>
                  <span className="font-mono text-xs text-muted-foreground">
                    Payback {item.payback}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
