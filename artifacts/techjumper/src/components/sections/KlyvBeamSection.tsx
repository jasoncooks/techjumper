import { useRef, type ComponentType, type RefObject } from 'react';
import { Bot, CalendarCheck, ClipboardList, FileText, MessageSquare, Phone } from 'lucide-react';
import { AnimatedBeam } from '@/components/ui/klyv-animated-beam';
import { cn } from '@/lib/utils';

interface BeamNodeProps {
  nodeRef: RefObject<HTMLDivElement | null>;
  icon: ComponentType<{ className?: string; strokeWidth?: number; 'aria-hidden'?: boolean }>;
  label: string;
}

function BeamNode({ nodeRef, icon: Icon, label }: BeamNodeProps) {
  return (
    <div ref={nodeRef} className="relative z-10 flex flex-col items-center gap-1.5">
      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-foreground">
        <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden />
      </div>
      <span className="whitespace-nowrap text-xs leading-none text-muted-foreground sm:text-[11px]">{label}</span>
    </div>
  );
}

export function LeadBeamDiagram() {
  const container = useRef<HTMLDivElement>(null);
  const calls = useRef<HTMLDivElement>(null);
  const forms = useRef<HTMLDivElement>(null);
  const estimates = useRef<HTMLDivElement>(null);
  const agents = useRef<HTMLDivElement>(null);
  const followed = useRef<HTMLDivElement>(null);
  const booked = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={container}
      className={cn(
        'relative mt-5 flex w-full items-center justify-between gap-3 overflow-hidden rounded-2xl border border-border bg-card px-5 py-5 sm:mt-7 sm:gap-6 sm:p-8',
      )}
    >
      <div className="flex flex-col gap-6 sm:gap-8">
        <BeamNode nodeRef={calls} icon={Phone} label="Calls" />
        <BeamNode nodeRef={forms} icon={ClipboardList} label="Forms" />
        <BeamNode nodeRef={estimates} icon={FileText} label="Estimates" />
      </div>

      <BeamNode nodeRef={agents} icon={Bot} label="Agents" />

      <div className="flex flex-col gap-6 sm:gap-8">
        <BeamNode nodeRef={followed} icon={MessageSquare} label="Followed up" />
        <BeamNode nodeRef={booked} icon={CalendarCheck} label="Booked" />
      </div>

      <AnimatedBeam containerRef={container} fromRef={calls} toRef={agents} curvature={-34} duration={2.6} />
      <AnimatedBeam containerRef={container} fromRef={forms} toRef={agents} curvature={0} duration={2.6} delay={0.5} />
      <AnimatedBeam containerRef={container} fromRef={estimates} toRef={agents} curvature={34} duration={2.6} delay={1} />
      <AnimatedBeam containerRef={container} fromRef={agents} toRef={followed} curvature={-28} duration={2.2} delay={0.8} />
      <AnimatedBeam containerRef={container} fromRef={agents} toRef={booked} curvature={28} duration={2.2} delay={1.4} />
    </div>
  );
}
