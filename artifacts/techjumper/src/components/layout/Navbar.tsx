import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useScroll } from '@/components/ui/use-scroll';
import { cn } from '@/lib/utils';

export function Navbar() {
  const scrolled = useScroll(10);

  const handleCtaClick = () => {
    const input = document.getElementById('hero-url') as HTMLInputElement | null;
    if (input) {
      input.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(() => input.focus(), 350);
    } else {
      document.getElementById('get-proposals')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b border-transparent transition-colors duration-200',
        scrolled &&
          'border-border bg-background/90 backdrop-blur-lg supports-[backdrop-filter]:bg-background/70',
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-6">
        <a
          href="#top"
          data-testid="link-brand-home"
          className="flex items-center gap-2.5 rounded-md py-1"
        >
          <span className="h-2.5 w-2.5 bg-primary" aria-hidden="true" />
          <span className="font-serif text-base font-bold tracking-tighter text-foreground">
            TECHJUMPER
          </span>
        </a>

        <Button
          type="button"
          onClick={handleCtaClick}
          data-testid="button-navbar-cta"
          className="rounded-full px-5"
        >
          <span>Get ROI Proposals</span>
          <ArrowRight className="size-4" aria-hidden="true" />
        </Button>
      </div>
    </header>
  );
}
