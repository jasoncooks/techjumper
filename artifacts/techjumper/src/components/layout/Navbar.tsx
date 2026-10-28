import { Link } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  { href: '#industries', label: 'Industries' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#outcomes', label: 'Outcomes' },
  { href: '#ventures', label: 'Ventures' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 md:px-12 mix-blend-difference text-white"
      >
        <Link href="/" className="group flex items-center gap-2 outline-none" data-testid="link-home">
          <span className="font-serif text-xl font-bold tracking-tighter">TECHJUMPER</span>
          <div className="h-1.5 w-1.5 rounded-full bg-current transition-transform group-hover:scale-150" />
        </Link>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-8 text-sm font-medium tracking-wide">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:opacity-70 transition-opacity outline-none focus-visible:underline underline-offset-4" data-testid={`link-nav-${l.href.slice(1)}`}>
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden lg:inline-flex items-center justify-center border border-current px-5 py-2 text-sm font-medium transition-colors hover:bg-white hover:text-black outline-none"
          data-testid="link-work-with-us"
        >
          Work with us
        </a>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center border border-current outline-none"
          data-testid="button-open-menu"
        >
          <Menu className="h-5 w-5" />
        </button>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-background flex flex-col px-6 py-6 lg:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-serif text-xl font-bold tracking-tighter">TECHJUMPER</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                autoFocus
                className="inline-flex h-10 w-10 items-center justify-center border border-border outline-none focus-visible:border-primary"
                data-testid="button-close-menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav aria-label="Mobile" className="mt-16 flex flex-col border-t border-border">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.05 * i }}
                  className="flex items-baseline justify-between border-b border-border py-5 font-serif text-4xl tracking-tighter hover:text-primary transition-colors"
                  data-testid={`link-mobile-${l.href.slice(1)}`}
                >
                  {l.label}
                  <span className="text-xs font-sans text-muted-foreground tracking-widest">0{i + 1}</span>
                </motion.a>
              ))}
            </nav>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-auto flex items-center justify-center bg-foreground text-background px-6 py-4 uppercase tracking-wide text-sm font-medium hover:bg-primary transition-colors"
              data-testid="link-mobile-work-with-us"
            >
              Work with us
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
