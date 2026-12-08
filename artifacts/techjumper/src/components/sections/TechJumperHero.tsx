import type { CSSProperties } from 'react';
import DimensionalWorkflowHero, {
  type BuildChapter,
  type ScrollExperienceContent,
} from '@/components/ui/dimensional-workflow-hero';

function OutcomePanel({ chapter }: { chapter: BuildChapter }) {
  return (
    <>
      <div className="panel-top">
        <strong>{chapter.name}</strong>
        <span className="panel-status">{chapter.status}</span>
      </div>
      <div className="build-scenes">
        <section className="build-scene data-scene">
          <div className="build-label">
            PLAN <span>Illustrative outcome plan</span>
          </div>
          <h3>Start from the result you need.</h3>
          <div className="db-toolbar">
            <b>outcome_plan</b>
            <span>3 stages · illustrative</span>
          </div>
          <table>
            <thead>
              <tr>
                <th>Stage</th>
                <th>What happens</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Plan</td>
                <td>Map the outcome to your tools</td>
                <td>
                  <b>approved</b>
                </td>
              </tr>
              <tr>
                <td>Build</td>
                <td>Assemble and test the AI workflow</td>
                <td>
                  <b>testing</b>
                </td>
              </tr>
              <tr>
                <td>Deliver</td>
                <td>Hand over a working result</td>
                <td>
                  <b>live</b>
                </td>
              </tr>
            </tbody>
          </table>
          <p className="build-note">
            Clear scope. Human review. No new software to learn.
          </p>
        </section>
        <section className="build-scene code-scene">
          <div className="build-label">
            AUTOMATION <span>Illustrative workflow config</span>
          </div>
          <div className="code-tab">
            outcome.ts <span>TypeScript</span>
          </div>
          <pre>
            <code>
              <span className="code-purple">{'const'}</span>
              {' '}
              <span className="code-mint">{'outcome'}</span>
              {' = {\n  goal: '}
              <span className="code-gold">{'"Reply to every new lead"'}</span>
              {',\n  trigger: '}
              <span className="code-gold">{'"new_form_submission"'}</span>
              {',\n  steps: ['}
              <span className="code-blue">{'"qualify"'}</span>
              {', '}
              <span className="code-blue">{'"draft_reply"'}</span>
              {', '}
              <span className="code-blue">{'"update_crm"'}</span>
              {'],\n  handoff: '}
              <span className="code-gold">{'"notify_team_if_unsure"'}</span>
              {',\n};'}
            </code>
          </pre>
        </section>
        <section className="build-scene frontend-scene">
          <div className="build-label">
            OUTCOME DELIVERED <span>Your working result</span>
          </div>
          <div className="site-mock">
            <div className="site-mock-nav">
              <i />
              <span />
              <span />
              <span />
            </div>
            <div className="site-mock-hero">
              <span />
              <span />
              <span />
              <b />
            </div>
            <div className="site-mock-cards">
              <span />
              <span />
              <span />
            </div>
          </div>
        </section>
      </div>
      <div className="panel-bottom">{chapter.footer}</div>
    </>
  );
}

const chapter1: ScrollExperienceContent['chapters'][number] = {
  kind: 'workflow',
  name: 'Pick the outcome',
  tag: 'STEP 1 · DEFINE THE RESULT',
  title: ['Start with the result.', 'Not the software.'],
  description:
    'Tell us what you want done, like fewer missed leads or faster replies. We turn it into a clear outcome before any work starts.',
  color: '#34d399',
  status: 'Outcome defined',
  panelLabel: 'Example flow',
  footerLabel: 'Designed with human control',
  steps: [
    { title: 'Share the goal', body: 'Tell us what is slowing your business down.' },
    { title: 'Define success', body: 'Agree on what done looks like, in plain language.' },
    { title: 'Approve the plan', body: 'You sign off on the outcome before we build.' },
  ],
  diagram: {
    nodes: [
      {
        icon: 'message-square',
        label: 'Your goal',
        caption: 'WHAT YOU NEED',
        x: 5,
        y: 34,
        step: 0,
        color: '#a9b4c2',
      },
      {
        icon: 'shield-check',
        label: 'Define success',
        caption: 'AGREED TOGETHER',
        x: 35,
        y: 34,
        step: 1,
        color: '#34d399',
      },
      {
        icon: 'check',
        label: 'Outcome plan',
        caption: 'CLEAR SCOPE',
        x: 74,
        y: 17,
        step: 2,
        color: '#e2e8f0',
      },
      {
        icon: 'user-round',
        label: 'Your sign-off',
        caption: 'YOU APPROVE',
        x: 74,
        y: 57,
        step: 2,
        color: '#6ee7b7',
      },
    ],
    edges: [
      { from: 0, to: 1 },
      { from: 1, to: 2 },
      { from: 1, to: 3 },
    ],
    note: 'ONE GOAL · ONE CLEAR OUTCOME',
    gradient: ['#a9b4c2', '#34d399', '#e2e8f0'],
  },
};

