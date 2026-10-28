import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';
import { useState, type FormEvent } from 'react';

const TO = 'partners@techjumper.com';
const inputCls =
  'bg-transparent border-b border-border py-3 focus:outline-none focus:border-primary transition-colors text-lg';

export function Contact() {
  const [opened, setOpened] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const fd = new FormData(form);
    const name = String(fd.get('name') ?? '').trim();
    const email = String(fd.get('email') ?? '').trim();
    const company = String(fd.get('company') ?? '').trim();
    const problem = String(fd.get('problem') ?? '').trim();
    const subject = `New problem from ${name}${company ? ` (${company})` : ''}`;
    const body = `Name: ${name}\nEmail: ${email}\nCompany & industry: ${company}\n\nThe problem:\n${problem}\n`;
    window.location.href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <section id="contact" className="scroll-mt-20 px-6 py-32 md:px-12 bg-muted/30 border-t border-border">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-[3rem] md:text-[5rem] font-serif leading-[0.95] tracking-tighter mb-8">
              Bring us<br />one problem.
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-md">
              Own or operate a specialized business? Describe the one workflow eating your week. Tell us which software it lives in and what it would be worth to have it handled.
            </p>

            <div className="mt-16 space-y-6">
              <div>
                <div className="text-xs font-medium tracking-widest text-muted-foreground uppercase mb-2">Location</div>
                <div className="text-lg">Boston, MA &middot; Fully Remote</div>
              </div>
              <div>
                <div className="text-xs font-medium tracking-widest text-muted-foreground uppercase mb-2">Inquiries</div>
                <a href={`mailto:${TO}`} className="text-lg text-primary hover:underline underline-offset-4" data-testid="link-email">{TO}</a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-card p-8 md:p-12 border border-border shadow-sm"
          >
            <form className="flex flex-col gap-8" onSubmit={onSubmit} onChange={() => opened && setOpened(false)}>
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-medium">Name</label>
                <input type="text" id="name" name="name" required autoComplete="name" className={inputCls} placeholder="Maren Holloway" data-testid="input-name" />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-medium">Email</label>
                <input type="email" id="email" name="email" required autoComplete="email" className={inputCls} placeholder="maren@yourfirm.com" data-testid="input-email" />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="company" className="text-sm font-medium">Company &amp; industry</label>
                <input type="text" id="company" name="company" required autoComplete="organization" className={inputCls} placeholder="Harbor Ridge Golf Club, golf operations" data-testid="input-company" />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="problem" className="text-sm font-medium">The problem</label>
                <textarea id="problem" name="problem" rows={4} required className={`${inputCls} resize-none`} placeholder="Which workflow eats your week, and which software does it live in?" data-testid="input-problem" />
              </div>

              <p className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed">
                <Mail className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                Submitting opens a pre-filled draft in your email app, addressed to {TO}. Nothing is sent until you press send there.
              </p>

              <button
                type="submit"
                className="group flex items-center justify-between bg-foreground text-background px-6 py-4 hover:bg-primary transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring"
                data-testid="button-submit"
              >
                <span className="font-medium tracking-wide uppercase text-sm">Open email draft</span>
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>

              <div aria-live="polite" data-testid="status-mailto">
                {opened && (
                  <div className="border border-primary/20 bg-primary/10 px-4 py-3 text-sm text-foreground leading-relaxed">
                    Your draft should now be open in your email app. Review it and press send there to reach us. If nothing opened, email{' '}
                    <a href={`mailto:${TO}`} className="text-primary underline underline-offset-4">{TO}</a> directly.
                  </div>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
