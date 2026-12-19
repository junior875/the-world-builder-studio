import { motion } from 'framer-motion';
import { useI18n } from '@/lib/i18n';
import { Briefcase, GraduationCap, Award, ExternalLink } from 'lucide-react';

interface Experience {
  id: string;
  titleEn: string;
  titlePt: string;
  companyEn: string;
  companyPt: string;
  period: string;
  current: boolean;
  typeEn: string;
  typePt: string;
  descEn: string;
  descPt: string;
  link?: string;
}

const experiences: Experience[] = [
  {
    id: 'hivegrid',
    titleEn: 'Co-founder & AI/Software Engineer',
    titlePt: 'Co-fundador & Engenheiro de IA/Software',
    companyEn: 'HiveGrid',
    companyPt: 'HiveGrid',
    period: 'Jun 2024 – Present',
    current: true,
    typeEn: 'Startup · Industrial IoT · AI',
    typePt: 'Startup · IoT Industrial · IA',
    descEn: 'Co-founded the company and lead product + engineering. Building AI-powered industrial IoT solutions (Fluviex water meter OCR, Atmos sensor network, BIA/E.VA AI agents). Two enterprise clients in Rio de Janeiro.',
    descPt: 'Co-fundei a empresa e lidero produto + engenharia. Construindo soluções IoT industriais com IA (Fluviex OCR de hidrômetros, rede de sensores Atmos, agentes IA BIA/E.VA). Dois clientes enterprise no Rio de Janeiro.',
  },
  {
    id: 'flexsim',
    titleEn: 'AI Software Engineer',
    titlePt: 'Engenheiro de Software de IA',
    companyEn: 'FlexSim Brasil',
    companyPt: 'FlexSim Brasil',
    period: 'Mar 2025 – Present',
    current: true,
    typeEn: 'Contract · AI Recruitment Platform',
    typePt: 'Contrato · Plataforma de Recrutamento IA',
    descEn: 'Architected multi-agent recruitment platform (Planner→Executor orchestration via MCP). Built real-time salary intelligence scrapers. Backend: FastAPI + JWT/RBAC + multi-provider LLM routing (OpenAI, Gemini, Anthropic).',
    descPt: 'Arquitetei plataforma multi-agente de recrutamento (orquestração Planner→Executor via MCP). Construí scrapers de inteligência salarial em tempo real. Backend: FastAPI + JWT/RBAC + roteamento multi-provedor LLM (OpenAI, Gemini, Anthropic).',
    link: 'https://flexsim.com.br',
  },
  {
    id: 'eyf',
    titleEn: 'AI Software Engineer',
    titlePt: 'Engenheiro de Software de IA',
    companyEn: 'EYF — Empreendedores Exponenciais',
    companyPt: 'EYF — Empreendedores Exponenciais',
    period: 'Mar 2025 – Present',
    current: true,
    typeEn: 'Contract · Enterprise AI Platform',
    typePt: 'Contrato · Plataforma IA Enterprise',
    descEn: 'Built SentrIA, proprietary multi-agent data analysis platform (Planner→Codegen→Executor) with sandboxed AWS Fargate execution (16 vCPU/120GB). Reduced LLM token cost by ~55% via context propagation redesign. Enterprise clients in homologation.',
    descPt: 'Construí o SentrIA, plataforma proprietária de análise de dados multi-agente (Planner→Codegen→Executor) com execução sandboxed em AWS Fargate (16 vCPU/120GB). Reduzi custo de tokens LLM em ~55% via redesign de propagação de contexto. Clientes enterprise em homologação.',
  },
  {
    id: 'izibar',
    titleEn: 'Full-Stack Engineer',
    titlePt: 'Engenheiro Full-Stack',
    companyEn: 'IziBar',
    companyPt: 'IziBar',
    period: '2023 – 2024',
    current: false,
    typeEn: 'TypeScript · Event Operations Platform',
    typePt: 'TypeScript · Plataforma de Operações de Eventos',
    descEn: 'Built complete event operations system in TypeScript (frontend + backend). Platform handled event discovery, menu flow, and in-venue purchases. Shipped to real paying clients in actual event environments.',
    descPt: 'Construí sistema completo de operações de eventos em TypeScript (frontend + backend). Plataforma gerenciava descoberta de eventos, fluxo de cardápio e compras no local. Entregue para clientes pagantes reais em ambientes de eventos.',
  },
];

