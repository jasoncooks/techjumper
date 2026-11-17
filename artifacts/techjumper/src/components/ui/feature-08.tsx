// Feature 8 from Hirael <https://hirael.com/blocks/features/feature-08>
// MIT · Mohammad Shehadeh · https://github.com/MohammadShehadeh/hirael

"use client";

import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export interface Feature08Item { icon: LucideIcon; title: string; description: string }

/** Corner crosshair, drawn half outside the card edge like a survey mark. */
const CrossDecor = ({ position }: { position: "top-start" | "bottom-end" }) => {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      className={cn(
        "pointer-events-none absolute z-10 size-3.5 shrink-0 text-muted-foreground",
        position === "top-start" &&
          "start-0 top-0 -translate-y-1/2 ltr:-translate-x-1/2 rtl:translate-x-1/2",
        position === "bottom-end" &&
          "bottom-0 end-0 translate-y-1/2 ltr:translate-x-1/2 rtl:-translate-x-1/2",
      )}
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  );
};

const FeatureCard = ({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) => {
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      data-slot="feature-card"
      className={cn(
        "group relative flex h-full flex-col justify-start gap-6 bg-background px-6 pb-6 pt-8 shadow-xs",
        "bg-[radial-gradient(50%_80%_at_25%_0%,hsl(var(--primary)/0.10),transparent)]",
        className,
      )}
      {...props}
    >
      {/* Pointer-follow spotlight, fades in on hover along --mx/--my. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(circle_200px_at_var(--mx)_var(--my),hsl(var(--primary)/0.16),transparent_70%)]"
      />

      <div className="absolute -inset-y-4 -start-px w-px bg-border" />
      <div className="absolute -inset-y-4 -end-px w-px bg-border" />
      <div className="absolute -inset-x-4 -top-px h-px bg-border" />
      <div className="absolute -inset-x-4 -bottom-px h-px bg-border" />

      {children}
    </div>
  );
};

const Feature08 = ({ badge, title, subtitle, features }: { badge: string; title: string; subtitle: string; features: Feature08Item[] }) => {
  return (
    <section
      data-slot="feature"
      className="flex w-full flex-col justify-center gap-12 bg-background px-6 py-16 md:px-10 md:py-24"
    >
      <div
        data-slot="feature-header"
        className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center"
      >
        <Badge
          variant="outline"
          className="rounded-full bg-card/70 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground"
        >
          {badge}
        </Badge>
        <h2 className="font-serif text-3xl font-medium tracking-tight md:text-4xl lg:text-5xl">
          {title}
        </h2>
        <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
          {subtitle}
        </p>
      </div>

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <FeatureCard key={feature.title}>
            <CrossDecor position="top-start" />
            <CrossDecor position="bottom-end" />
            <div
              data-slot="feature-card-icon"
              className="relative z-10 flex w-fit items-center justify-center rounded-sm border border-border bg-muted/20 p-3 transition-colors duration-300 group-hover:border-primary/50"
            >
              <feature.icon
                aria-hidden
                className="size-5 stroke-[1.5] text-foreground"
              />
            </div>
            <div className="relative z-10 flex flex-col gap-2">
              <h3 className="text-base font-medium text-foreground">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          </FeatureCard>
        ))}
      </div>
    </section>
  );
};

export default Feature08;
