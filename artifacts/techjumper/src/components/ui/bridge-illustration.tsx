import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  AppWindow,
  ArrowDown,
  ArrowRight,
  Briefcase,
  CalendarCheck,
  FileCheck,
  Filter,
  Inbox,
  Megaphone,
  MessageSquare,
  RefreshCw,
  Repeat,
  Users,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";



/* ------------------------------------------------------------------ */
/* Types and data                                                      */
/* ------------------------------------------------------------------ */

export interface BridgeIllustrationProps {
  /** Label on the primary button sitting under the arch. */
  ctaLabel?: string;
  /** Where that button points. Defaults to the booking section. */
  ctaHref?: string;
  className?: string;
}

interface IconItem {
  label: string;
  icon: LucideIcon;
}

const SPEND: IconItem[] = [
  { label: "Paid ads", icon: Megaphone },
  { label: "Software", icon: AppWindow },
  { label: "Salaries", icon: Users },
  { label: "Agencies", icon: Briefcase },
];

const REVENUE: IconItem[] = [
  { label: "Booked jobs", icon: CalendarCheck },
  { label: "Signed estimates", icon: FileCheck },
  { label: "Repeat customers", icon: Repeat },
];

const AGENTS: IconItem[] = [
  { label: "Intake", icon: Inbox },
  { label: "Follow-up", icon: MessageSquare },
  { label: "Qualify", icon: Filter },
  { label: "Booking", icon: CalendarCheck },
  { label: "Estimate recovery", icon: RefreshCw },
];



/* ------------------------------------------------------------------ */
/* Small pieces                                                        */
/* ------------------------------------------------------------------ */

function Chip({ icon: Icon, label, className }: IconItem & { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex min-w-0 items-center gap-1.5 rounded-lg border border-[#E4E2DC] bg-white px-2 py-1.5 text-xs font-medium leading-none text-[#3B404B]",
        className
      )}
    >
      <Icon className="size-3.5 shrink-0 text-primary" aria-hidden="true" strokeWidth={2} />
      <span className="truncate">{label}</span>
    </span>
  );
}

function AgentBadge({
  icon: Icon,
  label,
  labelAbove = true,
  className,
}: IconItem & { labelAbove?: boolean; className?: string }) {
  return (
    <div className={cn("flex flex-col items-center gap-1.5", className)}>
      {labelAbove ? (
        <span className="text-center text-[11px] font-medium leading-[1.2] text-[#4A4F5A]">{label}</span>
      ) : null}
      <span className="grid size-10 shrink-0 place-items-center rounded-xl border-2 border-primary/40 bg-white text-primary">
        <Icon className="size-[18px]" aria-hidden="true" strokeWidth={2} />
      </span>
      {labelAbove ? null : <span className="text-center text-[11px] font-medium leading-[1.2] text-[#4A4F5A]">{label}</span>}
    </div>
  );
}

