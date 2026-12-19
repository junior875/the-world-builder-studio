import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { EASE_OUT_EXPO } from './easing';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  /** Blur in as well. Nice on text; skip it on big cards, where it costs. */
  blur?: boolean;
}

/** Fades a block up into place the first time it scrolls into view. */
export function Reveal({ children, className, delay = 0, y = 24, blur = true }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, ...(blur ? { filter: 'blur(10px)' } : {}) }}
      whileInView={{ opacity: 1, y: 0, ...(blur ? { filter: 'blur(0px)' } : {}) }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.9, ease: EASE_OUT_EXPO, delay }}
    >
      {children}
    </motion.div>
  );
}

export default Reveal;
