import { useCallback, useEffect, useRef, useState } from 'react';
import { CalendarCheck, Inbox, MessageSquare, Play, RotateCcw } from 'lucide-react';
import {
  AgentNodeCard,
  AgentNodeParam,
  AgentNodeParams,
  AgentNodeToggle,
} from '@/components/ui/interactive-ai-agent-workflow-node-card';
import type { NodeStatus } from '@/components/ui/interactive-ai-agent-workflow-node-card';

/* ==========================================================================
   Layout numbers for the canvas
   ========================================================================== */

const NODE_TOPS = [0, 64, 20]; // each node sits at a different height, so the lines have a gentle curve
const PORT_Y = 36; // matches the default portOffset of the card
const CANVAS_HEIGHT = 440;
const CONNECTOR_WIDTH = 112;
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
   Connector: the line between two nodes. Data seems to flow along it while the step before it runs.
   ========================================================================== */

function Connector({
  fromTop,
  toTop,
  state,
  animate,
}: {
  fromTop: number;
  toTop: number;
  state: NodeStatus;
  animate: boolean;
}) {
  const y1 = fromTop + PORT_Y;
  const y2 = toTop + PORT_Y;
  const half = CONNECTOR_WIDTH / 2;
  const path = `M 0 ${y1} C ${half} ${y1}, ${half} ${y2}, ${CONNECTOR_WIDTH} ${y2}`;

  const color = state === 'error' ? '#DC2626' : state === 'idle' ? '#A8AEBB' : '#1E4FD6';

  return (
    <svg width={CONNECTOR_WIDTH} height={CANVAS_HEIGHT} className="shrink-0" aria-hidden="true">
      <path
        d={path}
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

const INITIAL_EVENT = 'Press "Run the example" to watch one lead get worked.';

export function WorkflowNodeSection() {
  const [statuses, setStatuses] = useState<NodeStatus[]>(['idle', 'idle', 'idle']);
  const [selected, setSelected] = useState(0);
  const [toggles, setToggles] = useState({ replyNow: true, saveLead: true, optOut: true, reminder: true });
  const [event, setEvent] = useState(INITIAL_EVENT);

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

  const runWorkflow = async () => {
    setStatuses(['idle', 'idle', 'idle']);
    setEvent('Working one lead.');
    for (let i = 0; i < 3; i++) {
      await runStep(i);
      if (!alive.current) return;
    }
    setEvent('The lead was taken in, followed up, and booked.');
  };

  const reset = () => {
    setStatuses(['idle', 'idle', 'idle']);
    setEvent(INITIAL_EVENT);
  };

  const busy = statuses.includes('running');

  return (
    <section
      id="lead-agents"
      aria-label="Three agents work every lead"
      className="relative bg-background px-5 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1320px]">
        <h2 className="font-serif text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Three agents work every lead
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Intake, follow up, and booking, one after another.
        </p>

        {/* Controls */}
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={runWorkflow}
            disabled={busy}
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground outline-none transition-all hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98] disabled:opacity-50"
          >
            <Play size={15} aria-hidden="true" />
            Run the example
          </button>
          <button
            type="button"
            onClick={reset}
            disabled={busy}
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-medium outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50"
          >
            <RotateCcw size={15} aria-hidden="true" />
            Reset
          </button>
        </div>

        <p className="mt-4 text-sm text-muted-foreground sm:hidden">Scroll the canvas sideways to see the whole workflow.</p>

        {/* The canvas. It scrolls sideways on small screens, so the page itself never overflows. */}
        <div
          role="region"
          aria-label="Workflow canvas"
          tabIndex={0}
          className="mt-6 max-w-full overflow-x-auto rounded-3xl border border-border bg-muted/40 p-6 outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-10"
        >
          <div className="mx-auto flex w-max items-start" style={{ height: CANVAS_HEIGHT }}>
            {/* Step 1 */}
            <div style={{ marginTop: NODE_TOPS[0] }}>
              <AgentNodeCard
                className="w-80"
                title="Intake"
                subtitle="Takes in the new lead"
                icon={<Inbox size={18} aria-hidden="true" />}
                status={statuses[0]}
                selected={selected === 0}
                onSelect={() => setSelected(0)}
                onRunNode={() => {
                  setEvent('Ran Intake on its own.');
                  void runStep(0);
                }}
                showInputPort={false}
                outputLabel="Lead"
                outputConnected
                onOutputPortClick={() => setEvent('The lead passes to Follow up.')}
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
            </div>

            <Connector fromTop={NODE_TOPS[0]} toTop={NODE_TOPS[1]} state={statuses[0]} animate={animate} />

            {/* Step 2 */}
            <div style={{ marginTop: NODE_TOPS[1] }}>
              <AgentNodeCard
                className="w-80"
                title="Follow up"
                subtitle="Works the lead or the open estimate"
                icon={<MessageSquare size={18} aria-hidden="true" />}
                status={statuses[1]}
                selected={selected === 1}
                onSelect={() => setSelected(1)}
                onRunNode={() => {
                  setEvent('Ran Follow up on its own.');
                  void runStep(1);
                }}
                inputLabel="Lead"
                outputLabel="Reply"
                inputConnected
                outputConnected
                onInputPortClick={() => setEvent('Follow up receives the lead from Intake.')}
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
            </div>

            <Connector fromTop={NODE_TOPS[1]} toTop={NODE_TOPS[2]} state={statuses[1]} animate={animate} />

            {/* Step 3 */}
            <div style={{ marginTop: NODE_TOPS[2] }}>
              <AgentNodeCard
                className="w-80"
                title="Booked"
                subtitle="Puts the appointment on your calendar"
                icon={<CalendarCheck size={18} aria-hidden="true" />}
                status={statuses[2]}
                selected={selected === 2}
                onSelect={() => setSelected(2)}
                onRunNode={() => {
                  setEvent('Ran Booked on its own.');
                  void runStep(2);
                }}
                inputLabel="Reply"
                inputConnected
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
        </div>

        <p
          className="mt-5 rounded-lg border border-border bg-muted/50 px-3 py-2 text-xs text-muted-foreground"
          role="status"
          aria-live="polite"
        >
          {event}
        </p>
      </div>
    </section>
  );
}
