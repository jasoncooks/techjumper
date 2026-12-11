import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CalendarCheck, CheckCircle2, Mail, RotateCcw } from 'lucide-react';

function isValidEmail(raw: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw.trim());
}

export function OutcomeSelectorCta() {
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setError('Enter a valid work email so we can send your discovery call invite.');
      return;
    }

    setError(null);
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 400);
  };

  const handleReset = () => {
    setSubmitted(false);
    setEmail('');
    setNote('');
    setError(null);
  };

  const mailtoHref = `mailto:partners@techjumper.com?subject=${encodeURIComponent(
    'Discovery Call',
  )}&body=${encodeURIComponent(
    `Work email: ${email.trim()}\nNotes: ${note.trim() || '(none)'}`,
  )}`;

  return (
    <div
      id="choose-outcome"
      data-testid="card-outcome-selector"
      className="metal-frame w-full max-w-3xl scroll-mt-24 rounded-[2rem] p-px"
    >
      <div className="metal-card rounded-[calc(2rem-1px)] p-4 text-left sm:p-6">
        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="submitted"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              data-testid="status-discovery-submitted"
              aria-live="polite"
              className="flex flex-col items-center px-1 py-4 text-center sm:py-6"
            >
              <div className="grid size-12 place-items-center rounded-full bg-primary/10 text-primary-text">
                <CheckCircle2 className="size-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-balance font-serif text-2xl font-semibold text-foreground sm:text-wrap">
                One more step to book your call.
              </h3>
              <p className="mt-2 max-w-md text-[15px] leading-relaxed text-muted-foreground sm:text-sm">
                This form does not send your request yet. Email us at{' '}
                <a
                  href={mailtoHref}
                  className="font-medium text-primary-text underline underline-offset-4 hover:text-primary-text/80"
                >
                  partners@techjumper.com
                </a>{' '}
                and we&apos;ll reply with a few times that work for you.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                <a
                  href={mailtoHref}
                  data-testid="link-mailto-details"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-md px-1 text-xs font-medium text-primary-text underline underline-offset-4 hover:text-primary-text/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card sm:min-h-0 sm:px-0"
                >
                  Send extra details via email
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  data-testid="button-reset-selector"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-md px-1 text-xs font-medium text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card sm:min-h-0 sm:px-0"
                >
                  <RotateCcw className="size-3.5" aria-hidden="true" />
                  Start over
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="selector"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <form
                onSubmit={handleSubmit}
                noValidate
                data-testid="form-hero-discovery"
              >
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto] lg:items-end">
                  <div>
                    <label
                      htmlFor="hero-email"
                      className="mb-1.5 block text-xs font-medium text-foreground"
                    >
                      Work email
                    </label>
                    <div className="relative">
                      <Mail
                        className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                        aria-hidden="true"
                      />
                      <input
                        id="hero-email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@company.com"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) setError(null);
                        }}
                        aria-describedby={error ? 'hero-form-error' : undefined}
                        data-testid="input-hero-email"
                        className="min-h-12 w-full rounded-xl border border-border bg-background pr-3 pl-10 text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus-visible:ring-2 focus-visible:ring-ring/30 sm:h-11 sm:min-h-0 sm:text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="hero-note"
                      className="mb-1.5 block text-xs font-medium text-foreground"
                    >
                      Anything else?{' '}
                      <span className="font-normal text-muted-foreground">(optional)</span>
                    </label>
                    <input
                      id="hero-note"
                      type="text"
                      placeholder="Website or quick note"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      data-testid="input-hero-note"
                      className="min-h-12 w-full rounded-xl border border-border bg-background px-3.5 text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus-visible:ring-2 focus-visible:ring-ring/30 sm:h-11 sm:min-h-0 sm:text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    data-testid="button-hero-submit"
                    className="metal-primary group/btn inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-[15px] font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card disabled:opacity-60 sm:h-11 sm:min-h-0 sm:px-6 sm:text-sm lg:w-auto"
                  >
                    <CalendarCheck className="size-4" aria-hidden="true" />
                    <span>{submitting ? 'Sending...' : 'Book a discovery call'}</span>
                    <ArrowRight
                      className="size-4 transition-transform duration-200 group-hover/btn:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <p className="mt-2.5 text-[13px] text-muted-foreground sm:text-xs">
                  We&apos;ll reply with a few times that work for you. No spam, no sales sequence.
                </p>

                {error && (
                  <p
                    id="hero-form-error"
                    role="alert"
                    data-testid="text-hero-form-error"
                    className="mt-2.5 text-[13px] font-medium text-destructive sm:text-xs"
                  >
                    {error}
                  </p>
                )}
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
