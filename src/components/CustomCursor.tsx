import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';

type Mode = 'default' | 'link' | 'label';

// The primary colour as rgb: framer can only tween colours it can parse,
// and hsl(var(--primary)) is not one of them.
const PRIMARY = (alpha: number) => `rgba(29, 158, 117, ${alpha})`;
const RING_SIZE: Record<Mode, number> = { default: 34, link: 54, label: 84 };

/**
 * A dot that sits exactly on the pointer plus a ring that trails it on a
 * spring. Over links and buttons the ring grows; over anything with a
 * data-cursor-label attribute it fills in and shows that label.
 *
 * Position lives in motion values, so following the mouse costs no React
 * render; only mode changes (rare) re-render.
 */
const CustomCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<Mode>('default');
  const [label, setLabel] = useState('');
  const [pressed, setPressed] = useState(false);
  const visibleRef = useRef(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 520, damping: 38, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 520, damping: 38, mass: 0.6 });

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    setEnabled(true);
    const root = document.documentElement;
    root.classList.add('has-custom-cursor');

    const show = (value: boolean) => {
      if (visibleRef.current === value) return;
      visibleRef.current = value;
      setVisible(value);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      x.set(e.clientX);
      y.set(e.clientY);
      show(true);
    };
    const onOver = (e: PointerEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      const labelled = target?.closest<HTMLElement>('[data-cursor-label]');
      if (labelled) {
        setLabel(labelled.dataset.cursorLabel ?? '');
        setMode('label');
      } else if (target?.closest('a, button, [role="button"], [data-cursor-hover]')) {
        setMode('link');
      } else {
        setMode('default');
      }
    };
    const onLeave = () => show(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    root.addEventListener('pointerleave', onLeave);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    return () => {
      root.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      root.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, [x, y]);

  if (!enabled) return null;

  const size = RING_SIZE[mode];
  const spring = { type: 'spring', stiffness: 400, damping: 30 } as const;

  return (
    <div aria-hidden="true">
      {/* The wrappers are 0x0 boxes on the pointer: scaling them scales around the pointer. */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[10001]"
        style={{ x, y }}
        animate={{ opacity: visible && mode !== 'label' ? 1 : 0, scale: pressed ? 0.5 : 1 }}
        transition={{ duration: 0.15 }}
      >
        <div className="h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary" />
      </motion.div>

      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[10000]"
        style={{ x: ringX, y: ringY }}
        animate={{ opacity: visible ? 1 : 0, scale: pressed ? 0.85 : 1 }}
        transition={spring}
      >
        <motion.div
          className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border"
          initial={false}
          animate={{
            width: size,
            height: size,
            borderColor: PRIMARY(mode === 'default' ? 0.45 : 0.8),
            backgroundColor: PRIMARY(mode === 'label' ? 0.95 : mode === 'link' ? 0.12 : 0),
          }}
          transition={spring}
        >
          <AnimatePresence>
            {mode === 'label' && (
              <motion.span
                key={label}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.18 }}
                className="font-mono-dm text-[10px] uppercase tracking-[0.2em] text-primary-foreground"
              >
                {label}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default CustomCursor;
