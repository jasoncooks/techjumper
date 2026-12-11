// Adapted from Cairn Agents Landing by Kedhareswer Naidu, MIT licence.
// Copy, lead sources and example conversations for the TechJumper leads page.

export type VoiceLink = { label: string; href: string };

export type VoiceIconKey =
  | 'megaphone'
  | 'window'
  | 'users'
  | 'briefcase'
  | 'inbox'
  | 'message'
  | 'filter'
  | 'calendar'
  | 'refresh'
  | 'check'
  | 'repeat';

export type VoiceScenario = {
  label: string;
  alert: string;
  reply: string;
  replyLink: VoiceLink;
  voice: string;
};

export type VoiceList = {
  label: string;
  href: string;
};

export type VoiceColumn = {
  title: string;
  links: VoiceList[];
};

export type VoiceBridgeItem = {
  label: string;
  icon: VoiceIconKey;
};

export type VoiceCanvasStepId =
  | 'intake'
  | 'follow-up'
  | 'qualify'
  | 'booking'
  | 'estimate';

export type VoiceCanvasStep = {
  id: VoiceCanvasStepId;
  title: string;
  text: string;
};

export type VoiceCallLine = {
  who: 'caller' | 'agent';
  text: string;
  memory?: string;
  mood: number;
};

export type VoiceCall = {
  caller: string;
  topic: string;
  memory: string[];
  outcome: string;
  lines: VoiceCallLine[];
};

export const VOICE_SCENARIOS: VoiceScenario[] = [
  {
    label: 'Missed call',
    alert: 'Missed call from a new number at 6:40 PM.',
    reply:
      'I texted them back right away, got the job details and offered two open times.',
    replyLink: { label: 'See how', href: '#product' },
    voice: 'Hi, I need a quote for a kitchen remodel.',
  },
  {
    label: 'Old estimate',
    alert: 'Kitchen remodel quote, sent 41 days ago, no reply.',
    reply:
      'I followed up about the open estimate. They are still interested and want to talk timing.',
    replyLink: { label: 'Hear a call', href: '#demo' },
    voice: 'Thursday at 10 works for me.',
  },
  {
    label: 'Web form',
    alert: 'New web inquiry: a homeowner needs a roof repair quote.',
    reply:
      'I replied right away, asked what they need and booked an estimate visit.',
    replyLink: { label: 'See how', href: '#product' },
    voice: 'Can someone come out this week?',
  },
];

export const LEAD_SOURCES_LABEL =
  'Calls, forms, and old estimates all come into one agent system. Nothing sits untouched.';

export const LEAD_SOURCES = [
  'Calls',
  'Missed calls',
  'Web forms',
  'QR codes',
  'Old estimates',
  'Open leads',
  'Follow up',
  'Booked jobs',
  'Signed estimates',
  'Repeat customers',
];

export const BRIDGE = {
  kicker: 'The bridge',
  heading: 'The bridge between lead and revenue.',
};

export const BRIDGE_SPEND: VoiceBridgeItem[] = [
  { label: 'Paid ads', icon: 'megaphone' },
  { label: 'Software', icon: 'window' },
  { label: 'Salaries', icon: 'users' },
  { label: 'Agencies', icon: 'briefcase' },
];

export const BRIDGE_AGENTS: VoiceBridgeItem[] = [
  { label: 'Intake', icon: 'inbox' },
  { label: 'Follow-up', icon: 'message' },
  { label: 'Qualify', icon: 'filter' },
  { label: 'Booking', icon: 'calendar' },
  { label: 'Estimate recovery', icon: 'refresh' },
];

export const BRIDGE_REVENUE: VoiceBridgeItem[] = [
  { label: 'Booked jobs', icon: 'calendar' },
  { label: 'Signed estimates', icon: 'check' },
  { label: 'Repeat customers', icon: 'repeat' },
];

export const CANVAS_COPY = {
  kicker: 'How it works',
  heading: 'Every lead gets sorted, worked, and covered',
  title: 'The agent system',
  text: 'Calls, forms, and old estimates all come into one agent system. Nothing sits untouched.',
};

export const CANVAS_STEPS: VoiceCanvasStep[] = [
  {
    id: 'intake',
    title: 'Intake',
    text: 'Takes in the new lead.',
  },
  {
    id: 'follow-up',
    title: 'Follow-up',
    text: 'Works the lead or the open estimate.',
  },
  {
    id: 'qualify',
    title: 'Qualify',
    text: 'Asks what they need before anyone picks up the phone.',
  },
  {
    id: 'booking',
    title: 'Booking',
    text: 'Puts the appointment on your calendar.',
  },
  {
    id: 'estimate',
    title: 'Estimate recovery',
    text: 'Works the open estimates already on hand.',
  },
];

export const ESTIMATE_LOG = [
  'Loaded 3 unsold estimates from the last 6 months',
  'Example: kitchen remodel quote, sent 41 days ago, no reply',
  'Agent follows up with the homeowner about the open estimate',
  'Homeowner replies: still interested, wants to talk timing',
  'Offers two open slots from your calendar',
  'Homeowner picks Thursday 10:00 AM',
  'Appointment added to your calendar and you get a heads up',
];

export const CALL_COPY = {
  kicker: 'Listen in',
  title: 'Instant follow-up,\nno one has to be at a desk.',
  text: 'An example call, start to finish.',
};

export const CALL_DATA: VoiceCall = {
  caller: 'Example homeowner',
  topic: 'Missed call · example',
  memory: ['Called earlier, no answer', 'Asked about a kitchen remodel'],
  outcome: 'Estimate visit booked for Thursday, 10:00 AM · example',
  lines: [
    {
      who: 'caller',
      mood: -0.4,
      text: 'Hi, I called earlier and nobody picked up. I need a quote for a kitchen remodel.',
    },
    {
      who: 'agent',
      mood: -0.1,
      memory: 'Missed call at 6:40 PM',
      text: 'Thanks for calling back. I can help with that. Is this for the whole kitchen or just the cabinets?',
    },
    {
      who: 'caller',
      mood: 0.1,
      text: 'The whole kitchen. We want to start in the spring.',
    },
    {
      who: 'agent',
      mood: 0.5,
      memory: 'Two open times this week',
      text: 'Great. I can have someone come out for an estimate on Wednesday at 2 PM or Thursday at 10 AM. Which works better?',
    },
    {
      who: 'caller',
      mood: 0.85,
      text: 'Thursday at 10 works for me.',
    },
    {
      who: 'agent',
      mood: 0.9,
      text: 'You are booked for Thursday at 10 AM. You will get a text reminder the day before.',
    },
  ],
};

export const CTA_COPY = {
  kicker: 'Get started',
  title: 'Free discovery call.',
  check: 'Free discovery call',
};
