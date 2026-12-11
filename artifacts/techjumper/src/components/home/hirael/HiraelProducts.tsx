import {
  ArrowRight,
  BarChart3,
  Bot,
  CalendarCheck,
  Check,
  Headphones,
  Inbox,
  MessageCircle,
  Receipt,
  UserPlus,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { Link } from 'wouter';

import { cn } from '@/lib/utils';

import {
  CinematicBackground,
  FeatureCard,
  NoiseOverlay,
  Reveal,
  WordsPullUpMultiStyle,
  type StyledSegment,
} from './primitives';

const BOOKING_HREF = `${import.meta.env.BASE_URL}leads#get-started`;

const OUTCOMES_HEADING: StyledSegment[] = [
  { text: 'Practical help for', className: 'font-normal' },
  { text: 'the work that slows you down.', className: 'hirael-serif italic text-primary' },
];

interface Agent {
  name: string;
  body: string;
  Icon: LucideIcon;
}

const AGENTS: Agent[] = [
  { name: 'Intake', body: 'Takes in the new lead', Icon: Inbox },
  { name: 'Follow up', body: 'Works the lead or the open estimate', Icon: MessageCircle },
  { name: 'Booked', body: 'Puts the appointment on your calendar', Icon: CalendarCheck },
];

interface Outcome {
  number: string;
  title: string;
  body: string;
  example: string;
  Icon: LucideIcon;
}

const OUTCOMES: Outcome[] = [
  {
    number: '01',
    title: 'Instant Lead Response and Booking',
    body: 'Reply to web inquiries, emails, and missed calls in minutes, qualifying prospects and booking directly onto your calendar.',
    example: 'More booked calls, zero leads slipping through the cracks',
    Icon: Zap,
  },
  {
    number: '02',
    title: 'Back-Office and Admin Autopilot',
    body: 'Stop copying data between PDFs, emails, spreadsheets, and your internal systems. We connect the dots so information flows automatically.',
    example: 'Hours returned to your team every single week',
    Icon: Bot,
  },
  {
    number: '03',
    title: 'Client Onboarding and Follow-Ups',
    body: 'Send welcome packets, collect missing documents, trigger reminders, and keep every new client moving forward without manual chasing.',
    example: 'Smooth first impressions with half the effort',
    Icon: UserPlus,
  },
  {
    number: '04',
    title: 'Invoicing, Billing and Close',
    body: 'Match payments, flag discrepancies, send polite overdue reminders, and prepare clean books for faster month-end close.',
    example: 'Faster cash collection and cleaner books',
    Icon: Receipt,
  },
  {
    number: '05',
    title: 'Customer Support and Smart Triage',
    body: 'Route incoming tickets to the right person, surface accurate answers from your own policies, and keep response times consistently fast.',
    example: 'Happier customers without drowning your inbox',
    Icon: Headphones,
  },
  {
    number: '06',
    title: 'Daily Briefings and Live Reporting',
    body: 'Pull numbers from sales, operations, and finance into one clear morning summary, no more Friday afternoons spent wrangling spreadsheets.',
    example: 'Clear visibility across your business at a glance',
    Icon: BarChart3,
  },
];

const INDUSTRIES = [
  'Professional services',
  'Home and field services',
  'Healthcare',
  'Retail and e-commerce',
  'Real estate',
  'Manufacturing',
  'Finance and accounting',
  'Nonprofits',
];

export function HiraelProducts() {
  return (
    <section id="products" className="scroll-mt-24 bg-background px-4 py-20 sm:px-6 sm:py-28 md:py-32">
      <div className="mx-auto flex max-w-[1480px] flex-col gap-20 md:gap-28">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem]">
            <CinematicBackground variant="card" />
            <NoiseOverlay className="opacity-[0.45] mix-blend-overlay" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent"
            />

            <div className="relative grid gap-10 p-6 sm:p-10 lg:grid-cols-2 lg:items-center lg:gap-16 lg:p-14">
              <div className="flex flex-col gap-4">
                <span className="text-[10px] font-medium tracking-[0.24em] text-primary uppercase sm:text-xs">
                  Products
                </span>
                <p className="text-4xl font-medium tracking-[-0.03em] text-foreground sm:text-5xl md:text-6xl">Leads</p>
                <h2 className="max-w-xl text-xl leading-[1.1] tracking-[-0.02em] text-foreground sm:text-2xl md:text-3xl">
                  Every lead gets sorted, worked, and covered.
                </h2>
                <p className="max-w-md text-sm leading-relaxed text-[#9ca3af] sm:text-base">
                  Calls, forms, and old estimates all come into one agent system. Nothing sits untouched.
                </p>
                <p className="text-xs text-[#9ca3af] sm:text-sm">Top of Funnel Agents to win more customers.</p>

                <Link
                  href="/leads"
                  className="group mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-primary py-1.5 ps-5 pe-1.5 text-sm font-medium text-primary-foreground transition-all duration-300 hover:gap-3 sm:text-base"
                >
                  Explore Leads
                  <span className="flex size-9 items-center justify-center rounded-full bg-background transition-transform duration-300 group-hover:scale-110 sm:size-10">
                    <ArrowRight className="size-4 text-primary" aria-hidden="true" />
                  </span>
                </Link>
              </div>

              <div className="flex flex-col gap-4">
                <p className="text-[10px] font-medium tracking-[0.24em] text-[#9ca3af] uppercase">
                  Three agents work every lead
                </p>

                <div className="relative flex flex-col gap-3">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-6 bottom-6 left-[5px] w-px bg-border"
                  />
                  {AGENTS.map((agent, index) => (
                    <div key={agent.name} className="relative flex items-start gap-3">
                      <span className="mt-5 flex size-3 shrink-0 justify-center">
                        <span
                          className="hirael-status-dot size-2.5 rounded-full bg-primary"
                          style={{ animationDelay: `${index * 1.6}s` }}
                        />
                      </span>
                      <div className="flex flex-1 items-center gap-3 rounded-xl border border-border bg-background/70 p-4">
                        <agent.Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
                        <div className="flex flex-col gap-0.5">
                          <p className="text-sm font-medium text-foreground">{agent.name}</p>
                          <p className="text-xs text-[#9ca3af]">{agent.body}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="flex flex-col gap-10 md:gap-12">
          <div className="flex max-w-2xl flex-col gap-5">
            <span className="text-[10px] font-medium tracking-[0.24em] text-primary uppercase sm:text-xs">
              Outcomes
            </span>
            <h2 className="text-3xl leading-[0.98] tracking-[-0.02em] text-foreground sm:text-4xl sm:leading-[0.95] md:text-5xl">
              <WordsPullUpMultiStyle segments={OUTCOMES_HEADING} className="justify-start" />
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-[#9ca3af] sm:text-base">
              Any industry, any department, any workflow. If your team does it more than once a week, there&apos;s a
              good chance we can make it faster, cleaner, and easier.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {OUTCOMES.map((outcome, index) => (
              <FeatureCard
                key={outcome.number}
                index={index}
                className={cn('h-full bg-card', index === 0 && 'lg:col-span-2')}
              >
                <div className="flex h-full flex-col p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <outcome.Icon className="size-5 text-primary" aria-hidden="true" />
                    </span>
                    <span className="text-[10px] tabular-nums text-[#9ca3af]">{outcome.number}</span>
                  </div>

                  <h3 className="mt-5 text-lg font-medium text-foreground">{outcome.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9ca3af]">{outcome.body}</p>

                  <div className="mt-auto pt-6">
                    <p className="flex items-start gap-2 border-t border-border pt-4 text-xs leading-relaxed text-primary">
                      <Check className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                      <span>{outcome.example}</span>
                    </p>
                  </div>
                </div>
              </FeatureCard>
            ))}
          </div>

          <Reveal className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              <span className="text-[10px] font-medium tracking-[0.24em] text-[#9ca3af] uppercase">
                Built for teams in
              </span>
              <ul className="flex flex-wrap gap-2">
                {INDUSTRIES.map((industry) => (
                  <li
                    key={industry}
                    className="rounded-full border border-border bg-card px-3 py-1.5 text-xs text-[#9ca3af]"
                  >
                    {industry}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div className="flex max-w-xl flex-col gap-2">
                <h3 className="text-xl font-medium text-foreground">Don&apos;t see your workflow?</h3>
                <p className="text-sm leading-relaxed text-[#9ca3af]">
                  That&apos;s usually where the best ideas start. Tell us what&apos;s eating your week and we&apos;ll
                  tell you honestly whether it&apos;s worth fixing.
                </p>
              </div>
              <a
                href={BOOKING_HREF}
                className="inline-flex w-fit shrink-0 items-center justify-center rounded-full border border-border px-5 py-2.5 text-sm text-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                Book a discovery call
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
