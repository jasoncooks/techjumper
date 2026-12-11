import * as React from 'react';

import { cn } from '@/lib/utils';

const EASE_OUT_EXPO = 'cubic-bezier(0.16, 1, 0.3, 1)';
const EASE_CARD = 'cubic-bezier(0.22, 1, 0.36, 1)';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

const noiseDataUri = (baseFrequency: number, numOctaves: number) => {
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'>` +
    `<filter id='n'><feTurbulence type='fractalNoise' baseFrequency='${baseFrequency}' numOctaves='${numOctaves}' stitchTiles='stitch'/>` +
    `<feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.55 0'/></filter>` +
    `<rect width='100%' height='100%' filter='url(#n)'/></svg>`;

  return `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`;
};

const OVERLAY_NOISE = noiseDataUri(0.85, 3);
const BG_NOISE = noiseDataUri(0.9, 4);

const HERO_GRADIENT =
  'radial-gradient(45% 45% at 28% 30%, rgba(52, 211, 153, 0.3), transparent 70%),' +
  'radial-gradient(42% 42% at 73% 62%, rgba(56, 189, 248, 0.28), transparent 72%),' +
  'radial-gradient(70% 55% at 50% 112%, rgba(11, 18, 32, 0.92), transparent 72%),' +
  '#0b1220';

const CARD_GRADIENT =
  'radial-gradient(55% 55% at 32% 28%, rgba(52, 211, 153, 0.2), transparent 70%),' +
  'radial-gradient(50% 50% at 72% 78%, rgba(56, 189, 248, 0.18), transparent 72%),' +
  '#0f172a';

type NoiseOverlayVariant = 'overlay' | 'bg';

interface NoiseOverlayProps {
  variant?: NoiseOverlayVariant;
  className?: string;
}

export const NoiseOverlay = ({ variant = 'overlay', className }: NoiseOverlayProps) => {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0', className)}
      style={{
        backgroundImage: variant === 'overlay' ? OVERLAY_NOISE : BG_NOISE,
        backgroundSize: '160px 160px',
      }}
    />
  );
};

type CinematicBackgroundVariant = 'hero' | 'card';

interface CinematicBackgroundProps {
  variant?: CinematicBackgroundVariant;
  className?: string;
}

export const CinematicBackground = ({ variant = 'hero', className }: CinematicBackgroundProps) => {
  return (
    <div
      aria-hidden="true"
      className={cn('absolute inset-0 overflow-hidden bg-[#0b1220]', className)}
    >
      <div
        className={cn('hirael-drift absolute -inset-1/3', variant === 'card' && 'hirael-drift-card')}
        style={{
          background: variant === 'hero' ? HERO_GRADIENT : CARD_GRADIENT,
          filter: 'blur(40px)',
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(125%_120%_at_50%_0%,transparent_52%,rgba(0,0,0,0.55)_100%)]" />
    </div>
  );
};

export function usePrefersReducedMotion() {
  const [reduce, setReduce] = React.useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(REDUCED_MOTION_QUERY).matches;
  });

  React.useEffect(() => {
    const query = window.matchMedia(REDUCED_MOTION_QUERY);
    const update = () => setReduce(query.matches);

    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return reduce;
}

export function useInViewOnce<T extends HTMLElement>(rootMargin = '0px') {
  const ref = React.useRef<T>(null);
  const [inView, setInView] = React.useState(false);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [rootMargin]);

  return { ref, inView };
}

interface WordsPullUpProps {
  text: string;
  className?: string;
  wordClassName?: string;
  startDelay?: number;
  stagger?: number;
  fade?: boolean;
}

export const WordsPullUp = ({
  text,
  className,
  wordClassName,
  startDelay = 0,
  stagger = 0.08,
  fade = true,
}: WordsPullUpProps) => {
  const { ref, inView } = useInViewOnce<HTMLSpanElement>();
  const reduce = usePrefersReducedMotion();
  const show = reduce || inView;
  const words = text.split(' ');

  return (
    <span ref={ref} className={cn('inline-flex flex-wrap gap-x-[0.25em]', className)}>
      {words.map((word, index) => {
        const delay = startDelay + index * stagger;

        return (
          <span
            key={`${word}-${index}`}
            className={cn('inline-block', wordClassName)}
            style={{
              transform: show ? 'translateY(0)' : 'translateY(20px)',
              opacity: fade ? (show ? 1 : 0) : 1,
              transition: reduce
                ? 'none'
                : `transform 0.6s ${EASE_OUT_EXPO} ${delay}s, opacity 0.6s ${EASE_OUT_EXPO} ${delay}s`,
            }}
          >
            {word}
          </span>
        );
      })}
    </span>
  );
};

export interface StyledSegment {
  text: string;
  className?: string;
}

interface WordsPullUpMultiStyleProps {
  segments: StyledSegment[];
  className?: string;
  startDelay?: number;
  stagger?: number;
}

