import { ArrowUpRight } from 'lucide-react';
import { Link } from 'wouter';

import { NoiseOverlay, WordsPullUpMultiStyle, type StyledSegment } from './primitives';

const HEADLINE: StyledSegment[] = [
  { text: 'Completed Outcomes for', className: 'font-normal' },
  { text: 'Half the price of Software', className: 'hirael-serif italic text-primary' },
];

export function HiraelFooter() {
  return (
    <footer className="relative overflow-hidden bg-background pt-20 pb-8 sm:pt-28 md:pt-32">
      <NoiseOverlay variant="bg" className="opacity-[0.12]" />

      <div className="relative mx-auto max-w-[1480px] px-4">
        <div className="flex flex-col gap-8 border-b border-white/10 pb-12 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-5">
            <span className="text-[10px] font-medium tracking-[0.24em] text-[#9ca3af] uppercase sm:text-xs">
              TechJumper
            </span>
            <h2 className="max-w-xl text-4xl leading-[0.95] tracking-[-0.02em] text-foreground sm:text-5xl sm:leading-[0.9] md:text-6xl">
              <WordsPullUpMultiStyle segments={HEADLINE} className="justify-start" />
            </h2>
          </div>

          <Link
            href="/leads"
            className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-primary py-1.5 ps-5 pe-1.5 text-sm font-medium text-primary-foreground transition-all duration-300 hover:gap-3 sm:text-base"
          >
            See Leads
            <span className="flex size-9 items-center justify-center rounded-full bg-background transition-transform duration-300 group-hover:scale-110 sm:size-10">
              <ArrowUpRight className="size-4 text-primary" aria-hidden="true" />
            </span>
          </Link>
        </div>

        <nav className="grid grid-cols-2 gap-x-6 gap-y-10 py-12">
          <div className="flex flex-col gap-3">
            <h3 className="text-[10px] font-medium tracking-[0.2em] text-[#9ca3af] uppercase">Company</h3>
            <ul className="flex flex-col gap-2.5">
              <li>
                <a href="#inference" className="text-sm text-foreground/70 transition-colors hover:text-foreground">
                  Inference
                </a>
              </li>
              <li>
                <a href="#thesis" className="text-sm text-foreground/70 transition-colors hover:text-foreground">
                  Thesis
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="text-sm text-foreground/70 transition-colors hover:text-foreground">
                  How it works
                </a>
              </li>
              <li>
                <a href="#compare" className="text-sm text-foreground/70 transition-colors hover:text-foreground">
                  Compare
                </a>
              </li>
              <li>
                <a href="#roi" className="text-sm text-foreground/70 transition-colors hover:text-foreground">
                  ROI
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="text-[10px] font-medium tracking-[0.2em] text-[#9ca3af] uppercase">Products</h3>
            <ul className="flex flex-col gap-2.5">
              <li>
                <a href="#products" className="text-sm text-foreground/70 transition-colors hover:text-foreground">
                  Products
                </a>
              </li>
              <li>
                <a href="#tools" className="text-sm text-foreground/70 transition-colors hover:text-foreground">
                  Tools
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-sm text-foreground/70 transition-colors hover:text-foreground">
                  Pricing
                </a>
              </li>
              <li>
                <Link href="/leads" className="text-sm text-foreground/70 transition-colors hover:text-foreground">
                  Leads
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        <div aria-hidden="true" className="pointer-events-none border-t border-white/10 pt-8 select-none">
          <p className="text-[20vw] leading-[0.8] font-medium tracking-[-0.06em] text-white/10">TechJumper</p>
        </div>

        <div className="flex flex-col gap-4 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#9ca3af]">© 2026 TechJumper</p>
          <img src="/techjumper-wordmark-white.png" alt="TechJumper" className="h-5 w-auto self-start sm:self-center" />
        </div>
      </div>
    </footer>
  );
}
