"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

export function CtaSection1({ id, tagline, heading, body, ctaLabel, ctaHref, children }: { id?: string; tagline: string; heading: string; body: string; ctaLabel: string; ctaHref: string; children?: ReactNode }) {
  return (
    <section
      id={id}
      className="bg-primary py-20 sm:py-28 scroll-mt-14"
      aria-labelledby="cta-heading"
    >
      <div className="px-6 sm:px-10 mx-auto max-w-7xl">
        <div className="mx-auto flex max-w-xl flex-col items-center gap-8 md:gap-10">
          <div className="mx-auto flex gap-4 max-w-xl flex-col items-center text-center">
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-primary-foreground/80">{tagline}</span>
            <h2 id="cta-heading" className="text-balance text-4xl font-semibold tracking-tight text-primary-foreground sm:text-5xl">
              {heading}
            </h2>
            <p className="text-primary-foreground/80 text-lg/8 text-pretty">{body}</p>
          </div>

          <Button
            asChild
            className="bg-primary-foreground text-primary hover:bg-primary-foreground/80"
          >
            <a href={ctaHref}>
              {ctaLabel}
              <ArrowRight />
            </a>
          </Button>
          {children}
        </div>
      </div>
    </section>
  );
}

export default CtaSection1;
