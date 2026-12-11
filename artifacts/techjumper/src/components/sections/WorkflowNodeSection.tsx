import { useCallback, useEffect, useRef, useState } from 'react';
import { CalendarCheck, Inbox, MessageSquare } from 'lucide-react';
import {
  AgentNodeCard,
  AgentNodeParam,
  AgentNodeParams,
  AgentNodeToggle,
} from '@/components/ui/interactive-ai-agent-workflow-node-card';
import type { NodeStatus } from '@/components/ui/interactive-ai-agent-workflow-node-card';

const DURATIONS = [1800, 2200, 1500]; // how long each step "runs", in milliseconds

const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

function usePrefersReducedMotion(): boolean {
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduce(query.matches);
    const onChange = (e: MediaQueryListEvent) => setReduce(e.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  return reduce;
}

/* ==========================================================================
   Connector: a short vertical line between two stacked nodes. Data seems to
   flow down it while the step before it runs.
   ========================================================================== */

function VerticalConnector({ state, animate }: { state: NodeStatus; animate: boolean }) {
  const color = state === 'error' ? '#DC2626' : state === 'idle' ? '#6B7280' : '#22c55e';

  return (
    <svg
      width={24}
      height={40}
      viewBox="0 0 24 40"
      className="mx-auto my-0.5 h-7 w-auto shrink-0 sm:my-1.5 sm:h-10"
      aria-hidden="true"
    >
      <path
        d="M 12 0 C 12 14, 12 26, 12 40"
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray={state === 'completed' ? undefined : '6 6'}
      >
        {state === 'running' && animate && (
          <animate
            attributeName="stroke-dashoffset"
            from="0"
            to="-24"
            dur="0.7s"
            repeatCount="indefinite"
          />
        )}
      </path>
    </svg>
  );
}

/* ==========================================================================
   Section
   ========================================================================== */

export function WorkflowAgents() {
  const [statuses, setStatuses] = useState<NodeStatus[]>(['idle', 'idle', 'idle']);
  const [selected, setSelected] = useState(0);
  const [toggles, setToggles] = useState({ replyNow: true, saveLead: true, optOut: true, reminder: true });

  const alive = useRef(true);
  const animate = !usePrefersReducedMotion();

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  const setStatus = (index: number, status: NodeStatus) =>
    setStatuses((list) => list.map((s, i) => (i === index ? status : s)));

  // Runs one step, always to completion.
  const runStep = useCallback(async (index: number): Promise<void> => {
    setStatus(index, 'running');
    await wait(DURATIONS[index]);
    if (!alive.current) return;
    setStatus(index, 'completed');
  }, []);

  return (
    <div className="w-full">
      {/* The three nodes, stacked vertically. The column padding keeps the selected ring from being clipped. */}
      <div className="flex flex-col px-2">
        <AgentNodeCard
          className="w-full"
          title="Intake"
          subtitle="Takes in the new lead"
          icon={<Inbox size={18} aria-hidden="true" />}
          status={statuses[0]}
          selected={selected === 0}
          onSelect={() => setSelected(0)}
          onRunNode={() => {
            void runStep(0);
          }}
          showInputPort={false}
          showOutputPort={false}
          footer={statuses[0] === 'completed' ? 'Lead taken in' : 'Ready to run'}
        >
          <AgentNodeParams>
            <AgentNodeParam label="Source" value="Call, form, or QR code" />
            <AgentNodeParam label="Came in" value="Today" />
            <AgentNodeParam label="Details" value="Name, phone, and what they need" />
          </AgentNodeParams>
          <div className="mt-3 space-y-2 border-t border-border pt-3">
            <AgentNodeToggle
              label="Reply right away"
              checked={toggles.replyNow}
              onCheckedChange={(v) => setToggles((t) => ({ ...t, replyNow: v }))}
            />
            <AgentNodeToggle
              label="Save the lead"
              checked={toggles.saveLead}
              onCheckedChange={(v) => setToggles((t) => ({ ...t, saveLead: v }))}
            />
          </div>
        </AgentNodeCard>

        <VerticalConnector state={statuses[0]} animate={animate} />

        <AgentNodeCard
          className="w-full"
          title="Follow up"
          subtitle="Works the lead or the open estimate"
          icon={<MessageSquare size={18} aria-hidden="true" />}
          status={statuses[1]}
          selected={selected === 1}
          onSelect={() => setSelected(1)}
          onRunNode={() => {
            void runStep(1);
          }}
          showInputPort={false}
          showOutputPort={false}
          footer={statuses[1] === 'completed' ? 'Follow up sent' : 'Waiting for the lead'}
        >
          <AgentNodeParams>
            <AgentNodeParam label="List" value="Open leads and estimates" />
            <AgentNodeParam label="Timing" value="Same day" />
            <AgentNodeParam label="Offer" value="Two open times" />
          </AgentNodeParams>
          <div className="mt-3 border-t border-border pt-3">
            <AgentNodeToggle
              label="Stop if they opt out"
              checked={toggles.optOut}
              onCheckedChange={(v) => setToggles((t) => ({ ...t, optOut: v }))}
            />
          </div>
        </AgentNodeCard>

        <VerticalConnector state={statuses[1]} animate={animate} />

        <AgentNodeCard
          className="w-full"
          title="Booked"
          subtitle="Puts the appointment on your calendar"
          icon={<CalendarCheck size={18} aria-hidden="true" />}
          status={statuses[2]}
          selected={selected === 2}
          onSelect={() => setSelected(2)}
          onRunNode={() => {
            void runStep(2);
          }}
          showInputPort={false}
          showOutputPort={false}
          footer={statuses[2] === 'completed' ? 'Appointment booked' : 'Waiting for the reply'}
        >
          <AgentNodeParams>
            <AgentNodeParam label="Calendar" value="Yours" />
            <AgentNodeParam label="When" value="Thursday, 10:00 AM" />
            <AgentNodeParam label="Notify" value="You get a heads up" />
          </AgentNodeParams>
          <div className="mt-3 border-t border-border pt-3">
            <AgentNodeToggle
              label="Send a reminder"
              checked={toggles.reminder}
              onCheckedChange={(v) => setToggles((t) => ({ ...t, reminder: v }))}
            />
          </div>
        </AgentNodeCard>
      </div>
    </div>
  );
}
