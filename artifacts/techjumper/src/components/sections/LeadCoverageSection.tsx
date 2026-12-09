import { LeadBeamDiagram } from '@/components/sections/KlyvBeamSection';
import { WorkflowAgents } from '@/components/sections/WorkflowNodeSection';

export function LeadCoverageSection() {
  return (
    <section
      id="lead-coverage"
      aria-label="Every lead gets sorted, worked, and covered"
      className="relative scroll-mt-24 bg-background px-5 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto flex w-full max-w-[1320px] flex-col">
        <LeadBeamDiagram />

        <div className="mt-14 border-t border-border pt-10">
          <p className="text-lg font-medium tracking-tight text-foreground">
            Three agents work every lead
          </p>
          <div className="mt-6">
            <WorkflowAgents />
          </div>
        </div>
      </div>
    </section>
  );
}
