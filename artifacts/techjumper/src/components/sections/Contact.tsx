// 21st.dev: "CTA Section" by shadcndesign (cta-section-1), restyled to green via theme tokens
import { CtaSection1 } from '@/components/ui/cta-section-1';

const TO = 'partners@techjumper.com';

export function Contact() {
  return (
    <CtaSection1
      id="contact"
      tagline="Contact"
      heading="Bring us one problem."
      body="Own or operate a specialized business? Tell us about the one workflow eating your week and which software it lives in. We will tell you what we would build."
      ctaLabel={TO}
      ctaHref={`mailto:${TO}?subject=${encodeURIComponent('One problem')}`}
    >
      <p className="text-sm text-primary-foreground/80">Boston, MA &middot; Fully Remote</p>
    </CtaSection1>
  );
}
