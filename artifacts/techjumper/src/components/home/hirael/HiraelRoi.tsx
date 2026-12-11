import * as React from 'react';

import { ArrowRight } from 'lucide-react';

import { Reveal, WordsPullUp, usePrefersReducedMotion } from './primitives';

const RECOVERY_RATE = 0.2;

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

const countFormat = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 });

function useCountUp(target: number, reduce: boolean) {
  const [display, setDisplay] = React.useState(target);
  const current = React.useRef(target);

  React.useEffect(() => {
    if (reduce) {
      current.current = target;
      setDisplay(target);
      return;
    }

    const from = current.current;
    const start = performance.now();
    const duration = 450;
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = from + (target - from) * eased;

      current.current = value;
      setDisplay(value);

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        current.current = target;
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, reduce]);

  return display;
}

export function HiraelRoi() {
  const reduce = usePrefersReducedMotion();
  const [leads, setLeads] = React.useState(40);
  const [jobValue, setJobValue] = React.useState(4000);

  const booked = leads * RECOVERY_RATE;
  const revenue = booked * jobValue;
  const animatedRevenue = useCountUp(revenue, reduce);

  return (
    <section id="roi" className="scroll-mt-24 bg-background px-4 py-20 sm:px-6 sm:py-28 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <div className="flex max-w-2xl flex-col gap-4">
          <span className="text-[10px] font-medium tracking-[0.24em] text-primary uppercase sm:text-xs">
            Calculate your ROI
          </span>
          <h2 className="text-3xl leading-[0.98] tracking-[-0.02em] text-foreground sm:text-4xl sm:leading-[0.95] md:text-5xl">
            <WordsPullUp text="See what recovered leads are worth" />
          </h2>
        </div>

        <Reveal>
          <div className="rounded-[2rem] bg-card p-6 sm:p-10 lg:p-14">
            <div className="flex flex-col gap-10 lg:flex-row lg:gap-14">
              <div className="flex flex-1 flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="roi-leads" className="text-lg font-medium text-foreground">
                    How many leads come in each month?
                  </label>
                  <p className="text-xs text-[#9ca3af] sm:text-sm">
                    Slide to match the leads you see in a normal month.
                  </p>
                </div>

                <p className="text-4xl font-medium tracking-[-0.03em] text-foreground tabular-nums sm:text-5xl">
                  {leads} leads
                </p>

                <div className="flex flex-col gap-2">
                  <input
                    id="roi-leads"
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    value={leads}
                    onChange={(event) => setLeads(Number(event.target.value))}
                    aria-valuetext={`${leads} leads per month`}
                    className="h-2 w-full cursor-pointer"
                    style={{ accentColor: 'hsl(var(--primary))' }}
                  />
                  <div className="flex justify-between text-[10px] text-[#9ca3af] tabular-nums">
                    {[0, 20, 40, 60, 80, 100].map((tick) => (
                      <span key={tick}>{tick}</span>
                    ))}
                  </div>
                </div>

                <div className="h-px w-full bg-border" />

                <div className="flex flex-col gap-3">
                  <label htmlFor="roi-job-value" className="text-sm text-[#9ca3af]">
                    Average value of a booked job
                  </label>
                  <div className="flex w-fit items-center gap-2 rounded-xl border border-border bg-background px-4 py-2.5 focus-within:ring-2 focus-within:ring-ring">
                    <span className="text-lg text-[#9ca3af]">$</span>
                    <input
                      id="roi-job-value"
                      type="number"
                      min={0}
                      step={100}
                      value={jobValue}
                      onChange={(event) => {
                        const next = Number(event.target.value);
                        setJobValue(Number.isFinite(next) && next > 0 ? next : 0);
                      }}
                      className="w-32 bg-transparent text-lg text-foreground tabular-nums outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-6 rounded-2xl bg-background p-6 sm:p-8">
                <p className="text-[10px] font-medium tracking-[0.24em] text-[#9ca3af] uppercase">
                  Recovered revenue per month
                </p>

                <p className="text-4xl font-medium tracking-[-0.03em] text-primary tabular-nums sm:text-5xl">
                  {currency.format(Math.round(animatedRevenue))}
                </p>

                <div className="flex flex-col divide-y divide-border">
                  <div className="flex items-center justify-between gap-4 py-2.5 text-sm">
                    <span className="text-[#9ca3af]">Leads per month</span>
                    <span className="text-foreground tabular-nums">{leads}</span>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-2.5 text-sm">
                    <span className="text-[#9ca3af]">Booked jobs</span>
                    <span className="text-foreground tabular-nums">{countFormat.format(booked)}</span>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-2.5 text-sm">
                    <span className="text-[#9ca3af]">Recovered revenue per month</span>
                    <span className="text-foreground tabular-nums">{currency.format(Math.round(revenue))}</span>
                  </div>
                </div>

                <div className="rounded-xl border border-border bg-card p-4 text-xs leading-relaxed text-[#9ca3af]">
                  Placeholder assumption: 1 in 5 leads that would have gone cold gets booked.
                </div>

                <div className="flex flex-col gap-4">
                  <p className="text-xs text-[#9ca3af]">Placeholder figures, for layout only.</p>
                  <a
                    href="#pricing"
                    className="group inline-flex w-fit items-center gap-2 rounded-full bg-primary py-1.5 ps-5 pe-1.5 text-sm font-medium text-primary-foreground transition-all duration-300 hover:gap-3"
                  >
                    See pricing
                    <span className="flex size-9 items-center justify-center rounded-full bg-background transition-transform duration-300 group-hover:scale-110">
                      <ArrowRight className="size-4 text-primary" aria-hidden="true" />
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
