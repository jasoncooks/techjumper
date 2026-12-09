import { useRef, type ComponentType, type RefObject } from 'react';
import { Cloud, CreditCard, Database, Landmark, Shield, Wallet } from 'lucide-react';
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
      <span className="text-[11px] leading-none text-muted-foreground">{label}</span>
    </div>
  );
}

export function KlyvBeamSection() {
  const container = useRef<HTMLDivElement>(null);
  const wallet = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const bank = useRef<HTMLDivElement>(null);
  const core = useRef<HTMLDivElement>(null);
  const ledger = useRef<HTMLDivElement>(null);
  const vault = useRef<HTMLDivElement>(null);

  return (
    <section
      id="klyv-animated-beam"
      aria-label="Klyv Animated Beam"
      className="relative bg-background px-5 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto w-full max-w-3xl">
        <p className="mb-4 text-sm text-muted-foreground">Klyv Animated Beam</p>

        <div
          ref={container}
          className={cn(
            'relative flex w-full items-center justify-between gap-4 overflow-hidden rounded-2xl border border-border bg-card p-6',
            'sm:gap-6 sm:p-8',
          )}
        >
          <div className="flex flex-col gap-8">
            <BeamNode nodeRef={wallet} icon={Wallet} label="Wallet" />
            <BeamNode nodeRef={card} icon={CreditCard} label="Cards" />
            <BeamNode nodeRef={bank} icon={Landmark} label="Bank" />
          </div>

          <BeamNode nodeRef={core} icon={Cloud} label="Core" />

          <div className="flex flex-col gap-8">
            <BeamNode nodeRef={ledger} icon={Database} label="Ledger" />
            <BeamNode nodeRef={vault} icon={Shield} label="Vault" />
          </div>

          <AnimatedBeam containerRef={container} fromRef={wallet} toRef={core} curvature={-34} duration={2.6} />
          <AnimatedBeam containerRef={container} fromRef={card} toRef={core} curvature={0} duration={2.6} delay={0.5} />
          <AnimatedBeam containerRef={container} fromRef={bank} toRef={core} curvature={34} duration={2.6} delay={1} />
          <AnimatedBeam containerRef={container} fromRef={core} toRef={ledger} curvature={-28} duration={2.2} delay={0.8} />
          <AnimatedBeam containerRef={container} fromRef={core} toRef={vault} curvature={28} duration={2.2} delay={1.4} />
        </div>
      </div>
    </section>
  );
}
