import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'wouter';

import { CinematicBackground, NoiseOverlay, Reveal, WordsPullUpMultiStyle, type StyledSegment } from './primitives';

const BOOKING_HREF = `${import.meta.env.BASE_URL}leads#get-started`;

const HEADING_SEGMENTS: StyledSegment[] = [
  { text: "Let's take one big headache", className: 'font-normal' },
  { text: 'off your plate.', className: 'hirael-serif italic text-primary' },
];

const BULLETS = ["You don't need a tech background.", "We'll come with plain-English ideas."];

export function HiraelCtaBand() {
  return (
    <section id="get-started" className="scroll-mt-24 bg-background px-4 py-20 sm:px-6 sm:py-28 md:py-32">
      <div className="mx-auto max-w-[1480px]">
        <div className="relative overflow-hidden rounded-[2rem]">
          <CinematicBackground variant="hero" />
          <NoiseOverlay className="opacity-[0.5] mix-blend-overlay" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/40 via-black/50 to-black/70"
          />

          <div className="relative flex flex-col items-center gap-6 px-6 py-20 text-center sm:px-10 sm:py-28 md:py-32">
            <span className="text-[10px] font-medium tracking-[0.24em] text-primary uppercase sm:text-xs">
              Ready when you are
            </span>

            <h2 className="max-w-3xl text-4xl leading-[0.98] tracking-[-0.03em] text-foreground sm:text-5xl sm:leading-[0.95] md:text-6xl lg:text-7xl">
              <WordsPullUpMultiStyle segments={HEADING_SEGMENTS} />
            </h2>

            <p className="max-w-xl text-sm leading-relaxed text-foreground/80 sm:text-base">
              Book a free discovery call. Tell us what you want improved, and we&apos;ll come back with a
              plain-English plan and a few times to talk.
            </p>

            <Reveal delay={0.1} className="flex flex-col items-center gap-6">
              <ul className="flex flex-col items-center gap-2 sm:flex-row sm:gap-6">
                {BULLETS.map((bullet) => (
                  <li key={bullet} className="flex items-center gap-2 text-xs text-foreground/80 sm:text-sm">
                    <Check className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col items-center gap-3 sm:flex-row">
                <a
                  href={BOOKING_HREF}
                  className="group inline-flex w-fit items-center gap-2 rounded-full bg-primary py-1.5 ps-5 pe-1.5 text-sm font-medium text-primary-foreground transition-all duration-300 hover:gap-3 sm:text-base"
                >
                  Book a discovery call
                  <span className="flex size-9 items-center justify-center rounded-full bg-background transition-transform duration-300 group-hover:scale-110 sm:size-10">
                    <ArrowRight className="size-4 text-primary" aria-hidden="true" />
                  </span>
                </a>

                <Link
                  href="/leads"
                  className="inline-flex w-fit items-center justify-center rounded-full border border-border px-5 py-2.5 text-sm text-foreground transition-colors hover:border-primary/50 hover:text-primary sm:text-base"
                >
                  See Leads
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
