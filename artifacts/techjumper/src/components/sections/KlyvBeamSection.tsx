import { useRef, type ReactNode, type RefObject } from 'react';
import {
  ClipboardList,
  DollarSign,
  DoorOpen,
  FileSignature,
  FileText,
  MessageCircleReply,
  Phone,
  QrCode,
  UserPlus,
  type LucideIcon,
} from 'lucide-react';
import gmailLogo from '@/assets/brand-logos/gmail.svg';
import outlookLogo from '@/assets/brand-logos/outlook.svg';
import calendlyLogo from '@/assets/brand-logos/calendly.svg';
import { AnimatedBeam } from '@/components/ui/klyv-animated-beam';
import { cn } from '@/lib/utils';


/* --------------------------------------------------------------------------
 * Brand-style flat marks, drawn inline so no remote assets are needed.
 * -------------------------------------------------------------------------- */

function GmailMark() {
  // Official brand logo (local SVG file, see src/assets/brand-logos).
  return <img src={gmailLogo} alt="" aria-hidden="true" draggable={false} className="h-[20px] w-[26px] object-contain lg:h-[22px] lg:w-[29px]" />;
}

function OutlookMark() {
  // Official brand logo (local SVG file, see src/assets/brand-logos).
  return <img src={outlookLogo} alt="" aria-hidden="true" draggable={false} className="h-[26px] w-[28px] object-contain lg:h-[28px] lg:w-[30px]" />;
}

function CalendlyMark() {
  // Official brand logo (local SVG file, see src/assets/brand-logos).
  return <img src={calendlyLogo} alt="" aria-hidden="true" draggable={false} className="h-[26px] w-[26px] object-contain lg:h-[28px] lg:w-[28px]" />;
}

function SmsMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" aria-hidden="true" focusable="false">
      <path
        fill="#34C759"
        d="M12 3.4c5.2 0 9.4 3.3 9.4 7.4s-4.2 7.4-9.4 7.4c-.9 0-1.8-.1-2.6-.3l-4.7 2.4 1.1-3.7c-1.9-1.4-3.2-3.4-3.2-5.8 0-4.1 4.2-7.4 9.4-7.4Z"
      />
      <circle cx="8.2" cy="10.9" r="1.15" fill="#FFFFFF" />
      <circle cx="12" cy="10.9" r="1.15" fill="#FFFFFF" />
      <circle cx="15.8" cy="10.9" r="1.15" fill="#FFFFFF" />
    </svg>
  );
}

/* --------------------------------------------------------------------------
 * Node shells
 * -------------------------------------------------------------------------- */

const TRACK_BLUE = '#D9E2F5';

const circleSizes = {
  sm: 'h-10 w-10',
  md: 'h-10 w-10 lg:h-12 lg:w-12',
  lg: 'h-14 w-14 lg:h-16 lg:w-16',
};

const iconSizes = {
  sm: 'h-4 w-4',
  md: 'h-[18px] w-[18px] lg:h-5 lg:w-5',
  lg: 'h-6 w-6',
};

interface NodeShellProps {
  nodeRef: RefObject<HTMLDivElement | null>;
  label: string;
  children: ReactNode;
  size?: keyof typeof circleSizes;
  circleClassName?: string;
  labelClassName?: string;
  compact?: boolean;
  circleRef?: RefObject<HTMLDivElement | null>;
}

function NodeShell({ nodeRef, label, children, size = 'md', circleClassName, labelClassName, compact = false, circleRef }: NodeShellProps) {
  return (
    <div ref={nodeRef} className="relative z-10 flex flex-col items-center gap-1.5">
      <div
        ref={circleRef}
        className={cn(
          'flex shrink-0 items-center justify-center rounded-full',
          compact ? 'h-9 w-9' : circleSizes[size],
          circleClassName,
        )}
      >
        {children}
      </div>
      <span
        className={cn(
          'whitespace-nowrap text-center text-[12px] leading-none text-muted-foreground',
          compact && 'text-[10px] sm:text-[12px]',
          labelClassName,
        )}
      >
        {label}
      </span>
    </div>
  );
}

interface SourceNodeProps {
  nodeRef: RefObject<HTMLDivElement | null>;
  icon: LucideIcon;
  label: string;
  size?: keyof typeof circleSizes;
  compact?: boolean;
  iconClassName?: string;
  circleRef?: RefObject<HTMLDivElement | null>;
}

