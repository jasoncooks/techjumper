// 21st.dev: "Minimalist Spotlight Hero with Kinetic Typography" by themeocean
import { Component as SpotlightHero } from '@/components/ui/minimalist-spotlight-hero-with-kinetic-typography';

export function Hero() {
  return (
    <div id="top">
      <SpotlightHero
        className="min-h-[88vh]"
        eyebrow="Custom-built for the way you operate"
        headline="Built around how your business actually runs."
        subheadline="TechJumper designs and builds bespoke systems that plug into the tools you already use, so the work gets done your way, with results you can measure."
        primaryCtaLabel="Bring us one problem"
        secondaryCtaLabel="See what we build"
        onPrimaryClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
        onSecondaryClick={() => document.getElementById('build')?.scrollIntoView({ behavior: 'smooth' })}
      />
    </div>
  );
}
