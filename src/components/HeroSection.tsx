import { motion } from 'framer-motion';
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

  const tags = ['Python', 'TypeScript', 'Multi-agent AI', 'AWS', 'ESP32/IoT'];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <HeroSphere />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full py-32">
        <div className="max-w-2xl">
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
              "End-to-end systems — from embedded firmware (ESP32, BLE, 4G modems) to multi-agent AI pipelines on AWS. Currently shipping AI-powered industrial IoT products with enterprise clients.",
              "Sistemas de ponta a ponta — de firmware embarcado (ESP32, BLE, modem 4G) a pipelines de IA multi-agente na AWS. Atualmente entregando produtos IoT industriais com IA para clientes enterprise."
            )}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="flex flex-wrap gap-2 mb-8"
          >
            {tags.map(tag => (
              <span key={tag} className="font-mono-dm text-xs px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground">
                {tag}
              </span>
            ))}
            <span className="font-mono-dm text-xs px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20">
              {t('4 shipped products · 2 enterprise clients', '4 produtos entregues · 2 clientes enterprise')}
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="flex flex-wrap items-center gap-3 mb-16"
          >
            <a
              href="/cv/Jose_Eduardo_Izidoro_Jr_CV.pdf"
              download="Jose_Eduardo_Izidoro_Jr_CV.pdf"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground font-mono-dm text-sm hover:bg-primary/90 transition-all group"
            >
              <Download className="w-4 h-4" />
              {t('Download CV', 'Baixar CV')}
            </a>
            <a
              href="https://github.com/junior875"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-foreground font-mono-dm text-sm hover:border-primary/50 hover:text-primary transition-all group"
            >
              <Github className="w-4 h-4" />
              GitHub
              <ArrowRight className="w-3.5 h-3.5 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all" />
            </a>
            <a
              href="https://www.linkedin.com/in/jos%C3%A9-eduardo-izidoro"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-foreground font-mono-dm text-sm hover:border-primary/50 hover:text-primary transition-all group"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
              <ArrowRight className="w-3.5 h-3.5 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            className="flex items-center gap-3 text-muted-foreground"
          >
            <div className="w-[1px] h-8 bg-muted-foreground/30" />
            <span className="font-mono-dm text-xs uppercase tracking-wider">Scroll</span>
            <ChevronDown className="w-3 h-3 animate-bounce-subtle" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
