import {
  ArrowUpRight,
  CalendarCheck,
  FileSpreadsheet,
  Inbox,
  Receipt,
  Repeat,
  LineChart,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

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

interface WhatWeCanDoProps {
  onSelectOutcome: (outcomeId: string) => void;
}

export function WhatWeCanDo({ onSelectOutcome }: WhatWeCanDoProps) {
  return (
    <section
      aria-labelledby="services-heading"
      className="border-y border-border bg-muted/40 px-6 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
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
            Practical outcomes for every part of your business.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Any industry, any team size. If it happens more than once a week, we can almost
            certainly make it faster, cleaner, and easier for your team.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                data-testid={`card-service-${service.id}`}
                className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_10px_30px_hsl(var(--primary)/0.08)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectOutcome(service.outcomeId)}
                      data-testid={`button-pick-service-${service.id}`}
                      className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
