// 21st.dev: "Vertical How It Works Timeline" by ln-dev7
import { Globe, ListOrdered, CheckCircle2 } from 'lucide-react';
import HowItWorks02 from '@/components/ui/how-it-works-02';

const steps = [
  {
    icon: Globe,
    title: 'We scan your digital footprint',
    body: 'Drop in your company URL. We review your website, inquiry flows, booking paths, and public customer touchpoints to spot where revenue leaks and busywork piles up.',
  },
  {
    icon: ListOrdered,
    title: 'We rank every improvement by ROI',
    body: 'Each opportunity is scored by projected return, payback window, and effort—then written in plain business language that matches how your team actually works.',
  },
  {
    icon: CheckCircle2,
    title: 'Review in 15 minutes, act on what pays',
    body: 'Your ranked brief arrives fast with zero obligation. Keep it for your team, or have TechJumper build and plug the highest-return improvement into the tools you already run.',
  },
];

export function HowItWorks() {
  return (
    <HowItWorks02
      eyebrow="How it works"
      title="URL in. ROI-ranked proposals out."
      steps={steps}
    />
  );
}
