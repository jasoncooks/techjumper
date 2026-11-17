// 21st.dev: "Feature Card" by lavikatiyar
import { Flag, GraduationCap } from 'lucide-react';
import { FeatureCard } from '@/components/ui/feature-card';

export function Portfolio() {
  return (
    <section id="ventures" className="scroll-mt-14 px-6 py-24 md:px-12">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-primary">Ventures</span>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">Businesses we run ourselves.</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Each one solves a specific problem for a specific industry, in the language that industry already speaks.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <FeatureCard
            icon={<Flag className="h-6 w-6 text-primary" />}
            tag="Golf events"
            title="Starter"
            description="Golf outings and charity tournaments for courses and event organizers, from outing requests and registrations to foursomes, sponsorships and payments."
          />
          <FeatureCard
            icon={<GraduationCap className="h-6 w-6 text-primary" />}
            tag="Education"
            title="Total Golf School"
            description="Helping beginner golfers build confidence on the course through structured lessons, clear progress and a supportive community."
          />
        </div>
      </div>
    </section>
  );
}
