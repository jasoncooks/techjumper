import { useState, type FormEvent } from 'react';
import { ArrowRight, Check, CheckCircle2, Mail, ShieldCheck } from 'lucide-react';
import { Reveal } from '@/components/ui/reveal';

function isValidEmail(raw: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw.trim());
}

const callPromises = [
  { text: "You don't need a tech background.", icon: Check },
  { text: "We'll come with plain-English ideas.", icon: Check },
  { text: 'Covered by our 100% money-back guarantee.', icon: ShieldCheck },
];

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
      id="contact"
      aria-labelledby="final-cta-heading"
      className="relative scroll-mt-20 overflow-hidden metal-emerald-panel px-5 py-20 text-foreground sm:px-6 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[hsl(152_78%_52%/0.20)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-foreground/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-5xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <Reveal>
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
            Ready when you are
          </span>
          <h2
            id="final-cta-heading"
            className="mt-3 text-balance font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl"
          >
            Let&apos;s take one big headache off your plate.
          </h2>
          <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Book a free discovery call. Tell us what you want improved, and we&apos;ll come back
            with a plain-English plan and a few times to talk.
          </p>

          <ul className="mt-6 space-y-2.5">
            {callPromises.map((promise) => {
              const Icon = promise.icon;
              return (
                <li
                  key={promise.text}
                  className="flex items-start gap-2.5 text-sm text-muted-foreground"
                >
                  <Icon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{promise.text}</span>
                </li>
              );
            })}
          </ul>

          <p className="mt-7 text-xs text-muted-foreground">
            Or email us directly at{' '}
            <a
              href="mailto:partners@techjumper.com?subject=Discovery%20Call"
              data-testid="link-contact-email"
              className="font-medium text-foreground underline underline-offset-4 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              partners@techjumper.com
            </a>{' '}
            · Boston, MA · Fully remote
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="rounded-3xl border border-border bg-background/50 p-5 backdrop-blur-sm sm:p-6">
            {submitted ? (
              <div
                data-testid="status-footer-submitted"
                aria-live="polite"
                className="flex flex-col items-start gap-3 py-2"
              >
                <span className="grid size-11 place-items-center rounded-full bg-primary/15 text-primary">
                  <CheckCircle2 className="size-5" aria-hidden="true" />
                </span>
                <p className="text-sm leading-relaxed text-foreground">
                  Got it! We&apos;ll email{' '}
                  <strong className="font-semibold">{email.trim()}</strong> with times for your
                  free discovery call.
                </p>
                <a
                  href="#choose-outcome"
                  className="inline-flex items-center gap-1.5 rounded-md text-xs font-medium text-primary underline underline-offset-4 hover:text-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  Or choose your outcomes first
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate data-testid="form-footer-cta">
                <label
                  htmlFor="footer-email"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  Work email
                </label>
                <div className="relative">
                  <Mail
                    className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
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
                    aria-describedby={error ? 'footer-error' : undefined}
                    data-testid="input-footer-email"
                    className="h-12 w-full rounded-xl border border-border bg-background/60 pr-3 pl-10 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus-visible:ring-2 focus-visible:ring-ring/40"
                  />
                </div>
                <button
                  type="submit"
                  data-testid="button-footer-submit"
                  className="metal-primary group mt-3 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <span>Book a discovery call</span>
                  <ArrowRight
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
                {error && (
                  <p
                    id="footer-error"
                    role="alert"
                    data-testid="text-footer-error"
                    className="mt-2.5 rounded-lg bg-destructive px-3 py-2 text-xs font-semibold text-destructive-foreground"
                  >
                    {error}
                  </p>
                )}
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  No spam, no sales sequence. A real person will reply with a few times that work
                  for you.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
