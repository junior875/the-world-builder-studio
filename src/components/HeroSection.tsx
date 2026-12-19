import { useEffect, useRef, lazy, Suspense } from 'react';
import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ChevronDown, Github, Linkedin, Download, ArrowRight } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { useTheme } from '@/lib/theme';
import { useMediaQuery } from '@/hooks/use-media-query';
import { ScrambleText } from '@/components/motion/ScrambleText';
import { MaskLine } from '@/components/motion/MaskLine';
import { EASE_OUT_EXPO } from '@/components/motion/easing';
import { Magnetic } from '@/components/motion/Magnetic';

// three.js + react-three-fiber are ~60% of the app's JS. They live in their own
// chunk, requested only on screens where the sphere is shown (md and up).
const HeroSphere = lazy(() => import('./HeroSphere'));

/** Hand-drawn stroke under the last word of the headline. */
const Underline = () => (
  <svg
    aria-hidden="true"
    className="pointer-events-none absolute left-0 -bottom-[0.04em] h-[0.2em] w-full overflow-visible"
    viewBox="0 0 300 20"
    preserveAspectRatio="none"
  >
    <motion.path
      d="M3 14 C 70 6, 150 4, 220 9 S 290 15, 297 7"
      fill="none"
      stroke="hsl(var(--primary))"
      strokeWidth="3"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ delay: 1.05, duration: 1, ease: [0.65, 0, 0.35, 1] }}
    />
  </svg>
);

