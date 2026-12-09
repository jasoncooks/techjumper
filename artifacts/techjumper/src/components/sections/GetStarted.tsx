import { Check } from 'lucide-react';
import { OutcomeSelectorCta } from '@/components/sections/OutcomeSelectorCta';

export function GetStarted() {
  return (
    <section
      id="get-started"
      tabIndex={-1}
      aria-label="Get started"
      className="relative overflow-hidden bg-background px-5 py-16 text-center outline-none sm:px-6 sm:py-24"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center">
        <div className="flex w-full scroll-mt-24 flex-col items-center">
          <div className="flex w-full justify-center">
            <OutcomeSelectorCta />
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Check className="size-3.5 text-primary" aria-hidden="true" />
              Free discovery call
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
