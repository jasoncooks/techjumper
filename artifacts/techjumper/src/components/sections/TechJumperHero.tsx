import { CalendarCheck, FileText, RefreshCw } from 'lucide-react';
import { Component, type WorkflowStep } from '@/components/ui/agency-pipeline-hero';

const workflowSteps: WorkflowStep[] = [
  {
    id: 'estimates',
    label: 'Old estimates',
    icon: <FileText />,
    logs: [
      'Loaded 3 unsold estimates from the last 6 months',
      'Example: kitchen remodel quote, sent 41 days ago, no reply',
    ],
  },
  {
    id: 'follow-up',
    label: 'Follow up',
    icon: <RefreshCw />,
    logs: [
      'Agent follows up with the homeowner about the open estimate',
      'Homeowner replies: still interested, wants to talk timing',
      'Offers two open slots from your calendar',
    ],
  },
  {
    id: 'booked',
    label: 'Booked appointment',
    icon: <CalendarCheck />,
    logs: [
      'Homeowner picks Thursday 10:00 AM',
      'Appointment added to your calendar and you get a heads up',
    ],
  },
];

export function TechJumperHero() {
  return (
    <Component
      badge="TechJumper · Estimate recovery for contractors"
      title="Your unsold estimates get worked. [[You pay when an appointment books.]]"
      subtitle="TechJumper's lead gen agents go back through the estimates you already sent, follow up with each homeowner, and keep at it until an appointment lands on your calendar. Your crew keeps doing the work. We work the list."
      primaryCtaLabel="Book a discovery call"
      primaryCtaHref="#get-started"
      secondaryCtaLabel="Run the demo"
      metrics={[
        { value: 'Booked', label: 'you pay when an appointment books' },
        { value: 'Unsold', label: 'estimates you already sent, worked again' },
        { value: 'Calendar', label: 'appointments land on yours' },
      ]}
      pipelineTitle="Estimate recovery pipeline"
      workflowSteps={workflowSteps}
    />
  );
}
