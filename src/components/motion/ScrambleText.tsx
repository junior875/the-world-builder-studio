import { useLayoutEffect, useRef, useState, type ElementType } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=<>/\\|';
const randomGlyph = () => GLYPHS[(Math.random() * GLYPHS.length) | 0];

interface ScrambleTextProps {
  text: string;
  className?: string;
  as?: ElementType;
  /**
   * inView: decode once the element scrolls into view (default).
   * mount: decode right away.
   * hover: show the text at once and only decode again on hover.
   */
  trigger?: 'inView' | 'mount' | 'hover';
  /** Also decode again when hovered (always on for trigger="hover"). */
  replayOnHover?: boolean;
  delay?: number;
  duration?: number;
}

/**
 * Text that resolves from random glyphs into its real value, left to right,
 * like a terminal decoding a signal. Meant for monospaced text, where every
 * glyph has the same width and nothing around it moves while it decodes.
 *
 * The animation writes straight into the DOM (no React render per frame), and
 * screen readers get the real text from a visually hidden copy.
 */
export function ScrambleText({
  text,
  className,
  as: Tag = 'span',
  trigger = 'inView',
  replayOnHover = false,
  delay = 0,
  duration = 0.9,
}: ScrambleTextProps) {
  const rootRef = useRef<HTMLElement>(null);
  const outRef = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(rootRef, { once: true, margin: '0px 0px -8% 0px' });
  const [run, setRun] = useState(0);

  const started = trigger === 'mount' || trigger === 'hover' || inView;
  const animate = !reduce && (trigger !== 'hover' || run > 0);

  useLayoutEffect(() => {
    const out = outRef.current;
    if (!out) return;

    if (!started) {
      // Keep the final text in place, invisible, so the layout does not jump.
      out.textContent = text;
      out.style.visibility = 'hidden';
      return;
    }
    out.style.visibility = '';
    if (!animate) {
      out.textContent = text;
      return;
    }

    const chars = Array.from(text);
    const total = (run > 0 ? Math.min(duration, 0.45) : duration) * 1000;
    const wait = (run > 0 ? 0 : delay) * 1000;
    const last = Math.max(chars.length - 1, 1);
    const resolveAt = chars.map((_, i) => wait + (i / last) * total * 0.7 + Math.random() * total * 0.3);
    const shown = chars.map((c) => (c === ' ' ? ' ' : randomGlyph()));

    let frame = 0;
    let raf = 0;
    const t0 = performance.now();

    const tick = (now: number) => {
      const elapsed = now - t0;
      const refresh = frame++ % 3 === 0; // ~20 glyph swaps per second reads better than 60
      let done = true;
      for (let i = 0; i < chars.length; i++) {
        if (chars[i] === ' ' || elapsed >= resolveAt[i]) {
          shown[i] = chars[i];
        } else {
          done = false;
          if (refresh) shown[i] = randomGlyph();
        }
      }
      out.textContent = shown.join('');
      if (!done) raf = requestAnimationFrame(tick);
    };

    out.textContent = shown.join('');
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, started, animate, run, delay, duration]);

  const onHover = replayOnHover || trigger === 'hover' ? () => setRun((n) => n + 1) : undefined;

  return (
    <Tag ref={rootRef} className={className} onMouseEnter={onHover}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" ref={outRef} />
    </Tag>
  );
}

export default ScrambleText;