const HeroSection = () => {
  const { t, lang } = useI18n();
  const { theme } = useTheme();
  const showSphere = useMediaQuery('(min-width: 768px)');
  const containerRef = useRef<HTMLElement>(null);

  // Pointer over the hero, -0.5..0.5 on each axis. Motion values rather than
  // state: moving the mouse never re-renders React, only the styles it drives.
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const glowX = useMotionValue(typeof window === 'undefined' ? 0 : window.innerWidth * 0.7);
  const glowY = useMotionValue(typeof window === 'undefined' ? 0 : window.innerHeight * 0.45);
  const glowSpringX = useSpring(glowX, { stiffness: 90, damping: 22 });
  const glowSpringY = useSpring(glowY, { stiffness: 90, damping: 22 });
  const glow = useMotionTemplate`radial-gradient(520px circle at ${glowSpringX}px ${glowSpringY}px, hsl(var(--primary) / 0.14), transparent 70%)`;

  // The copy drifts a few pixels against the sphere: depth without hurting legibility.
  const driftX = useSpring(useTransform(pointerX, (v) => v * 14), { stiffness: 60, damping: 20 });
  const driftY = useSpring(useTransform(pointerY, (v) => v * 10), { stiffness: 60, damping: 20 });

  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end start'] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const sphereScale = useTransform(scrollYProgress, [0, 1], [1, 1.35]);
  const sphereOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      pointerX.set((e.clientX - r.left) / r.width - 0.5);
      pointerY.set((e.clientY - r.top) / r.height - 0.5);
      glowX.set(e.clientX - r.left);
      glowY.set(e.clientY - r.top);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [pointerX, pointerY, glowX, glowY]);

  const titleLines = lang === 'en'
    ? ['From product vision', 'to production', 'systems.']
    : ['Da visão de produto', 'ao sistema em', 'produção.'];

  const tags = ['Python', 'TypeScript', 'Applied AI', 'Distributed Systems', 'Embedded & IoT'];
  const pop = { type: 'spring', stiffness: 380, damping: 22 } as const;

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-transparent" />

      <motion.div aria-hidden="true" className="absolute inset-0" style={{ background: glow, opacity: sphereOpacity }} />

      {showSphere && (
        <motion.div aria-hidden="true" className="absolute inset-0" style={{ scale: sphereScale, opacity: sphereOpacity }}>
          <Suspense fallback={null}>
            <HeroSphere pointerX={pointerX} pointerY={pointerY} dark={theme === 'dark'} />
          </Suspense>
        </motion.div>
      )}

      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 max-w-7xl mx-auto px-6 w-full py-32"
      >
        <motion.div className="max-w-2xl" style={{ x: driftX, y: driftY }}>
          <ScrambleText
            as="p"
            trigger="mount"
            delay={0.15}
            duration={1.2}
            text={t(
              'AI Solutions Engineer · Full-Stack · Embedded Systems',
              'Engenheiro de Soluções de IA · Full-Stack · Sistemas Embarcados'
            )}
            className="font-mono-dm text-xs uppercase tracking-[0.25em] text-primary mb-8"
          />

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[80px] leading-[1.05] mb-8">
            {titleLines.map((line, i) => {
              const last = i === titleLines.length - 1;
              return (
                <MaskLine
                  key={`${lang}-${i}`}
                  trigger="mount"
                  delay={0.25 + i * 0.12}
                  className={last ? 'italic text-muted-foreground' : undefined}
                >
                  {last ? (
                    <span className="relative inline-block">
                      {line}
                      <Underline />
                    </span>
                  ) : (
                    line
                  )}
                </MaskLine>
              );
            })}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: 0.75, duration: 0.9, ease: EASE_OUT_EXPO }}
            className="font-body font-light text-base md:text-lg text-muted-foreground leading-relaxed mb-8 max-w-xl"
          >
            {t(
              "Product-minded engineer who designs high-craft interfaces and delivers complete systems — from early concept to production-ready code with real users.",
              "Engenheiro com mentalidade de produto que projeta interfaces de alta qualidade e entrega sistemas completos — do conceito inicial ao código em produção com usuários reais."
            )}
          </motion.p>

          <div className="flex flex-wrap gap-2 mb-8">
            {tags.map((tag, i) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, y: 10, scale: 0.85 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ ...pop, delay: 0.95 + i * 0.06 }}
                className="font-mono-dm text-xs px-3 py-1.5 rounded-full bg-secondary/80 text-secondary-foreground backdrop-blur-sm border border-white/5 hover:border-primary/30 hover:bg-primary/10 hover:text-primary transition-colors duration-300 cursor-default"
              >
                {tag}
              </motion.span>
            ))}
            <motion.span
              initial={{ opacity: 0, y: 10, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ ...pop, delay: 1.3 }}
              className="font-mono-dm text-xs px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20"
            >
              <ScrambleText
                trigger="mount"
                delay={1.35}
                duration={1}
                text={t('4 shipped products · 2 enterprise clients', '4 produtos entregues · 2 clientes enterprise')}
              />
            </motion.span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.15, duration: 0.8, ease: EASE_OUT_EXPO }}
            className="flex flex-wrap items-center gap-3 mb-16"
          >
            <Magnetic>
              <motion.a
                href="/cv/Jose_Eduardo_Izidoro_Jr_CV.pdf"
                download="Jose_Eduardo_Izidoro_Jr_CV.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground font-mono-dm text-sm hover:bg-primary/90 transition-colors group relative overflow-hidden shadow-[0_0_0_0_hsl(var(--primary)/0)] hover:shadow-[0_8px_30px_-6px_hsl(var(--primary)/0.55)]"
                whileTap={{ scale: 0.97 }}
              >
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                <Download className="w-4 h-4 relative z-10" />
                <span className="relative z-10">{t('Download CV', 'Baixar CV')}</span>
              </motion.a>
            </Magnetic>
            <Magnetic>
              <motion.a
                href="https://github.com/junior875"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-foreground font-mono-dm text-sm hover:border-primary/50 hover:text-primary hover:bg-primary/5 transition-colors group"
                whileTap={{ scale: 0.97 }}
              >
                <Github className="w-4 h-4" />
                GitHub
                <ArrowRight className="w-3.5 h-3.5 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all" />
              </motion.a>
            </Magnetic>
            <Magnetic>
              <motion.a
                href="https://www.linkedin.com/in/jos%C3%A9-eduardo-izidoro"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-foreground font-mono-dm text-sm hover:border-primary/50 hover:text-primary hover:bg-primary/5 transition-colors group"
                whileTap={{ scale: 0.97 }}
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
                <ArrowRight className="w-3.5 h-3.5 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all" />
              </motion.a>
            </Magnetic>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 0.8 }}
            className="flex items-center gap-3 text-muted-foreground"
          >
            <motion.div
              className="w-[1px] h-8 bg-gradient-to-b from-primary/50 to-transparent origin-top"
              animate={{ scaleY: [1, 0.6, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />
            <span className="font-mono-dm text-xs uppercase tracking-wider">Scroll</span>
            <motion.div
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="w-3 h-3" />
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
