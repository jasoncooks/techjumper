// 21st.dev: "Bento Grid" by kokonutd (restyled to theme tokens)
import { Hammer, Plug, Layers, Gauge } from 'lucide-react';
import { BentoGrid, type BentoItem } from '@/components/ui/bento-grid';

const icon = 'w-4 h-4 text-primary';

const items: BentoItem[] = [
  {
    title: 'Bespoke, never off the shelf',
    description:
      'Every engagement starts from your workflow and ends in something built for it. Nothing is lifted from a template and relabeled.',
    icon: <Hammer className={icon} />,
    status: 'Custom',
    tags: ['Built to order'],
    colSpan: 2,
    hasPersistentHover: true,
  },
  {
    title: 'Plugs into your stack',
    description:
      'We connect to the software your team already lives in. Nothing to migrate and no new login to learn.',
    icon: <Plug className={icon} />,
    status: 'Connected',
    tags: ['Your tools'],
  },
  {
    title: 'Deeper than a chat window',
    description:
      'We are not a chatbot shop or a voice-assistant shop. We build the underlying systems that do the work behind the scenes.',
    icon: <Layers className={icon} />,
    status: 'Deep',
    tags: ['Systems, not widgets'],
  },
  {
    title: 'Run with you, measured against a baseline',
    description:
      'We operate what we build, track it against numbers we agree on up front, and keep tuning it so it keeps earning its place.',
    icon: <Gauge className={icon} />,
    status: 'Measured',
    tags: ['Outcomes first'],
    colSpan: 2,
  },
];

export function WhatWeBuild() {
  return (
    <section id="build" className="scroll-mt-14 px-6 py-24 md:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-primary">What we build</span>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            Custom-tailored solutions, built around your business.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Off-the-shelf tools make you adapt to them. We do the opposite: study how you run, then build the thing that fits.
          </p>
        </div>
        <BentoGrid items={items} />
      </div>
    </section>
  );
}
