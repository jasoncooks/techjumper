import { cn } from '@/lib/utils';

import { WordsPullUpMultiStyle, type StyledSegment } from './primitives';

const HEADING_SEGMENTS: StyledSegment[] = [
  { text: 'Your tools.', className: 'font-normal' },
  { text: 'Working as one.', className: 'hirael-serif italic text-primary' },
];

const ROW_ONE = [
  'QuickBooks',
  'HubSpot',
  'Salesforce',
  'Google Workspace',
  'Microsoft 365',
  'Slack',
  'Excel and Sheets',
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

const ROW_TWO = [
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

const MASK_IMAGE = 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)';

interface ToolMarqueeProps {
  label: string;
  tools: string[];
  reverse?: boolean;
}

function ToolMarquee({ label, tools, reverse }: ToolMarqueeProps) {
  return (
    <div className="flex flex-col gap-3">
      <span className="text-[10px] font-medium tracking-[0.24em] text-[#9ca3af] uppercase">{label}</span>

      <div
        className="hirael-marquee relative overflow-hidden"
        style={{ maskImage: MASK_IMAGE, WebkitMaskImage: MASK_IMAGE }}
      >
        <div className={cn('hirael-marquee-track flex w-max', reverse && 'hirael-marquee-track-reverse')}>
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 gap-3 pr-3" aria-hidden={copy === 1 ? true : undefined}>
              {tools.map((tool) => (
                <span
                  key={`${copy}-${tool}`}
                  className="rounded-full border border-border bg-card px-4 py-2 text-xs whitespace-nowrap text-foreground sm:text-sm"
                >
                  {tool}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function HiraelTools() {
  return (
    <section id="tools" className="scroll-mt-24 bg-background px-4 py-20 sm:px-6 sm:py-28 md:py-32">
      <div className="mx-auto flex max-w-[1480px] flex-col gap-12">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-5 text-center">
          <span className="text-[10px] font-medium tracking-[0.24em] text-primary uppercase sm:text-xs">
            Built to fit your tools
          </span>
          <h2 className="text-3xl leading-[0.98] tracking-[-0.02em] text-foreground sm:text-4xl sm:leading-[0.95] md:text-5xl">
            <WordsPullUpMultiStyle segments={HEADING_SEGMENTS} />
          </h2>
          <p className="text-sm leading-relaxed text-[#9ca3af] sm:text-base">
            You don&apos;t have to switch software or retrain your team. We bring the right behind-the-scenes toolkit
            and plug it directly into what you already run on.
          </p>
        </div>

        <div className="flex flex-col gap-8">
          <ToolMarquee label="What you already use" tools={ROW_ONE} />
          <ToolMarquee label="Behind the scenes" tools={ROW_TWO} reverse />
        </div>

        <p className="text-center text-sm text-[#9ca3af]">
          We manage the setup, maintenance, and reliability. You just see the outcome.
        </p>
      </div>
    </section>
  );
}
