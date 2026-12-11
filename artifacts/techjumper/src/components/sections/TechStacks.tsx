import { ArrowRight, Blocks, Link2, Plug } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/ui/reveal';

const ourStackTools = [
  'n8n',
  'Make',
  'Zapier',
  'Retool',
  'Airtable',
  'Supabase',
  'PostgreSQL',
  'Twilio',
  'Resend',
  'Stripe',
  'OpenAI',
  'Anthropic',
  'Google Cloud',
  'AWS',
  'Cloudflare',
  'Notion',
  'Slack',
  'Metabase',
];

const theirStackTools = [
  'QuickBooks',
  'HubSpot',
  'Salesforce',
  'Google Workspace',
  'Microsoft 365',
  'Slack',
  'Excel & Sheets',
  'Shopify',
  'Zendesk',
  'Intercom',
  'Notion',
  'Calendly',
  'DocuSign',
  'Xero',
  'Asana',
  'Jira',
  'ServiceTitan',
  'Mailchimp',
];

export function TechStacks() {
  return (
    <section
      id="tech-stack"
      aria-labelledby="stacks-heading"
      className="scroll-mt-20 bg-background px-5 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Badge
            variant="outline"
            className="rounded-full bg-card px-3.5 py-1 text-xs font-medium text-primary-text"
          >
            Built to fit your tools
          </Badge>
          <h2
            id="stacks-heading"
            className="mt-4 text-balance font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl"
          >
            Our 700+ tools. Your 150+ tools. Working as one.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            You don&apos;t have to switch software or retrain your team. We bring the right
            behind-the-scenes toolkit and plug it directly into what you already run on.
          </p>
        </Reveal>

        <div className="relative mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 z-10 hidden size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-border bg-background text-primary-text shadow-sm lg:grid"
          >
            <Link2 className="size-4" />
          </div>

          {/* Card 1: Our Tech Stack (700+ tools) */}
          <Reveal className="h-full">
            <div
              data-testid="card-our-stack"
              className="metal-card flex h-full flex-col justify-between rounded-3xl border border-primary/25 p-6 sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid size-11 place-items-center rounded-2xl bg-primary text-primary-foreground">
                      <Blocks className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        Behind the scenes
                      </p>
                      <h3 className="font-serif text-xl font-semibold text-foreground">
                        Our tech stack
                      </h3>
                    </div>
                  </div>
                  <span
                    data-testid="text-our-stack-count"
                    className="rounded-full bg-primary/10 px-3.5 py-1.5 font-serif text-sm font-bold text-primary-text"
                  >
                    700+ tools
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  We maintain a vetted library of 700+ modern automation, data, messaging, and AI
                  tools—so we always pick the simplest, most reliable building blocks for your
                  exact goal.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {ourStackTools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-xl border border-border bg-muted/50 px-3 py-1.5 text-xs font-medium text-foreground"
                    >
                      {tool}
                    </span>
                  ))}
                  <span className="rounded-xl border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary-text">
                    700+ in total
                  </span>
                </div>
              </div>

              <p className="mt-6 border-t border-border/70 pt-4 text-xs text-muted-foreground">
                We manage the setup, maintenance, and reliability—you just see the outcome.
              </p>
            </div>
          </Reveal>

          {/* Card 2: Their Tech Stack (150+ tools) */}
          <Reveal delay={0.08} className="h-full">
            <div
              data-testid="card-their-stack"
              className="metal-card flex h-full flex-col justify-between rounded-3xl border border-border p-6 sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid size-11 place-items-center rounded-2xl bg-secondary text-foreground">
                      <Plug className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        What you already use
                      </p>
                      <h3 className="font-serif text-xl font-semibold text-foreground">
                        Your tech stack
                      </h3>
                    </div>
                  </div>
                  <span
                    data-testid="text-their-stack-count"
                    className="rounded-full bg-secondary px-3.5 py-1.5 font-serif text-sm font-bold text-foreground"
                  >
                    150+ tools
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  We plug straight into the 150+ everyday platforms your team already knows—CRMs,
                  accounting, email, calendars, support desks, and industry-specific tools.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {theirStackTools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground"
                    >
                      {tool}
                    </span>
                  ))}
                  <span className="rounded-xl border border-border bg-secondary px-3 py-1.5 text-xs font-semibold text-foreground">
                    150+ in total
                  </span>
                </div>
              </div>

              <p className="mt-6 border-t border-border/70 pt-4 text-xs text-muted-foreground">
                Using something older, stranger, or homegrown? If it has an export, an inbox, or an
                API, we can usually meet it where it is.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-8">
          <div className="metal-card flex flex-col items-start justify-between gap-5 rounded-3xl border border-border p-6 sm:flex-row sm:items-center sm:p-7">
            <div>
              <h3 className="font-serif text-lg font-semibold text-foreground">
                Wondering if your tools will play nicely?
              </h3>
              <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted-foreground">
                Tell us what you run on. We&apos;ll take a look and give you a straight answer—no
                rip-and-replace required.
              </p>
            </div>
            <Button asChild variant="outline" className="w-full shrink-0 rounded-full bg-card sm:w-auto">
              <a href="#contact">
                Ask about your tools
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
