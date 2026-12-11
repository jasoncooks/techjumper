import { ScrollRevealText, WordsPullUpMultiStyle, type StyledSegment } from './primitives';

const HEADING_SEGMENTS: StyledSegment[] = [
  { text: 'Inference and data,', className: 'font-normal' },
  { text: 'put to work.', className: 'hirael-serif italic text-primary' },
];

const BODY =
  'TechJumper uses inference and the data a business already has to complete the work. The result is a finished outcome, at about half the price of software.';

export function HiraelAbout() {
  return (
    <section id="inference" className="scroll-mt-24 bg-background px-4 py-20 sm:px-6 sm:py-28 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 rounded-[2rem] bg-card px-6 py-16 text-center sm:px-10 sm:py-20 md:px-16 md:py-24">
        <span className="text-[10px] font-medium tracking-[0.24em] text-primary uppercase sm:text-xs">
          Inference
        </span>

        <h2 className="mx-auto max-w-3xl text-3xl leading-[0.95] text-white sm:text-4xl sm:leading-[0.9] md:text-5xl lg:text-6xl xl:text-7xl">
          <WordsPullUpMultiStyle segments={HEADING_SEGMENTS} />
        </h2>

        <ScrollRevealText
          text={BODY}
          className="mx-auto max-w-2xl text-xs leading-relaxed text-[#9ca3af] sm:text-sm md:text-base"
        />
      </div>
    </section>
  );
}
