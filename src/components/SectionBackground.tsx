import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

interface SectionBackgroundProps {
  variant?: 'light' | 'dark' | 'gold';
  grid?: boolean;
}

export default function SectionBackground({ variant = 'dark', grid = true }: SectionBackgroundProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 45]);

  return (
    <div ref={ref} className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Animated Gird */}
      {grid && (
        <motion.div 
          style={{ y: y1 }}
          className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,var(--color-gold)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-gold)_1px,transparent_1px)] bg-[size:100px_100px]" 
        />
      )}

      {/* Floating Auras */}
      <motion.div 
        style={{ y: y1, rotate }}
        className={`absolute -top-1/4 -left-1/4 w-full h-full rounded-full blur-[120px] opacity-[0.08]
          ${variant === 'gold' ? 'bg-gold' : variant === 'light' ? 'bg-blue-400' : 'bg-navy-mid'}
        `}
      />
      
      <motion.div 
        style={{ y: y2, rotate: -rotate }}
        className={`absolute -bottom-1/4 -right-1/4 w-full h-full rounded-full blur-[120px] opacity-[0.1]
          ${variant === 'gold' ? 'bg-gold-light' : variant === 'light' ? 'bg-blue-600' : 'bg-deep-navy'}
        `}
      />

      {/* Subtle Scanline Effect */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,rgba(0,0,0,0.1)_50%)] bg-[size:100%_4px] opacity-10" />
    </div>
  );
}