function BridgeCta({
  ctaLabel,
  ctaHref,
  onClick,
  className,
  testId,
}: {
  ctaLabel: string;
  ctaHref: string;
  onClick: (event: React.MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
  testId: string;
}) {
  return (
    <a
      href={ctaHref}
      onClick={onClick}
      data-testid={testId}
      className={cn(
        "group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-[0_1px_2px_rgba(22,24,29,0.12)] transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F7F5]",
        className
      )}
    >
      {ctaLabel}
      <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
    </a>
  );
}

/** Blue dots crossing the deck on the desktop scene. */
function DeckDots({ reduced }: { reduced: boolean }) {
  const staticX = [230, 360, 490, 620, 750];

  return (
    <>
      {staticX.map((x, i) =>
        reduced ? (
          <circle key={i} cx={x} cy={196} r={3} fill="#1E4FD6" opacity={0.6} />
        ) : (
          <motion.circle
            key={i}
            cy={196}
            r={3.5}
            fill="#1E4FD6"
            initial={{ cx: 160, opacity: 0 }}
            animate={{ cx: [160, 190, 810, 840], opacity: [0, 1, 1, 0] }}
            transition={{
              duration: 8,
              delay: i * 1.6,
              repeat: Infinity,
              ease: "linear",
              times: [0, 0.06, 0.94, 1],
            }}
          />
        )
      )}
    </>
  );
}

/** Blue dots crossing the compact deck on mobile. */
function TrackDots({ reduced }: { reduced: boolean }) {
  return (
    <>
      {[0, 1, 2, 3, 4].map((i) =>
        reduced ? (
          <span
            key={i}
            aria-hidden="true"
            className="absolute top-0 size-1.5 rounded-full bg-primary"
            style={{ left: `${10 + i * 19}%` }}
          />
        ) : (
          <motion.span
            key={i}
            aria-hidden="true"
            className="absolute top-0 size-1.5 rounded-full bg-primary"
            initial={{ left: "2%", opacity: 0 }}
            animate={{ left: ["2%", "12%", "84%", "92%"], opacity: [0, 1, 1, 0] }}
            transition={{
              duration: 6,
              delay: i * 1.1,
              repeat: Infinity,
              ease: "linear",
              times: [0, 0.1, 0.9, 1],
            }}
          />
        )
      )}
    </>
  );
}



/* ------------------------------------------------------------------ */
/* Desktop scene                                                       */
/* ------------------------------------------------------------------ */

function DesktopScene({
  ctaLabel,
  ctaHref,
  onCtaClick,
  reduced,
}: {
  ctaLabel: string;
  ctaHref: string;
  onCtaClick: (event: React.MouseEvent<HTMLAnchorElement>) => void;
  reduced: boolean;
}) {
  return (
    <div className="relative mx-auto aspect-[1000/440] w-full max-w-[1000px] overflow-hidden rounded-[28px] border border-[#E8E6E0] bg-[#F7F7F5]">
      {/* Flat bridge scene. Uniform scaling keeps the HTML overlays aligned
          with the drawn deck. */}
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 1000 440"
        className="pointer-events-none absolute inset-0 size-full"
      >
        {/* Water */}
        <rect x="0" y="340" width="1000" height="100" fill="#E4ECF6" />
        <line x1="90" y1="372" x2="260" y2="372" stroke="#CFDBEC" strokeWidth="3" strokeLinecap="round" />
        <line x1="420" y1="396" x2="580" y2="396" stroke="#CFDBEC" strokeWidth="3" strokeLinecap="round" />
        <line x1="740" y1="368" x2="910" y2="368" stroke="#CFDBEC" strokeWidth="3" strokeLinecap="round" />

        {/* Banks */}
        <path d="M0 190 H228 L206 340 H0 Z" fill="#E8E5DF" />
        <path d="M1000 190 H772 L794 340 H1000 Z" fill="#E8E5DF" />
        <rect x="0" y="190" width="228" height="6" fill="#DAD6CC" />
        <rect x="772" y="190" width="228" height="6" fill="#DAD6CC" />

        {/* Hangers */}
        {[300, 380, 620, 700].map((x) => {
          const t = (x - 240) / 520;
          const y = 200 + 520 * t * (1 - t);
          return <line key={x} x1={x} y1={202} x2={x} y2={y} stroke="#9DB3EA" strokeWidth="3" />;
        })}

        {/* Arch */}
        <path d="M240 200 Q500 460 760 200" fill="none" stroke="#1E4FD6" strokeWidth="9" strokeLinecap="round" />

        {/* Deck */}
        <rect x="150" y="190" width="700" height="14" rx="3" fill="#DCE5FA" />
        <rect x="150" y="188" width="700" height="4" rx="2" fill="#1E4FD6" />

        <DeckDots reduced={reduced} />
      </svg>

      {/* Left bank */}
      <div className="absolute left-[1.8%] top-[3.5%] w-[23.5%] rounded-2xl border border-[#E3E1DB] bg-white p-3 shadow-[0_1px_2px_rgba(22,24,29,0.05)]">
        <p className="font-serif text-sm font-semibold text-[#22262E]">Budget spent</p>
        <div className="mt-2 grid grid-cols-2 gap-1.5">
          {SPEND.map((item) => (
            <Chip key={item.label} {...item} className="gap-1 px-1.5" />
          ))}
        </div>
      </div>

      {/* Right bank */}
      <div className="absolute right-[1.8%] top-[3.5%] w-[23.5%] rounded-2xl border border-[#E3E1DB] bg-white p-3 shadow-[0_1px_2px_rgba(22,24,29,0.05)]">
        <p className="font-serif text-sm font-semibold text-[#22262E]">Revenue claimed</p>
        <p className="mt-0.5 text-[11px] leading-4 text-[#757B86]">from qualified leads</p>
        <div className="mt-2 flex flex-col gap-1.5">
          {REVENUE.map((item) => (
            <Chip key={item.label} {...item} />
          ))}
        </div>
      </div>

      {/* Agents standing on the deck */}
      <div
        className="absolute left-1/2 flex -translate-x-1/2 -translate-y-full items-end gap-3 pb-1"
        style={{ top: "43%" }}
      >
        {AGENTS.map((item) => (
          <AgentBadge key={item.label} {...item} className="w-[76px]" />
        ))}
      </div>

      {/* Button inside the arch opening */}
      <div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ top: "59.5%" }}>
        <BridgeCta
          ctaLabel={ctaLabel}
          ctaHref={ctaHref}
          onClick={onCtaClick}
          testId="button-bridge-get-started"
        />
      </div>    </div>
  );
}



