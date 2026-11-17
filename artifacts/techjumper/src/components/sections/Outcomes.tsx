// 21st.dev: "Bento Feature Grid" by ln-dev7 (bento-01)
import { Clock, ShieldCheck, Zap, BarChart3 } from 'lucide-react';
import Bento01 from '@/components/ui/bento-01';

const tiles = [
  { icon: Clock, label: 'Hours back', body: 'Recurring manual work comes out of your team\'s week, measured against a baseline we set together.' },
  { icon: ShieldCheck, label: 'Fewer errors', body: 'Handoffs and re-keying get tightened up so mistakes are caught before they cost you.' },
  { icon: Zap, label: 'Faster turnaround', body: 'Close, scheduling and response times get shorter, with before-and-after numbers you can check.' },
  { icon: BarChart3, label: 'Clear reporting', body: 'You see what changed, what it is worth, and what we would tackle next.' },
];

export function Outcomes() {
  return (
    <div id="outcomes" className="scroll-mt-14 bg-muted/30 border-y border-border">
      <Bento01 eyebrow="Outcomes" title="Measured in outcomes, not deliverables." tiles={tiles} />
    </div>
  );
}