function SourceNode({ nodeRef, icon: Icon, label, size = 'md', compact = false, iconClassName, circleRef }: SourceNodeProps) {
  return (
    <NodeShell nodeRef={nodeRef} label={label} size={size} compact={compact} circleRef={circleRef} circleClassName="border border-border bg-card text-foreground">
      <Icon className={cn(iconSizes[size], iconClassName)} strokeWidth={1.7} aria-hidden />
    </NodeShell>
  );
}

interface ChannelNodeProps {
  nodeRef: RefObject<HTMLDivElement | null>;
  label: string;
  size?: keyof typeof circleSizes;
  children: ReactNode;
  circleRef?: RefObject<HTMLDivElement | null>;
}

function ChannelNode({ nodeRef, label, size = 'md', circleRef, children }: ChannelNodeProps) {
  return (
    <NodeShell nodeRef={nodeRef} label={label} size={size} circleRef={circleRef} circleClassName="border border-border bg-white">
      {children}
    </NodeShell>
  );
}

interface OutcomeNodeProps {
  nodeRef: RefObject<HTMLDivElement | null>;
  icon: LucideIcon;
  label: string;
  size?: keyof typeof circleSizes;
  circleRef?: RefObject<HTMLDivElement | null>;
}

function OutcomeNode({ nodeRef, icon: Icon, label, size = 'md', circleRef }: OutcomeNodeProps) {
  return (
    <NodeShell
      nodeRef={nodeRef}
      circleRef={circleRef}
      label={label}
      size={size}
      circleClassName="border border-[#1E4FD6]/15 bg-[#EDF3FF] text-[#1E4FD6]"
    >
      <Icon className={iconSizes[size]} strokeWidth={1.8} aria-hidden />
    </NodeShell>
  );
}

function HubNode({ nodeRef, circleRef }: { nodeRef: RefObject<HTMLDivElement | null>; circleRef?: RefObject<HTMLDivElement | null> }) {
  return (
    <NodeShell
      nodeRef={nodeRef}
      circleRef={circleRef}
      label="TechJumper"
      size="lg"
      circleClassName="bg-[#1E4FD6] ring-4 ring-[#1E4FD6]/10"
      labelClassName="font-semibold text-foreground"
    >
      <span className="block h-3.5 w-3.5 rounded-[2px] bg-white" aria-hidden="true" />
    </NodeShell>
  );
}

/* Refs are declared once per layout so each breakpoint has independent endpoints. */
function useBeamRefs(): Record<'calls' | 'forms' | 'qr' | 'estimates' | 'signups' | 'walkins' | 'gmail' | 'outlook' | 'calendly' | 'sms' | 'hub' | 'followed' | 'quotes' | 'revenue', RefObject<HTMLDivElement | null>> {
  return {
    calls: useRef<HTMLDivElement>(null),
    forms: useRef<HTMLDivElement>(null),
    qr: useRef<HTMLDivElement>(null),
    estimates: useRef<HTMLDivElement>(null),
    signups: useRef<HTMLDivElement>(null),
    walkins: useRef<HTMLDivElement>(null),
    gmail: useRef<HTMLDivElement>(null),
    outlook: useRef<HTMLDivElement>(null),
    calendly: useRef<HTMLDivElement>(null),
    sms: useRef<HTMLDivElement>(null),
    hub: useRef<HTMLDivElement>(null),
    followed: useRef<HTMLDivElement>(null),
    quotes: useRef<HTMLDivElement>(null),
    revenue: useRef<HTMLDivElement>(null),
  };
}

