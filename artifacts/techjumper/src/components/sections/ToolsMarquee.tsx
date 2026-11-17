// 21st.dev: "Logo Marquee" by ddoemonn (text-only items, no third-party logos)
import { LogoMarquee } from '@/components/ui/logo-marquee';

const items = [
  'Golf Genius',
  'QuickBooks',
  'Payment processors',
  'Tee sheets',
  'Tournament schedules',
  'Month-end close',
  'RFIs & submittals',
  'Spreadsheets',
  'Email & calendars',
  'Member billing',
].map((label) => ({ id: label, label }));

export function ToolsMarquee() {
  return (
    <section className="px-6 pb-16 md:px-12">
      <div className="mx-auto max-w-5xl">
        <p className="mb-4 text-center text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Built to plug into the tools and workflows you already run on
        </p>
        <LogoMarquee items={items} label="Tools and workflows we plug into" speed={36} />
      </div>
    </section>
  );
}
