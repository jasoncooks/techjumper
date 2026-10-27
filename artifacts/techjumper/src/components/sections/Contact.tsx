import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export function Contact() {
  return (
    <section id="connect" className="px-6 py-32 md:px-12 bg-background">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-[3rem] md:text-[5rem] font-serif leading-[0.95] tracking-tighter mb-8">
              What's eating<br />your week?
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-md">
              Own or run a niche business? Tell us about the one thing that keeps eating your week or falling through the cracks. Let's get it off your plate so you can spend more time on the parts of the business you care about.
            </p>

            <div className="mt-16 space-y-6">
              <div>
                <div className="text-xs font-medium tracking-widest text-muted-foreground uppercase mb-2">Location</div>
                <div className="text-lg">Boston, MA &middot; Fully Remote</div>
              </div>
              <div>
                <div className="text-xs font-medium tracking-widest text-muted-foreground uppercase mb-2">Inquiries</div>
                <a href="mailto:partners@techjumper.com" className="text-lg text-primary hover:underline underline-offset-4">partners@techjumper.com</a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-card p-8 md:p-12 border border-border shadow-sm"
          >
            <form className="flex flex-col gap-8" onSubmit={(e) => e.preventDefault()}>
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-medium">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  className="bg-transparent border-b border-border py-3 focus:outline-none focus:border-primary transition-colors text-lg"
                  placeholder="John Doe"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-medium">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  className="bg-transparent border-b border-border py-3 focus:outline-none focus:border-primary transition-colors text-lg"
                  placeholder="john@example.com"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium">Message</label>
                <textarea 
                  id="message" 
                  rows={4}
                  className="bg-transparent border-b border-border py-3 focus:outline-none focus:border-primary transition-colors text-lg resize-none"
                  placeholder="What's the one thing that keeps eating your week?"
                />
              </div>

              <button 
                type="submit"
                className="mt-4 group flex items-center justify-between bg-foreground text-background px-6 py-4 hover:bg-primary transition-colors outline-none"
              >
                <span className="font-medium tracking-wide uppercase text-sm">Send Message</span>
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
