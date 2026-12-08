import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  FileSpreadsheet,
  Inbox,
  LineChart,
  Receipt,
  Repeat,
  Sparkles,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/ui/reveal';

interface ServiceItem {
  id: string;
  outcomeId: string;
  title: string;
  description: string;
  example: string;
  icon: typeof CalendarCheck;
}

const services: ServiceItem[] = [
  {
    id: 'lead-response',
    outcomeId: 'capture-revenue',
    title: 'Instant Lead Response & Booking',
    description:
      'Reply to web inquiries, emails, and missed calls in minutes—qualifying prospects and booking directly onto your calendar.',
    example: 'More booked calls, zero leads slipping through the cracks',
    icon: CalendarCheck,
  },
  {
    id: 'back-office',
    outcomeId: 'save-hours',
    title: 'Back-Office & Admin Autopilot',
    description:
      'Stop copying data between PDFs, emails, spreadsheets, and your internal systems. We connect the dots so information flows automatically.',
    example: 'Hours returned to your team every single week',
    icon: FileSpreadsheet,
  },
  {
    id: 'onboarding',
    outcomeId: 'save-hours',
    title: 'Client Onboarding & Follow-Ups',
    description:
      'Send welcome packets, collect missing documents, trigger reminders, and keep every new client moving forward without manual chasing.',
    example: 'Smooth first impressions with half the effort',
    icon: Repeat,
  },
  {
    id: 'billing-ops',
    outcomeId: 'ops-reporting',
    title: 'Invoicing, Billing & Close',
    description:
      'Match payments, flag discrepancies, send polite overdue reminders, and prepare clean books for faster month-end close.',
    example: 'Faster cash collection and cleaner books',
    icon: Receipt,
  },
  {
    id: 'support-triage',
    outcomeId: 'customer-support',
    title: 'Customer Support & Smart Triage',
    description:
      'Route incoming tickets to the right person, surface accurate answers from your own policies, and keep response times consistently fast.',
    example: 'Happier customers without drowning your inbox',
    icon: Inbox,
  },
  {
    id: 'reporting',
    outcomeId: 'ops-reporting',
    title: 'Daily Briefings & Live Reporting',
    description:
      'Pull numbers from sales, operations, and finance into one clear morning summary—no more Friday afternoons spent wrangling spreadsheets.',
    example: 'Clear visibility across your business at a glance',
    icon: LineChart,
  },
];

const industries = [
  'Professional services',
  'Home & field services',
  'Healthcare',
  'Retail & e-commerce',
  'Real estate',
  'Manufacturing',
  'Finance & accounting',
  'Nonprofits',
];

interface WhatWeCanDoProps {
  onSelectOutcome: (outcomeId: string) => void;
}

export function WhatWeCanDo({ onSelectOutcome }: WhatWeCanDoProps) {
  return (
    <section
      id="what-we-do"
      aria-labelledby="services-heading"
      className="scroll-mt-20 border-y border-border bg-muted/40 px-5 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Badge
            variant="outline"
            className="rounded-full bg-card px-3.5 py-1 text-xs font-medium text-primary"
          >
            What we can do
          </Badge>
          <h2
            id="services-heading"
            className="mt-4 text-balance font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl"
          >
            Practical help for the work that slows you down.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Any industry, any department, any workflow. If your team does it more than once a week,
            there&apos;s a good chance we can make it faster, cleaner, and easier.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
          <span className="text-xs font-medium text-muted-foreground">Built for teams in</span>
          <ul aria-label="Industries we serve" className="flex flex-wrap justify-center gap-2">
            {industries.map((industry) => (
              <li
                key={industry}
                className="rounded-full border border-border bg-card px-2.5 py-1 text-xs text-foreground"
              >
                {industry}
              </li>
            ))}
            <li className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
              and yours
            </li>
          </ul>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.id} delay={(index % 3) * 0.06} className="h-full">
                <div
                  data-testid={`card-service-${service.id}`}
                  className="metal-card group flex h-full flex-col justify-between rounded-2xl border border-border p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_10px_30px_hsl(var(--primary)/0.18)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
                        <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectOutcome(service.outcomeId)}
                        aria-label={`Work on this: ${service.title}`}
                        data-testid={`button-pick-service-${service.id}`}
                        className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/30 hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
                      >
                        <span>Work on this</span>
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <h3 className="mt-5 font-serif text-lg font-semibold tracking-tight text-foreground">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-border/70 pt-3.5">
                    <p className="text-xs font-medium text-primary">{service.example}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1} className="mt-10">
          <div className="metal-card flex flex-col items-start justify-between gap-5 rounded-3xl border border-primary/25 p-6 sm:flex-row sm:items-center sm:p-7">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                <Sparkles className="size-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-serif text-lg font-semibold text-foreground">
                  Don&apos;t see your workflow?
                </h3>
                <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted-foreground">
                  That&apos;s usually where the best ideas start. Tell us what&apos;s eating your
                  week and we&apos;ll tell you honestly whether it&apos;s worth fixing.
                </p>
              </div>
            </div>
            <Button
              type="button"
              onClick={() => onSelectOutcome('custom-goal')}
              className="w-full shrink-0 rounded-full sm:w-auto"
            >
              Tell us about it
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
