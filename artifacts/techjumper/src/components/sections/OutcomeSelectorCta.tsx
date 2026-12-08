import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  CalendarCheck,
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
  summaryPhrase: string;
  icon: typeof Clock;
}

export const OUTCOME_OPTIONS: OutcomeOption[] = [
  {
    id: 'save-hours',
    label: 'Save Hours Every Week',
    shortDesc: 'Automate repetitive admin & handoffs',
    summaryPhrase: 'saving hours every week',
    icon: Clock,
  },
  {
    id: 'capture-revenue',
    label: 'Capture More Revenue',
    shortDesc: 'Faster lead response & follow-ups',
    summaryPhrase: 'capturing more revenue',
    icon: TrendingUp,
  },
  {
    id: 'customer-support',
    label: 'Faster Customer Support',
    shortDesc: 'Quick answers & cleaner routing',
    summaryPhrase: 'making customer support faster',
    icon: Headphones,
  },
  {
    id: 'ops-reporting',
    label: 'Cleaner Ops & Reporting',
    shortDesc: 'Live numbers, billing & close',
    summaryPhrase: 'cleaning up ops and reporting',
    icon: BarChart3,
  },
  {
    id: 'sales-outreach',
    label: 'Streamline Sales & CRM',
    shortDesc: 'Prep, outreach & zero manual logging',
    summaryPhrase: 'streamlining sales and CRM',
    icon: Users,
  },
  {
    id: 'custom-goal',
    label: 'Something Custom',
    shortDesc: 'Any workflow slowing your team down',
    summaryPhrase: 'tackling a custom workflow',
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

function joinLabels(labels: string[]): string {
  if (labels.length === 0) return '';
  if (labels.length === 1) return labels[0];
  if (labels.length === 2) return `${labels[0]} and ${labels[1]}`;
  return `${labels.slice(0, -1).join(', ')}, and ${labels[labels.length - 1]}`;
}

export function OutcomeSelectorCta({ selectedIds, onToggleId }: OutcomeSelectorCtaProps) {
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const selectedOptions = OUTCOME_OPTIONS.filter((option) => selectedIds.includes(option.id));
  const selectedLabels = selectedOptions.map((option) => option.label);
  const summaryPhrases = selectedOptions.map((option) => option.summaryPhrase);

  const summaryText =
    selectedLabels.length === 0
      ? "Pick one or two outcomes above and we'll shape the call around what matters most."
      : `We'll come to the call ready to talk about ${joinLabels(summaryPhrases)}.`;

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
              className="flex flex-col items-center px-1 py-6 text-center"
            >
              <div className="grid size-12 place-items-center rounded-full bg-primary/10 text-primary">
                <CheckCircle2 className="size-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-serif text-2xl font-semibold text-foreground">
                Nice choice.
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                We&apos;ll email{' '}
                <span className="font-medium text-foreground">{email.trim()}</span> with a few
                times for your free discovery call, focused on:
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
                  className="inline-flex items-center gap-1.5 rounded-md text-xs font-medium text-primary underline underline-offset-4 hover:text-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
                >
                  Send extra details via email
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  data-testid="button-reset-selector"
                  className="inline-flex items-center gap-1.5 rounded-md text-xs font-medium text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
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
              <div className="pb-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
                    <Sparkles className="size-3.5" aria-hidden="true" />
                    Start with one small win
                  </p>
                  <span
                    data-testid="text-selected-count"
                    aria-live="polite"
                    className="shrink-0 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                  >
                    {selectedIds.length === 0 ? 'Pick your outcomes' : 'Your picks'}
                  </span>
                </div>
                <h2
                  id="outcome-question"
                  className="mt-1 font-serif text-base font-semibold text-foreground sm:text-lg"
                >
                  What do you want to work on first?
                </h2>
                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                  Pick one or more goals, we&apos;ll tailor your free discovery call around them.
                </p>
              </div>

              <div
                role="group"
                aria-labelledby="outcome-question"
                className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3"
              >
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
                        'group relative flex items-start gap-3 rounded-2xl border p-3.5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card',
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
                            ? 'scale-100 border-primary bg-primary text-primary-foreground'
                            : 'scale-95 border-border bg-card opacity-60',
                        )}
                      >
                        {active && <Check className="size-3" strokeWidth={2.5} />}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-2xl border border-primary/15 bg-primary/[0.04] p-3.5 sm:p-4">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                    <Sparkles className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
                      Your call focus
                    </p>
                    <p
                      aria-live="polite"
                      className="mt-1 text-sm leading-relaxed text-foreground"
                    >
                      {summaryText}
                    </p>
                  </div>
                </div>
              </div>

              <form
                onSubmit={handleSubmit}
                noValidate
                data-testid="form-hero-discovery"
                className="mt-5 border-t border-border pt-5"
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
                        className="h-11 w-full rounded-xl border border-border bg-background pr-3 pl-10 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus-visible:ring-2 focus-visible:ring-ring/30"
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
                      className="h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus-visible:ring-2 focus-visible:ring-ring/30"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    data-testid="button-hero-submit"
                    className="metal-primary group/btn inline-flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-medium text-primary-foreground shadow-sm transition-all hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card disabled:opacity-60 lg:w-auto"
                  >
                    <CalendarCheck className="size-4" aria-hidden="true" />
                    <span>{submitting ? 'Sending...' : 'Book a discovery call'}</span>
                    <ArrowRight
                      className="size-4 transition-transform duration-200 group-hover/btn:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <p className="mt-2.5 text-xs text-muted-foreground">
                  We&apos;ll reply with a few times that work for you. No spam, no sales sequence.
                </p>

                {error && (
                  <p
                    id="hero-form-error"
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
    </div>
  );
}
