import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[100dvh] w-full flex flex-col items-center justify-center bg-background px-6">
      <div className="pointer-events-none absolute inset-0 opacity-[0.03] mix-blend-overlay bg-[url('https://upload.wikimedia.org/wikipedia/commons/7/76/1k_Dissolve_Noise_Texture.png')] bg-repeat" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center relative z-10"
      >
        <div className="font-mono text-sm tracking-widest text-primary-text uppercase mb-6">Error 404</div>
        <h1 className="text-[5rem] md:text-[8rem] font-serif leading-none tracking-tighter mb-8">
          Not Found
        </h1>
        <p className="text-xl text-muted-foreground mb-12 max-w-md mx-auto">
          The page you are looking for does not exist or has been moved.
        </p>
        
        <Link href="/" className="inline-flex items-center gap-3 bg-foreground text-background px-8 py-4 hover:bg-primary transition-colors uppercase text-sm font-medium tracking-wide group">
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Index
        </Link>
      </motion.div>
    </div>
  );
}
