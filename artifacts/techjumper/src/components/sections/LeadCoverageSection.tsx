import { LeadBeamDiagram } from '@/components/sections/KlyvBeamSection';
import { WorkflowAgents } from '@/components/sections/WorkflowNodeSection';

export function LeadCoverageSection() {
  return (
    <section
      id="lead-coverage"
      aria-label="Every lead gets sorted, worked, and covered"
      className="relative scroll-mt-24 bg-background px-5 py-10 sm:px-6 sm:py-24"
    >
      <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 items-start gap-8 sm:gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-14">
        <div className="min-w-0 lg:sticky lg:top-24">
          <h2 className="text-balance font-serif text-[26px] font-semibold leading-tight tracking-tight text-foreground sm:text-wrap sm:text-3xl sm:leading-9">
            Every lead gets sorted, worked, and covered
          </h2>
          <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">
            Calls, forms, and old estimates all come into one agent system. Nothing sits untouched.
          </p>
          <LeadBeamDiagram />
        </div>

        <div className="min-w-0 border-t border-border pt-6 sm:pt-8 lg:border-t-0 lg:pt-0">
          <p className="text-base font-medium tracking-tight text-foreground sm:text-lg">
            Three agents work every lead
          </p>
          <div className="mt-4 sm:mt-6">
            <WorkflowAgents />
          </div>
        </div>
      </div>
    </section>
  );
}
