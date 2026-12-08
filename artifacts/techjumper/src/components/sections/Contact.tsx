// Inspired by 21st.dev "CTA Section" (cta-section-1) adapted to TechJumper green tokens
import { ProposalRequestForm } from '@/components/sections/ProposalRequestForm';

export function Contact() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="bg-primary px-6 py-20 text-primary-foreground sm:py-24"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <span className="text-xs font-medium uppercase tracking-[0.18em] text-primary-foreground/80">
          Start with your URL
        </span>
        <h2
          id="cta-heading"
          className="mt-3 text-balance font-serif text-3xl font-semibold tracking-tight text-primary-foreground sm:text-5xl"
        >
          See your highest-ROI moves in 15 minutes.
        </h2>
        <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
          Enter your company website and work email. We will scan your digital footprint and send
          back prioritized proposals written in your business&apos;s own language.
        </p>

        <div className="mt-9 flex w-full justify-center">
          <ProposalRequestForm variant="inverted" idPrefix="footer" />
        </div>

        <p className="mt-6 text-xs text-primary-foreground/75">
          Prefer email?{' '}
          <a
            href="mailto:partners@techjumper.com?subject=ROI%20Proposals%20Request"
            data-testid="link-contact-email"
            className="font-medium text-primary-foreground underline underline-offset-4 hover:text-primary-foreground/80"
          >
            partners@techjumper.com
          </a>{' '}
          · Boston, MA · Fully Remote
        </p>
      </div>
    </section>
  );
}
