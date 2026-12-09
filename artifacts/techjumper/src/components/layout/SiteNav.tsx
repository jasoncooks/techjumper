import { Link, useLocation } from 'wouter';

import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/', label: 'TechJumper' },
  { href: '/leads', label: 'Leads' },
];

export function SiteNav() {
  const [location] = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-5 sm:px-6">
        <Link
          href="/"
          aria-label="TechJumper home"
          className="flex min-h-11 items-center gap-2.5 rounded-md py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:min-h-0"
        >
          <span className="h-2.5 w-2.5 rounded-[2px] bg-primary" aria-hidden="true" />
          <span className="font-serif text-base font-bold tracking-tight text-foreground">
            TECHJUMPER
          </span>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-1">
          {navLinks.map((link) => {
            const active =
              link.href === '/'
                ? location === '/' || location === ''
                : location === link.href || location.startsWith(link.href + '/');

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium transition-colors sm:block sm:min-h-0 sm:px-2.5 sm:py-1.5 sm:text-sm',
                  active
                    ? 'bg-muted text-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
