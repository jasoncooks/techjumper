"use client";

import * as React from "react";
import { useLayoutEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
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

const ROUTE_PATH = "M 236 214 C 340 214, 370 74, 500 74 S 660 214, 764 214";
const ROUTE_VIEW_BOX = { width: 1000, height: 384 };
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

const VERTICAL_PATH = "M 28 22 L 28 198";
const VERTICAL_VIEW_BOX = { width: 56, height: 220 };

/* ------------------------------------------------------------------ */
/* Shared pieces                                                       */
/* ------------------------------------------------------------------ */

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
        "group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F7F5]",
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
        "flex items-center rounded-full border border-[#E3E1DB] bg-white text-[#3B404B]",
        compact
          ? "gap-0.5 px-0.5 py-1 text-[11px] leading-none tracking-[-0.04em]"
          : "gap-2 px-3 py-2 text-[13px] leading-none",
        className
      )}
    >
      <Icon
        className={cn("shrink-0 text-primary", compact ? "size-3" : "size-3.5")}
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
      className="absolute z-20 -translate-y-1/2 rounded-2xl border border-[#E3E1DB] bg-white p-3 shadow-[0_1px_2px_rgba(22,24,29,0.05)]"
      style={{
        top: "55.73%",
        width: "21.2%",
        ...(side === "left" ? { left: "1.4%" } : { right: "1.4%" }),
      }}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-1/2 h-[3px] w-[10px] -translate-y-1/2 bg-[#BCD0F7]",
          side === "left" ? "left-full" : "right-full"
        )}
      />
      <p className="px-1 font-serif text-sm font-semibold leading-tight text-[#22262E]">
        {title}
      </p>
      {subline ? (
        <p className="px-1 pt-0.5 text-[11px] leading-tight text-[#757B86]">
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
}: {
  item: IconItem;
  left: string;
  top: string;
  align?: "left" | "center" | "right";
}) {
  const Icon = item.icon;
  return (
    <div
      className="absolute z-20 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
      style={{ left, top }}
    >
      <span className="grid size-12 shrink-0 place-items-center rounded-2xl border-2 border-primary/40 bg-white text-primary">
        <Icon className="size-5" strokeWidth={2} aria-hidden="true" />
      </span>
      <span
        className={cn(
          "absolute top-full mt-1.5 w-max max-w-[96px] text-[11px] font-medium leading-[1.2] text-[#4A4F5A]",
          align === "left" && "left-0 text-left",
          align === "center" && "left-1/2 -translate-x-1/2 text-center",
          align === "right" && "right-0 text-right"
        )}
      >
        {item.label}
      </span>
    </div>
  );
}

function DownArrow() {
  return (
    <div className="flex justify-center" aria-hidden="true">
      <span className="grid size-6 place-items-center rounded-full border border-[#E3E1DB] bg-white text-primary">
        <ArrowDown className="size-3.5" />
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
}: {
  ctaLabel: string;
  ctaHref: string;
  onCtaClick: (event: React.MouseEvent<HTMLAnchorElement>) => void;
  reduced: boolean;
}) {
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

  return (
    <div className="relative mx-auto aspect-[1000/384] w-full max-w-[1000px] overflow-hidden rounded-[28px] border border-[#E3E1DB] bg-[#F7F7F5]">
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
              "linear-gradient(to right, #E3E1DB 1px, transparent 1px), linear-gradient(to bottom, #E3E1DB 1px, transparent 1px)",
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
        <rect x={326} y={164} width={12} height={170} fill="#DCE5FA" />
        <rect x={662} y={164} width={12} height={170} fill="#DCE5FA" />
        <path
          d={ROUTE_PATH}
          fill="none"
          stroke="#DCE5FA"
          strokeWidth={30}
          strokeLinecap="round"
        />
        <path
          d={ROUTE_PATH}
          fill="none"
          stroke="#DCE5FA"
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
          stroke="#BCD0F7"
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
        baseColor="#BCD0F7"
        lightColor="#1E4FD6"
        glowColor="#1E4FD6"
        bulbColor="#1E4FD6"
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
    <div className="mx-auto flex w-full max-w-md flex-col gap-2.5">
      {/* Budget spent */}
      <div className="rounded-2xl border border-[#E3E1DB] bg-white p-3.5">
        <p className="font-serif text-sm font-semibold text-[#22262E]">Budget spent</p>
        <div className="mt-2.5 grid grid-cols-2 gap-2">
          {SPEND.map((item) => (
            <PillRow key={item.label} item={item} className="py-1.5" />
          ))}
        </div>
      </div>

      <DownArrow />

      {/* Agent rail crossing from spend to revenue */}
      <div className="rounded-2xl border border-[#E3E1DB] bg-[#F7F7F5] p-2.5">
        <div className="grid grid-cols-[56px_minmax(0,1fr)] gap-3">
          <div className="relative h-[220px]">
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
              <svg
                aria-hidden="true"
                focusable="false"
                viewBox={`0 0 ${VERTICAL_VIEW_BOX.width} ${VERTICAL_VIEW_BOX.height}`}
                className="absolute inset-0 size-full"
              >
                <path
                  d={VERTICAL_PATH}
                  fill="none"
                  stroke="#BCD0F7"
                  strokeWidth={7}
                  strokeLinecap="round"
                />
              </svg>
              <LightRunner
                className="absolute inset-0"
                path={VERTICAL_PATH}
                viewBox={VERTICAL_VIEW_BOX}
                bulbs={[0, 0.25, 0.5, 0.75, 1]}
                strokeWidth={4}
                baseOpacity={0.9}
                baseColor="#BCD0F7"
                lightColor="#1E4FD6"
                glowColor="#1E4FD6"
                bulbColor="#1E4FD6"
                speed={0.14}
                runners={2}
                tailLength={90}
                glowRadius={8}
                glowStrength={0.5}
                playback={!reduced}
              />
            </div>
          </div>

          <div className="flex min-w-0 flex-col">
            {AGENTS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex h-11 items-center gap-2.5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl border-2 border-primary/40 bg-white text-primary">
                    <Icon className="size-4" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 text-[13px] font-medium leading-tight text-[#3B404B]">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <DownArrow />

      {/* Revenue claimed */}
      <div className="rounded-2xl border border-[#E3E1DB] bg-white p-3.5">
        <p className="font-serif text-sm font-semibold text-[#22262E]">Revenue claimed</p>
        <p className="mt-0.5 text-xs leading-4 text-[#757B86]">from qualified leads</p>
        <div className="mt-2.5 flex flex-col gap-2">
          {REVENUE.map((item) => (
            <PillRow key={item.label} item={item} className="py-1.5" />
          ))}
        </div>
      </div>

      <div className="mt-1 flex w-full justify-center">
        <GetStartedButton
          ctaLabel={ctaLabel}
          ctaHref={ctaHref}
          onClick={onCtaClick}
          testId="button-bridge-get-started-mobile"
          className="min-h-12 w-full max-w-[320px]"
        />
      </div>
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
        />
      </div>

      <div className="lg:hidden">
        <MobileScene
          ctaLabel={ctaLabel}
          ctaHref={ctaHref}
          onCtaClick={handleCtaClick}
          reduced={reduced}
        />
      </div>
    </div>
  );
}

export default GlowBridge;
