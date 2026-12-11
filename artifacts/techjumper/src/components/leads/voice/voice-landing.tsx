// Adapted from Cairn Agents Landing by Kedhareswer Naidu, MIT licence.
//
// The template rebuilt for TechJumper Leads with no animation library. Reveals use
// IntersectionObserver, one passive scroll listener drives every scrubbed
// element, the hero conversation runs on a small rAF clock, pointer parallax
// lerps in rAF, and the pinned canvas uses position: sticky.
import * as React from 'react';

import { OutcomeSelectorCta } from '@/components/sections/OutcomeSelectorCta';

import './voice.css';
import {
  BRIDGE,
  BRIDGE_AGENTS,
  BRIDGE_REVENUE,
  BRIDGE_SPEND,
  CALL_COPY,
  CALL_DATA,
  CANVAS_COPY,
  CANVAS_STEPS,
  CTA_COPY,
  ESTIMATE_LOG,
  LEAD_SOURCES,
  LEAD_SOURCES_LABEL,
  VOICE_SCENARIOS,
  type VoiceCall,
  type VoiceCanvasStep,
  type VoiceIconKey,
  type VoiceLink,
  type VoiceScenario,
} from './voice-content';

const OCEAN_TONES = ['#e0f2fe', '#bae6fd', '#7dd3fc', '#38bdf8', '#0f766e', '#065f46'];
const NIGHT_TONES = ['#0f172a', '#1e293b', '#134e4a', '#115e59', '#064e3b', '#022c22'];

/* ------------------------------------------------------------------ utils */

function clamp(v: number, a: number, b: number) {
  return Math.min(b, Math.max(a, v));
}

function splitTitle(t: string) {
  return t
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);
}

function splitWords(t: string) {
  return t.split(/\s+/).filter(Boolean);
}

