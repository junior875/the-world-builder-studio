import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { useI18n } from '@/lib/i18n';
import HeroSphere from './HeroSphere';
import { ChevronDown, Github, Linkedin, Download, ArrowRight } from 'lucide-react';

const wordAnimation = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const wordChild = {
  hidden: { opacity: 0, y: -30, rotateX: 45 },
  visible: {
    opacity: 1, y: 0, rotateX: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const HeroSection = () => {
  const { t, lang } = useI18n();
  const containerRef = useRef<HTMLElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  
  const textY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const sphereScale = useTransform(scrollYProgress, [0, 1], [1, 1.5]);
  const sphereOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
      const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
      setMousePosition({ x, y });
      mouseX.set(x * 30);
      mouseY.set(y * 30);
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const titleLines = lang === 'en'
    ? [
        { text: 'I turn ambiguous', italic: false },
        { text: 'engineering problems into', italic: false },
        { text: 'production systems.', italic: true },
      ]
    : [
        { text: 'Transformo problemas', italic: false },
        { text: 'ambíguos de engenharia', italic: false },
        { text: 'em sistemas em produção.', italic: true },
      ];

  const tags = ['Python', 'TypeScript', 'Applied AI', 'Distributed Systems', 'Embedded & IoT'];

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-transparent" />
      
      <motion.div
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(circle at ${50 + mousePosition.x * 20}% ${50 + mousePosition.y * 20}%, var(--primary) 0%, transparent 50%)`,
          scale: sphereScale,
          opacity: sphereOpacity,
        }}
      />
      
      <motion.div style={{ scale: sphereScale, opacity: sphereOpacity }}>
        <HeroSphere mouseX={mousePosition.x} mouseY={mousePosition.y} />
      </motion.div>

      <motion.div 
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 max-w-7xl mx-auto px-6 w-full py-32"
      >
        <motion.div 
          className="max-w-2xl"
          style={{ x: springX, y: springY }}
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-mono-dm text-xs uppercase tracking-[0.25em] text-primary mb-8"
          >
            {t(
              'AI Solutions Engineer · Full-Stack · Embedded Systems',
              'Engenheiro de Soluções de IA · Full-Stack · Sistemas Embarcados'
            )}
          </motion.p>

          <motion.h1
            variants={wordAnimation}
            initial="hidden"
            animate="visible"
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[80px] leading-[1.05] mb-8"
          >
            {titleLines.map((line, i) => (
              <span key={`${lang}-${i}`} className="block">
                {line.text.split(' ').map((word, j) => (
                  <motion.span
                    key={j}
                    variants={wordChild}
                    className={`inline-block mr-[0.3em] ${line.italic ? 'italic text-muted-foreground' : ''}`}
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7 }}
            className="font-body font-light text-base md:text-lg text-muted-foreground leading-relaxed mb-8 max-w-xl"
          >
            {t(
              "End-to-end systems — from embedded firmware to multi-agent AI pipelines in the cloud. Currently shipping AI-powered industrial IoT products with enterprise clients.",
              "Sistemas de ponta a ponta — de firmware embarcado a pipelines de IA multi-agente na nuvem. Atualmente entregando produtos IoT industriais com IA para clientes enterprise."
            )}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="flex flex-wrap gap-2 mb-8"
          >
            {tags.map((tag, i) => (
              <motion.span 
                key={tag} 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + i * 0.05 }}
                className="font-mono-dm text-xs px-3 py-1.5 rounded-full bg-secondary/80 text-secondary-foreground backdrop-blur-sm border border-white/5 hover:border-primary/30 hover:bg-primary/10 hover:text-primary transition-all duration-300 cursor-default"
              >
                {tag}
              </motion.span>
            ))}
            <motion.span 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.3 }}
              className="font-mono-dm text-xs px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20"
            >
              {t('4 shipped products · 2 enterprise clients', '4 produtos entregues · 2 clientes enterprise')}
            </motion.span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="flex flex-wrap items-center gap-3 mb-16"
          >
            <motion.a
              href="/cv/Jose_Eduardo_Izidoro_Jr_CV.pdf"
              download="Jose_Eduardo_Izidoro_Jr_CV.pdf"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground font-mono-dm text-sm hover:bg-primary/90 transition-all group relative overflow-hidden"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <Download className="w-4 h-4 relative z-10" />
              <span className="relative z-10">{t('Download CV', 'Baixar CV')}</span>
            </motion.a>
            <motion.a
              href="https://github.com/junior875"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-foreground font-mono-dm text-sm hover:border-primary/50 hover:text-primary hover:bg-primary/5 transition-all group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Github className="w-4 h-4" />
              GitHub
              <ArrowRight className="w-3.5 h-3.5 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all" />
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/jos%C3%A9-eduardo-izidoro"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-foreground font-mono-dm text-sm hover:border-primary/50 hover:text-primary hover:bg-primary/5 transition-all group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
              <ArrowRight className="w-3.5 h-3.5 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all" />
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            className="flex items-center gap-3 text-muted-foreground"
          >
            <motion.div 
              className="w-[1px] h-8 bg-gradient-to-b from-primary/50 to-transparent"
              animate={{ scaleY: [1, 0.6, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
            <span className="font-mono-dm text-xs uppercase tracking-wider">Scroll</span>
            <motion.div
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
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
