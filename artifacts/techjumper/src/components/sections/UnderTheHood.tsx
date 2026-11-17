// 21st.dev: "Feature Grid Spotlight Cards" by mohammadshehadeh (Hirael feature-08), restyled to green
// This is the ONLY section on the site that uses technical / AI jargon.
import { Brain, Library, Layers, DatabaseZap, Search, Wand2, Network, ShieldCheck } from 'lucide-react';
import Feature08 from '@/components/ui/feature-08';

const features = [
  { icon: Brain, title: 'Persistent memory', description: 'Systems that remember your clients, preferences and past decisions across every interaction.' },
  { icon: Library, title: 'Knowledge layers', description: 'Your documents, data and house rules organized into structured layers the system can reason over.' },
  { icon: Layers, title: 'Context engineering', description: 'Precisely assembled context for every task, so outputs stay relevant and consistent.' },
  { icon: DatabaseZap, title: 'Token & context caching', description: 'Reusing what has already been processed to cut latency and cost on repeated work.' },
  { icon: Search, title: 'Retrieval over your own data', description: 'Answers grounded in your records, not in guesses.' },
  { icon: Wand2, title: 'Fine-tuned skills', description: 'Narrow, purpose-built capabilities tuned to one job in one industry.' },
  { icon: Network, title: 'Model orchestration', description: 'Routing each step to the right frontier model for the job, with fallbacks when one falls short.' },
  { icon: ShieldCheck, title: 'Evaluation & guardrails', description: 'Test suites, review gates and safety rails, so every change is measured before it ships.' },
];

export function UnderTheHood() {
  return (
    <div id="under-the-hood" className="scroll-mt-14">
      <Feature08
        badge="Under the hood"
        title="The engineering behind the custom work"
        subtitle="Most of what we build you will never see. For the technically curious, here is what sits underneath."
        features={features}
      />
    </div>
  );
}