export function LeadBeamDiagram() {
  const desktop = useBeamRefs();
  const desktopCanvas = useRef<HTMLDivElement>(null);
  const mobile = useBeamRefs();
  const mobileCircle = useBeamRefs();
  const mobileCanvas = useRef<HTMLDivElement>(null);

  return (
    <div className="mt-5 w-full overflow-hidden rounded-2xl border border-border bg-card px-3 py-5 sm:mt-6 sm:px-5 sm:py-6 lg:px-6">
      {/* Desktop and tablet-landscape: four columns flowing left to right. */}
      <div
        ref={desktopCanvas}
        className="relative hidden h-[500px] w-full items-stretch justify-between lg:flex"
        role="group"
        aria-label="Lead sources flow into channels, into TechJumper, and out to outcomes"
      >
        <div className="flex min-w-0 flex-col justify-between">
          <SourceNode nodeRef={desktop.calls} icon={Phone} label="Calls" />
          <SourceNode nodeRef={desktop.forms} icon={ClipboardList} label="Forms" />
          <SourceNode nodeRef={desktop.estimates} icon={FileSignature} label="Estimates" />
          <SourceNode nodeRef={desktop.signups} icon={UserPlus} label="Sign Ups" />
          <SourceNode nodeRef={desktop.qr} icon={QrCode} label="QR Codes" />
          <SourceNode nodeRef={desktop.walkins} icon={DoorOpen} label="Walk-Ins" />
        </div>

        <div className="flex min-w-0 flex-col justify-between py-10">
          <ChannelNode nodeRef={desktop.gmail} label="Gmail">
            <GmailMark />
          </ChannelNode>
          <ChannelNode nodeRef={desktop.outlook} label="Outlook">
            <OutlookMark />
          </ChannelNode>
          <ChannelNode nodeRef={desktop.calendly} label="Calendly">
            <CalendlyMark />
          </ChannelNode>
          <ChannelNode nodeRef={desktop.sms} label="SMS">
            <SmsMark />
          </ChannelNode>
        </div>

        <div className="flex min-w-0 items-center justify-center">
          <HubNode nodeRef={desktop.hub} />
        </div>

        <div className="flex min-w-0 flex-col justify-center gap-12 lg:gap-16">
          <OutcomeNode nodeRef={desktop.followed} icon={MessageCircleReply} label="Followed Up" />
          <OutcomeNode nodeRef={desktop.quotes} icon={FileText} label="Quotes" />
          <OutcomeNode nodeRef={desktop.revenue} icon={DollarSign} label="Revenue" />
        </div>

        {/* Sources fan into the channels: cubic curves leaving each source to the right. */}
        <AnimatedBeam
          containerRef={desktopCanvas}
          fromRef={desktop.calls}
          toRef={desktop.gmail}
          horizontal
          bend={0.25}
          duration={2.8}
          delay={0}
          pathColor={TRACK_BLUE}
        />
        <AnimatedBeam
          containerRef={desktopCanvas}
          fromRef={desktop.forms}
          toRef={desktop.gmail}
          horizontal
          bend={0.25}
          duration={2.8}
          delay={0.35}
          pathColor={TRACK_BLUE}
        />
        <AnimatedBeam
          containerRef={desktopCanvas}
          fromRef={desktop.estimates}
          toRef={desktop.outlook}
          horizontal
          bend={0.25}
          duration={2.8}
          delay={0.5}
          pathColor={TRACK_BLUE}
        />
        <AnimatedBeam
          containerRef={desktopCanvas}
          fromRef={desktop.signups}
          toRef={desktop.outlook}
          horizontal
          bend={0.25}
          duration={2.8}
          delay={0.8}
          pathColor={TRACK_BLUE}
        />
        <AnimatedBeam
          containerRef={desktopCanvas}
          fromRef={desktop.signups}
          toRef={desktop.calendly}
          horizontal
          bend={-0.25}
          duration={2.8}
          delay={1.1}
          pathColor={TRACK_BLUE}
        />
        <AnimatedBeam
          containerRef={desktopCanvas}
          fromRef={desktop.qr}
          toRef={desktop.sms}
          horizontal
          bend={-0.25}
          duration={2.8}
          delay={0.7}
          pathColor={TRACK_BLUE}
        />
        <AnimatedBeam
          containerRef={desktopCanvas}
          fromRef={desktop.walkins}
          toRef={desktop.sms}
          horizontal
          bend={-0.25}
          duration={2.8}
          delay={0.95}
          pathColor={TRACK_BLUE}
        />
        <AnimatedBeam
          containerRef={desktopCanvas}
          fromRef={desktop.walkins}
          toRef={desktop.calendly}
          horizontal
          bend={0.25}
          duration={2.8}
          delay={1.3}
          pathColor={TRACK_BLUE}
        />

        {/* Every channel feeds the TechJumper hub. */}
        <AnimatedBeam
          containerRef={desktopCanvas}
          fromRef={desktop.gmail}
          toRef={desktop.hub}
          curvature={10}
          duration={2.5}
          delay={0.2}
          pathColor={TRACK_BLUE}
        />
        <AnimatedBeam
          containerRef={desktopCanvas}
          fromRef={desktop.outlook}
          toRef={desktop.hub}
          curvature={4}
          duration={2.5}
          delay={0.6}
          pathColor={TRACK_BLUE}
        />
        <AnimatedBeam
          containerRef={desktopCanvas}
          fromRef={desktop.calendly}
          toRef={desktop.hub}
          curvature={-4}
          duration={2.4}
          delay={0.9}
          pathColor={TRACK_BLUE}
        />
        <AnimatedBeam
          containerRef={desktopCanvas}
          fromRef={desktop.sms}
          toRef={desktop.hub}
          curvature={-10}
          duration={2.6}
          delay={1.2}
          pathColor={TRACK_BLUE}
        />

        {/* The hub pushes three outcomes back out. */}
        <AnimatedBeam
          containerRef={desktopCanvas}
          fromRef={desktop.hub}
          toRef={desktop.followed}
          curvature={8}
          duration={2.2}
          delay={0.3}
          pathColor={TRACK_BLUE}
        />
        <AnimatedBeam
          containerRef={desktopCanvas}
          fromRef={desktop.hub}
          toRef={desktop.quotes}
          curvature={0}
          duration={2.2}
          delay={0.8}
          pathColor={TRACK_BLUE}
        />
        <AnimatedBeam
          containerRef={desktopCanvas}
          fromRef={desktop.hub}
          toRef={desktop.revenue}
          curvature={-8}
          duration={2.2}
          delay={1.3}
          pathColor={TRACK_BLUE}
        />
      </div>


      {/* Mobile and tablet: vertical flow, four stages top to bottom. */}
      <div
        ref={mobileCanvas}
        className="relative mx-auto flex w-full max-w-[520px] flex-col gap-12 lg:hidden"
        role="group"
        aria-label="Lead sources flow into channels, into TechJumper, and out to outcomes"
      >
        <div className="grid grid-cols-6 gap-x-0.5">
              {/* One row on phones so each source reaches the channels without crossing another source. */}
          <SourceNode nodeRef={mobile.calls} icon={Phone} label="Calls" size="md" compact iconClassName="h-4 w-4" circleRef={mobileCircle.calls} />
          <SourceNode nodeRef={mobile.forms} icon={ClipboardList} label="Forms" size="md" compact iconClassName="h-4 w-4" circleRef={mobileCircle.forms} />
          <SourceNode nodeRef={mobile.estimates} icon={FileSignature} label="Estimates" size="md" compact iconClassName="h-4 w-4" circleRef={mobileCircle.estimates} />
          <SourceNode nodeRef={mobile.signups} icon={UserPlus} label="Sign Ups" size="md" compact iconClassName="h-4 w-4" circleRef={mobileCircle.signups} />
          <SourceNode nodeRef={mobile.qr} icon={QrCode} label="QR Codes" size="md" compact iconClassName="h-4 w-4" circleRef={mobileCircle.qr} />
          <SourceNode nodeRef={mobile.walkins} icon={DoorOpen} label="Walk-Ins" size="md" compact iconClassName="h-4 w-4" circleRef={mobileCircle.walkins} />
        </div>

        <div className="grid grid-cols-4 gap-x-1">
          <ChannelNode nodeRef={mobile.gmail} label="Gmail" size="md" circleRef={mobileCircle.gmail}>
            <GmailMark />
          </ChannelNode>
          <ChannelNode nodeRef={mobile.outlook} label="Outlook" size="md" circleRef={mobileCircle.outlook}>
            <OutlookMark />
          </ChannelNode>
          <ChannelNode nodeRef={mobile.calendly} label="Calendly" size="md" circleRef={mobileCircle.calendly}>
            <CalendlyMark />
          </ChannelNode>
          <ChannelNode nodeRef={mobile.sms} label="SMS" size="md" circleRef={mobileCircle.sms}>
            <SmsMark />
          </ChannelNode>
        </div>

        <div className="flex justify-center">
          <HubNode nodeRef={mobile.hub} circleRef={mobileCircle.hub} />
        </div>

        <div className="grid grid-cols-3 gap-x-2">
          <OutcomeNode nodeRef={mobile.followed} icon={MessageCircleReply} label="Followed Up" size="md" circleRef={mobileCircle.followed} />
          <OutcomeNode nodeRef={mobile.quotes} icon={FileText} label="Quotes" size="md" circleRef={mobileCircle.quotes} />
          <OutcomeNode nodeRef={mobile.revenue} icon={DollarSign} label="Revenue" size="md" circleRef={mobileCircle.revenue} />
        </div>

                {/* Sources down into channels: drops out of each source circle, so no label is crossed. */}
            <AnimatedBeam containerRef={mobileCanvas} fromRef={mobile.calls} toRef={mobileCircle.gmail} vertical curvature={0} duration={2.6} delay={0} pathColor={TRACK_BLUE} />
            <AnimatedBeam containerRef={mobileCanvas} fromRef={mobile.forms} toRef={mobileCircle.gmail} vertical curvature={0} duration={2.6} delay={0.3} pathColor={TRACK_BLUE} />
            <AnimatedBeam containerRef={mobileCanvas} fromRef={mobile.estimates} toRef={mobileCircle.outlook} vertical curvature={0} duration={2.6} delay={0.15} pathColor={TRACK_BLUE} />
            <AnimatedBeam containerRef={mobileCanvas} fromRef={mobile.signups} toRef={mobileCircle.outlook} vertical curvature={0} duration={2.6} delay={0.45} pathColor={TRACK_BLUE} />
            <AnimatedBeam containerRef={mobileCanvas} fromRef={mobile.signups} toRef={mobileCircle.calendly} vertical curvature={0} duration={2.6} delay={0.8} pathColor={TRACK_BLUE} />
            <AnimatedBeam containerRef={mobileCanvas} fromRef={mobile.qr} toRef={mobileCircle.sms} vertical curvature={0} duration={2.6} delay={0.55} pathColor={TRACK_BLUE} />
            <AnimatedBeam containerRef={mobileCanvas} fromRef={mobile.walkins} toRef={mobileCircle.sms} vertical curvature={0} duration={2.6} delay={0.7} pathColor={TRACK_BLUE} />
            <AnimatedBeam containerRef={mobileCanvas} fromRef={mobile.walkins} toRef={mobileCircle.calendly} vertical curvature={0} duration={2.6} delay={1.05} pathColor={TRACK_BLUE} />

            {/* Channels down into the hub. */}
        <AnimatedBeam containerRef={mobileCanvas} fromRef={mobile.gmail} toRef={mobileCircle.hub} vertical curvature={0} duration={2.4} delay={0.2} pathColor={TRACK_BLUE} />
        <AnimatedBeam containerRef={mobileCanvas} fromRef={mobile.outlook} toRef={mobileCircle.hub} vertical curvature={0} duration={2.4} delay={0.45} pathColor={TRACK_BLUE} />
        <AnimatedBeam containerRef={mobileCanvas} fromRef={mobile.calendly} toRef={mobileCircle.hub} vertical curvature={0} duration={2.4} delay={0.7} pathColor={TRACK_BLUE} />
        <AnimatedBeam containerRef={mobileCanvas} fromRef={mobile.sms} toRef={mobileCircle.hub} vertical curvature={0} duration={2.4} delay={0.95} pathColor={TRACK_BLUE} />

        {/* Hub down into the outcomes. */}
        <AnimatedBeam containerRef={mobileCanvas} fromRef={mobile.hub} toRef={mobileCircle.followed} vertical curvature={0} duration={2.2} delay={0.3} pathColor={TRACK_BLUE} />
        <AnimatedBeam containerRef={mobileCanvas} fromRef={mobile.hub} toRef={mobileCircle.quotes} vertical curvature={0} duration={2.2} delay={0.65} pathColor={TRACK_BLUE} />
        <AnimatedBeam containerRef={mobileCanvas} fromRef={mobile.hub} toRef={mobileCircle.revenue} vertical curvature={0} duration={2.2} delay={1} pathColor={TRACK_BLUE} />
      </div>
    </div>
  );
}