const chapter2: ScrollExperienceContent['chapters'][number] = {
  kind: 'workflow',
  name: 'We build and run it',
  tag: 'STEP 2 · AI DOES THE WORK',
  title: ['AI does the work.', 'Your team stays in control.'],
  description:
    'We set up AI agents connected to the tools you already use. They handle the repeatable steps and bring your team in when a decision matters.',
  color: '#10b981',
  status: 'Human handoff rules set',
  panelLabel: 'Example flow',
  footerLabel: 'Designed with human control',
  steps: [
    {
      title: 'Connect your tools',
      body: 'Email, forms, calendars, and CRM, wired together.',
    },
    {
      title: 'Run the work',
      body: 'AI agents handle the repeatable steps every day.',
    },
    {
      title: 'Hand off when needed',
      body: 'Your team is alerted for anything that needs a person.',
    },
  ],
  diagram: {
    nodes: [
      {
        icon: 'mail',
        label: 'New request',
        caption: 'EMAIL OR FORM',
        x: 5,
        y: 19,
        step: 0,
        color: '#a9b4c2',
      },
      {
        icon: 'bot',
        label: 'AI agent',
        caption: 'RUNS THE STEPS',
        x: 35,
        y: 19,
        step: 1,
        color: '#34d399',
      },
      {
        icon: 'database',
        label: 'Records updated',
        caption: 'YOUR TOOLS',
        x: 72,
        y: 19,
        step: 2,
        color: '#e2e8f0',
      },
      {
        icon: 'bell',
        label: 'Team alerted',
        caption: 'WHEN IT MATTERS',
        x: 35,
        y: 65,
        step: 2,
        color: '#6ee7b7',
      },
    ],
    edges: [
      { from: 0, to: 1 },
      { from: 1, to: 2 },
      { from: 1, to: 3, out: 'bottom', in: 'top' },
    ],
    note: 'ONE REQUEST · HANDLED END TO END',
    gradient: ['#a9b4c2', '#34d399', '#e2e8f0'],
  },
};

const chapter3Base: BuildChapter = {
  kind: 'build',
  name: 'You get the outcome',
  tag: 'STEP 3 · DELIVERED, NOT SOLD',
  title: ['The outcome, delivered.', 'No new software to manage.'],
  description:
    'You get the working result, not another subscription to learn or manage.',
  color: '#6ee7b7',
  status: 'From goal to result',
  footer: 'Delivered outcomes · No software subscriptions',
  steps: [
    { title: 'Plan', body: 'Map the outcome to the data and tools involved.' },
    { title: 'Build', body: 'Assemble and test the AI workflow behind it.' },
    { title: 'Deliver', body: 'Hand over a working result you can see and use.' },
  ],
};

const chapter3: BuildChapter = {
  ...chapter3Base,
  panel: <OutcomePanel chapter={chapter3Base} />,
};

const heroContent: ScrollExperienceContent = {
  ariaLabel: 'How TechJumper delivers outcomes',
  skip: { label: 'Skip animated walkthrough', target: '#get-started' },
  intro: {
    eyebrow: 'TECHJUMPER · DELIVERED OUTCOMES',
    title: {
      lines: [
        'Delivered Outcomes,',
        '50% cheaper than frontier AI',
        'and 100% cheaper than',
        'software subscriptions',
      ],
      emphasis: '50%',
    },
    description: [
      'Tell us the result your business needs.',
      'We build and run the AI work that delivers it.',
    ],
    cta: 'See how it works',
  },
  chapters: [chapter1, chapter2, chapter3],
  finale: {
    eyebrow: 'TECHJUMPER',
    title: {
      lines: ['Tell us the outcome.', 'We deliver it.'],
      emphasis: 'We deliver it.',
    },
    cta: { label: 'Book a discovery call', href: '#get-started' },
  },
  navLabel: 'How TechJumper works',
  footer: {
    disclaimer: 'ILLUSTRATIVE WORKFLOWS · NOT A LIVE DASHBOARD',
    scrollHint: 'SCROLL TO EXPLORE',
  },
};

const heroTheme: CSSProperties = {
  '--color-background': 'hsl(var(--background))',
  '--color-foreground': 'hsl(var(--foreground))',
  '--color-card': 'hsl(var(--card))',
  '--color-card-foreground': 'hsl(var(--card-foreground))',
  '--color-muted-foreground': 'hsl(var(--muted-foreground))',
  '--color-border': 'hsl(var(--border))',
  '--color-primary': 'hsl(var(--primary))',
  '--color-primary-foreground': 'hsl(var(--primary-foreground))',
  '--workflow-panel-background': 'hsl(210 12% 10%)',
  '--workflow-panel-foreground': 'hsl(210 16% 93%)',
  '--workflow-panel-muted': 'hsl(210 10% 66%)',
  '--workflow-canvas-background': 'hsl(210 14% 7.5%)',
  '--workflow-panel-border': 'rgba(255,255,255,0.12)',
  '--workflow-shadow-color': '#030507',
  '--workflow-signal-color': 'hsl(152 72% 52%)',
  '--workflow-code-purple': '#b8c2cf',
  '--workflow-code-blue': 'hsl(152 62% 58%)',
  '--workflow-code-gold': '#e2e8f0',
  '--font-hero-body': 'var(--app-font-sans)',
  '--font-hero-display': 'var(--app-font-serif)',
  '--font-hero-mono': 'var(--app-font-mono)',
} as CSSProperties;

const heroOverrides = `
.techjumper-hero.af-experience .intro{max-width:680px}
.techjumper-hero.af-experience .intro h1{font-size:clamp(38px,4vw,62px);letter-spacing:-2px;line-height:1.04;font-weight:700}
.techjumper-hero.af-experience .intro h1 em{background:linear-gradient(180deg,#f4f7fa 0%,hsl(152 72% 60%) 55%,hsl(152 70% 38%) 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.techjumper-hero.af-experience .flow-finale h2{font-weight:700}
`;

export function TechJumperHero() {
  return (
    <>
      <style>{heroOverrides}</style>
      <DimensionalWorkflowHero
        className="techjumper-hero dark"
        content={heroContent}
        motion={{ viewportsPerChapter: 1.35, scrub: 0.65 }}
        style={heroTheme}
      />
    </>
  );
}
