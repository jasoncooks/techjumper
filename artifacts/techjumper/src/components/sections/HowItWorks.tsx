// 21st.dev: "Vertical How It Works Timeline" by ln-dev7
import { Search, Hammer, Gauge } from 'lucide-react';
import HowItWorks02 from '@/components/ui/how-it-works-02';

const steps = [
  {
    icon: Search,
    title: 'Diagnose',
    body: 'We map how work really moves through your business, including the tools, the handoffs and the friction. Then we pick the one problem worth solving first.',
  },
  {
    icon: Hammer,
    title: 'Build',
    body: 'We build a tailored system around that workflow and connect it to the software you already use, so you see it working before you commit further.',
  },
  {
    icon: Gauge,
    title: 'Run',
    body: 'We operate it, watch the numbers and keep improving it. You get a clear read on what changed and what it is worth.',
  },
];

export function HowItWorks() {
  return (
    <div id="how-it-works" className="scroll-mt-14">
      <HowItWorks02 eyebrow="How it works" title="Diagnose. Build. Run." steps={steps} />
    </div>
  );
}
