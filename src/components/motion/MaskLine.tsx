import { useRef, type ReactNode } from 'react';
import { motion, useInView } from 'framer-motion';
import { cn } from '@/lib/utils';
import { EASE_OUT_EXPO } from './easing';

interface MaskLineProps {
  children: ReactNode;
  /** Classes for the moving text itself (italic, colour...). */
  className?: string;
  delay?: number;
  trigger?: 'inView' | 'mount';
}

/**
 * One line of a heading that rises from behind an invisible edge, with a
 * slight tilt that settles as it lands. Stack several for a staggered title.
 *
 * The mask is padded (and pulled back with negative margins) so italic
 * overhangs and descenders are never clipped. The in-view check watches the
 * mask, not the text: the text starts fully clipped, and an observer on it
 * would never fire.
 */
export function MaskLine({ children, className, delay = 0, trigger = 'inView' }: MaskLineProps) {
  const maskRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(maskRef, { once: true, margin: '0px 0px -10% 0px' });
  const show = trigger === 'mount' || inView;

  return (
    <span
      ref={maskRef}
      className="block overflow-hidden pb-[0.16em] -mb-[0.16em] px-[0.08em] -mx-[0.08em]"
    >
      <motion.span
        className={cn('block origin-bottom-left', className)}
        initial={{ y: '118%', rotate: 4 }}
        animate={show ? { y: '0%', rotate: 0 } : undefined}
        transition={{ duration: 1.1, ease: EASE_OUT_EXPO, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default MaskLine;
