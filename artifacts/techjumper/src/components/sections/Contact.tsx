import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Mail } from 'lucide-react';

function isValidEmail(raw: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw.trim());
}

export function Contact() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setError('Please enter a valid work email.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <section
      aria-labelledby="final-cta-heading"
      className="bg-primary px-6 py-20 text-primary-foreground sm:py-24"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <span className="text-xs font-medium uppercase tracking-[0.18em] text-primary-foreground/80">
          Ready when you are
        </span>
        <h2
          id="final-cta-heading"
          className="mt-3 text-balance font-serif text-3xl font-semibold tracking-tight text-primary-foreground sm:text-5xl"
        >
          Let&apos;s take one big headache off your plate.
        </h2>
        <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
          Book a free 20-minute discovery call. Tell us what you want improved, and we&apos;ll show
          you what&apos;s possible—backed by our 100% money-back guarantee.
        </p>

        {submitted ? (
          <div
            data-testid="status-footer-submitted"
            className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-primary-foreground/25 bg-primary-foreground/10 px-6 py-4 text-sm text-primary-foreground"
          >
            <CheckCircle2 className="size-5 shrink-0" aria-hidden="true" />
            <span>
              Got it! We&apos;ll email <strong className="font-semibold">{email.trim()}</strong>{' '}
              with times for your free discovery call.
            </span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            data-testid="form-footer-cta"
            className="mt-8 w-full max-w-lg"
          >
            <div className="flex flex-col gap-2.5 rounded-2xl border border-primary-foreground/20 bg-primary-foreground/10 p-2 backdrop-blur-sm sm:flex-row">
              <div className="relative flex-1">
                <Mail
                  className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-primary-foreground/70"
                  aria-hidden="true"
                />
                <label htmlFor="footer-email" className="sr-only">
                  Work email
                </label>
                <input
                  id="footer-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  data-testid="input-footer-email"
                  className="h-11 w-full rounded-xl bg-primary-foreground/10 pl-10 pr-3 text-sm text-primary-foreground placeholder:text-primary-foreground/65 outline-none transition-colors focus:bg-primary-foreground/15"
                />
              </div>
              <button
                type="submit"
                data-testid="button-footer-submit"
                className="group inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-primary-foreground px-6 text-sm font-medium text-primary transition-colors hover:bg-primary-foreground/90"
              >
                <span>Book Discovery Call</span>
                <ArrowRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
            {error && (
              <p
                role="alert"
                data-testid="text-footer-error"
                className="mt-2.5 text-xs font-medium text-primary-foreground"
              >
                {error}
              </p>
            )}
          </form>
        )}

        <p className="mt-6 text-xs text-primary-foreground/75">
          Or email us directly at{' '}
          <a
            href="mailto:partners@techjumper.com?subject=Discovery%20Call"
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
