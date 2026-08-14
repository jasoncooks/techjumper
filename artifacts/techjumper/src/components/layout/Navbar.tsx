import { Link } from 'wouter';
import { motion } from 'framer-motion';

export function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 md:px-12 mix-blend-difference text-white"
    >
      <Link href="/" className="group flex items-center gap-2 outline-none">
        <span className="font-serif text-xl font-bold tracking-tighter">
          TECHJUMPER
        </span>
        <div className="h-1.5 w-1.5 rounded-full bg-current transition-transform group-hover:scale-150" />
      </Link>

      <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
        <a href="#thesis" className="hover:opacity-70 transition-opacity outline-none">Thesis</a>
        <a href="#portfolio" className="hover:opacity-70 transition-opacity outline-none">Portfolio</a>
        <a href="#principles" className="hover:opacity-70 transition-opacity outline-none">Principles</a>
        <a href="#connect" className="hover:opacity-70 transition-opacity outline-none">Connect</a>
      </nav>

      <a
        href="#connect"
        className="hidden md:inline-flex items-center justify-center border border-current px-5 py-2 text-sm font-medium transition-colors hover:bg-white hover:text-black outline-none"
      >
        Work with us
      </a>
    </motion.header>
  );
}
