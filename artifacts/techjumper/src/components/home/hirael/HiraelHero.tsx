import { ArrowRight } from 'lucide-react';
import { Link } from 'wouter';

import { CinematicBackground, NoiseOverlay, WordsPullUp } from './primitives';

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Inference', href: '#inference' },
  { label: 'Thesis', href: '#thesis' },
  { label: 'Products', href: '#products' },
  { label: 'Pricing', href: '#pricing' },
];

export function HiraelHero() {
  return (
    <section className="relative h-dvh w-full bg-background p-4 md:p-6">
      <div className="relative flex h-[calc(100dvh-2rem)] w-full flex-col overflow-hidden rounded-2xl bg-background md:h-[calc(100dvh-3rem)] md:rounded-[2rem]">
        <CinematicBackground variant="hero" />
        <NoiseOverlay className="opacity-[0.55] mix-blend-overlay" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/30 via-transparent to-black/60"
        />

        <nav className="absolute top-0 left-1/2 z-20 flex max-w-[calc(100%-1.5rem)] -translate-x-1/2 rounded-b-2xl bg-background md:max-w-none md:rounded-b-3xl">
          <ul className="flex items-center gap-5 overflow-x-auto px-5 py-2.5 whitespace-nowrap [scrollbar-width:none] sm:gap-7 md:gap-9 md:px-9 lg:gap-11 [&::-webkit-scrollbar]:hidden">
            {NAV_ITEMS.map((item) => (
              <li key={item.href} className="shrink-0">
                <a
                  href={item.href}
                  className="text-xs text-foreground/80 transition-colors hover:text-foreground md:text-sm"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="shrink-0">
              <Link
                href="/leads"
                className="text-xs text-foreground/80 transition-colors hover:text-foreground md:text-sm"
              >
                Leads
              </Link>
            </li>
          </ul>
        </nav>

        <Link
          href="/"
          aria-label="TechJumper home"
          className="absolute left-4 top-14 z-20 inline-flex items-center md:left-6 md:top-5"
        >
          <img src="/techjumper-wordmark-white.png" alt="TechJumper" className="h-6 w-auto md:h-7" />
        </Link>

        <div className="relative z-10 mt-auto p-4 sm:p-6 md:p-8 lg:p-10">
          <div className="grid grid-cols-12 items-end gap-6 md:gap-8">
            <div className="col-span-12 lg:col-span-8">
              <h1
                className="font-medium leading-[0.9] tracking-[-0.05em] text-white"
                style={{ fontSize: 'clamp(2.75rem, 7.2vw, 7.5rem)' }}
              >
                <WordsPullUp text="Completed Outcomes for Half the price of Software" fade={false} />
              </h1>
            </div>

            <div className="col-span-12 flex flex-col gap-4 md:gap-6 lg:col-span-4">
              <p className="hirael-enter-rise max-w-md text-sm leading-[1.3] text-foreground/80 sm:text-base">
                We finish the work, for about half the price of the software.
              </p>

              <div className="hirael-enter-fade">
                <a
                  href="#products"
                  className="group inline-flex w-fit items-center gap-2 rounded-full bg-primary py-1.5 ps-5 pe-1.5 text-sm font-medium text-primary-foreground transition-all duration-300 hover:gap-3 sm:text-base"
                >
                  See the products
                  <span className="flex size-9 items-center justify-center rounded-full bg-background transition-transform duration-300 group-hover:scale-110 sm:size-10">
                    <ArrowRight className="size-4 text-primary" aria-hidden="true" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