const education = {
  titleEn: 'B.S. Computer Engineering',
  titlePt: 'Bacharelado em Engenharia da Computação',
  institutionEn: 'Universidade Federal de Itajubá (UNIFEI)',
  institutionPt: 'Universidade Federal de Itajubá (UNIFEI)',
  period: '2021 – Present',
  statusEn: 'TCC in progress',
  statusPt: 'TCC em andamento',
  link: 'https://unifei.edu.br',
};

const certifications = [
  { name: 'AWS Cloud Practitioner', issuer: 'Amazon Web Services' },
];

const ExperienceSection = () => {
  const { t, lang } = useI18n();

  return (
    <section id="experience" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="font-mono-dm text-xs uppercase tracking-[0.25em] text-primary mb-4">
            {t('Career Path', 'Trajetória')}
          </p>
          <h2 className="font-display text-3xl md:text-5xl">
            {t('Experience', 'Experiência')}
            <br />
            <span className="italic text-muted-foreground">{t('& education.', '& formação.')}</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="relative">
              <div className="absolute left-[11px] top-0 bottom-0 w-[2px] bg-border" />
              
              {experiences.map((exp, i) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative pl-10 pb-10 last:pb-0"
                >
                  <div className={`absolute left-0 w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    exp.current 
                      ? 'bg-primary border-primary' 
                      : 'bg-background border-border'
                  }`}>
                    <Briefcase className={`w-3 h-3 ${exp.current ? 'text-primary-foreground' : 'text-muted-foreground'}`} />
                  </div>
                  
                  <div className="bg-card border border-border rounded-xl p-5 hover:border-primary/20 transition-colors">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <div>
                        <h3 className="font-display text-lg text-foreground">
                          {t(exp.titleEn, exp.titlePt)}
                        </h3>
                        <p className="font-mono-dm text-sm text-primary flex items-center gap-2">
                          {t(exp.companyEn, exp.companyPt)}
                          {exp.link && (
                            <a href={exp.link} target="_blank" rel="noopener noreferrer" className="hover:opacity-70">
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="font-mono-dm text-xs text-muted-foreground">
                          {lang === 'pt' ? exp.period.replace('Present', 'Atual') : exp.period}
                        </span>
                        {exp.current && (
                          <span className="font-mono-dm text-[10px] px-2 py-0.5 rounded-full bg-primary/15 text-primary">
                            {t('Current', 'Atual')}
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="font-mono-dm text-xs text-muted-foreground mb-3">
                      {t(exp.typeEn, exp.typePt)}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {t(exp.descEn, exp.descPt)}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card border border-border rounded-xl p-5"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <GraduationCap className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-mono-dm text-xs uppercase tracking-wider text-muted-foreground">
                  {t('Education', 'Formação')}
                </h3>
              </div>
              <div>
                <h4 className="font-display text-lg text-foreground mb-1">
                  {t(education.titleEn, education.titlePt)}
                </h4>
                <a 
                  href={education.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-dm text-sm text-primary hover:underline flex items-center gap-1"
                >
                  {t(education.institutionEn, education.institutionPt)}
                  <ExternalLink className="w-3 h-3" />
                </a>
                <p className="font-mono-dm text-xs text-muted-foreground mt-2">
                  {lang === 'pt' ? education.period.replace('Present', 'Atual') : education.period}
                </p>
                <span className="inline-block font-mono-dm text-[10px] px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-400 mt-2">
                  {t(education.statusEn, education.statusPt)}
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-card border border-border rounded-xl p-5"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-mono-dm text-xs uppercase tracking-wider text-muted-foreground">
                  {t('Certifications', 'Certificações')}
                </h3>
              </div>
              <div className="space-y-3">
                {certifications.map((cert, i) => (
                  <div key={i}>
                    <p className="font-mono-dm text-sm text-foreground">{cert.name}</p>
                    <p className="font-mono-dm text-xs text-muted-foreground">{cert.issuer}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 rounded-xl p-5"
            >
              <p className="font-mono-dm text-xs uppercase tracking-wider text-primary mb-3">
                {t('Languages', 'Idiomas')}
              </p>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-foreground">{t('Portuguese', 'Português')}</span>
                  <span className="font-mono-dm text-xs text-muted-foreground">{t('Native', 'Nativo')}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-foreground">{t('English', 'Inglês')}</span>
                  <span className="font-mono-dm text-xs text-muted-foreground">{t('Advanced', 'Avançado')}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
