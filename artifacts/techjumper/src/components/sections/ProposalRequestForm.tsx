import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Globe, Mail, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProposalRequestFormProps {
  variant?: 'default' | 'inverted';
  idPrefix: string;
  className?: string;
}

function normalizeUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(withProtocol);
    if (!parsed.hostname.includes('.') || parsed.hostname.length < 4) {
      return null;
    }
    return parsed.hostname.replace(/^www\./i, '');
  } catch {
    return null;
  }
}

function isValidEmail(raw: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw.trim());
}

export function ProposalRequestForm({
  variant = 'default',
  idPrefix,
  className,
}: ProposalRequestFormProps) {
  const [url, setUrl] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedDomain, setSubmittedDomain] = useState<string | null>(null);

  const inverted = variant === 'inverted';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const domain = normalizeUrl(url);
    if (!domain) {
      setError('Enter a valid company website (e.g. acme.com).');
      return;
    }
    if (!isValidEmail(email)) {
      setError('Enter a valid work email so we know where to send your proposals.');
      return;
    }

    setError(null);
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmittedDomain(domain);
    }, 450);
  };

  const handleReset = () => {
    setUrl('');
    setEmail('');
    setError(null);
    setSubmittedDomain(null);
  };

  if (submittedDomain) {
    const mailtoHref = `mailto:partners@techjumper.com?subject=${encodeURIComponent(
      `ROI Proposals Request: ${submittedDomain}`,
    )}&body=${encodeURIComponent(
      `Company website: https://${submittedDomain}\nWork email: ${email.trim()}\n\nNotes (optional): `,
    )}`;

    return (
      <div
        data-testid={`status-proposal-submitted-${idPrefix}`}
        className={cn(
          'w-full max-w-2xl rounded-2xl border p-6 text-left shadow-sm transition-all',
          inverted
            ? 'border-primary-foreground/25 bg-primary-foreground/10 text-primary-foreground backdrop-blur-sm'
            : 'border-primary/30 bg-card text-foreground',
          className,
        )}
      >
        <div className="flex items-start gap-3.5">
          <div
            className={cn(
              'mt-0.5 grid size-9 shrink-0 place-items-center rounded-full',
              inverted
                ? 'bg-primary-foreground text-primary'
                : 'bg-primary/10 text-primary',
            )}
          >
            <CheckCircle2 className="size-5" aria-hidden="true" />
          </div>
          <div className="flex-1 space-y-1.5">
            <p className="font-serif text-lg font-semibold tracking-tight">
              Scan queued for {submittedDomain}
            </p>
            <p
              className={cn(
                'text-sm leading-relaxed',
                inverted ? 'text-primary-foreground/85' : 'text-muted-foreground',
              )}
            >
              We are reviewing your digital footprint and preparing your ROI-ranked proposals for{' '}
              <span className="font-medium">{email.trim()}</span>. Expect your brief within 15
              minutes.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={mailtoHref}
                data-testid={`link-mailto-notes-${idPrefix}`}
                className={cn(
                  'inline-flex items-center gap-1.5 text-xs font-medium underline underline-offset-4',
                  inverted
                    ? 'text-primary-foreground hover:text-primary-foreground/80'
                    : 'text-primary hover:text-primary/80',
                )}
              >
                Add context via email
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={handleReset}
                data-testid={`button-reset-form-${idPrefix}`}
                className={cn(
                  'inline-flex items-center gap-1.5 text-xs font-medium transition-colors',
                  inverted
                    ? 'text-primary-foreground/75 hover:text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                Scan another URL
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      data-testid={`form-proposal-${idPrefix}`}
      className={cn('w-full max-w-2xl', className)}
    >
      <div
        className={cn(
          'flex flex-col gap-2.5 rounded-2xl border p-2 shadow-sm sm:flex-row sm:items-center',
          inverted
            ? 'border-primary-foreground/20 bg-primary-foreground/10 backdrop-blur-sm'
            : 'border-border bg-card shadow-[0_8px_30px_hsl(var(--primary)/0.07)]',
        )}
      >
        <div className="relative flex-1">
          <Globe
            className={cn(
              'pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2',
              inverted ? 'text-primary-foreground/70' : 'text-muted-foreground',
            )}
            aria-hidden="true"
          />
          <label htmlFor={`${idPrefix}-url`} className="sr-only">
            Company website URL
          </label>
          <input
            id={`${idPrefix}-url`}
            type="url"
            inputMode="url"
            autoComplete="url"
            placeholder="yourcompany.com"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              if (error) setError(null);
            }}
            data-testid={`input-company-url-${idPrefix}`}
            className={cn(
              'h-11 w-full rounded-xl pl-10 pr-3 text-sm outline-none transition-colors',
              inverted
                ? 'bg-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/60 focus:bg-primary-foreground/15'
                : 'bg-muted/40 text-foreground placeholder:text-muted-foreground focus:bg-muted/70',
            )}
          />
        </div>

        <div className="relative flex-1">
          <Mail
            className={cn(
              'pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2',
              inverted ? 'text-primary-foreground/70' : 'text-muted-foreground',
            )}
            aria-hidden="true"
          />
          <label htmlFor={`${idPrefix}-email`} className="sr-only">
            Work email
          </label>
          <input
            id={`${idPrefix}-email`}
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError(null);
            }}
            data-testid={`input-work-email-${idPrefix}`}
            className={cn(
              'h-11 w-full rounded-xl pl-10 pr-3 text-sm outline-none transition-colors',
              inverted
                ? 'bg-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/60 focus:bg-primary-foreground/15'
                : 'bg-muted/40 text-foreground placeholder:text-muted-foreground focus:bg-muted/70',
            )}
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          data-testid={`button-submit-proposal-${idPrefix}`}
          className={cn(
            'group/btn inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl px-5 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60',
            inverted
              ? 'bg-primary-foreground text-primary hover:bg-primary-foreground/90'
              : 'bg-primary text-primary-foreground shadow-sm hover:bg-primary/90',
          )}
        >
          <span>{submitting ? 'Queuing scan...' : 'Get ROI Proposals'}</span>
          <ArrowRight
            className="size-4 transition-transform duration-200 group-hover/btn:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>

      {error && (
        <p
          role="alert"
          data-testid={`text-form-error-${idPrefix}`}
          className={cn(
            'mt-2.5 text-center text-xs font-medium sm:text-left sm:pl-2',
            inverted ? 'text-primary-foreground' : 'text-destructive',
          )}
        >
          {error}
        </p>
      )}
    </form>
  );
}
