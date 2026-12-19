import { motion } from 'framer-motion';
import { useI18n } from '@/lib/i18n';
import { ScrambleText } from '@/components/motion/ScrambleText';
import { MaskLine } from '@/components/motion/MaskLine';
import { Reveal } from '@/components/motion/Reveal';
import { 
  Cpu, Cloud, Database, Code2, GraduationCap, 
  ExternalLink, Wifi, Server, Shield
} from 'lucide-react';

interface LanguageProof {
  lang: string;
  projectsEn: string;
  projectsPt: string;
  repos?: { name: string; url: string }[];
}

const languageMatrix: LanguageProof[] = [
  {
    lang: 'Python',
    projectsEn: 'Multi-agent AI platforms, backend services, ML pipelines, data analysis tooling',
    projectsPt: 'Plataformas de IA multi-agente, serviços backend, pipelines ML, ferramentas de análise de dados',
  },
  {
    lang: 'TypeScript/JS',
    projectsEn: 'Full-stack web platforms, React frontends, Node.js services, real-time dashboards',
    projectsPt: 'Plataformas web full-stack, frontends React, serviços Node.js, dashboards em tempo real',
    repos: [
      { name: 'IC-2025 (research)', url: 'https://github.com/junior875/IC-2025' },
    ],
  },
  {
    lang: 'C/C++',
    projectsEn: 'Embedded firmware, low-power sensor networks, wireless protocols, hardware integration',
    projectsPt: 'Firmware embarcado, redes de sensores de baixo consumo, protocolos wireless, integração de hardware',
    repos: [
      { name: 'ProjetoFinal', url: 'https://github.com/junior875/ProjetoFinal' },
    ],
  },
  {
    lang: 'Java',
    projectsEn: 'Academic projects, OOP fundamentals, Android experiments',
    projectsPt: 'Projetos acadêmicos, fundamentos OOP, experimentos Android',
  },
  {
    lang: 'WebAssembly',
    projectsEn: 'CNPq/FAPEMIG research: JS vs WASM performance benchmarks (grade 10/10)',
    projectsPt: 'Pesquisa CNPq/FAPEMIG: benchmarks de performance JS vs WASM (nota 10/10)',
    repos: [
      { name: 'webAssembly', url: 'https://github.com/junior875/webAssembly' },
    ],
  },
];

