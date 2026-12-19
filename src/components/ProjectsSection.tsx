import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useI18n } from '@/lib/i18n';
import { flagshipProjects, secondaryProjects, type Project } from '@/data/projects';
import { X, ChevronRight, Users, Lock } from 'lucide-react';

const ArchitectureDiagram = ({ project }: { project: Project }) => {
  const { t } = useI18n();
  
  if (project.id === 'sentria') {
    return (
      <div className="bg-secondary/30 rounded-xl p-6 border border-border">
        <p className="font-mono-dm text-xs uppercase tracking-wider text-muted-foreground mb-4">
          {t('Conceptual Flow', 'Fluxo Conceitual')}
        </p>
        <svg viewBox="0 0 600 160" className="w-full h-auto" fill="none">
          <defs>
            <marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
              <path d="M0,0 L0,6 L9,3 z" fill="hsl(var(--primary))" />
            </marker>
          </defs>
          <rect x="20" y="50" width="110" height="60" rx="8" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1" />
          <text x="75" y="75" textAnchor="middle" fill="hsl(var(--foreground))" fontSize="11" fontFamily="monospace">{t('Natural Language', 'Linguagem Natural')}</text>
          <text x="75" y="92" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="10" fontFamily="monospace">Query</text>
          
          <line x1="130" y1="80" x2="170" y2="80" stroke="hsl(var(--primary))" strokeWidth="2" markerEnd="url(#arrow)" />
          
          <rect x="180" y="50" width="130" height="60" rx="8" fill="hsl(var(--primary)/0.1)" stroke="hsl(var(--primary))" strokeWidth="1" />
          <text x="245" y="75" textAnchor="middle" fill="hsl(var(--primary))" fontSize="11" fontFamily="monospace">{t('Context &', 'Contexto &')}</text>
          <text x="245" y="92" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="10" fontFamily="monospace">{t('Orchestration', 'Orquestração')}</text>
          
          <line x1="310" y1="80" x2="350" y2="80" stroke="hsl(var(--primary))" strokeWidth="2" markerEnd="url(#arrow)" />
          
          <rect x="360" y="40" width="110" height="80" rx="8" fill="hsl(var(--muted)/0.3)" stroke="hsl(var(--border))" strokeWidth="1" strokeDasharray="4" />
          <text x="415" y="68" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="10" fontFamily="monospace">{t('Isolated', 'Execução')}</text>
          <text x="415" y="82" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="10" fontFamily="monospace">{t('Execution', 'Isolada')}</text>
          <text x="415" y="96" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="9" fontFamily="monospace">Sandbox</text>
          
          <line x1="470" y1="80" x2="510" y2="80" stroke="hsl(var(--primary))" strokeWidth="2" markerEnd="url(#arrow)" />
          
          <rect x="520" y="50" width="60" height="60" rx="8" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1" />
          <text x="550" y="75" textAnchor="middle" fill="hsl(var(--foreground))" fontSize="11" fontFamily="monospace">{t('Validated', 'Saída')}</text>
          <text x="550" y="92" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="10" fontFamily="monospace">{t('Output', 'Validada')}</text>
          
          <text x="300" y="145" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="10" fontFamily="sans-serif">
            {t('Optimized context propagation reduces token usage by ~55%', 'Propagação de contexto otimizada reduz uso de tokens em ~55%')}
          </text>
        </svg>
      </div>
    );
  }
  
  if (project.id === 'hivegrid') {
    return (
      <div className="bg-secondary/30 rounded-xl p-6 border border-border">
        <p className="font-mono-dm text-xs uppercase tracking-wider text-muted-foreground mb-4">
          {t('Conceptual Flow', 'Fluxo Conceitual')}
        </p>
        <svg viewBox="0 0 600 160" className="w-full h-auto" fill="none">
          <defs>
            <marker id="arrow2" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
              <path d="M0,0 L0,6 L9,3 z" fill="hsl(var(--primary))" />
            </marker>
          </defs>
          <rect x="20" y="50" width="90" height="60" rx="8" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1" />
          <text x="65" y="75" textAnchor="middle" fill="hsl(var(--foreground))" fontSize="10" fontFamily="monospace">{t('Field Sensors', 'Sensores')}</text>
          <text x="65" y="90" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="9" fontFamily="monospace">{t('Edge Nodes', 'de Campo')}</text>
          
          <line x1="110" y1="80" x2="150" y2="80" stroke="hsl(var(--primary))" strokeWidth="2" markerEnd="url(#arrow2)" />
          
          <rect x="160" y="50" width="100" height="60" rx="8" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1" />
          <text x="210" y="75" textAnchor="middle" fill="hsl(var(--foreground))" fontSize="10" fontFamily="monospace">{t('Aggregation', 'Gateway de')}</text>
          <text x="210" y="90" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="9" fontFamily="monospace">Gateway</text>
          
          <line x1="260" y1="80" x2="300" y2="80" stroke="hsl(var(--primary))" strokeWidth="2" markerEnd="url(#arrow2)" />
          
          <rect x="310" y="50" width="100" height="60" rx="8" fill="hsl(var(--primary)/0.1)" stroke="hsl(var(--primary))" strokeWidth="1" />
          <text x="360" y="75" textAnchor="middle" fill="hsl(var(--primary))" fontSize="10" fontFamily="monospace">{t('AI Recognition', 'Reconhecimento')}</text>
          <text x="360" y="90" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="9" fontFamily="monospace">{t('Pipeline', 'via IA')}</text>
          
          <line x1="410" y1="80" x2="450" y2="80" stroke="hsl(var(--primary))" strokeWidth="2" markerEnd="url(#arrow2)" />
          
          <rect x="460" y="50" width="120" height="60" rx="8" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1" />
          <text x="520" y="75" textAnchor="middle" fill="hsl(var(--foreground))" fontSize="10" fontFamily="monospace">{t('Operations &', 'Operações &')}</text>
          <text x="520" y="90" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="9" fontFamily="monospace">{t('Monitoring', 'Monitoramento')}</text>
          
          <text x="300" y="140" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="10" fontFamily="sans-serif">
            {t('AI-based recognition adapts to any meter model', 'Reconhecimento via IA adapta a qualquer modelo de medidor')}
          </text>
        </svg>
      </div>
    );
  }
  
  if (project.id === 'atmos') {
    return (
      <div className="bg-secondary/30 rounded-xl p-6 border border-border">
        <p className="font-mono-dm text-xs uppercase tracking-wider text-muted-foreground mb-4">
          {t('Conceptual Flow', 'Fluxo Conceitual')}
        </p>
        <svg viewBox="0 0 600 160" className="w-full h-auto" fill="none">
          <defs>
            <marker id="arrow3" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
              <path d="M0,0 L0,6 L9,3 z" fill="hsl(var(--primary))" />
            </marker>
          </defs>
          <rect x="20" y="30" width="70" height="35" rx="6" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1" />
          <text x="55" y="52" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="9" fontFamily="monospace">Sensor</text>
          <rect x="20" y="75" width="70" height="35" rx="6" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1" />
          <text x="55" y="97" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="9" fontFamily="monospace">Sensor</text>
          <rect x="20" y="120" width="70" height="35" rx="6" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1" />
          <text x="55" y="142" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="9" fontFamily="monospace">Sensor</text>
          
          <text x="55" y="18" textAnchor="middle" fill="hsl(var(--primary))" fontSize="8" fontFamily="monospace">{t('Ultra-low power', 'Ultra-baixo consumo')}</text>
          
          <line x1="90" y1="47" x2="150" y2="82" stroke="hsl(var(--primary)/0.5)" strokeWidth="1.5" />
          <line x1="90" y1="92" x2="150" y2="88" stroke="hsl(var(--primary)/0.5)" strokeWidth="1.5" />
          <line x1="90" y1="137" x2="150" y2="94" stroke="hsl(var(--primary)/0.5)" strokeWidth="1.5" />
          
          <text x="125" y="68" textAnchor="middle" fill="hsl(var(--primary))" fontSize="8" fontFamily="monospace">{t('Wireless', 'Wireless')}</text>
          
          <rect x="160" y="60" width="90" height="60" rx="8" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1" />
          <text x="205" y="85" textAnchor="middle" fill="hsl(var(--foreground))" fontSize="10" fontFamily="monospace">{t('Central', 'Hub')}</text>
          <text x="205" y="100" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="9" fontFamily="monospace">{t('Hub', 'Central')}</text>
          
          <line x1="250" y1="90" x2="290" y2="90" stroke="hsl(var(--primary))" strokeWidth="2" markerEnd="url(#arrow3)" />
          
          <rect x="300" y="60" width="100" height="60" rx="8" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1" />
          <text x="350" y="85" textAnchor="middle" fill="hsl(var(--foreground))" fontSize="10" fontFamily="monospace">{t('Cloud', 'Plataforma')}</text>
          <text x="350" y="100" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="9" fontFamily="monospace">{t('Platform', 'Cloud')}</text>
          
          <line x1="400" y1="90" x2="440" y2="90" stroke="hsl(var(--primary))" strokeWidth="2" markerEnd="url(#arrow3)" />
          
          <rect x="450" y="60" width="130" height="60" rx="8" fill="hsl(var(--primary)/0.1)" stroke="hsl(var(--primary))" strokeWidth="1" />
          <text x="515" y="85" textAnchor="middle" fill="hsl(var(--primary))" fontSize="10" fontFamily="monospace">{t('AI Agent', 'Agente IA')}</text>
          <text x="515" y="100" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="9" fontFamily="monospace">{t('NL Queries', 'Queries NL')}</text>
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.2 }}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-background border border-border rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between p-6 bg-background/95 backdrop-blur-sm border-b border-border">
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
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-secondary transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-8">
          <div className="bg-amber-500/5 border border-amber-500/20 rounded-lg p-4">
            <p className="text-xs text-amber-400/90 flex items-center gap-2">
              <Lock className="w-3.5 h-3.5" />
              {t(cs.ndaNoteEn, cs.ndaNotePt)}
            </p>
          </div>

          <div>
            <h3 className="font-mono-dm text-xs uppercase tracking-wider text-primary mb-3 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs">1</span>
              {t('Problem', 'Problema')}
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              {t(cs.problemEn, cs.problemPt)}
            </p>
          </div>

          <div>
            <h3 className="font-mono-dm text-xs uppercase tracking-wider text-primary mb-3 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs">2</span>
              {t('Engineering Challenges', 'Desafios de Engenharia')}
            </h3>
            <ul className="space-y-2">
              {(t(cs.constraintsEn.join('|||'), cs.constraintsPt.join('|||'))).split('|||').map((constraint, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <ChevronRight className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  {constraint}
                </li>
              ))}
            </ul>
          </div>

          <ArchitectureDiagram project={project} />

          <div>
            <h3 className="font-mono-dm text-xs uppercase tracking-wider text-primary mb-3 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs">3</span>
              {t('Key Trade-offs', 'Trade-offs Principais')}
            </h3>
            <ul className="space-y-2">
              {(t(cs.tradeoffsEn.join('|||'), cs.tradeoffsPt.join('|||'))).split('|||').map((tradeoff, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <ChevronRight className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                  {tradeoff}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-card border border-border rounded-xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <Users className="w-4 h-4 text-primary" />
              <h3 className="font-mono-dm text-xs uppercase tracking-wider text-muted-foreground">
                {t('My Role', 'Meu Papel')}
              </h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t(cs.roleEn, cs.rolePt)}
            </p>
          </div>

          {project.stats.length > 0 && (
            <div>
              <h3 className="font-mono-dm text-xs uppercase tracking-wider text-primary mb-4">
                {t('Impact', 'Impacto')}
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {project.stats.map((stat, i) => (
                  <div key={i} className="text-center p-4 rounded-xl bg-secondary/50 border border-border">
                    <p className="font-mono-dm text-xl text-primary">{stat.value}</p>
                    <p className="font-mono-dm text-[10px] text-muted-foreground uppercase tracking-wider mt-1">
                      {t(stat.labelEn, stat.labelPt)}
                    </p>
                    {stat.measurementEn && (
                      <p className="text-[10px] text-muted-foreground/70 mt-2 leading-tight">
                        {t(stat.measurementEn, stat.measurementPt || '')}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
            {project.stackTags.map(tag => (
              <span key={tag} className="font-mono-dm text-xs px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const FlagshipProjectCard = ({ project, index, onClick }: { project: Project; index: number; onClick: () => void }) => {
  const { t } = useI18n();

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onClick={onClick}
      className="group relative bg-card border border-border rounded-xl p-6 md:p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_60px_-15px_hsl(157_69%_37%/0.15)] hover:border-primary/30 cursor-pointer"
    >
      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <span className="font-mono-dm text-xs text-primary flex items-center gap-1">
          {t('View case study', 'Ver case study')}
          <ChevronRight className="w-3 h-3" />
        </span>
      </div>

      <p className="font-mono-dm text-[11px] text-muted-foreground tracking-[0.08em] mb-3 pl-1">
        {project.number}
      </p>

      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-display text-2xl md:text-3xl text-foreground group-hover:text-primary transition-colors">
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

      <p className="font-body font-light text-sm text-muted-foreground leading-relaxed mb-6">
        {t(project.descEn, project.descPt)}
      </p>

      {project.stats.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {project.stats.slice(0, 4).map((stat, i) => (
            <div key={i} className="text-center p-3 rounded-lg bg-secondary/50">
              <p className="font-mono-dm text-lg text-primary">{stat.value}</p>
              <p className="font-mono-dm text-[10px] text-muted-foreground uppercase tracking-wider">
                {t(stat.labelEn, stat.labelPt)}
              </p>
            </div>
          ))}
        </div>
      )}

      <blockquote className="font-body italic text-sm text-muted-foreground border-l-2 border-primary/30 pl-4 mb-6">
        {t(project.quoteEn, project.quotePt)}
      </blockquote>

      <div className="flex flex-wrap gap-1.5">
        {project.stackTags.map(tag => (
          <span key={tag} className="font-mono-dm text-[10px] px-2 py-1 rounded bg-secondary text-secondary-foreground">
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

const SecondaryProjectCard = ({ project }: { project: Project }) => {
  const { t } = useI18n();

  return (
    <div className="bg-card border border-border rounded-xl p-5 hover:border-primary/20 transition-colors">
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
          <span key={tag} className="font-mono-dm text-[9px] px-1.5 py-0.5 rounded bg-secondary text-secondary-foreground">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

const ProjectsSection = () => {
  const { t } = useI18n();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="font-mono-dm text-xs uppercase tracking-[0.25em] text-primary mb-4">
            {t('Selected Work', 'Trabalhos Selecionados')}
          </p>
          <h2 className="font-display text-3xl md:text-5xl">
            {t('Flagship products', 'Produtos principais')}
            <br />
            <span className="italic text-muted-foreground">{t('I shipped.', 'que entreguei.')}</span>
          </h2>
          <p className="font-body font-light text-muted-foreground mt-4 max-w-xl">
            {t(
              'Click any card to see the case study: problem, challenges, conceptual architecture, trade-offs, and impact.',
              'Clique em qualquer card para ver o case study: problema, desafios, arquitetura conceitual, trade-offs e impacto.'
            )}
          </p>
        </motion.div>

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
            {secondaryProjects.map((project) => (
              <SecondaryProjectCard key={project.id} project={project} />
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
