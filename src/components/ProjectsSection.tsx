import { useState, useRef, type KeyboardEvent, type MouseEvent } from 'react';
import {
  motion,
  AnimatePresence,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { useI18n } from '@/lib/i18n';
import { flagshipProjects, secondaryProjects, type Project } from '@/data/projects';
import { X, ChevronRight, Users, Lock } from 'lucide-react';
import { ScrambleText } from '@/components/motion/ScrambleText';
import { MaskLine } from '@/components/motion/MaskLine';
import { EASE_OUT_EXPO } from '@/components/motion/easing';
import { Reveal } from '@/components/motion/Reveal';

/** Cursor position inside a card, as motion values: hovering never re-renders. */
const usePointerInCard = () => {
  const x = useMotionValue(-1000);
  const y = useMotionValue(-1000);
  const track = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
    return rect;
  };
  return { x, y, track };
};

const ArchitectureDiagram = ({ project }: { project: Project }) => {
  const { t } = useI18n();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  if (project.id === 'sentria') {
    return (
      <div ref={ref} className="bg-gradient-to-br from-secondary/30 to-secondary/10 rounded-xl p-6 border border-border/50">
        <p className="font-mono-dm text-xs uppercase tracking-wider text-muted-foreground mb-4">
          {t('Conceptual Flow', 'Fluxo Conceitual')}
        </p>
        <svg viewBox="0 0 600 160" className="w-full h-auto" fill="none">
          <defs>
            <marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
              <path d="M0,0 L0,6 L9,3 z" fill="hsl(var(--primary))" />
            </marker>
            <linearGradient id="boxGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--primary)/0.1)" />
              <stop offset="100%" stopColor="hsl(var(--primary)/0.05)" />
            </linearGradient>
          </defs>
          
          <motion.g initial={{ opacity: 0, x: -20 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0 }}>
            <rect x="20" y="50" width="110" height="60" rx="8" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1" />
            <text x="75" y="75" textAnchor="middle" fill="hsl(var(--foreground))" fontSize="11" fontFamily="monospace">{t('Natural Language', 'Linguagem Natural')}</text>
            <text x="75" y="92" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="10" fontFamily="monospace">Query</text>
          </motion.g>
          
          <motion.line x1="130" y1="80" x2="170" y2="80" stroke="hsl(var(--primary))" strokeWidth="2" markerEnd="url(#arrow)"
            initial={{ pathLength: 0 }} animate={isInView ? { pathLength: 1 } : {}} transition={{ delay: 0.2, duration: 0.5 }} />
          
          <motion.g initial={{ opacity: 0, scale: 0.9 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.3 }}>
            <rect x="180" y="50" width="130" height="60" rx="8" fill="url(#boxGrad)" stroke="hsl(var(--primary))" strokeWidth="1.5" />
            <text x="245" y="75" textAnchor="middle" fill="hsl(var(--primary))" fontSize="11" fontFamily="monospace">{t('Context &', 'Contexto &')}</text>
            <text x="245" y="92" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="10" fontFamily="monospace">{t('Orchestration', 'Orquestração')}</text>
          </motion.g>
          
          <motion.line x1="310" y1="80" x2="350" y2="80" stroke="hsl(var(--primary))" strokeWidth="2" markerEnd="url(#arrow)"
            initial={{ pathLength: 0 }} animate={isInView ? { pathLength: 1 } : {}} transition={{ delay: 0.5, duration: 0.5 }} />
          
          <motion.g initial={{ opacity: 0, x: 20 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.6 }}>
            <rect x="360" y="40" width="110" height="80" rx="8" fill="hsl(var(--muted)/0.3)" stroke="hsl(var(--border))" strokeWidth="1" strokeDasharray="4" />
            <text x="415" y="68" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="10" fontFamily="monospace">{t('Isolated', 'Execução')}</text>
            <text x="415" y="82" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="10" fontFamily="monospace">{t('Execution', 'Isolada')}</text>
            <text x="415" y="96" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="9" fontFamily="monospace">Sandbox</text>
          </motion.g>
          
          <motion.line x1="470" y1="80" x2="510" y2="80" stroke="hsl(var(--primary))" strokeWidth="2" markerEnd="url(#arrow)"
            initial={{ pathLength: 0 }} animate={isInView ? { pathLength: 1 } : {}} transition={{ delay: 0.8, duration: 0.5 }} />
          
          <motion.g initial={{ opacity: 0, x: 20 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.9 }}>
            <rect x="520" y="50" width="60" height="60" rx="8" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1" />
            <text x="550" y="75" textAnchor="middle" fill="hsl(var(--foreground))" fontSize="11" fontFamily="monospace">{t('Validated', 'Saída')}</text>
            <text x="550" y="92" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="10" fontFamily="monospace">{t('Output', 'Validada')}</text>
          </motion.g>
          
          <motion.text x="300" y="145" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="10" fontFamily="sans-serif"
            initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 1.1 }}>
            {t('Optimized context propagation reduces token usage by ~55%', 'Propagação de contexto otimizada reduz uso de tokens em ~55%')}
          </motion.text>
        </svg>
      </div>
    );
  }
  
  if (project.id === 'hivegrid') {
    return (
      <div ref={ref} className="bg-gradient-to-br from-secondary/30 to-secondary/10 rounded-xl p-6 border border-border/50">
        <p className="font-mono-dm text-xs uppercase tracking-wider text-muted-foreground mb-4">
          {t('Conceptual Flow', 'Fluxo Conceitual')}
        </p>
        <svg viewBox="0 0 600 160" className="w-full h-auto" fill="none">
          <defs>
            <marker id="arrow2" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
              <path d="M0,0 L0,6 L9,3 z" fill="hsl(var(--primary))" />
            </marker>
          </defs>
          
          <motion.g initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0 }}>
            <rect x="20" y="50" width="90" height="60" rx="8" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1" />
            <text x="65" y="75" textAnchor="middle" fill="hsl(var(--foreground))" fontSize="10" fontFamily="monospace">{t('Field Sensors', 'Sensores')}</text>
            <text x="65" y="90" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="9" fontFamily="monospace">{t('Edge Nodes', 'de Campo')}</text>
          </motion.g>
          
          <motion.line x1="110" y1="80" x2="150" y2="80" stroke="hsl(var(--primary))" strokeWidth="2" markerEnd="url(#arrow2)"
            initial={{ pathLength: 0 }} animate={isInView ? { pathLength: 1 } : {}} transition={{ delay: 0.2, duration: 0.4 }} />
          
          <motion.g initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 }}>
            <rect x="160" y="50" width="100" height="60" rx="8" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1" />
            <text x="210" y="75" textAnchor="middle" fill="hsl(var(--foreground))" fontSize="10" fontFamily="monospace">{t('Aggregation', 'Gateway de')}</text>
            <text x="210" y="90" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="9" fontFamily="monospace">Gateway</text>
          </motion.g>
          
          <motion.line x1="260" y1="80" x2="300" y2="80" stroke="hsl(var(--primary))" strokeWidth="2" markerEnd="url(#arrow2)"
            initial={{ pathLength: 0 }} animate={isInView ? { pathLength: 1 } : {}} transition={{ delay: 0.5, duration: 0.4 }} />
          
          <motion.g initial={{ opacity: 0, scale: 0.9 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.6 }}>
            <rect x="310" y="50" width="100" height="60" rx="8" fill="hsl(var(--primary)/0.1)" stroke="hsl(var(--primary))" strokeWidth="1.5" />
            <text x="360" y="75" textAnchor="middle" fill="hsl(var(--primary))" fontSize="10" fontFamily="monospace">{t('AI Recognition', 'Reconhecimento')}</text>
            <text x="360" y="90" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="9" fontFamily="monospace">{t('Pipeline', 'via IA')}</text>
          </motion.g>
          
          <motion.line x1="410" y1="80" x2="450" y2="80" stroke="hsl(var(--primary))" strokeWidth="2" markerEnd="url(#arrow2)"
            initial={{ pathLength: 0 }} animate={isInView ? { pathLength: 1 } : {}} transition={{ delay: 0.8, duration: 0.4 }} />
          
          <motion.g initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.9 }}>
            <rect x="460" y="50" width="120" height="60" rx="8" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1" />
            <text x="520" y="75" textAnchor="middle" fill="hsl(var(--foreground))" fontSize="10" fontFamily="monospace">{t('Operations &', 'Operações &')}</text>
            <text x="520" y="90" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="9" fontFamily="monospace">{t('Monitoring', 'Monitoramento')}</text>
          </motion.g>
          
          <motion.text x="300" y="140" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="10" fontFamily="sans-serif"
            initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 1.1 }}>
            {t('AI-based recognition adapts to any meter model', 'Reconhecimento via IA adapta a qualquer modelo de medidor')}
          </motion.text>
        </svg>
      </div>
    );
  }
  
  if (project.id === 'atmos') {
    return (
      <div ref={ref} className="bg-gradient-to-br from-secondary/30 to-secondary/10 rounded-xl p-6 border border-border/50">
        <p className="font-mono-dm text-xs uppercase tracking-wider text-muted-foreground mb-4">
          {t('Conceptual Flow', 'Fluxo Conceitual')}
        </p>
        <svg viewBox="0 0 600 160" className="w-full h-auto" fill="none">
          <defs>
            <marker id="arrow3" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
              <path d="M0,0 L0,6 L9,3 z" fill="hsl(var(--primary))" />
            </marker>
          </defs>
          
          <motion.g initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0 }}>
            <rect x="20" y="30" width="70" height="35" rx="6" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1" />
            <text x="55" y="52" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="9" fontFamily="monospace">Sensor</text>
          </motion.g>
          <motion.g initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.1 }}>
            <rect x="20" y="75" width="70" height="35" rx="6" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1" />
            <text x="55" y="97" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="9" fontFamily="monospace">Sensor</text>
          </motion.g>
          <motion.g initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.2 }}>
            <rect x="20" y="120" width="70" height="35" rx="6" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1" />
            <text x="55" y="142" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="9" fontFamily="monospace">Sensor</text>
          </motion.g>
          
          <motion.text x="55" y="18" textAnchor="middle" fill="hsl(var(--primary))" fontSize="8" fontFamily="monospace"
            initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.3 }}>
            {t('Ultra-low power', 'Ultra-baixo consumo')}
          </motion.text>
          
          <motion.line x1="90" y1="47" x2="150" y2="82" stroke="hsl(var(--primary)/0.5)" strokeWidth="1.5"
            initial={{ pathLength: 0 }} animate={isInView ? { pathLength: 1 } : {}} transition={{ delay: 0.4 }} />
          <motion.line x1="90" y1="92" x2="150" y2="88" stroke="hsl(var(--primary)/0.5)" strokeWidth="1.5"
            initial={{ pathLength: 0 }} animate={isInView ? { pathLength: 1 } : {}} transition={{ delay: 0.5 }} />
          <motion.line x1="90" y1="137" x2="150" y2="94" stroke="hsl(var(--primary)/0.5)" strokeWidth="1.5"
            initial={{ pathLength: 0 }} animate={isInView ? { pathLength: 1 } : {}} transition={{ delay: 0.6 }} />
          
          <motion.text x="125" y="68" textAnchor="middle" fill="hsl(var(--primary))" fontSize="8" fontFamily="monospace"
            initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.7 }}>
            {t('Wireless', 'Wireless')}
          </motion.text>
          
          <motion.g initial={{ opacity: 0, scale: 0.9 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.7 }}>
            <rect x="160" y="60" width="90" height="60" rx="8" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1" />
            <text x="205" y="85" textAnchor="middle" fill="hsl(var(--foreground))" fontSize="10" fontFamily="monospace">{t('Central', 'Hub')}</text>
            <text x="205" y="100" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="9" fontFamily="monospace">{t('Hub', 'Central')}</text>
          </motion.g>
          
          <motion.line x1="250" y1="90" x2="290" y2="90" stroke="hsl(var(--primary))" strokeWidth="2" markerEnd="url(#arrow3)"
            initial={{ pathLength: 0 }} animate={isInView ? { pathLength: 1 } : {}} transition={{ delay: 0.9, duration: 0.4 }} />
          
          <motion.g initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1 }}>
            <rect x="300" y="60" width="100" height="60" rx="8" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1" />
            <text x="350" y="85" textAnchor="middle" fill="hsl(var(--foreground))" fontSize="10" fontFamily="monospace">{t('Cloud', 'Plataforma')}</text>
            <text x="350" y="100" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="9" fontFamily="monospace">{t('Platform', 'Cloud')}</text>
          </motion.g>
          
          <motion.line x1="400" y1="90" x2="440" y2="90" stroke="hsl(var(--primary))" strokeWidth="2" markerEnd="url(#arrow3)"
            initial={{ pathLength: 0 }} animate={isInView ? { pathLength: 1 } : {}} transition={{ delay: 1.1, duration: 0.4 }} />
          
          <motion.g initial={{ opacity: 0, scale: 0.9 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 1.2 }}>
            <rect x="450" y="60" width="130" height="60" rx="8" fill="hsl(var(--primary)/0.1)" stroke="hsl(var(--primary))" strokeWidth="1.5" />
            <text x="515" y="85" textAnchor="middle" fill="hsl(var(--primary))" fontSize="10" fontFamily="monospace">{t('AI Agent', 'Agente IA')}</text>
            <text x="515" y="100" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="9" fontFamily="monospace">{t('NL Queries', 'Queries NL')}</text>
          </motion.g>
        </svg>
      </div>
    );
  }
  
  return null;
};

