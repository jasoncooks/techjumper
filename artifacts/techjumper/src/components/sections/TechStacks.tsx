import { Blocks, Plug } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const ourStackTools = [
  'Workflow Automation',
  'Document Extraction',
  'Smart Routing',
  'Voice & SMS Pipelines',
  'Custom Connectors',
  'Scheduled Triggers',
  'Data Enrichment',
  'Quality Guardrails',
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
      aria-labelledby="stacks-heading"
      className="bg-background px-6 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <Badge
            variant="outline"
            className="rounded-full bg-card px-3.5 py-1 text-xs font-medium text-primary"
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
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Card 1: Our Tech Stack (700+ tools) */}
          <div
            data-testid="card-our-stack"
            className="flex flex-col justify-between rounded-3xl border border-primary/25 bg-card p-6 shadow-xs sm:p-8"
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
                      Our Tech Stack
                    </h3>
                  </div>
                </div>
                <span
                  data-testid="text-our-stack-count"
                  className="rounded-full bg-primary/10 px-3.5 py-1.5 font-serif text-sm font-bold text-primary"
                >
                  700+ Tools
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                We maintain a vetted library of 700+ modern automation, document, messaging, and
                data tools—so we always pick the simplest, most reliable building blocks for your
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
                <span className="rounded-xl border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
                  + 700 more
                </span>
              </div>
            </div>

            <p className="mt-6 border-t border-border/70 pt-4 text-xs text-muted-foreground">
              We manage the setup, maintenance, and reliability—you just see the outcome.
            </p>
          </div>

          {/* Card 2: Their Tech Stack (150+ tools) */}
          <div
            data-testid="card-their-stack"
            className="flex flex-col justify-between rounded-3xl border border-border bg-card p-6 shadow-xs sm:p-8"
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
                      Your Tech Stack
                    </h3>
                  </div>
                </div>
                <span
                  data-testid="text-their-stack-count"
                  className="rounded-full bg-secondary px-3.5 py-1.5 font-serif text-sm font-bold text-foreground"
                >
                  150+ Tools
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
                  + 150 more
                </span>
              </div>
            </div>

            <p className="mt-6 border-t border-border/70 pt-4 text-xs text-muted-foreground">
              Using niche or custom industry software? If it has an export, inbox, or API, we can
              connect to it.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
