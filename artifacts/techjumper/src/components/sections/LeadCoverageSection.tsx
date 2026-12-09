import { LeadBeamDiagram } from '@/components/sections/KlyvBeamSection';
import { WorkflowAgents } from '@/components/sections/WorkflowNodeSection';

export function LeadCoverageSection() {
  return (
    <section
      id="lead-coverage"
      aria-label="Every lead gets sorted, worked, and covered"
      className="relative scroll-mt-24 bg-background px-5 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-14">
        <div className="min-w-0">
          <h2 className="font-serif text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Every lead gets sorted, worked, and covered
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Calls, forms, and old estimates all come into one agent system. Nothing sits untouched.
          </p>
          <LeadBeamDiagram />
          <div className="mt-6 rounded-xl border border-border bg-white p-5 sm:p-6">
            <p className="text-xs font-medium uppercase tracking-wide text-primary">The product</p>
            <h3 className="mt-2 font-serif text-lg font-semibold text-foreground">
              TechJumper covers the stretch between a lead and a booked appointment.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Our custom agent system takes in every call, form, and old estimate, follows up the
              same day, and puts the booked appointment on your calendar.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="border-t border-border pt-3">
                <p className="text-sm font-semibold text-foreground">Sorted.</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Every lead that comes in.
                </p>
              </div>
              <div className="border-t border-border pt-3">
                <p className="text-sm font-semibold text-foreground">Worked.</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Followed up without waiting on a desk.
                </p>
              </div>
              <div className="border-t border-border pt-3">
                <p className="text-sm font-semibold text-foreground">Covered.</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  100% of the leads on hand.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="min-w-0 border-t border-border pt-8 lg:border-t-0 lg:pt-0">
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
