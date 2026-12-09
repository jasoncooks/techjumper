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
      badge="TechJumper · Leads"
      title="The bridge between lead and conversion has never been [[more of an opportunity]]."
      subtitle="Helping companies get the most out of their leads."
      bridgeCtaLabel="Get Started"
      bridgeCtaHref="#get-started"
    />
  );
}
