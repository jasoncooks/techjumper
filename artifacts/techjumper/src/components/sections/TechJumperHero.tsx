import { CalendarCheck, FileText, RefreshCw } from 'lucide-react';
import { Component, type WorkflowStep } from '@/components/ui/agency-pipeline-hero';

export const workflowSteps: WorkflowStep[] = [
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
      title="The window between lead and conversion has never been [[more of an opportunity]]."
      subtitle="Our custom agent system covers 100% of the leads on hand."
      primaryCtaLabel="Book a discovery call"
      primaryCtaHref="#get-started"
      secondaryCtaLabel="See how it works"
      secondaryCtaHref="#how-it-works"
      metrics={[
        { value: 'Booked', label: 'you pay when an appointment books' },
        { value: 'Unsold', label: 'estimates you already sent, worked again' },
        { value: 'Calendar', label: 'appointments land on yours' },
      ]}
    />
  );
}