const CaseStudyModal = ({ project, onClose }: { project: Project; onClose: () => void }) => {
  const { t } = useI18n();
  const cs = project.caseStudy;
  
  if (!cs) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 40 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-background/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between p-6 bg-background/80 backdrop-blur-xl border-b border-white/5">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className={`font-mono-dm text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full ${project.badgeColor}`}>
                {project.badgeText}
              </span>
              <span className="font-mono-dm text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-muted text-muted-foreground flex items-center gap-1">
                <Lock className="w-3 h-3" />
                NDA
              </span>
            </div>
            <h2 className="font-display text-2xl md:text-3xl">{project.name}</h2>
            <p className="font-mono-dm text-xs text-muted-foreground mt-1">
              {t(project.typeEn, project.typePt)}
            </p>
          </div>
          <motion.button
            onClick={onClose}
            className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <X className="w-5 h-5" />
          </motion.button>
        </div>

        <div className="p-6 space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-4"
          >
            <p className="text-xs text-amber-400/90 flex items-center gap-2">
              <Lock className="w-3.5 h-3.5" />
              {t(cs.ndaNoteEn, cs.ndaNotePt)}
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            <h3 className="font-mono-dm text-xs uppercase tracking-wider text-primary mb-3 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs">1</span>
              {t('Problem', 'Problema')}
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              {t(cs.problemEn, cs.problemPt)}
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <h3 className="font-mono-dm text-xs uppercase tracking-wider text-primary mb-3 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs">2</span>
              {t('Engineering Challenges', 'Desafios de Engenharia')}
            </h3>
            <ul className="space-y-2">
              {(t(cs.constraintsEn.join('|||'), cs.constraintsPt.join('|||'))).split('|||').map((constraint, i) => (
                <motion.li 
                  key={i} 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + i * 0.05 }}
                  className="flex items-start gap-2 text-sm text-muted-foreground"
                >
                  <ChevronRight className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  {constraint}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
            <ArchitectureDiagram project={project} />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <h3 className="font-mono-dm text-xs uppercase tracking-wider text-primary mb-3 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs">3</span>
              {t('Key Trade-offs', 'Trade-offs Principais')}
            </h3>
            <ul className="space-y-2">
              {(t(cs.tradeoffsEn.join('|||'), cs.tradeoffsPt.join('|||'))).split('|||').map((tradeoff, i) => (
                <motion.li 
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.45 + i * 0.05 }}
                  className="flex items-start gap-2 text-sm text-muted-foreground"
                >
                  <ChevronRight className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                  {tradeoff}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.5 }}
            className="bg-card/50 border border-border/50 rounded-xl p-5"
          >
            <div className="flex items-center gap-2 mb-3">
              <Users className="w-4 h-4 text-primary" />
              <h3 className="font-mono-dm text-xs uppercase tracking-wider text-muted-foreground">
                {t('My Role', 'Meu Papel')}
              </h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t(cs.roleEn, cs.rolePt)}
            </p>
          </motion.div>

          {project.stats.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}>
              <h3 className="font-mono-dm text-xs uppercase tracking-wider text-primary mb-4">
                {t('Impact', 'Impacto')}
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {project.stats.map((stat, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 + i * 0.05 }}
                    className="text-center p-4 rounded-xl bg-secondary/30 border border-border/50"
                  >
                    <p className="font-mono-dm text-xl text-primary">{stat.value}</p>
                    <p className="font-mono-dm text-[10px] text-muted-foreground uppercase tracking-wider mt-1">
                      {t(stat.labelEn, stat.labelPt)}
                    </p>
                    {stat.measurementEn && (
                      <p className="text-[10px] text-muted-foreground/70 mt-2 leading-tight">
                        {t(stat.measurementEn, stat.measurementPt || '')}
                      </p>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ delay: 0.7 }}
            className="flex flex-wrap gap-2 pt-4 border-t border-border/50"
          >
            {project.stackTags.map((tag, i) => (
              <motion.span 
                key={tag}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.75 + i * 0.02 }}
                className="font-mono-dm text-xs px-3 py-1.5 rounded-full bg-secondary/50 text-secondary-foreground"
              >
                {tag}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const FlagshipProjectCard = ({ project, index, onClick }: { project: Project; index: number; onClick: () => void }) => {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const pointer = usePointerInCard();

  // Tilt toward the cursor: -0.5..0.5 across the card, eased by a spring.
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(useTransform(tiltY, (v) => -v * 5), { stiffness: 180, damping: 18 });
  const rotateY = useSpring(useTransform(tiltX, (v) => v * 7), { stiffness: 180, damping: 18 });

  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${pointer.x}px ${pointer.y}px, rgba(29, 158, 117, 0.13), transparent 40%)`;
  const borderGlow = useMotionTemplate`radial-gradient(360px circle at ${pointer.x}px ${pointer.y}px, rgba(29, 158, 117, 0.75), transparent 45%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = pointer.track(e);
    if (reduce) return;
    tiltX.set((e.clientX - rect.left) / rect.width - 0.5);
    tiltY.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleMouseLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };
  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <motion.div
      role="button"
      tabIndex={0}
      aria-label={`${project.name}: ${t('view case study', 'ver case study')}`}
      data-cursor-label={t('View', 'Ver')}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, delay: index * 0.08, ease: EASE_OUT_EXPO }}
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative bg-card border border-border rounded-2xl p-6 md:p-8 transition-[border-color,box-shadow] duration-500 hover:border-primary/40 hover:shadow-[0_30px_60px_-30px_hsl(var(--primary)/0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 cursor-pointer overflow-hidden"
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
        style={{ background: spotlight }}
      />
      {/* The border lights up where the cursor is. */}
      <motion.div
        aria-hidden="true"
        className="border-glow-mask pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: borderGlow }}
      />

      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
        <span className="font-mono-dm text-xs text-primary flex items-center gap-1">
          {t('View case study', 'Ver case study')}
          <ChevronRight className="w-3 h-3" />
        </span>
      </div>

      <p className="font-mono-dm text-[11px] text-muted-foreground tracking-[0.08em] mb-3 pl-1 relative z-10">
        {project.number}
      </p>

      <div className="flex items-start justify-between mb-4 relative z-10">
        <div>
          <h3 className="font-display text-2xl md:text-3xl text-foreground group-hover:text-primary transition-colors duration-300">
            {project.name}
          </h3>
          <p className="font-mono-dm text-xs text-muted-foreground mt-1">
            {t(project.typeEn, project.typePt)}
          </p>
        </div>
        <span className={`font-mono-dm text-[10px] uppercase tracking-wider px-3 py-1 rounded-full ${project.badgeColor}`}>
          {project.badgeText}
        </span>
      </div>

      <p className="font-body font-light text-sm text-muted-foreground leading-relaxed mb-6 relative z-10">
        {t(project.descEn, project.descPt)}
      </p>

      {project.stats.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 relative z-10">
          {project.stats.slice(0, 4).map((stat, i) => (
            <div key={i} className="text-center p-3 rounded-lg bg-secondary/30 backdrop-blur-sm">
              <ScrambleText as="p" text={stat.value} delay={0.15 + i * 0.12} className="font-mono-dm text-lg text-primary" />
              <p className="font-mono-dm text-[10px] text-muted-foreground uppercase tracking-wider">
                {t(stat.labelEn, stat.labelPt)}
              </p>
            </div>
          ))}
        </div>
      )}

      <blockquote className="font-body italic text-sm text-muted-foreground border-l-2 border-primary/30 pl-4 mb-6 relative z-10">
        {t(project.quoteEn, project.quotePt)}
      </blockquote>

      <div className="flex flex-wrap gap-1.5 relative z-10">
        {project.stackTags.map(tag => (
          <span key={tag} className="font-mono-dm text-[10px] px-2 py-1 rounded-md bg-secondary/50 text-secondary-foreground">
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

const SecondaryProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const { t } = useI18n();
  const pointer = usePointerInCard();
  const spotlight = useMotionTemplate`radial-gradient(400px circle at ${pointer.x}px ${pointer.y}px, rgba(29, 158, 117, 0.1), transparent 40%)`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.06, ease: EASE_OUT_EXPO }}
      onMouseMove={pointer.track}
      className="group relative bg-card border border-border rounded-xl p-5 hover:border-primary/30 transition-colors duration-300 overflow-hidden"
      whileHover={{ y: -3, transition: { duration: 0.3, ease: EASE_OUT_EXPO } }}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: spotlight }}
      />
      
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h4 className="font-display text-lg text-foreground">{project.name}</h4>
            <p className="font-mono-dm text-[10px] text-muted-foreground">
              {t(project.typeEn, project.typePt)}
            </p>
          </div>
          <span className={`font-mono-dm text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full ${project.badgeColor}`}>
            {project.badgeText}
          </span>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed mb-3">
          {t(project.descEn, project.descPt)}
        </p>
        <div className="flex flex-wrap gap-1">
          {project.stackTags.slice(0, 4).map(tag => (
            <span key={tag} className="font-mono-dm text-[9px] px-1.5 py-0.5 rounded bg-secondary/50 text-secondary-foreground">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const ProjectsSection = () => {
  const { t } = useI18n();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <ScrambleText
            as="p"
            text={t('Selected Work', 'Trabalhos Selecionados')}
            className="font-mono-dm text-xs uppercase tracking-[0.25em] text-primary mb-4"
          />
          <h2 className="font-display text-3xl md:text-5xl">
            <MaskLine>{t('Flagship products', 'Produtos principais')}</MaskLine>
            <MaskLine delay={0.1} className="italic text-muted-foreground">{t('I shipped.', 'que entreguei.')}</MaskLine>
          </h2>
          <Reveal delay={0.25}>
            <p className="font-body font-light text-muted-foreground mt-4 max-w-xl">
              {t(
                'Click any card to see the case study: problem, challenges, conceptual architecture, trade-offs, and impact.',
                'Clique em qualquer card para ver o case study: problema, desafios, arquitetura conceitual, trade-offs e impacto.'
              )}
            </p>
          </Reveal>
        </div>

        <div className="grid gap-6 mb-16">
          {flagshipProjects.map((project, i) => (
            <FlagshipProjectCard
              key={project.id}
              project={project}
              index={i}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <h3 className="font-mono-dm text-xs uppercase tracking-[0.25em] text-muted-foreground mb-6">
            {t('More Projects', 'Outros Projetos')}
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {secondaryProjects.map((project, i) => (
              <SecondaryProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <CaseStudyModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectsSection;