function initials(name: string) {
  const p = splitWords(name);
  if (!p.length) return '?';
  return ((p[0][0] || '') + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase();
}

function formatClock(sec: number) {
  const s = Math.max(0, Math.round(sec));
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}

function stepAt(p: number, n: number) {
  return clamp(Math.floor(clamp(p, 0, 1) * n), 0, n - 1);
}

function stepLocal(p: number, n: number, i: number) {
  return clamp(p * n - i, 0, 1);
}

type Mark = { start: number; end: number };

function callTimeline(lines: { text: string }[], wps = 2.7, gap = 0.6) {
  let t = 0.4;
  const marks: Mark[] = lines.map((l) => {
    const d = Math.max(1.4, splitWords(l.text).length / wps);
    const m = { start: t, end: t + d };
    t += d + gap;
    return m;
  });
  return { marks, total: t };
}

function lineAt(marks: Mark[], t: number) {
  let idx = -1;
  for (let i = 0; i < marks.length; i++) if (marks[i].start <= t) idx = i;
  return idx;
}

function litWords(text: string, local: number) {
  const n = splitWords(text).length;
  return clamp(Math.ceil(n * clamp(local, 0, 1)), 0, n);
}

function moodAt(lines: { mood: number }[], marks: Mark[], t: number) {
  if (!lines.length) return 0;
  if (t <= marks[0].start) return lines[0].mood;
  for (let i = 0; i < marks.length - 1; i++) {
    if (t < marks[i + 1].start) {
      const k = clamp((t - marks[i].start) / (marks[i + 1].start - marks[i].start), 0, 1);
      const e = k * k * (3 - 2 * k);
      return lines[i].mood + (lines[i + 1].mood - lines[i].mood) * e;
    }
  }
  return lines[lines.length - 1].mood;
}

function sentimentPath(
  lines: { mood: number }[],
  marks: Mark[],
  total: number,
  t: number,
  w: number,
  h: number,
  samples = 60,
) {
  let d = '';
  let x = 0;
  let y = h / 2;
  const upto = clamp(t, 0, total);
  for (let k = 0; k <= samples; k++) {
    const tt = Math.min((k / samples) * total, upto);
    const v = moodAt(lines, marks, tt);
    x = (tt / total) * w;
    y = h / 2 - v * (h / 2 - 5);
    d += (k ? ' L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
    if (tt >= upto) break;
  }
  return { d, x, y };
}

function moodLabel(v: number) {
  if (v < -0.4) return 'Frustrated';
  if (v < 0.05) return 'Uneasy';
  if (v < 0.5) return 'Calmer';
  return 'Relieved';
}

function mulberry32(seed: number) {
  let a = seed | 0;
  return function () {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function ridgePath(seed: number, base: number, amp: number, w = 1600, h = 900) {
  const rnd = mulberry32(seed);
  const ph = rnd() * 6.283;
  const n = 40;
  let d = 'M0 ' + h;
  for (let i = 0; i <= n; i++) {
    const x = (i / n) * w;
    const y =
      base -
      amp *
        (0.55 * Math.sin(i * 0.33 + ph) +
          0.3 * Math.sin(i * 0.91 + ph * 2) +
          0.15 * (rnd() * 2 - 1));
    d += ' L' + x.toFixed(1) + ' ' + y.toFixed(1);
  }
  return d + ' L' + w + ' ' + h + ' Z';
}

/* ------------------------------------------------------- shared scroll frame */

const frameSubs = new Set<() => void>();
let frameRaf = 0;
let frameBound = false;

function runFrame() {
  frameRaf = 0;
  frameSubs.forEach((fn) => fn());
}

function scheduleFrame() {
  if (typeof window === 'undefined') return;
  if (!frameRaf) frameRaf = window.requestAnimationFrame(runFrame);
}

function onScrollOrResize() {
  scheduleFrame();
}

function bindFrame() {
  if (frameBound || typeof window === 'undefined') return;
  window.addEventListener('scroll', onScrollOrResize, { passive: true });
  window.addEventListener('resize', onScrollOrResize, { passive: true });
  frameBound = true;
}

function unbindFrame() {
  if (!frameBound || typeof window === 'undefined') return;
  window.removeEventListener('scroll', onScrollOrResize);
  window.removeEventListener('resize', onScrollOrResize);
  frameBound = false;
}

/** One passive listener and one rAF for every scrubbed element on the page. */
function useScrollFrame(fn: () => void) {
  const fnRef = React.useRef(fn);
  fnRef.current = fn;

  React.useEffect(() => {
    const cb = () => fnRef.current();
    frameSubs.add(cb);
    bindFrame();
    scheduleFrame();
    return () => {
      frameSubs.delete(cb);
      if (!frameSubs.size) {
        unbindFrame();
        if (frameRaf) {
          window.cancelAnimationFrame(frameRaf);
          frameRaf = 0;
        }
      }
    };
  }, []);
}

function useReduceMotion() {
  const [reduce, setReduce] = React.useState(false);

  React.useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduce(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return reduce;
}

function useVisible(ref: React.RefObject<HTMLElement | null>, threshold = 0.2) {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold,
    });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold]);

  return visible;
}

/* ------------------------------------------------------------------ icons */

const ICONS = {
  chev: <path d="m9 6 6 6-6 6" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  play: <path d="M8 5v14l11-7z" fill="currentColor" stroke="none" />,
  pause: (
    <>
      <rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none" />
      <rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none" />
    </>
  ),
  restart: (
    <>
      <path d="M3 12a9 9 0 1 0 3-6.7" />
      <path d="M3 4v5h5" />
    </>
  ),
  sound: (
    <>
      <path d="M4 9v6h4l5 4V5L8 9z" />
      <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" />
    </>
  ),
  mute: (
    <>
      <path d="M4 9v6h4l5 4V5L8 9z" />
      <path d="m17 9 5 6M22 9l-5 6" />
    </>
  ),
  check: <path d="m5 12 5 5 9-10" />,
  x: <path d="M6 6l12 12M18 6 6 18" />,
  menu: <path d="M4 9h16M4 15h16" />,
  phone: (
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  memory: (
    <>
      <path d="M12 3a6 6 0 0 0-6 6c0 2.4 1.3 3.8 2.5 5 .8.8 1.5 1.7 1.5 3h4c0-1.3.7-2.2 1.5-3 1.2-1.2 2.5-2.6 2.5-5a6 6 0 0 0-6-6z" />
      <path d="M10 21h4" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  bolt: <path d="M13 3 5 14h6l-1 7 8-11h-6z" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  bell: (
    <>
      <path d="M6 10a6 6 0 0 1 12 0c0 4 2 5 2 5H4s2-1 2-5" />
      <path d="M10 20h4" />
    </>
  ),
  megaphone: (
    <>
      <path d="M4 10v4h3l9 4V6l-9 4z" />
      <path d="M16 8a4 4 0 0 1 0 8M7 14v5h3" />
    </>
  ),
  window: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M8 4v5" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20a6 6 0 0 1 12 0" />
      <path d="M16 5.5a3 3 0 0 1 0 5.5M17 14a6 6 0 0 1 4 6" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5h6v2M3 12h18" />
    </>
  ),
  inbox: (
    <>
      <path d="M4 5h16v14H4z" />
      <path d="M4 13h4l2 3h4l2-3h4" />
    </>
  ),
  message: <path d="M4 5h16v11H9l-5 4z" />,
  filter: <path d="M4 5h16l-6 7v6l-4 2v-8z" />,
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </>
  ),
  refresh: (
    <>
      <path d="M20 11a8 8 0 0 0-14-4L3 10" />
      <path d="M3 4v6h6M4 13a8 8 0 0 0 14 4l3-3" />
      <path d="M21 20v-6h-6" />
    </>
  ),
  repeat: (
    <>
      <path d="M4 8h13l-3-3M20 16H7l3 3" />
    </>
  ),
} as const;

type IconName = keyof typeof ICONS;

function Icon({ name, size = 16, stroke = 1.7 }: { name: IconName; size?: number; stroke?: number }) {
  return (
    <svg
      className="cnl-svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );
}

/* --------------------------------------------------------------- drawn art */

function Ridges({ tones }: { tones: string[] }) {
  const raw = React.useId();
  const id = 'cnl' + raw.replace(/[^a-zA-Z0-9]/g, '');
  const t = tones.length >= 6 ? tones : OCEAN_TONES;

  return (
    <svg className="cnl-ridges" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={id + 's'} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={t[0]} />
          <stop offset="0.7" stopColor={t[1]} />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill={'url(#' + id + 's)'} />
      <path d={ridgePath(3, 470, 70)} fill={t[2]} opacity="0.75" />
      <path d={ridgePath(11, 560, 80)} fill={t[3]} opacity="0.85" />
      <path d={ridgePath(23, 660, 70)} fill={t[4]} />
      <path d={ridgePath(41, 780, 60)} fill={t[5]} />
    </svg>
  );
}

function Vista({
  tones,
  className,
  style,
  children,
  open,
}: {
  tones: string[];
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  open?: 'hero' | 'window' | 'cta';
}) {
  return (
    <div className={'cnl-vista' + (className ? ' ' + className : '')} style={style} data-open={open}>
      <div className="cnl-vista-media" data-vista-media="">
        <div className="cnl-vista-drift" data-vista-drift="">
          <Ridges tones={tones} />
        </div>
      </div>
      <div className="cnl-vista-shade" aria-hidden="true" />
      {children}
    </div>
  );
}

/* --------------------------------------------------------------- small bits */

function Pill({
  label,
  href,
  onClick,
  size,
}: {
  label: string;
  href: string;
  onClick?: (e: React.MouseEvent) => void;
  size?: 'lg';
}) {
  return (
    <a
      className={'cnl-pill' + (size ? ' is-lg' : '')}
      href={href}
      onClick={onClick}
    >
      <span className="cnl-roll" data-t={label}>
        <span>{label}</span>
      </span>
    </a>
  );
}

function Words({ text, step = 0 }: { text: string; step?: number }) {
  const ws = splitWords(text);
  return (
    <>
      {ws.map((w, k) => (
        <React.Fragment key={k}>
          <span data-w="" style={step ? { transitionDelay: `${(k * step).toFixed(3)}s` } : undefined}>
            {w}
          </span>
          {k < ws.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </>
  );
}

function ScrubHeading({ text }: { text: string }) {
  const lines = splitTitle(text);
  return (
    <h2 className="cnl-h2" data-scrub="">
      {lines.map((line, k) => (
        <span key={k}>
          {splitWords(line).map((w, j) => (
            <React.Fragment key={j}>
              <span data-word="">{w}</span>{' '}
            </React.Fragment>
          ))}
        </span>
      ))}
    </h2>
  );
}

function ToggleRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="cnl-row">
      <div>
        <b>{label}</b>
      </div>
      <button
        className="cnl-switch"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
      />
    </div>
  );
}

function InfoRow({ label, value, icon }: { label: string; value: string; icon?: IconName }) {
  return (
    <div className="cnl-row">
      {icon ? (
        <div className="cnl-row-ico">
          <i aria-hidden="true">
            <Icon name={icon} size={14} />
          </i>
          <div>
            <b>{label}</b>
            <span>{value}</span>
          </div>
        </div>
      ) : (
        <div>
          <b>{label}</b>
          <span>{value}</span>
        </div>
      )}
    </div>
  );
}

/* --------------------------------------------------------------------- nav */

function Nav({
  base,
  nav,
  action,
  onNav,
}: {
  base: string;
  nav: VoiceLink[];
  action: VoiceLink;
  onNav: (href: string | undefined, e?: React.MouseEvent) => void;
}) {
  const [scrolled, setScrolled] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const links = React.useRef<HTMLDivElement | null>(null);
  const lastY = React.useRef(0);

  useScrollFrame(() => {
    const y = window.scrollY;
    setScrolled(y > 8);
    if (y > 640 && y - lastY.current > 6) setHidden(true);
    else if (lastY.current - y > 6 || y < 640) setHidden(false);
    lastY.current = y;
  });

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const hover = (e: React.PointerEvent<HTMLElement> | React.FocusEvent<HTMLElement>) => {
    const box = links.current;
    const el = e.currentTarget;
    if (!box) return;
    box.style.setProperty('--cnl-lx', el.offsetLeft + 'px');
    box.style.setProperty('--cnl-lw', el.offsetWidth + 'px');
    box.style.setProperty('--cnl-lo', '1');
  };

  const out = () => {
    if (links.current) links.current.style.setProperty('--cnl-lo', '0');
  };

  const brand = (
    <span className="cnl-brand">
      <img className="cnl-brand-img" src={base + 'techjumper-wordmark-dark.png'} alt="TechJumper" />
    </span>
  );

  return (
    <header className={'cnl-nav' + (scrolled ? ' is-scrolled' : '') + (hidden && !open ? ' is-hidden' : '')}>
      <a className="cnl-brand" href={base} aria-label="TechJumper, home">
        <img className="cnl-brand-img" src={base + 'techjumper-wordmark-dark.png'} alt="TechJumper" />
      </a>
      <nav className="cnl-links" ref={links} aria-label="Main" onPointerLeave={out}>
        {nav.map((l) => (
          <a
            key={l.label}
            className="cnl-link"
            href={l.href}
            onPointerEnter={hover}
            onFocus={hover}
            onBlur={out}
            onClick={(e) => onNav(l.href, e)}
          >
            {l.label}
          </a>
        ))}
      </nav>
      <div className="cnl-nav-end">
        <Pill label={action.label} href={action.href} onClick={(e) => onNav(action.href, e)} />
        <button
          className="cnl-burger"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <Icon name="menu" size={18} />
        </button>
      </div>
      {open ? (
        <div className="cnl-sheet" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="cnl-sheet-top">
            {brand}
            <button className="cnl-burger" aria-label="Close menu" onClick={() => setOpen(false)} autoFocus>
              <Icon name="x" size={18} />
            </button>
          </div>
          <div className="cnl-sheet-links">
            {nav.map((l, k) => (
              <a
                key={l.label}
                href={l.href}
                style={{ animationDelay: 60 + k * 50 + 'ms' }}
                onClick={(e) => {
                  setOpen(false);
                  document.body.style.overflow = '';
                  onNav(l.href, e);
                }}
              >
                {l.label}
              </a>
            ))}
          </div>
          <div className="cnl-sheet-end">
            <Pill
              label={action.label}
              size="lg"
              href={action.href}
              onClick={(e) => {
                setOpen(false);
                document.body.style.overflow = '';
                onNav(action.href, e);
              }}
            />
          </div>
        </div>
      ) : null}
    </header>
  );
}

/* -------------------------------------------------------------------- hero */

const CYCLE = 9300;
const T = {
  alert: 250,
  agent: 1200,
  typingEnd: 2600,
  grow: 2550,
  body: 2950,
  voice: 4350,
  voiceGrow: 4700,
  words: 5050,
  out: 7200,
};

function HeroChat({ scenarios, reduced }: { scenarios: VoiceScenario[]; reduced: boolean }) {
  const [i, setI] = React.useState(0);
  const [hover, setHover] = React.useState(false);
  const [elapsed, setElapsed] = React.useState(0);
  const elapsedRef = React.useRef(0);
  const emitAt = React.useRef(0);
  const wrap = React.useRef<HTMLDivElement | null>(null);
  const agent = React.useRef<HTMLDivElement | null>(null);
  const body = React.useRef<HTMLDivElement | null>(null);
  const [dims, setDims] = React.useState({ aw: 290, ah: 132 });
  const dimsRef = React.useRef(dims);
  dimsRef.current = dims;
  const grownRef = React.useRef(false);
  const visible = useVisible(wrap, 0.15);
  const n = scenarios.length;
  const s = scenarios[i % n];

  const measure = React.useCallback(() => {
    const a = agent.current;
    const b = body.current;
    const w = wrap.current;
    if (!a || !b || !w) return;

    a.style.transition = 'none';
    a.style.width = 'max-content';
    a.style.height = 'auto';
    const aw = Math.min(a.offsetWidth, Math.max(200, w.clientWidth - 24));
    const ah = a.offsetHeight;
    a.style.width = (grownRef.current ? dimsRef.current.aw : 64) + 'px';
    a.style.height = (grownRef.current ? dimsRef.current.ah : 40) + 'px';

    void a.offsetWidth;
    window.requestAnimationFrame(() => {
      if (agent.current) agent.current.style.removeProperty('transition');
    });

    setDims((prev) => (prev.aw === aw && prev.ah === ah ? prev : { aw, ah }));
  }, []);

  React.useLayoutEffect(() => {
    measure();
  }, [i, measure, scenarios]);

  React.useEffect(() => {
    const w = wrap.current;
    if (!w || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(w);
    return () => ro.disconnect();
  }, [measure]);

  React.useEffect(() => {
    if (typeof document === 'undefined' || !document.fonts) return;
    let alive = true;
    const remeasure = () => {
      if (alive) measure();
    };
    document.fonts.ready.then(remeasure);
    document.fonts.addEventListener('loadingdone', remeasure);
    return () => {
      alive = false;
      document.fonts.removeEventListener('loadingdone', remeasure);
    };
  }, [measure]);

  // A slow font can arrive after the grow thresholds. Measure for a few
  // seconds so the first scenario never stays at a fallback width.
  React.useEffect(() => {
    let n = 0;
    const id = window.setInterval(() => {
      measure();
      n += 1;
      if (n >= 10) window.clearInterval(id);
    }, 800);
    return () => window.clearInterval(id);
  }, [measure]);

  // Web fonts can swap after the first measurement. Re-measure just before the
  // reply and the voice pill grow so their targets match the final type.
  const measureStage = React.useRef({ i: -1, stage: 0 });
  React.useEffect(() => {
    if (reduced) {
      measure();
      return;
    }
    if (measureStage.current.i !== i) measureStage.current = { i, stage: 0 };
    if (elapsed >= 2300 && measureStage.current.stage < 1) {
      measureStage.current.stage = 1;
      measure();
    }
    if (elapsed >= 4400 && measureStage.current.stage < 2) {
      measureStage.current.stage = 2;
      measure();
    }
  }, [elapsed, i, measure, reduced]);

  React.useEffect(() => {
    if (reduced) {
      setElapsed(T.out - 1);
      elapsedRef.current = T.out - 1;
      return;
    }
    if (!visible || hover) return;

    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(80, now - last);
      last = now;
      elapsedRef.current += dt;
      if (elapsedRef.current >= CYCLE) {
        elapsedRef.current = 0;
        emitAt.current = 0;
        setElapsed(0);
        setI((k) => (k + 1) % n);
      } else {
        const q = Math.floor(elapsedRef.current / 40) * 40;
        if (q !== emitAt.current) {
          emitAt.current = q;
          setElapsed(q);
        }
      }
      raf = window.requestAnimationFrame(loop);
    };
    raf = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(raf);
  }, [reduced, visible, hover, n]);

  // Pointer parallax with lerp, mouse only.
  React.useEffect(() => {
    const w = wrap.current;
    if (!w || reduced) return;
    const state = { tx: 0, ty: 0, x: 0, y: 0, raf: 0 };

    const apply = () => {
      const vista = w.closest('.cnl-vista') as HTMLElement | null;
      const drift = vista ? (vista.querySelector('[data-vista-drift]') as HTMLElement | null) : null;
      if (drift) drift.style.setProperty('translate', `${(state.x * -26).toFixed(2)}px ${(state.y * -16).toFixed(2)}px`);
      w.style.setProperty('--cnl-chat-x', `${(state.x * -10).toFixed(2)}px`);
      const bubbles = w.querySelectorAll<HTMLElement>('[data-depth]');
      bubbles.forEach((el) => {
        const d = Number(el.dataset.depth || 1);
        el.style.setProperty(
          'translate',
          `${(state.x * d * 3).toFixed(2)}% ${(state.y * d * 4).toFixed(2)}%`,
        );
      });
    };

    const loop = () => {
      state.raf = 0;
      state.x += (state.tx - state.x) * 0.12;
      state.y += (state.ty - state.y) * 0.12;
      apply();
      if (Math.abs(state.tx - state.x) > 0.001 || Math.abs(state.ty - state.y) > 0.001) {
        state.raf = window.requestAnimationFrame(loop);
      }
    };

    const start = () => {
      if (!state.raf) state.raf = window.requestAnimationFrame(loop);
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const vista = w.closest('.cnl-vista') as HTMLElement | null;
      if (!vista) return;
      const r = vista.getBoundingClientRect();
      state.tx = (e.clientX - r.left) / r.width - 0.5;
      state.ty = (e.clientY - r.top) / r.height - 0.5;
      start();
    };

    const leave = () => {
      state.tx = 0;
      state.ty = 0;
      start();
    };

    w.addEventListener('pointermove', move);
    w.addEventListener('pointerleave', leave);
    return () => {
      w.removeEventListener('pointermove', move);
      w.removeEventListener('pointerleave', leave);
      if (state.raf) window.cancelAnimationFrame(state.raf);
    };
  }, [reduced]);

  const e = reduced ? T.out - 1 : elapsed;
  const alertIn = e >= T.alert;
  const agentIn = e >= T.agent;
  const typing = e >= T.agent && e < T.typingEnd;
  const grown = e >= T.grow;
  grownRef.current = grown;
  const bodyIn = e >= T.body;
  const voiceIn = e >= T.voice;
  const voiceGrown = e >= T.voiceGrow;
  const voiceWords = e >= T.words;
  const out = e >= T.out;
  const cp = clamp(e / CYCLE, 0, 1);

  const choose = (k: number) => {
    elapsedRef.current = 0;
    emitAt.current = 0;
    setElapsed(0);
    setI(k);
  };

  return (
    <div
      className="cnl-chat"
      ref={wrap}
      data-chat=""
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
    >
      <div
        key={'alert-' + i}
        className={'cnl-b cnl-b-alert' + (alertIn ? ' is-in' : '') + (out ? ' is-out' : '')}
        data-depth="1.4"
      >
        <span className="cnl-b-dot" aria-hidden="true" />
        <p>{s.alert}</p>
      </div>

      <div
        key={'agent-' + i}
        className={
          'cnl-b cnl-b-agent' +
          (agentIn ? ' is-in' : '') +
          (typing ? ' is-typing' : '') +
          (bodyIn ? ' is-body' : '') +
          (out ? ' is-out' : '')
        }
        data-depth="0.8"
        style={{ width: grown ? dims.aw : 64, height: grown ? dims.ah : 40 }}
      >
        <div className="cnl-typing" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="cnl-b-in" ref={body}>
          <span className="cnl-b-dot" aria-hidden="true" />
          <div>
            <p className="cnl-b-text">
              <Words text={s.reply} step={0.024} />
            </p>
            <a
              className="cnl-b-link"
              href={s.replyLink.href}
              style={{ transitionDelay: `${(splitWords(s.reply).length * 0.024).toFixed(3)}s` }}
            >
              {s.replyLink.label}
            </a>
          </div>
        </div>
      </div>

      <div
        key={'voice-' + i}
        className={
          'cnl-voice' + (voiceIn ? ' is-in' : '') + (voiceWords ? ' is-words' : '') + (out ? ' is-out' : '')
        }
        data-depth="0.4"
        style={{ maxWidth: voiceGrown ? '340px' : '38px' }}
      >
        <span className="cnl-eq" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
        <span>
          <Words text={s.voice} step={0.07} />
        </span>
      </div>

      {n > 1 ? (
        <div className="cnl-scenes" role="group" aria-label="Example scenarios">
          {scenarios.map((sc, k) => (
            <button
              key={sc.label + k}
              className="cnl-scene"
              aria-pressed={k === i}
              style={k === i ? ({ '--cnl-cp': cp } as React.CSSProperties) : undefined}
              onClick={() => choose(k)}
            >
              {sc.label}
              <i aria-hidden="true" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function Hero({
  announcement,
  title,
  subtitle,
  primary,
  scenarios,
  reduced,
  onNav,
}: {
  announcement: VoiceLink;
  title: string;
  subtitle: string;
  primary: VoiceLink;
  scenarios: VoiceScenario[];
  reduced: boolean;
  onNav: (href: string | undefined, e?: React.MouseEvent) => void;
}) {
  const lines = splitTitle(title);

  return (
    <section className="cnl-hero" id="top" data-sec="top">
      <div className="cnl-hero-copy">
        <a className="cnl-badge" data-intro="" href={announcement.href} onClick={(e) => onNav(announcement.href, e)}>
          <span className="cnl-badge-dot" aria-hidden="true" />
          <span>{announcement.label}</span>
          <Icon name="chev" size={12} stroke={2} />
        </a>
        <h1 className="cnl-title" aria-label={lines.join(' ')}>
          {lines.map((l, k) => (
            <span key={k} className="cnl-line" aria-hidden="true">
              <span className="cnl-line-in" data-line="">
                {l}
              </span>
            </span>
          ))}
        </h1>
        <p className="cnl-sub" data-intro="">
          {subtitle}
        </p>
        <div className="cnl-hero-cta" data-intro="">
          <Pill label={primary.label} href={primary.href} onClick={(e) => onNav(primary.href, e)} />
        </div>
      </div>
      <div className="cnl-hero-stage">
        <Vista className="cnl-hero-vista" tones={OCEAN_TONES} open="hero">
          <span className="cnl-example">Example conversation</span>
          <HeroChat scenarios={scenarios} reduced={reduced} />
        </Vista>
      </div>
    </section>
  );
}

/* ------------------------------------------------------- lead source marquee */

function LeadSources() {
  return (
    <section className="cnl-logos" aria-label="Lead sources and outcomes">
      <p className="cnl-logos-label" data-reveal="">
        {LEAD_SOURCES_LABEL}
      </p>
      <div className="cnl-marquee" data-reveal="">
        <ul className="cnl-track">
          {LEAD_SOURCES.concat(LEAD_SOURCES).map((label, k) => (
            <li key={label + k} className="cnl-logo" aria-hidden={k >= LEAD_SOURCES.length ? true : undefined}>
              <span className="cnl-lead-chip">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ bridge */

function bridgeIcon(name: VoiceIconKey): IconName {
  return name;
}

function Bridge() {
  return (
    <section className="cnl-bridge" data-sec="bridge" id="bridge">
      <div className="cnl-bridge-head">
        <p className="cnl-kicker" data-reveal="">
          {BRIDGE.kicker}
        </p>
        <ScrubHeading text={BRIDGE.heading} />
      </div>

      <div className="cnl-bridge-grid">
        <div className="cnl-bridge-card" data-reveal="">
          <h3>Budget spent</h3>
          <ul className="cnl-bridge-items">
            {BRIDGE_SPEND.map((item) => (
              <li key={item.label} className="cnl-bridge-item">
                <i aria-hidden="true">
                  <Icon name={bridgeIcon(item.icon)} size={14} />
                </i>
                {item.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="cnl-bridge-mid" data-reveal="">
          <Vista className="cnl-bridge-vista" tones={OCEAN_TONES} open="window">
            <div className="cnl-bridge-in">
              <div className="cnl-bridge-dark">
                <h4>One agent system</h4>
                <div className="cnl-bridge-list">
                  <ol>
                    {BRIDGE_AGENTS.map((item) => (
                      <li key={item.label}>
                        <i aria-hidden="true">
                          <Icon name={bridgeIcon(item.icon)} size={13} />
                        </i>
                        {item.label}
                      </li>
                    ))}
                  </ol>
                  <span className="cnl-bridge-runner" aria-hidden="true" />
                </div>
              </div>
            </div>
          </Vista>
        </div>

        <div className="cnl-bridge-card" data-reveal="">
          <h3>Revenue claimed</h3>
          <p className="cnl-bridge-sub">from qualified leads</p>
          <ul className="cnl-bridge-items">
            {BRIDGE_REVENUE.map((item) => (
              <li key={item.label} className="cnl-bridge-item">
                <i aria-hidden="true">
                  <Icon name={bridgeIcon(item.icon)} size={14} />
                </i>
                {item.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- agent canvas */

function CanvasPanel({
  step,
  toggles,
  setToggle,
}: {
  step: VoiceCanvasStep;
  toggles: { reply: boolean; save: boolean; optOut: boolean; reminder: boolean };
  setToggle: (key: 'reply' | 'save' | 'optOut' | 'reminder', value: boolean) => void;
}) {
  if (step.id === 'intake') {
    return (
      <>
        <div className="cnl-lbl">
          <b>New lead</b>
          <span>Every source lands in the same place</span>
        </div>
        <InfoRow label="Source" value="Call, form, or QR code" icon="inbox" />
        <InfoRow label="Details" value="Name, phone, and what they need" icon="user" />
        <ToggleRow label="Reply right away" checked={toggles.reply} onChange={(v) => setToggle('reply', v)} />
        <ToggleRow label="Save the lead" checked={toggles.save} onChange={(v) => setToggle('save', v)} />
      </>
    );
  }

  if (step.id === 'follow-up') {
    return (
      <>
        <div className="cnl-thread">
          <div className="cnl-msg cnl-msg-agent">
            <small>Agent</small>
            Hi, thanks for reaching out about your kitchen remodel. Is now a good time to talk about the project?
          </div>
          <div className="cnl-msg cnl-msg-home">
            <small>Homeowner</small>
            Yes, still interested.
          </div>
        </div>
        <InfoRow label="List" value="Open leads and estimates" icon="message" />
        <ToggleRow label="Stop if they opt out" checked={toggles.optOut} onChange={(v) => setToggle('optOut', v)} />
      </>
    );
  }

  if (step.id === 'qualify') {
    return (
      <>
        <div className="cnl-thread">
          <div className="cnl-msg cnl-msg-agent">
            <small>Agent</small>
            What kind of work do you need, and what is the address?
          </div>
          <div className="cnl-msg cnl-msg-home">
            <small>Homeowner</small>A roof repair, small leak over the garage.
          </div>
        </div>
        <div className="cnl-tag">
          <Icon name="check" size={11} stroke={2.4} />
          Qualified
        </div>
      </>
    );
  }

  if (step.id === 'booking') {
    return (
      <>
        <InfoRow label="Offer" value="Two open times" icon="calendar" />
        <InfoRow label="When" value="Thursday, 10:00 AM" icon="clock" />
        <InfoRow label="Notify" value="You get a heads up" icon="bell" />
        <ToggleRow label="Send a reminder" checked={toggles.reminder} onChange={(v) => setToggle('reminder', v)} />
        <div className="cnl-booked">
          <Icon name="check" size={13} stroke={2.4} />
          Booked
        </div>
      </>
    );
  }

  return (
    <ul className="cnl-log">
      {ESTIMATE_LOG.map((line, i) => (
        <li key={line} style={{ '--i': i } as React.CSSProperties}>
          <i aria-hidden="true" />
          {line}
        </li>
      ))}
    </ul>
  );
}

const CANVAS_HEADS: Record<VoiceCanvasStep['id'], string> = {
  intake: 'Intake',
  'follow-up': 'Follow-up',
  qualify: 'Qualify',
  booking: 'Booking',
  estimate: 'Estimate recovery',
};

function Canvas({ reduced }: { reduced: boolean }) {
  const steps = CANVAS_STEPS;
  const n = steps.length;
  const uid = 'cnl' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const [active, setActive] = React.useState(0);
  const activeRef = React.useRef(0);
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const bodyRef = React.useRef<HTMLDivElement | null>(null);
  const panelRef = React.useRef<HTMLDivElement | null>(null);
  const [toggles, setToggles] = React.useState({ reply: true, save: true, optOut: true, reminder: true });

  const setToggle = (key: 'reply' | 'save' | 'optOut' | 'reminder', value: boolean) => {
    setToggles((t) => ({ ...t, [key]: value }));
  };

  useScrollFrame(() => {
    const sec = sectionRef.current;
    if (!sec) return;
    const vh = window.innerHeight;
    const wide = window.innerWidth >= 1024;
    if (!wide) {
      if (sec.style.getPropertyValue('--cnl-sp') !== '1') sec.style.setProperty('--cnl-sp', '1');
      return;
    }
    const rect = sec.getBoundingClientRect();
    const total = sec.offsetHeight - vh;
    const p = total > 0 ? clamp(-rect.top / total, 0, 1) : 0;
    const k = stepAt(p, n);
    if (k !== activeRef.current) {
      activeRef.current = k;
      setActive(k);
    }
    sec.style.setProperty('--cnl-sp', String(stepLocal(p, n, k)));
    const b = bodyRef.current;
    const panel = panelRef.current;
    if (b && panel) {
      const cs = window.getComputedStyle(b);
      const pad = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0);
      const h = Math.ceil(panel.offsetHeight + pad) + 'px';
      if (b.style.height !== h) b.style.height = h;
    }
  });

  React.useLayoutEffect(() => {
    const b = bodyRef.current;
    const panel = panelRef.current;
    if (!b || !panel) return;
    const cs = window.getComputedStyle(b);
    const pad = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0);
    b.style.height = Math.ceil(panel.offsetHeight + pad) + 'px';
  }, [active]);

  const choose = (k: number) => {
    activeRef.current = k;
    setActive(k);
    if (window.innerWidth < 1024) return;
    const sec = sectionRef.current;
    if (!sec) return;
    const top = sec.getBoundingClientRect().top + window.scrollY;
    const total = sec.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: top + total * ((k + 0.12) / n),
      behavior: reduced ? 'auto' : 'smooth',
    });
  };

  const step = steps[active] || steps[0];

  return (
    <>
      <section className="cnl-way">
        <p className="cnl-kicker" data-reveal="">
          {CANVAS_COPY.kicker}
        </p>
        <ScrubHeading text={CANVAS_COPY.heading} />
      </section>

      <section
        ref={sectionRef}
        className="cnl-canvas cnl-canvas-stage"
        id="product"
        data-sec="product"
        aria-label="How it works"
      >
        <div className="cnl-canvas-pin">
          <div className="cnl-canvas-copy">
            <div className="cnl-canvas-name" data-reveal="">
              <span className="cnl-orb" aria-hidden="true" />
              <h3>{CANVAS_COPY.title}</h3>
            </div>
            <p className="cnl-canvas-text" data-reveal="">
              {CANVAS_COPY.text}
            </p>
            <ol className="cnl-steps" data-reveal="">
              {steps.map((st, k) => (
                <li key={st.id} className={k === active ? 'is-on' : ''}>
                  <span className="cnl-step-bar" aria-hidden="true">
                    <i />
                  </span>
                  <button
                    className="cnl-step-btn"
                    aria-expanded={k === active}
                    aria-controls={uid + '-app'}
                    onClick={() => choose(k)}
                  >
                    <span className="cnl-step-num">{String(k + 1).padStart(2, '0')}</span>
                    {st.title}
                  </button>
                  <div className="cnl-step-body">
                    <div>
                      <p>{st.text}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <Vista className="cnl-canvas-vista" tones={OCEAN_TONES} open="window">
            <div className="cnl-app" id={uid + '-app'} role="region" aria-label={CANVAS_COPY.title + ': ' + CANVAS_HEADS[step.id]}>
              <div className="cnl-app-head">
                <span className="cnl-orb is-sm" aria-hidden="true" />
                <span className="cnl-app-title">
                  {CANVAS_HEADS[step.id]}
                  <em className="cnl-app-example">Example</em>
                </span>
                <span className="cnl-app-step">
                  {active + 1}/{n}
                </span>
              </div>
              <div className="cnl-app-body" ref={bodyRef}>
                <div className="cnl-panel" ref={panelRef} key={step.id}>
                  <CanvasPanel step={step} toggles={toggles} setToggle={setToggle} />
                </div>
              </div>
            </div>
          </Vista>
        </div>
      </section>
    </>
  );
}

/* --------------------------------------------------------------- listen in */

function Avatar({ name }: { name: string }) {
  return <span className="cnl-avatar">{initials(name)}</span>;
}

function Call({
  kicker,
  title,
  text,
  data,
  reduced,
  brand,
}: {
  kicker: string;
  title: string;
  text: string;
  data: VoiceCall;
  reduced: boolean;
  brand: string;
}) {
  const { marks, total } = React.useMemo(() => callTimeline(data.lines), [data]);
  const [t, setT] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);
  const [sound, setSound] = React.useState(false);
  const box = React.useRef<HTMLDivElement | null>(null);
  const wave = React.useRef<HTMLDivElement | null>(null);
  const track = React.useRef<HTMLDivElement | null>(null);
  const tRef = React.useRef(0);
  const speaking = React.useRef(false);
  const soundRef = React.useRef(false);
  const started = React.useRef(false);
  const visible = useVisible(box, 0.35);
  const idx = lineAt(marks, t);
  const BARS = 54;

  soundRef.current = sound;

  const draw = React.useCallback(
    (tt: number) => {
      const w = wave.current;
      if (!w) return;
      const i = lineAt(marks, tt);
      const talking = i >= 0 && tt < marks[i].end;
      w.dataset.who = talking ? data.lines[i].who : '';
      const bars = w.children;
      for (let k = 0; k < bars.length; k++) {
        const env = Math.sin((k / (bars.length - 1)) * Math.PI) * 0.7 + 0.3;
        const a = talking
          ? Math.abs(Math.sin(k * 0.73 + tt * 9.1) * Math.sin(k * 0.21 + tt * 4.7)) * env * 0.92 + 0.08
          : 0.06 + 0.03 * Math.sin(k + tt * 2);
        (bars[k] as HTMLElement).style.transform = 'scaleY(' + a.toFixed(3) + ')';
      }
    },
    [marks, data],
  );

  React.useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    let shown = tRef.current;
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      let nt = tRef.current + dt;
      const i = lineAt(marks, tRef.current);
      if (soundRef.current && speaking.current && i >= 0 && nt > marks[i].end) nt = marks[i].end;
      if (nt >= total) {
        nt = total;
        tRef.current = nt;
        setT(nt);
        draw(nt);
        setPlaying(false);
        return;
      }
      tRef.current = nt;
      if (!reduced) draw(nt);
      if (Math.floor(nt * 12) !== Math.floor(shown * 12)) {
        shown = nt;
        setT(nt);
      }
      raf = window.requestAnimationFrame(loop);
    };
    raf = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(raf);
  }, [playing, marks, total, draw, reduced]);

  React.useEffect(() => {
    if (visible && !started.current && !reduced) {
      started.current = true;
      setPlaying(true);
    }
    if (!visible && playing) setPlaying(false);
  }, [visible, reduced, playing]);

  React.useEffect(() => {
    const synth = typeof window !== 'undefined' ? window.speechSynthesis : undefined;
    if (!synth) return;
    if (!sound || !playing || idx < 0) {
      synth.cancel();
      speaking.current = false;
      return;
    }
    const line = data.lines[idx];
    if (!line) return;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(line.text);
    const voices = synth.getVoices().filter((v) => /^en/i.test(v.lang));
    if (voices.length) u.voice = voices[line.who === 'agent' ? 0 : Math.min(voices.length - 1, 1)];
    u.rate = 1.04;
    u.pitch = line.who === 'agent' ? 1 : 1.15;
    u.onend = () => {
      speaking.current = false;
    };
    speaking.current = true;
    synth.speak(u);
  }, [idx, sound, playing, data]);

  React.useEffect(
    () => () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) window.speechSynthesis.cancel();
    },
    [],
  );

  React.useLayoutEffect(() => {
    const tr = track.current;
    if (!tr) return;
    const el = tr.children[Math.max(0, idx)] as HTMLElement | undefined;
    const y = el ? Math.max(0, el.offsetTop - 26) : 0;
    tr.style.transition = reduced ? 'none' : 'transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)';
    tr.style.transform = 'translateY(' + -y + 'px)';
  }, [idx, reduced]);

  React.useEffect(() => {
    draw(tRef.current);
  }, [draw]);

  const seek = (v: number) => {
    tRef.current = v;
    setT(v);
    draw(v);
    if (typeof window !== 'undefined' && window.speechSynthesis) window.speechSynthesis.cancel();
    speaking.current = false;
  };

  const toggle = () => {
    if (!playing && tRef.current >= total - 0.01) seek(0);
    started.current = true;
    setPlaying((p) => !p);
  };

  const mem = (data.memory || []).concat(
    data.lines.slice(0, idx + 1).filter((l) => l.memory).map((l) => l.memory as string),
  );
  const known = (data.memory || []).length;
  const mood = moodAt(data.lines, marks, t);
  const spark = sentimentPath(data.lines, marks, total, t, 238, 64);
  const ended = t >= total - 0.01;
  const titleLines = splitTitle(title);
  const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;

  return (
    <section className="cnl-call" id="demo" data-sec="demo">
      <div className="cnl-sec-head">
        <p className="cnl-kicker" data-reveal="">
          {kicker}
        </p>
        <h2 className="cnl-h2" data-reveal="">
          {titleLines.map((l, k) => (
            <span key={k}>{l}</span>
          ))}
        </h2>
        <p className="cnl-sec-text" data-reveal="">
          {text}
        </p>
      </div>

      <Vista className="cnl-call-vista" tones={OCEAN_TONES} open="window">
        <div className="cnl-call-in" ref={box}>
          <div className="cnl-player" role="group" aria-label={'Call with ' + data.caller}>
            <div className="cnl-player-head">
              <Avatar name={data.caller} />
              <div className="cnl-player-who">
                <b>{data.caller}</b>
                <span>
                  {data.topic} · with {brand}
                </span>
              </div>
              <span className={'cnl-clock' + (playing ? ' is-live' : '')}>{formatClock(t)}</span>
              {canSpeak ? (
                <button
                  className="cnl-icon-btn"
                  aria-pressed={sound}
                  aria-label={sound ? 'Mute voices' : 'Play voices aloud'}
                  onClick={() => setSound((v) => !v)}
                >
                  <Icon name={sound ? 'sound' : 'mute'} size={16} />
                </button>
              ) : null}
            </div>

            <div className="cnl-wave" ref={wave} aria-hidden="true">
              {Array.from({ length: BARS }, (_, k) => (
                <i key={k} />
              ))}
            </div>

            <div className="cnl-tx" aria-live="polite">
              <div className="cnl-tx-track" ref={track}>
                {data.lines.map((l, k) => {
                  const local =
                    k === idx ? (t - marks[k].start) / (marks[k].end - marks[k].start) : k < idx ? 1 : 0;
                  const lit = litWords(l.text, local);
                  return (
                    <div
                      key={k}
                      className={'cnl-tx-line' + (k < idx ? ' is-past' : k > idx ? ' is-next' : '')}
                      data-who={l.who}
                    >
                      <small>{l.who === 'agent' ? brand : data.caller}</small>
                      <p>
                        {splitWords(l.text).map((w, j) => (
                          <React.Fragment key={j}>
                            <span className={j < lit ? 'is-lit' : ''}>{w}</span>{' '}
                          </React.Fragment>
                        ))}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="cnl-controls">
              <button
                className="cnl-play"
                aria-label={playing ? 'Pause call' : ended ? 'Replay call' : 'Play call'}
                onClick={toggle}
              >
                <Icon
                  name={playing ? 'pause' : ended ? 'restart' : 'play'}
                  size={15}
                  stroke={ended && !playing ? 2.2 : 1.7}
                />
              </button>
              <input
                className="cnl-scrub"
                type="range"
                min={0}
                max={Math.round(total * 10)}
                value={Math.round(t * 10)}
                aria-label="Seek"
                onChange={(ev) => seek(Number(ev.target.value) / 10)}
              />
              <span className="cnl-time">
                {formatClock(t)} / {formatClock(total)}
              </span>
            </div>

            {ended && data.outcome ? (
              <p className="cnl-outcome" role="status">
                <Icon name="check" size={14} stroke={2.2} />
                {data.outcome}
              </p>
            ) : null}
          </div>

          <aside className="cnl-mem" aria-label="What the agent knows">
            <h4>Memory</h4>
            <ul className="cnl-mem-list">
              {mem.map((m, k) => (
                <li key={m} className={k >= known ? 'is-new' : ''}>
                  <Icon name={k >= known ? 'memory' : 'user'} size={13} />
                  {m}
                </li>
              ))}
            </ul>
            <h4>Sentiment</h4>
            <div className="cnl-mood">
              <b>{moodLabel(mood)}</b>
              <span>{(mood > 0 ? '+' : '') + mood.toFixed(2)}</span>
            </div>
            <svg className="cnl-spark" width="238" height="64" viewBox="0 0 238 64" aria-hidden="true">
              <line x1="0" y1="32" x2="238" y2="32" stroke="currentColor" strokeOpacity="0.15" strokeDasharray="2 4" />
              <path
                d={spark.d}
                fill="none"
                stroke="var(--cnl-accent)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx={spark.x} cy={spark.y} r="4" fill="var(--cnl-card)" stroke="var(--cnl-accent)" strokeWidth="2" />
            </svg>
          </aside>
        </div>
      </Vista>
    </section>
  );
}

/* --------------------------------------------------------------------- cta */

function Cta() {
  return (
    <section className="cnl-cta" id="get-started" data-sec="get-started">
      <Vista className="cnl-cta-vista" tones={NIGHT_TONES} open="cta">
        <div className="cnl-cta-in">
          <p className="cnl-kicker" data-reveal="">
            {CTA_COPY.kicker}
          </p>
          <h2 className="cnl-h2" data-reveal="">
            {CTA_COPY.title}
          </h2>
          <div className="cnl-cta-card" data-reveal="">
            <OutcomeSelectorCta />
          </div>
          <p className="cnl-cta-check">
            <Icon name="check" size={13} stroke={2.4} />
            {CTA_COPY.check}
          </p>
        </div>
      </Vista>
    </section>
  );
}

/* ------------------------------------------------------------------ footer */

function Footer({
  base,
  onNav,
}: {
  base: string;
  onNav: (href: string | undefined, e?: React.MouseEvent) => void;
}) {
  const columns: { title: string; links: VoiceLink[] }[] = [
    {
      title: 'TechJumper',
      links: [
        { label: 'Home', href: base },
        { label: 'Leads', href: '#top' },
      ],
    },
    {
      title: 'Leads',
      links: [
        { label: 'How it works', href: '#product' },
        { label: 'Listen in', href: '#demo' },
        { label: 'Get started', href: '#get-started' },
      ],
    },
  ];

  return (
    <footer className="cnl-foot">
      <div className="cnl-foot-top">
        <div className="cnl-foot-brand">
          <a className="cnl-brand" href={base} aria-label="TechJumper, home">
            <img className="cnl-brand-img" src={base + 'techjumper-wordmark-dark.png'} alt="TechJumper" />
          </a>
        </div>
        {columns.map((c) => (
          <div key={c.title} className="cnl-foot-col">
            <h4>{c.title}</h4>
            <ul>
              {c.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} onClick={(e) => onNav(l.href, e)}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="cnl-foot-word" aria-hidden="true">
        <span data-foot-word="">TechJumper</span>
      </div>

      <div className="cnl-foot-bottom">
        <span>© 2026 TechJumper</span>
      </div>
    </footer>
  );
}

/* -------------------------------------------------------------------- page */

const NAV_LINKS = (base: string): VoiceLink[] => [
  { label: 'Home', href: base },
  { label: 'How it works', href: '#product' },
  { label: 'Listen in', href: '#demo' },
  { label: 'Get started', href: '#get-started' },
];

export default function VoiceLeadsLanding() {
  const base = import.meta.env.BASE_URL;
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const reduced = useReduceMotion();
  const nav = NAV_LINKS(base);
  const action = { label: 'Talk to us', href: '#get-started' };

  const go = React.useCallback(
    (href: string | undefined, e?: React.MouseEvent) => {
      if (!href || href.charAt(0) !== '#') return;
      const root = rootRef.current;
      const id = href.slice(1);
      const el =
        (root && (root.querySelector('[data-sec="' + id + '"]') as HTMLElement | null)) || document.getElementById(id);
      if (!el) return;
      if (e) e.preventDefault();
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    },
    [reduced],
  );

  React.useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const raf = window.requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (reduced || typeof IntersectionObserver === 'undefined') {
      items.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [reduced]);

  useScrollFrame(() => {
    if (reduced) return;
    const root = rootRef.current;
    if (!root) return;
    const vh = window.innerHeight;

    root.querySelectorAll<HTMLElement>('[data-open]').forEach((el) => {
      const kind = el.dataset.open;
      const rect = el.getBoundingClientRect();
      let p = 0;

      if (kind === 'hero') {
        const top = rect.top + window.scrollY;
        const end = Math.max(220, top - vh * 0.08);
        p = clamp(window.scrollY / end, 0, 1);
        el.style.clipPath = 'inset(0 ' + ((1 - p) * 24).toFixed(1) + 'px round ' + ((1 - p) * 14).toFixed(1) + 'px)';
        const media = el.querySelector<HTMLElement>('[data-vista-media]');
        if (media) media.style.setProperty('--cnl-zoom', String(1.16 - 0.16 * p));
        const chat = el.querySelector<HTMLElement>('[data-chat]');
        if (chat) {
          const q = clamp((vh * 0.6 - rect.top) / (vh * 0.8), 0, 1);
          chat.style.setProperty('--cnl-chat-y', (-50 * q).toFixed(1) + 'px');
        }
      } else {
        const start = 0.96;
        const endW = kind === 'cta' ? 0.25 : 0.45;
        p = clamp(((start * vh) - rect.top) / ((start - endW) * vh), 0, 1);
        const y = kind === 'cta' ? 12 : 7;
        const x = kind === 'cta' ? 9 : 5;
        const r = kind === 'cta' ? 40 : 28;
        el.style.clipPath =
          'inset(' +
          ((1 - p) * y).toFixed(2) +
          '% ' +
          ((1 - p) * x).toFixed(2) +
          '% round ' +
          ((1 - p) * r).toFixed(1) +
          'px)';
        const media = el.querySelector<HTMLElement>('[data-vista-media]');
        if (media) {
          const q = clamp((vh - rect.top) / (vh + rect.height), 0, 1);
          media.style.setProperty('--cnl-drift', (-6 + 12 * q).toFixed(2) + '%');
        }
      }
    });

    root.querySelectorAll<HTMLElement>('[data-scrub]').forEach((h) => {
      const rect = h.getBoundingClientRect();
      const p = clamp((vh * 0.85 - rect.top) / (vh * 0.45), 0, 1);
      const words = Array.from(h.querySelectorAll<HTMLElement>('[data-word]'));
      const n = words.length;
      if (!n) return;
      const d = 0.5;
      const stagger = 0.12;
      const totalT = d + stagger * (n - 1);
      words.forEach((w, i) => {
        const start = (i * stagger) / totalT;
        const local = clamp((p - start) / (d / totalT), 0, 1);
        w.style.opacity = String(0.13 + 0.87 * local);
      });
    });

    const fw = root.querySelector<HTMLElement>('[data-foot-word]');
    if (fw && fw.parentElement) {
      const rect = fw.parentElement.getBoundingClientRect();
      const p = clamp((vh - rect.top) / Math.max(1, rect.height), 0, 1);
      fw.style.setProperty('--cnl-fw', (70 * (1 - p)).toFixed(2) + '%');
    }
  });

  return (
    <div ref={rootRef} className="cnl-root" data-scheme="light">
      <Nav base={base} nav={nav} action={action} onNav={go} />
      <main id="main-content">
        <Hero
          announcement={{ label: 'TechJumper · Leads', href: '#product' }}
          title={'The bridge between lead and revenue\nis full of opportunity.'}
          subtitle="Top of Funnel Agents to win more customers."
          primary={{ label: 'Get started', href: '#get-started' }}
          scenarios={VOICE_SCENARIOS}
          reduced={reduced}
          onNav={go}
        />
        <LeadSources />
        <Bridge />
        <Canvas reduced={reduced} />
        <Call
          kicker={CALL_COPY.kicker}
          title={CALL_COPY.title}
          text={CALL_COPY.text}
          data={CALL_DATA}
          reduced={reduced}
          brand="TechJumper"
        />
        <Cta />
      </main>
      <Footer base={base} onNav={go} />
    </div>
  );
}
