import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  Clock,
  Headphones,
  Mail,
  RotateCcw,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export interface OutcomeOption {
  id: string;
  label: string;
  shortDesc: string;
  icon: typeof Clock;
}

export const OUTCOME_OPTIONS: OutcomeOption[] = [
  {
    id: 'save-hours',
    label: 'Save Hours Every Week',
    shortDesc: 'Automate repetitive admin & handoffs',
    icon: Clock,
  },
  {
    id: 'capture-revenue',
    label: 'Capture More Revenue',
    shortDesc: 'Faster lead response & follow-ups',
    icon: TrendingUp,
  },
  {
    id: 'customer-support',
    label: 'Faster Customer Support',
    shortDesc: 'Quick answers & cleaner routing',
    icon: Headphones,
  },
  {
    id: 'ops-reporting',
    label: 'Cleaner Ops & Reporting',
    shortDesc: 'Live numbers, billing & close',
    icon: BarChart3,
  },
  {
    id: 'sales-outreach',
    label: 'Streamline Sales & CRM',
    shortDesc: 'Prep, outreach & zero manual logging',
    icon: Users,
  },
  {
    id: 'custom-goal',
    label: 'Something Custom',
    shortDesc: 'Any workflow slowing your team down',
    icon: Sparkles,
  },
];

interface OutcomeSelectorCtaProps {
  selectedIds: string[];
  onToggleId: (id: string) => void;
}

function isValidEmail(raw: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw.trim());
}

export function OutcomeSelectorCta({ selectedIds, onToggleId }: OutcomeSelectorCtaProps) {
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const selectedLabels = OUTCOME_OPTIONS.filter((o) => selectedIds.includes(o.id)).map(
    (o) => o.label,
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (selectedIds.length === 0) {
      setError('Pick at least one outcome you want to work on above.');
      return;
    }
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
    `Discovery Call: ${selectedLabels.join(', ') || 'Business Outcomes'}`,
  )}&body=${encodeURIComponent(
    `Work email: ${email.trim()}\nWhat we want to work on: ${selectedLabels.join(', ')}\nNotes: ${note.trim() || '(none)'}`,
  )}`;

  return (
    <div
      id="choose-outcome"
      data-testid="card-outcome-selector"
      className="w-full max-w-3xl scroll-mt-24 rounded-3xl border border-border bg-card p-5 text-left shadow-[0_12px_40px_hsl(var(--primary)/0.07)] sm:p-7"
    >
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="submitted"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            data-testid="status-discovery-submitted"
            className="flex flex-col items-center py-6 text-center"
          >
            <div className="grid size-12 place-items-center rounded-full bg-primary/10 text-primary">
              <CheckCircle2 className="size-6" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-serif text-2xl font-semibold text-foreground">
              You&apos;re on the list!
            </h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
              We&apos;ll reach out to <span className="font-medium text-foreground">{email.trim()}</span>{' '}
              shortly to schedule your free 20-minute discovery call focused on:
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {selectedLabels.map((label) => (
                <span
                  key={label}
                  className="rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                >
                  {label}
                </span>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <a
                href={mailtoHref}
                data-testid="link-mailto-details"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-primary underline underline-offset-4 hover:text-primary/80"
              >
                Send extra details via email
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={handleReset}
                data-testid="button-reset-selector"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                Pick different outcomes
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
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
              <div>
                <p className="font-serif text-base font-semibold text-foreground sm:text-lg">
                  What do you want to work on first?
                </p>
                <p className="text-xs text-muted-foreground">
                  Select one or more goals—we&apos;ll tailor your free discovery call around them.
                </p>
              </div>
              <span
                data-testid="text-selected-count"
                className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
              >
                {selectedIds.length} selected
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {OUTCOME_OPTIONS.map((option) => {
                const Icon = option.icon;
                const active = selectedIds.includes(option.id);
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => {
                      onToggleId(option.id);
                      if (error) setError(null);
                    }}
                    aria-pressed={active}
                    data-testid={`button-outcome-${option.id}`}
                    className={cn(
                      'group relative flex items-start gap-3 rounded-2xl border p-3.5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      active
                        ? 'border-primary bg-primary/[0.06] shadow-[0_2px_12px_hsl(var(--primary)/0.12)]'
                        : 'border-border bg-background/60 hover:border-primary/40 hover:bg-background',
                    )}
                  >
                    <span
                      className={cn(
                        'mt-0.5 grid size-8 shrink-0 place-items-center rounded-xl transition-colors',
                        active
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary',
                      )}
                    >
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1 pr-4">
                      <p className="text-sm font-semibold leading-snug text-foreground">
                        {option.label}
                      </p>
                      <p className="mt-0.5 text-xs leading-snug text-muted-foreground">
                        {option.shortDesc}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute top-3 right-3 grid size-4.5 place-items-center rounded-full border transition-all',
                        active
                          ? 'border-primary bg-primary text-primary-foreground scale-100'
                          : 'border-border bg-card scale-95 opacity-60',
                      )}
                    >
                      {active && <Check className="size-3" strokeWidth={2.5} />}
                    </span>
                  </button>
                );
              })}
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              data-testid="form-hero-discovery"
              className="mt-5 border-t border-border pt-5"
            >
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <div className="relative flex-1">
                  <Mail
                    className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <label htmlFor="hero-email" className="sr-only">
                    Work email
                  </label>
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
                    data-testid="input-hero-email"
                    className="h-11 w-full rounded-xl border border-border bg-background pl-10 pr-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-primary"
                  />
                </div>

                <div className="relative flex-1">
                  <label htmlFor="hero-note" className="sr-only">
                    Optional website or quick note
                  </label>
                  <input
                    id="hero-note"
                    type="text"
                    placeholder="Website or note (optional)"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    data-testid="input-hero-note"
                    className="h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-primary"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  data-testid="button-hero-submit"
                  className="group/btn inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-medium text-primary-foreground shadow-sm transition-all hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60"
                >
                  <span>{submitting ? 'Booking...' : 'Book Free Discovery Call'}</span>
                  <ArrowRight
                    className="size-4 transition-transform duration-200 group-hover/btn:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>

              {error && (
                <p
                  role="alert"
                  data-testid="text-hero-form-error"
                  className="mt-2.5 text-xs font-medium text-destructive"
                >
                  {error}
                </p>
              )}
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
