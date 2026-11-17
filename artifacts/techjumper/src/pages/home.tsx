// Footer: 21st.dev "Footer with Suite" by scrollxui
import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/sections/Hero';
import { ToolsMarquee } from '@/components/sections/ToolsMarquee';
import { WhatWeBuild } from '@/components/sections/WhatWeBuild';
import { Industries } from '@/components/sections/Industries';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { UnderTheHood } from '@/components/sections/UnderTheHood';
import { Outcomes } from '@/components/sections/Outcomes';
import { Portfolio } from '@/components/sections/Portfolio';
import { Contact } from '@/components/sections/Contact';
import FooterWithSuite from '@/components/ui/footer-with-suite';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background selection:bg-primary/20 selection:text-primary">
      <Navbar />
      <main>
        <Hero />
        <ToolsMarquee />
        <WhatWeBuild />
        <Industries />
        <HowItWorks />
        <UnderTheHood />
        <Outcomes />
        <Portfolio />
        <Contact />
      </main>
      <FooterWithSuite
        brandName="TECHJUMPER"
        tagline="Custom-built solutions for specialized businesses."
        navLinks={[
          { text: 'What we build', url: '#build' },
          { text: 'Industries', url: '#industries' },
          { text: 'How it works', url: '#how-it-works' },
          { text: 'Under the hood', url: '#under-the-hood' },
          { text: 'Outcomes', url: '#outcomes' },
          { text: 'Ventures', url: '#ventures' },
        ]}
        socialLinks={[{ text: 'Boston, MA · Fully Remote', url: '#contact' }]}
        description="Custom-tailored solutions, built around how your business runs."
        ctaText="Bring us one problem"
        ctaUrl="#contact"
        email="partners@techjumper.com"
        copyright="© TechJumper Holding Co."
      />
    </div>
  );
}