const SystemsSection = () => {
  const { t } = useI18n();

  return (
    <section id="systems" className="py-24 md:py-32 bg-card/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <ScrambleText
            as="p"
            text={t('Engineering Foundations', 'Fundamentos de Engenharia')}
            className="font-mono-dm text-xs uppercase tracking-[0.25em] text-primary mb-4"
          />
          <h2 className="font-display text-3xl md:text-5xl mb-4">
            <MaskLine>{t('Beyond AI products:', 'Além de produtos de IA:')}</MaskLine>
            <MaskLine delay={0.1} className="italic text-muted-foreground">{t('systems thinking.', 'pensamento sistêmico.')}</MaskLine>
          </h2>
          <Reveal delay={0.25}>
            <p className="font-body font-light text-muted-foreground max-w-2xl">
              {t(
                'Real engineering depth across the stack — from low-power embedded systems to cloud-scale distributed architectures.',
                'Profundidade real de engenharia em toda a stack — de sistemas embarcados de baixo consumo a arquiteturas distribuídas em escala de nuvem.'
              )}
            </p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card border border-border rounded-xl p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-primary/10">
                <Cpu className="w-5 h-5 text-primary" />
              </div>
              <ScrambleText as="h3" text={t('Embedded & Edge Communication', 'Embarcado & Comunicação de Borda')} className="font-mono-dm text-sm uppercase tracking-wider text-foreground" />
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <Wifi className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span><strong>{t('Short-range wireless:', 'Wireless de curto alcance:')}</strong> {t('Ultra-low-power mesh networks, hub aggregation patterns, offline-first edge behavior', 'Redes mesh ultra-baixo consumo, padrões de agregação via hub, comportamento offline-first na borda')}</span>
              </li>
              <li className="flex items-start gap-2">
                <Server className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span><strong>{t('Cellular telemetry:', 'Telemetria celular:')}</strong> {t('Retry strategies, connection resilience, remote deployment support', 'Estratégias de retry, resiliência de conexão, suporte a deploy remoto')}</span>
              </li>
              <li className="flex items-start gap-2">
                <Code2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span><strong>{t('Firmware:', 'Firmware:')}</strong> {t('Deep sleep optimization, sensor fusion, power budget management', 'Otimização de deep sleep, fusão de sensores, gerenciamento de power budget')}</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-card border border-border rounded-xl p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-primary/10">
                <Cloud className="w-5 h-5 text-primary" />
              </div>
              <ScrambleText as="h3" text={t('Cloud & Isolated Execution', 'Cloud & Execução Isolada')} className="font-mono-dm text-sm uppercase tracking-wider text-foreground" />
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <Shield className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span><strong>{t('Sandboxed execution:', 'Execução sandbox:')}</strong> {t('Secure isolated environments for untrusted code, container orchestration', 'Ambientes isolados seguros para código não confiável, orquestração de containers')}</span>
              </li>
              <li className="flex items-start gap-2">
                <Server className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span><strong>{t('Multi-cloud:', 'Multi-cloud:')}</strong> {t('Platform selection based on workload requirements, cost optimization, regional availability', 'Seleção de plataforma baseada em requisitos de workload, otimização de custo, disponibilidade regional')}</span>
              </li>
              <li className="flex items-start gap-2">
                <Cloud className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span><strong>{t('Containerization:', 'Containerização:')}</strong> {t('Docker workflows, cold start optimization, resource scaling', 'Workflows Docker, otimização de cold start, escalabilidade de recursos')}</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-card border border-border rounded-xl p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-primary/10">
                <Database className="w-5 h-5 text-primary" />
              </div>
              <ScrambleText as="h3" text={t('Data Modeling & Persistence', 'Modelagem de Dados & Persistência')} className="font-mono-dm text-sm uppercase tracking-wider text-foreground" />
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <Database className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span><strong>{t('Multi-tenant design:', 'Design multi-tenant:')}</strong> {t('Schema isolation patterns, tenant-aware queries, data segregation', 'Padrões de isolamento de schema, queries tenant-aware, segregação de dados')}</span>
              </li>
              <li className="flex items-start gap-2">
                <Code2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span><strong>ORMs & {t('migrations:', 'migrations:')}</strong> {t('Type-safe data access, schema versioning, zero-downtime migrations', 'Acesso a dados type-safe, versionamento de schema, migrations sem downtime')}</span>
              </li>
              <li className="flex items-start gap-2">
                <Server className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span><strong>{t('Specialized stores:', 'Stores especializados:')}</strong> {t('Time-series for telemetry, in-memory caching, vector stores for embeddings', 'Time-series para telemetria, cache em memória, vector stores para embeddings')}</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-card border border-border rounded-xl p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-primary/10">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <ScrambleText as="h3" text={t('Security & Reliability', 'Segurança & Confiabilidade')} className="font-mono-dm text-sm uppercase tracking-wider text-foreground" />
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <Shield className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span><strong>{t('Auth patterns:', 'Padrões de auth:')}</strong> {t('Token-based authentication, role-based access control, multi-tenant isolation', 'Autenticação baseada em token, controle de acesso baseado em roles, isolamento multi-tenant')}</span>
              </li>
              <li className="flex items-start gap-2">
                <Code2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span><strong>{t('Sandboxing:', 'Sandboxing:')}</strong> {t('Isolated execution environments prevent untrusted code from accessing production infrastructure', 'Ambientes de execução isolados impedem código não confiável de acessar infraestrutura de produção')}</span>
              </li>
              <li className="flex items-start gap-2">
                <Server className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span><strong>{t('Validation:', 'Validação:')}</strong> {t('Schema validation, structured outputs, rate limiting, webhook verification', 'Validação de schema, structured outputs, rate limiting, verificação de webhooks')}</span>
              </li>
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mb-12"
        >
          <ScrambleText as="h3" text={t('Language Proficiency', 'Proficiência em Linguagens')} className="font-mono-dm text-xs uppercase tracking-[0.25em] text-primary mb-6" />
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-mono-dm text-xs uppercase tracking-wider text-muted-foreground">{t('Language', 'Linguagem')}</th>
                  <th className="text-left py-3 px-4 font-mono-dm text-xs uppercase tracking-wider text-muted-foreground">{t('Production Experience', 'Experiência em Produção')}</th>
                  <th className="text-left py-3 px-4 font-mono-dm text-xs uppercase tracking-wider text-muted-foreground">{t('Public Repos', 'Repos Públicos')}</th>
                </tr>
              </thead>
              <tbody>
                {languageMatrix.map((item, i) => (
                  <tr key={i} className="border-b border-border/50 hover:bg-secondary/20 transition-colors">
                    <td className="py-3 px-4 font-mono-dm text-primary">{item.lang}</td>
                    <td className="py-3 px-4 text-muted-foreground">{t(item.projectsEn, item.projectsPt)}</td>
                    <td className="py-3 px-4">
                      {item.repos ? (
                        <div className="flex flex-wrap gap-2">
                          {item.repos.map((repo, j) => (
                            <a
                              key={j}
                              href={repo.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                            >
                              {repo.name}
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          ))}
                        </div>
                      ) : (
                        <span className="text-muted-foreground/50 text-xs">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 rounded-xl p-6 md:p-8"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-lg bg-primary/10 shrink-0">
              <GraduationCap className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <h3 className="font-display text-xl md:text-2xl text-foreground">
                  {t('Scientific Research', 'Pesquisa Científica')}
                </h3>
                <span className="font-mono-dm text-xs px-2.5 py-1 rounded-full bg-primary/15 text-primary">
                  CNPq / FAPEMIG
                </span>
                <span className="font-mono-dm text-xs px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-400">
                  {t('Grade: 10/10', 'Nota: 10/10')}
                </span>
              </div>
              <p className="font-mono-dm text-xs uppercase tracking-wider text-muted-foreground mb-3">
                VIII Simpósio de Iniciação Científica · UNIFEI
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                {t(
                  'Comparative performance analysis of JavaScript vs. WebAssembly using repurposed TV boxes as research hardware. Investigated execution time, memory usage, and computational efficiency across different workload types. The methodology enabled low-cost benchmarking infrastructure from donated devices.',
                  'Análise comparativa de performance de JavaScript vs. WebAssembly usando TV boxes reaproveitadas como hardware de pesquisa. Investigou tempo de execução, uso de memória e eficiência computacional em diferentes tipos de workload. A metodologia permitiu infraestrutura de benchmarking de baixo custo a partir de dispositivos doados.'
                )}
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://github.com/junior875/IC-2025"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-all font-mono-dm text-xs"
                >
                  <Code2 className="w-4 h-4" />
                  IC-2025 Repo
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href="https://github.com/junior875/webAssembly"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-all font-mono-dm text-xs"
                >
                  <Code2 className="w-4 h-4" />
                  WebAssembly Repo
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SystemsSection;