export const WordsPullUpMultiStyle = ({
  segments,
  className,
  startDelay = 0,
  stagger = 0.08,
}: WordsPullUpMultiStyleProps) => {
  const { ref, inView } = useInViewOnce<HTMLSpanElement>();
  const reduce = usePrefersReducedMotion();
  const show = reduce || inView;

  const words: StyledSegment[] = [];
  for (const segment of segments) {
    for (const part of segment.text.split(' ')) {
      if (part.length > 0) words.push({ text: part, className: segment.className });
    }
  }

  return (
    <span ref={ref} className={cn('inline-flex flex-wrap justify-center gap-x-[0.25em]', className)}>
      {words.map((word, index) => {
        const delay = startDelay + index * stagger;

        return (
          <span
            key={`${word.text}-${index}`}
            className={cn('inline-block', word.className)}
            style={{
              transform: show ? 'translateY(0)' : 'translateY(20px)',
              opacity: show ? 1 : 0,
              transition: reduce
                ? 'none'
                : `transform 0.6s ${EASE_OUT_EXPO} ${delay}s, opacity 0.6s ${EASE_OUT_EXPO} ${delay}s`,
            }}
          >
            {word.text}
          </span>
        );
      })}
    </span>
  );
};

interface ScrollRevealTextProps {
  text: string;
  className?: string;
}

export const ScrollRevealText = ({ text, className }: ScrollRevealTextProps) => {
  const ref = React.useRef<HTMLParagraphElement>(null);
  const letterRefs = React.useRef<Array<HTMLSpanElement | null>>([]);
  const reduce = usePrefersReducedMotion();

  const words = text.split(' ');
  const total = text.length;
  const wordLengths = words.map((word) => word.length + 1);
  const starts = words.map((_, index) =>
    wordLengths.slice(0, index).reduce((sum, length) => sum + length, 0),
  );

  React.useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (reduce) {
      for (const letter of letterRefs.current) {
        if (letter) letter.style.opacity = '1';
      }
      return;
    }

    let frame = 0;

    const update = () => {
      frame = 0;

      const rect = node.getBoundingClientRect();
      const viewport = window.innerHeight;
      const startY = viewport * 0.8;
      const endY = viewport * 0.2;
      const distance = startY - endY + rect.height;
      const progress =
        distance <= 0 ? 1 : Math.min(1, Math.max(0, (startY - rect.top) / distance));

      letterRefs.current.forEach((letter, index) => {
        if (!letter) return;

        const charProgress = index / total;
        const local = Math.min(1, Math.max(0, (progress - (charProgress - 0.1)) / 0.15));
        letter.style.opacity = String(0.2 + 0.8 * local);
      });
    };

    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [reduce, total]);

  return (
    <p ref={ref} aria-label={text} className={className}>
      {words.map((word, wordIndex) => {
        const start = starts[wordIndex];

        return (
          <React.Fragment key={`${word}-${wordIndex}`}>
            <span className="inline-block whitespace-nowrap">
              {Array.from(word).map((char, charIndex) => {
                const index = start + charIndex;

                return (
                  <span
                    key={charIndex}
                    ref={(element) => {
                      letterRefs.current[index] = element;
                    }}
                    aria-hidden="true"
                    className="inline-block whitespace-pre"
                    style={{ opacity: 1 }}
                  >
                    {char}
                  </span>
                );
              })}
            </span>
            {wordIndex < words.length - 1 ? ' ' : null}
          </React.Fragment>
        );
      })}
    </p>
  );
};

interface FeatureCardProps {
  index: number;
  id?: string;
  className?: string;
  children: React.ReactNode;
}

export const FeatureCard = ({ index, id, className, children }: FeatureCardProps) => {
  const { ref, inView } = useInViewOnce<HTMLDivElement>('-100px');
  const reduce = usePrefersReducedMotion();
  const show = reduce || inView;
  const delay = index * 0.15;

  return (
    <div
      ref={ref}
      id={id}
      className={cn('relative overflow-hidden rounded-2xl', className)}
      style={{
        opacity: show ? 1 : 0,
        transform: show ? 'scale(1)' : 'scale(0.95)',
        transition: reduce
          ? 'none'
          : `opacity 0.6s ${EASE_CARD} ${delay}s, transform 0.6s ${EASE_CARD} ${delay}s`,
      }}
    >
      {children}
    </div>
  );
};

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
}

export const Reveal = ({ children, className, delay = 0, distance = 16 }: RevealProps) => {
  const { ref, inView } = useInViewOnce<HTMLDivElement>('-64px');
  const reduce = usePrefersReducedMotion();
  const show = reduce || inView;

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: show ? 1 : 0,
        transform: show ? 'translateY(0)' : `translateY(${distance}px)`,
        transition: reduce
          ? 'none'
          : `opacity 0.6s ${EASE_OUT_EXPO} ${delay}s, transform 0.6s ${EASE_OUT_EXPO} ${delay}s`,
      }}
    >
      {children}
    </div>
  );
};
