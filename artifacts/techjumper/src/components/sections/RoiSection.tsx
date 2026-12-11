import { useState } from 'react';
import { AnimatePresence, motion, type Variants } from 'motion/react';
import { ShieldCheck } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';

const DEFAULT_LEADS = 40;
const DEFAULT_JOB_VALUE = 4000;
const BOOKING_RATE = 0.2;
const PLAN_FEE = 2500;

const formatNumber = (value: number) => value.toLocaleString('en-US');

const animVariant: Variants = {
  hidden: { opacity: 0, y: 10, filter: 'blur(4px)', scale: 0.98 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    scale: 1,
    transition: {
      delay: i * 0.03,
      type: 'spring',
      damping: 22,
      stiffness: 280,
    },
  }),
  exit: {
    opacity: 0,
    y: -10,
    filter: 'blur(4px)',
    scale: 0.98,
    transition: { duration: 0.14 },
  },
};

function scrollToPricing() {
  document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function RoiSection() {
  const [leads, setLeads] = useState(DEFAULT_LEADS);
  const [jobValue, setJobValue] = useState(DEFAULT_JOB_VALUE);

  const bookedJobs = leads * BOOKING_RATE;
  const recoveredRevenue = bookedJobs * jobValue;
  const monthlyRoi = Math.max(0, recoveredRevenue - PLAN_FEE);
  const roiChars = formatNumber(monthlyRoi).split('');

  return (
    <section
      id="roi"
      aria-label="Return on investment"
      className="relative scroll-mt-24 bg-background px-5 py-10 sm:px-6 sm:py-16"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 sm:gap-6">
        <div className="flex flex-col items-start gap-3 sm:gap-4">
          <Badge variant="secondary" className="h-7 px-3 text-primary-text">
            Calculate your ROI
          </Badge>
          <h2 className="max-w-xl text-[1.5rem] font-semibold leading-tight tracking-tight text-balance text-foreground sm:text-4xl sm:leading-10">
            See what recovered leads are worth
          </h2>
        </div>

        <div className="flex w-full flex-col gap-2 rounded-3xl border border-border bg-card p-1 shadow-sm lg:flex-row">
          <div className="flex flex-1 flex-col gap-5 p-4 sm:gap-6 sm:p-6 lg:p-8">
            <div className="flex flex-col gap-4 sm:gap-5">
              <div>
                <p className="text-base font-medium leading-relaxed text-foreground sm:text-lg">
                  How many leads come in each month?
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Slide to match the leads you see in a normal month.
                </p>
              </div>

              <div className="flex flex-col gap-4 sm:gap-5">
                <div className="flex items-baseline justify-center gap-2 text-3xl font-bold tracking-tight text-foreground">
                  <span>{formatNumber(leads)}</span>
                  <span className="text-lg font-semibold text-muted-foreground">leads</span>
                </div>
                <div className="mx-auto grid w-full gap-4">
                  <Slider
                    value={[leads]}
                    onValueChange={(next) => setLeads(Array.isArray(next) ? (next[0] ?? 0) : next)}
                    min={0}
                    max={100}
                    step={1}
                    className="min-h-11 cursor-grab active:cursor-grabbing sm:min-h-0"
                    aria-label="Leads per month"
                  />
                  <span
                    aria-hidden="true"
                    className="flex w-full items-center justify-between px-3 text-xs font-medium text-muted-foreground"
                  >
                    {Array.from({ length: 101 }, (_, tick) => tick).map((tick) => (
                      <span key={tick} className="flex w-0 flex-col items-center justify-center gap-2">
                        <span
                          className={cn(
                            'w-px bg-muted-foreground/30',
                            tick % 20 === 0 ? 'h-2' : 'h-1',
                          )}
                        />
                        <span
                          className={cn(
                            'text-muted-foreground/70',
                            tick % 20 !== 0 && 'opacity-0',
                          )}
                        >
                          {tick}
                        </span>
                      </span>
                    ))}
                  </span>
                </div>
              </div>
            </div>

            <div className="h-px w-full bg-border" />

            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <label
                htmlFor="roi-job-value"
                className="text-base font-medium text-foreground"
              >
                Average value of a booked job
              </label>
              <div className="flex h-11 w-full items-center rounded-md border border-input bg-background px-3 focus-within:ring-2 focus-within:ring-ring sm:w-auto">
                <span className="mr-1 text-base font-medium text-muted-foreground">$</span>
                <input
                  id="roi-job-value"
                  type="number"
                  min={0}
                  step={100}
                  value={jobValue}
                  onChange={(event) => setJobValue(Number(event.target.value) || 0)}
                  className="w-full bg-transparent text-base font-bold tracking-tight text-foreground outline-none sm:w-24 sm:text-lg"
                />
              </div>
            </div>
          </div>

          <div className="flex w-full flex-col items-center justify-between gap-4 rounded-2xl bg-muted p-4 sm:gap-5 sm:p-6 lg:w-[26rem] lg:p-8">
            <div className="flex w-full flex-col items-center gap-2 text-center">
              <h3 className="font-medium tracking-tight text-foreground">Monthly ROI</h3>
              <div className="mt-1 flex items-baseline gap-1 text-[1.75rem] font-bold tracking-tight text-foreground sm:mt-2 sm:text-4xl">
                <span>$</span>
                <AnimatePresence mode="popLayout" initial={false}>
                  {roiChars.map((char, index) => (
                    <motion.span
                      key={`${monthlyRoi}-${index}`}
                      variants={animVariant}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      custom={index}
                      className="inline-block"
                    >
                      {char}
                    </motion.span>
                  ))}
                </AnimatePresence>
              </div>
              <p className="mt-1 text-sm text-muted-foreground sm:mt-2">
                Recovered revenue minus the Lead Coverage fee
              </p>
              <Button
                type="button"
                size="lg"
                className="mt-3 min-h-12 w-full sm:mt-4 sm:min-h-10"
                onClick={scrollToPricing}
              >
                See pricing
              </Button>
            </div>

            <div className="flex w-full flex-col gap-2 text-sm sm:gap-3">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Breakdown
              </p>
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted-foreground">Leads per month</span>
                <span className="font-medium text-foreground">{formatNumber(leads)}</span>
              </div>
              <div className="rounded-md bg-background px-3 py-1.5 text-xs leading-relaxed text-muted-foreground sm:py-2">
                Placeholder assumption: 1 in 5 leads that would have gone cold gets booked.
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted-foreground">Booked jobs</span>
                <span className="font-medium text-foreground">{formatNumber(bookedJobs)}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted-foreground">Recovered revenue per month</span>
                <span className="font-medium text-foreground">
                  ${formatNumber(recoveredRevenue)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted-foreground">TechJumper fee (Lead Coverage plan)</span>
                <span className="font-medium text-foreground">${formatNumber(PLAN_FEE)}</span>
              </div>
              <div className="-mx-2 my-1 h-px bg-border" />
              <div className="flex items-center justify-between gap-4 font-semibold">
                <span className="text-foreground">Monthly ROI</span>
                <span className="text-foreground">${formatNumber(monthlyRoi)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:gap-4 sm:p-6">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary-text sm:h-12 sm:w-12">
            <ShieldCheck className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
          </div>
          <p className="text-[0.9375rem] leading-relaxed text-foreground sm:text-base">
            30-day money-back guarantee. If we do not book enough work to cover what you paid in the
            first 30 days, you get your money back.
          </p>
        </div>

        <p className="text-xs text-muted-foreground">Placeholder figures, for layout only.</p>
      </div>
    </section>
  );
}