/* ------------------------------------------------------------------ */
/* Mobile scene                                                        */
/* ------------------------------------------------------------------ */

function MobileScene({
  ctaLabel,
  ctaHref,
  onCtaClick,
  reduced,
}: {
  ctaLabel: string;
  ctaHref: string;
  onCtaClick: (event: React.MouseEvent<HTMLAnchorElement>) => void;
  reduced: boolean;
}) {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-3">
      {/* Budget spent card */}
      <div className="rounded-2xl border border-[#E3E1DB] bg-white p-4">
        <p className="font-serif text-sm font-semibold text-[#22262E]">Budget spent</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {SPEND.map((item) => (
            <Chip key={item.label} {...item} className="text-[13px]" />
          ))}
        </div>
      </div>

      <div className="flex justify-center" aria-hidden="true">
        <span className="grid size-7 place-items-center rounded-full border border-[#E3E1DB] bg-white text-primary">
          <ArrowDown className="size-4" />
        </span>
      </div>

      {/* Compact bridge with the agent row */}
      <div className="rounded-2xl border border-[#E3E1DB] bg-[#F7F7F5] px-3 py-4">
        <div className="relative mx-auto h-1.5 w-full max-w-[320px] rounded-full bg-[#DCE5FA]">
          <TrackDots reduced={reduced} />
        </div>
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 320 48"
          preserveAspectRatio="none"
          className="mx-auto block h-11 w-full max-w-[320px]"
        >
          <path d="M8 2 C 70 54, 250 54, 312 2" fill="none" stroke="#1E4FD6" strokeWidth="5" strokeLinecap="round" />
        </svg>
        <div className="mt-1 flex flex-wrap justify-center gap-x-2 gap-y-4">
          {AGENTS.map((item) => (
            <AgentBadge key={item.label} {...item} labelAbove={false} className="w-[30%] min-w-[88px]" />
          ))}
        </div>
      </div>

      <div className="flex justify-center" aria-hidden="true">
        <span className="grid size-7 place-items-center rounded-full border border-[#E3E1DB] bg-white text-primary">
          <ArrowDown className="size-4" />
        </span>
      </div>

      {/* Revenue claimed card */}
      <div className="rounded-2xl border border-[#E3E1DB] bg-white p-4">
        <p className="font-serif text-sm font-semibold text-[#22262E]">Revenue claimed</p>
        <p className="mt-0.5 text-xs leading-4 text-[#757B86]">from qualified leads</p>
        <div className="mt-3 flex flex-col gap-2">
          {REVENUE.map((item) => (
            <Chip key={item.label} {...item} className="text-[13px]" />
          ))}
        </div>
      </div>

      <div className="mt-1 flex justify-center">
        <BridgeCta
          ctaLabel={ctaLabel}
          ctaHref={ctaHref}
          onClick={onCtaClick}
          testId="button-bridge-get-started-mobile"
        />
      </div>
    </div>
  );
}



/* ------------------------------------------------------------------ */
/* Exported illustration                                               */
/* ------------------------------------------------------------------ */

export function BridgeIllustration({
  ctaLabel = "Get Started",
  ctaHref = "#get-started",
  className,
}: BridgeIllustrationProps) {
  const reduced = !!useReducedMotion();

  const handleCtaClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!ctaHref.startsWith("#")) return;
    const target = document.getElementById(ctaHref.slice(1));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  };

  return (
    <div
      data-testid="bridge-illustration"
      role="group"
      aria-label="Bridge diagram: budget spent crosses the agent team to become revenue claimed"
      className={cn("w-full font-sans", className)}
    >
      <div className="hidden lg:block">
        <DesktopScene ctaLabel={ctaLabel} ctaHref={ctaHref} onCtaClick={handleCtaClick} reduced={reduced} />
      </div>

      <div className="lg:hidden">
        <MobileScene ctaLabel={ctaLabel} ctaHref={ctaHref} onCtaClick={handleCtaClick} reduced={reduced} />
      </div>
    </div>
  );
}

export default BridgeIllustration;
