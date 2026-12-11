"use client";

import * as React from "react";
import { useLayoutEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import {
  AppWindow,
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
import LightRunner from "@/components/ui/bridge/light-runner-path";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Props and data                                                      */
/* ------------------------------------------------------------------ */

export interface GlowBridgeProps {
  ctaLabel?: string;
  ctaHref?: string;
}

interface IconItem {
  label: string;
  shortLabel?: string;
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
  { label: "Estimate recovery", shortLabel: "Recovery", icon: RefreshCw },
];

const ROUTE_PATH = "M 236 214 C 340 214, 370 74, 500 74 S 660 214, 764 214";
const ROUTE_VIEW_BOX = { width: 1000, height: 384 };

// Mobile and tablet: crop the empty side margins of the route so the arch fills the phone width.
const MOBILE_VIEW_BOX = { x: 210, width: 580, height: 384 };
const MOBILE_VIEWBOX_ATTR = `${MOBILE_VIEW_BOX.x} 0 ${MOBILE_VIEW_BOX.width} ${MOBILE_VIEW_BOX.height}`;
// The Get Started button sits below the stage, in normal flow, centered under the arch.
// LightRunner only knows a viewBox width and height, so the mobile route is the desktop route shifted left by 210.
const MOBILE_RUNNER_PATH = "M 26 214 C 130 214, 160 74, 290 74 S 450 214, 554 214";
const BULB_FRACTIONS = [0, 0.12, 0.31, 0.5, 0.69, 0.88, 1];
const AGENT_FRACTIONS = [0.12, 0.31, 0.5, 0.69, 0.88];

/** Hand-sampled fallback, used before the browser path is measured (or if SVG APIs are unavailable). */
const FALLBACK_BULB_POINTS = [
  { x: 236, y: 214 },
  { x: 300, y: 194 },
  { x: 400, y: 94 },
  { x: 500, y: 74 },
  { x: 600, y: 94 },
  { x: 700, y: 194 },
  { x: 764, y: 214 },
];

const CARD_WIDTH = "68%";
const ARCH_START_X = "4.5%";
const ARCH_END_X = "95.5%";

/* ------------------------------------------------------------------ */
/* Shared pieces                                                       */
/* ------------------------------------------------------------------ */

/** Measures the bulbs along the route once, so both scenes share the same points. */
function useBulbPoints() {
  const [bulbPoints, setBulbPoints] = useState(FALLBACK_BULB_POINTS);

  useLayoutEffect(() => {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", ROUTE_PATH);
    svg.appendChild(path);
    svg.setAttribute("aria-hidden", "true");
    svg.style.position = "absolute";
    svg.style.width = "0";
    svg.style.height = "0";
    svg.style.overflow = "hidden";
    svg.style.opacity = "0";
    svg.style.pointerEvents = "none";
    document.body.appendChild(svg);

    try {
      const total = path.getTotalLength();
      if (total > 0) {
        setBulbPoints(
          BULB_FRACTIONS.map((fraction) => {
            const point = path.getPointAtLength(total * fraction);
            return { x: point.x, y: point.y };
          })
        );
      }
    } catch {
      // Keep the hand-sampled fallback when SVG measurement is unavailable.
    } finally {
      document.body.removeChild(svg);
    }
  }, []);

  return bulbPoints;
}

function GetStartedButton({
  ctaLabel,
  ctaHref,
  onClick,
  testId,
  className,
}: {
  ctaLabel: string;
  ctaHref: string;
  onClick: (event: React.MouseEvent<HTMLAnchorElement>) => void;
  testId: string;
  className?: string;
}) {
  return (
    <a
      href={ctaHref}
      onClick={onClick}
      data-testid={testId}
      className={cn(
        "group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#F0F8FF]",
        className
      )}
    >
      {ctaLabel}
      <ArrowRight
        className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </a>
  );
}

function PillRow({ item, compact = false, className }: { item: IconItem; compact?: boolean; className?: string }) {
  const Icon = item.icon;
  return (
    <div
      className={cn(
        "flex items-center rounded-full border border-[#E5E7EB] bg-white text-[#3B404B]",
        compact
          ? "gap-0.5 px-0.5 py-1 text-[11px] leading-none tracking-[-0.04em]"
          : "gap-2 px-3 py-2 text-[13px] leading-none",
        className
      )}
    >
      <Icon
        className={cn("shrink-0 text-primary-text", compact ? "size-3" : "size-3.5")}
        strokeWidth={2}
        aria-hidden="true"
      />
      <span className="min-w-0">{item.label}</span>
    </div>
  );
}

function DesktopCard({
  title,
  subline,
  items,
  side,
}: {
  title: string;
  subline?: string;
  items: IconItem[];
  side: "left" | "right";
}) {
  return (
    <div
      className="absolute z-20 -translate-y-1/2 rounded-2xl border border-[#E5E7EB] bg-white p-3 shadow-[0_1px_2px_rgba(22,24,29,0.05)]"
      style={{
        top: "55.73%",
        width: "21.2%",
        ...(side === "left" ? { left: "1.4%" } : { right: "1.4%" }),
      }}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-1/2 h-[3px] w-[10px] -translate-y-1/2 bg-[#BBF7D0]",
          side === "left" ? "left-full" : "right-full"
        )}
      />
      <p className="px-1 font-serif text-sm font-semibold leading-tight text-[#374151]">
        {title}
      </p>
      {subline ? (
        <p className="px-1 pt-0.5 text-[11px] leading-tight text-[#6B7280]">
          {subline}
        </p>
      ) : null}
      <div className="mt-2 flex flex-col gap-1.5">
        {items.map((item) => (
          <PillRow key={item.label} item={item} />
        ))}
      </div>
    </div>
  );
}

function AgentBadge({
  item,
  left,
  top,
  align = "center",
  placement = "below",
  tileClassName,
  iconClassName,
  labelClassName,
  shortOnMobile,
}: {
  item: IconItem;
  left: string;
  top: string;
  align?: "left" | "center" | "right";
  placement?: "above" | "below";
  tileClassName?: string;
  iconClassName?: string;
  labelClassName?: string;
  shortOnMobile?: boolean;
}) {
  const Icon = item.icon;
  return (
    <div
      className="absolute z-20 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
      style={{ left, top }}
    >
      <span
        className={cn(
          "grid size-12 shrink-0 place-items-center rounded-2xl border-2 border-primary/40 bg-white text-primary-text",
          tileClassName
        )}
      >
        <Icon className={cn("size-5", iconClassName)} strokeWidth={2} aria-hidden="true" />
      </span>
      <span
        className={cn(
          "absolute w-max max-w-[96px] text-[11px] font-medium leading-[1.2] text-[#4A4F5A]",
          placement === "below" ? "top-full mt-1.5" : "bottom-full mb-1.5",
          align === "left" && "left-0 text-left",
          align === "center" && "left-1/2 -translate-x-1/2 text-center",
          align === "right" && "right-0 text-right",
          labelClassName
        )}
      >
        {shortOnMobile && item.shortLabel ? (
          <>
            <span className="md:hidden">{item.shortLabel}</span>
            <span className="hidden md:inline">{item.label}</span>
          </>
        ) : (
          item.label
        )}
      </span>
    </div>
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
  bulbPoints,
}: {
  ctaLabel: string;
  ctaHref: string;
  onCtaClick: (event: React.MouseEvent<HTMLAnchorElement>) => void;
  reduced: boolean;
  bulbPoints: Array<{ x: number; y: number }>;
}) {
  return (
    <div className="relative mx-auto aspect-[1000/384] w-full max-w-[1000px] overflow-hidden rounded-[28px] border border-[#E5E7EB] bg-[#F0F8FF]">
      {/* Faint perspective floor grid, fading upward into the scene. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-1/2 overflow-hidden"
        style={{
          WebkitMaskImage:
            "linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 45%, transparent 92%)",
          maskImage:
            "linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 45%, transparent 92%)",
        }}
      >
        <div
          className="absolute bottom-0 left-1/2 h-[230%] w-[190%] -translate-x-1/2"
          style={{
            transform: "perspective(520px) rotateX(64deg)",
            transformOrigin: "bottom center",
            backgroundImage:
              "linear-gradient(to right, #E5E7EB 1px, transparent 1px), linear-gradient(to bottom, #E5E7EB 1px, transparent 1px)",
            backgroundSize: "46px 38px",
            opacity: 0.65,
          }}
        />
      </div>

      {/* Pale blue bridge span under the light route. */}
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox={`0 0 ${ROUTE_VIEW_BOX.width} ${ROUTE_VIEW_BOX.height}`}
        className="pointer-events-none absolute inset-0 z-0 size-full"
      >
        <rect x={326} y={164} width={12} height={170} fill="#BBF7D0" />
        <rect x={662} y={164} width={12} height={170} fill="#BBF7D0" />
        <path
          d={ROUTE_PATH}
          fill="none"
          stroke="#BBF7D0"
          strokeWidth={30}
          strokeLinecap="round"
        />
        <path
          d={ROUTE_PATH}
          fill="none"
          stroke="#BBF7D0"
          strokeWidth={2}
          strokeLinecap="round"
          opacity={0.9}
        />
      </svg>

      {/* Static route line, also visible when WebGL is unavailable */}
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox={`0 0 ${ROUTE_VIEW_BOX.width} ${ROUTE_VIEW_BOX.height}`}
        className="pointer-events-none absolute inset-0 z-[5] size-full"
      >
        <path
          d={ROUTE_PATH}
          fill="none"
          stroke="#BBF7D0"
          strokeWidth={5}
          strokeLinecap="round"
        />
      </svg>

      {/* Glowing flow path */}
      <LightRunner
        className="pointer-events-none absolute inset-0 z-10"
        path={ROUTE_PATH}
        viewBox={ROUTE_VIEW_BOX}
        bulbs={BULB_FRACTIONS}
        strokeWidth={5}
        baseOpacity={0.9}
        baseColor="#BBF7D0"
        lightColor="#22c55e"
        glowColor="#22c55e"
        bulbColor="#22c55e"
        speed={0.14}
        runners={2}
        tailLength={160}
        glowRadius={10}
        glowStrength={0.6}
        playback={!reduced}
      />

      {/* Budget spent */}
      <DesktopCard title="Budget spent" items={SPEND} side="left" />

      {/* Revenue claimed */}
      <DesktopCard
        title="Revenue claimed"
        subline="from qualified leads"
        items={REVENUE}
        side="right"
      />

      {/* Agent automation badges sitting on the bulbs */}
      {AGENTS.map((item, index) => {
        const bulbIndex = BULB_FRACTIONS.indexOf(AGENT_FRACTIONS[index]);
        const point = bulbPoints[bulbIndex] ?? FALLBACK_BULB_POINTS[bulbIndex];
        return (
          <AgentBadge
            key={item.label}
            item={item}
            left={`${(point.x / ROUTE_VIEW_BOX.width) * 100}%`}
            top={`${(point.y / ROUTE_VIEW_BOX.height) * 100}%`}
            align="center"
          />
        );
      })}

      {/* Call to action under the middle of the bridge */}
      <div
        className="absolute z-30 -translate-x-1/2 -translate-y-1/2"
        style={{ left: "50%", top: "72.4%" }}
      >
        <GetStartedButton
          ctaLabel={ctaLabel}
          ctaHref={ctaHref}
          onClick={onCtaClick}
          testId="button-bridge-get-started"
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Mobile scene                                                        */
/* ------------------------------------------------------------------ */

function MobileCard({
  title,
  subline,
  items,
  side,
}: {
  title: string;
  subline?: string;
  items: IconItem[];
  side: "left" | "right";
}) {
  return (
    <div className={cn("flex", side === "right" ? "justify-end" : "justify-start")}>
      <div
        className="rounded-2xl border border-[#E5E7EB] bg-white p-3 shadow-[0_1px_2px_rgba(22,24,29,0.05)] md:p-4"
        style={{ width: CARD_WIDTH }}
      >
        <p className="font-serif text-sm font-semibold text-[#374151] md:text-base">{title}</p>
        {subline ? <p className="mt-0.5 text-xs leading-4 text-[#6B7280]">{subline}</p> : null}
        <div className={cn("mt-2 grid gap-1.5", items.length === 4 ? "grid-cols-2" : "grid-cols-1")}>
          {items.map((item) => (
            <PillRow key={item.label} item={item} className="gap-1.5 px-2.5 py-1.5 text-xs md:px-3 md:py-2 md:text-[13px]" />
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileScene({
  ctaLabel,
  ctaHref,
  onCtaClick,
  reduced,
  bulbPoints,
}: {
  ctaLabel: string;
  ctaHref: string;
  onCtaClick: (event: React.MouseEvent<HTMLAnchorElement>) => void;
  reduced: boolean;
  bulbPoints: Array<{ x: number; y: number }>;
}) {
  return (
    <div className="mx-auto flex w-full max-w-[440px] flex-col md:max-w-[620px]">
      {/* Budget spent, above the left end of the bridge */}
      <MobileCard title="Budget spent" items={SPEND} side="left" />

      {/* Horizontal arched bridge */}
      <div className="relative aspect-[580/384] w-full">
        {/* Pale blue piers and bridge span under the light route. */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox={MOBILE_VIEWBOX_ATTR}
          className="pointer-events-none absolute inset-0 z-0 size-full"
        >
          <rect x={326} y={164} width={12} height={170} fill="#BBF7D0" />
          <rect x={662} y={164} width={12} height={170} fill="#BBF7D0" />
          <path d={ROUTE_PATH} fill="none" stroke="#BBF7D0" strokeWidth={30} strokeLinecap="round" />
        </svg>

        {/* Static route line, also visible when WebGL is unavailable */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox={MOBILE_VIEWBOX_ATTR}
          className="pointer-events-none absolute inset-0 z-[5] size-full"
        >
          <path d={ROUTE_PATH} fill="none" stroke="#BBF7D0" strokeWidth={5} strokeLinecap="round" />
        </svg>

        {/* Feed lines: budget card down into the left end, right end down into the revenue card */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 z-0 w-[2px] -translate-x-1/2 rounded-full bg-[#BBF7D0]"
          style={{ left: ARCH_START_X, height: "55.73%" }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 z-0 w-[2px] -translate-x-1/2 rounded-full bg-[#BBF7D0]"
          style={{ left: ARCH_END_X, top: "55.73%" }}
        />

        {/* Glowing flow path */}
        <LightRunner
          className="pointer-events-none absolute inset-0 z-10"
          path={MOBILE_RUNNER_PATH}
          viewBox={MOBILE_VIEW_BOX}
          bulbs={BULB_FRACTIONS}
          strokeWidth={5}
          baseOpacity={0.9}
          baseColor="#BBF7D0"
          lightColor="#22c55e"
          glowColor="#22c55e"
          bulbColor="#22c55e"
          speed={0.14}
          runners={2}
          tailLength={160}
          glowRadius={10}
          glowStrength={0.6}
          playback={!reduced}
        />

        {/* Agent automation badges sitting on the bulbs */}
        {AGENTS.map((item, index) => {
          const bulbIndex = BULB_FRACTIONS.indexOf(AGENT_FRACTIONS[index]);
          const point = bulbPoints[bulbIndex] ?? FALLBACK_BULB_POINTS[bulbIndex];
          return (
            <AgentBadge
              key={item.label}
              item={item}
              left={`${((point.x - MOBILE_VIEW_BOX.x) / MOBILE_VIEW_BOX.width) * 100}%`}
              top={`${(point.y / MOBILE_VIEW_BOX.height) * 100}%`}
              align="center"
              placement="below"
              tileClassName="size-9 rounded-xl md:size-11 md:rounded-2xl"
              iconClassName="size-4 md:size-5"
              labelClassName="md:max-w-[120px] md:text-[12px]"
              shortOnMobile
            />
          );
        })}

            {/* Call to action under the middle of the bridge */}
            <div
              className="absolute z-30 -translate-x-1/2 -translate-y-1/2"
              style={{ left: "50%", top: "72.4%" }}
            >
              <GetStartedButton
                ctaLabel={ctaLabel}
                ctaHref={ctaHref}
                onClick={onCtaClick}
                testId="button-bridge-get-started-mobile"
                className="h-11 px-5 text-sm md:h-12 md:px-6"
              />
            </div>
      </div>

      {/* Revenue claimed, below the right end of the bridge */}
      <MobileCard title="Revenue claimed" subline="from qualified leads" items={REVENUE} side="right" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Exported component                                                  */
/* ------------------------------------------------------------------ */

export function GlowBridge({
  ctaLabel = "Get Started",
  ctaHref = "#get-started",
}: GlowBridgeProps) {
  const reducedMotion = useReducedMotion();
  const reduced = !!reducedMotion;
  const bulbPoints = useBulbPoints();

  const handleCtaClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!ctaHref.startsWith("#")) return;
    const target = document.getElementById(ctaHref.slice(1));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  };

  return (
    <div
      data-testid="bridge-glow"
      role="group"
      aria-label="Bridge diagram: budget spent crosses the agent team to become revenue claimed"
      className="w-full font-sans"
    >
      <div className="hidden lg:block">
        <DesktopScene
          ctaLabel={ctaLabel}
          ctaHref={ctaHref}
          onCtaClick={handleCtaClick}
          reduced={reduced}
          bulbPoints={bulbPoints}
        />
      </div>

      <div className="lg:hidden">
        <MobileScene
          ctaLabel={ctaLabel}
          ctaHref={ctaHref}
          onCtaClick={handleCtaClick}
          reduced={reduced}
          bulbPoints={bulbPoints}
        />
      </div>
    </div>
  );
}

export default GlowBridge;
