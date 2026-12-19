import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useI18n } from '@/lib/i18n';
import { flagshipProjects, secondaryProjects, type Project } from '@/data/projects';
import { X, ExternalLink, ChevronRight, Shield, GitBranch, Users } from 'lucide-react';

const ArchitectureDiagram = ({ project }: { project: Project }) => {
  const { t } = useI18n();
  
  if (project.id === 'sentria') {
    return (
      <div className="bg-secondary/30 rounded-xl p-6 border border-border">
        <p className="font-mono-dm text-xs uppercase tracking-wider text-muted-foreground mb-4">
          {t('Architecture', 'Arquitetura')}
        </p>
        <svg viewBox="0 0 600 200" className="w-full h-auto" fill="none">
          <defs>
            <marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
              <path d="M0,0 L0,6 L9,3 z" fill="hsl(var(--primary))" />
            </marker>
          </defs>
          <rect x="20" y="70" width="100" height="60" rx="8" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1" />
          <text x="70" y="95" textAnchor="middle" fill="hsl(var(--foreground))" fontSize="12" fontFamily="monospace">User</text>
          <text x="70" y="110" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="10" fontFamily="monospace">Question</text>
          
          <line x1="120" y1="100" x2="160" y2="100" stroke="hsl(var(--primary))" strokeWidth="2" markerEnd="url(#arrow)" />
          
          <rect x="170" y="70" width="100" height="60" rx="8" fill="hsl(var(--primary)/0.1)" stroke="hsl(var(--primary))" strokeWidth="1" />
          <text x="220" y="95" textAnchor="middle" fill="hsl(var(--primary))" fontSize="12" fontFamily="monospace">Planner</text>
          <text x="220" y="110" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="10" fontFamily="monospace">Goal reasoning</text>
          
          <line x1="270" y1="100" x2="310" y2="100" stroke="hsl(var(--primary))" strokeWidth="2" markerEnd="url(#arrow)" />
          
          <rect x="320" y="70" width="100" height="60" rx="8" fill="hsl(var(--primary)/0.1)" stroke="hsl(var(--primary))" strokeWidth="1" />
          <text x="370" y="95" textAnchor="middle" fill="hsl(var(--primary))" fontSize="12" fontFamily="monospace">Codegen</text>
          <text x="370" y="110" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="10" fontFamily="monospace">Python gen</text>
          
          <line x1="420" y1="100" x2="460" y2="100" stroke="hsl(var(--primary))" strokeWidth="2" markerEnd="url(#arrow)" />
          
          <rect x="470" y="50" width="110" height="100" rx="8" fill="hsl(var(--destructive)/0.1)" stroke="hsl(var(--destructive)/0.5)" strokeWidth="1" strokeDasharray="4" />
          <text x="525" y="75" textAnchor="middle" fill="hsl(var(--destructive))" fontSize="10" fontFamily="monospace">AWS Fargate</text>
          <rect x="480" y="85" width="90" height="50" rx="4" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1" />
          <text x="525" y="105" textAnchor="middle" fill="hsl(var(--foreground))" fontSize="11" fontFamily="monospace">Executor</text>
          <text x="525" y="120" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="9" fontFamily="monospace">16vCPU/120GB</text>
          
          <text x="300" y="170" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="11" fontFamily="sans-serif">
            {t('Each agent receives only necessary context (55% token reduction)', 'Cada agente recebe apenas contexto necessário (55% redução de tokens)')}
          </text>
        </svg>
      </div>
    );
  }
  
  if (project.id === 'hivegrid') {
    return (
      <div className="bg-secondary/30 rounded-xl p-6 border border-border">
        <p className="font-mono-dm text-xs uppercase tracking-wider text-muted-foreground mb-4">
          {t('Architecture', 'Arquitetura')}
        </p>
        <svg viewBox="0 0 600 180" className="w-full h-auto" fill="none">
          <defs>
            <marker id="arrow2" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
              <path d="M0,0 L0,6 L9,3 z" fill="hsl(var(--primary))" />
            </marker>
          </defs>
          <rect x="20" y="60" width="90" height="60" rx="8" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1" />
          <text x="65" y="85" textAnchor="middle" fill="hsl(var(--foreground))" fontSize="11" fontFamily="monospace">ESP32-CAM</text>
          <text x="65" y="100" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="9" fontFamily="monospace">Photo capture</text>
          
          <line x1="110" y1="90" x2="145" y2="90" stroke="hsl(var(--primary))" strokeWidth="2" markerEnd="url(#arrow2)" />
          
          <rect x="155" y="60" width="100" height="60" rx="8" fill="hsl(var(--primary)/0.1)" stroke="hsl(var(--primary))" strokeWidth="1" />
          <text x="205" y="85" textAnchor="middle" fill="hsl(var(--primary))" fontSize="11" fontFamily="monospace">Gemini Vision</text>
          <text x="205" y="100" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="9" fontFamily="monospace">LLM OCR</text>
          
          <line x1="255" y1="90" x2="290" y2="90" stroke="hsl(var(--primary))" strokeWidth="2" markerEnd="url(#arrow2)" />
          
          <rect x="300" y="60" width="100" height="60" rx="8" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1" />
          <text x="350" y="85" textAnchor="middle" fill="hsl(var(--foreground))" fontSize="11" fontFamily="monospace">FastAPI</text>
          <text x="350" y="100" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="9" fontFamily="monospace">Validate + Store</text>
          
          <line x1="400" y1="90" x2="435" y2="90" stroke="hsl(var(--primary))" strokeWidth="2" markerEnd="url(#arrow2)" />
          
          <rect x="445" y="40" width="130" height="45" rx="8" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1" />
          <text x="510" y="60" textAnchor="middle" fill="hsl(var(--foreground))" fontSize="11" fontFamily="monospace">WhatsApp/Z-API</text>
          <text x="510" y="75" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="9" fontFamily="monospace">Field ops</text>
          
          <rect x="445" y="95" width="130" height="45" rx="8" fill="hsl(var(--primary)/0.1)" stroke="hsl(var(--primary))" strokeWidth="1" />
          <text x="510" y="115" textAnchor="middle" fill="hsl(var(--primary))" fontSize="11" fontFamily="monospace">BIA Agent</text>
          <text x="510" y="130" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="9" fontFamily="monospace">NL queries</text>
          
          <text x="300" y="165" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="11" fontFamily="sans-serif">
            {t('LLM-based OCR adapts to any meter model without custom templates', 'OCR baseado em LLM adapta a qualquer modelo de medidor sem templates')}
          </text>
        </svg>
      </div>
    );
  }
  
  if (project.id === 'atmos') {
    return (
      <div className="bg-secondary/30 rounded-xl p-6 border border-border">
        <p className="font-mono-dm text-xs uppercase tracking-wider text-muted-foreground mb-4">
          {t('Architecture', 'Arquitetura')}
        </p>
        <svg viewBox="0 0 600 180" className="w-full h-auto" fill="none">
          <defs>
            <marker id="arrow3" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
              <path d="M0,0 L0,6 L9,3 z" fill="hsl(var(--primary))" />
            </marker>
          </defs>
          <rect x="20" y="30" width="80" height="40" rx="6" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1" />
          <text x="60" y="55" textAnchor="middle" fill="hsl(var(--foreground))" fontSize="10" fontFamily="monospace">nRF52840</text>
          <rect x="20" y="80" width="80" height="40" rx="6" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1" />
          <text x="60" y="105" textAnchor="middle" fill="hsl(var(--foreground))" fontSize="10" fontFamily="monospace">nRF52840</text>
          <rect x="20" y="130" width="80" height="40" rx="6" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1" />
          <text x="60" y="155" textAnchor="middle" fill="hsl(var(--foreground))" fontSize="10" fontFamily="monospace">nRF52840</text>
          
          <text x="60" y="20" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="9" fontFamily="monospace">~5µA sleep</text>
          
          <line x1="100" y1="50" x2="160" y2="85" stroke="hsl(var(--primary)/0.5)" strokeWidth="1.5" />
          <line x1="100" y1="100" x2="160" y2="95" stroke="hsl(var(--primary)/0.5)" strokeWidth="1.5" />
          <line x1="100" y1="150" x2="160" y2="105" stroke="hsl(var(--primary)/0.5)" strokeWidth="1.5" />
          
          <text x="135" y="70" textAnchor="middle" fill="hsl(var(--primary))" fontSize="9" fontFamily="monospace">BLE 5</text>
          
          <rect x="170" y="65" width="100" height="60" rx="8" fill="hsl(var(--primary)/0.1)" stroke="hsl(var(--primary))" strokeWidth="1" />
          <text x="220" y="90" textAnchor="middle" fill="hsl(var(--primary))" fontSize="11" fontFamily="monospace">ESP32-C3</text>
          <text x="220" y="105" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="9" fontFamily="monospace">Central hub</text>
          
          <line x1="270" y1="95" x2="310" y2="95" stroke="hsl(var(--primary))" strokeWidth="2" markerEnd="url(#arrow3)" />
          <text x="290" y="85" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="9" fontFamily="monospace">MQTT</text>
          
          <rect x="320" y="65" width="100" height="60" rx="8" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1" />
          <text x="370" y="90" textAnchor="middle" fill="hsl(var(--foreground))" fontSize="11" fontFamily="monospace">HiveGrid</text>
          <text x="370" y="105" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="9" fontFamily="monospace">Backend</text>
          
          <line x1="420" y1="95" x2="460" y2="95" stroke="hsl(var(--primary))" strokeWidth="2" markerEnd="url(#arrow3)" />
          
          <rect x="470" y="65" width="110" height="60" rx="8" fill="hsl(var(--primary)/0.1)" stroke="hsl(var(--primary))" strokeWidth="1" />
          <text x="525" y="90" textAnchor="middle" fill="hsl(var(--primary))" fontSize="11" fontFamily="monospace">E.VA Agent</text>
          <text x="525" y="105" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="9" fontFamily="monospace">NL queries</text>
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
            <span className={`font-mono-dm text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full ${project.badgeColor}`}>
              {project.badgeText}
            </span>
            <h2 className="font-display text-2xl md:text-3xl mt-2">{project.name}</h2>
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
              {t('Constraints', 'Restrições')}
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

          <div className="grid md:grid-cols-2 gap-6">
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

            {cs.securityEn && (
              <div className="bg-card border border-border rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Shield className="w-4 h-4 text-primary" />
                  <h3 className="font-mono-dm text-xs uppercase tracking-wider text-muted-foreground">
                    {t('Security', 'Segurança')}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t(cs.securityEn, cs.securityPt || '')}
                </p>
              </div>
            )}

            {cs.cicdEn && (
              <div className="bg-card border border-border rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <GitBranch className="w-4 h-4 text-primary" />
                  <h3 className="font-mono-dm text-xs uppercase tracking-wider text-muted-foreground">
                    {t('CI/CD & Infra', 'CI/CD & Infra')}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t(cs.cicdEn, cs.cicdPt || '')}
                </p>
              </div>
            )}
          </div>

          {project.stats.length > 0 && (
            <div>
              <h3 className="font-mono-dm text-xs uppercase tracking-wider text-primary mb-4">
                {t('Measured Results', 'Resultados Medidos')}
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

          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-all font-mono-dm text-sm"
            >
              View Repository
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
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
              'Click any card to see the full case study: problem, constraints, architecture, trade-offs, and measured results.',
              'Clique em qualquer card para ver o case study completo: problema, restrições, arquitetura, trade-offs e resultados medidos.'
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
