import { motion } from 'framer-motion';
import { useI18n } from '@/lib/i18n';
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
    projectsEn: 'SentrIA multi-agent platform, FlexSim recruitment AI, FastAPI backends, ML pipelines (scikit-learn)',
    projectsPt: 'Plataforma multi-agente SentrIA, IA de recrutamento FlexSim, backends FastAPI, pipelines ML (scikit-learn)',
    repos: [
      { name: 'hivegrid-sync', url: 'https://github.com/junior875/hivegrid-sync' },
    ],
  },
  {
    lang: 'TypeScript/JS',
    projectsEn: 'IziBar full-stack platform, HiveGrid dashboards, React frontends, Node.js services',
    projectsPt: 'Plataforma full-stack IziBar, dashboards HiveGrid, frontends React, serviços Node.js',
    repos: [
      { name: 'hivegrid-sync', url: 'https://github.com/junior875/hivegrid-sync' },
      { name: 'IC-2025 (research)', url: 'https://github.com/junior875/IC-2025' },
    ],
  },
  {
    lang: 'C/C++',
    projectsEn: 'ESP32/nRF52840 firmware, BLE mesh protocols, Atmos sensor network, Arduino framework',
    projectsPt: 'Firmware ESP32/nRF52840, protocolos BLE mesh, rede de sensores Atmos, framework Arduino',
    repos: [
      { name: 'ProjetoFinal', url: 'https://github.com/junior875/ProjetoFinal' },
      { name: 'usb_host_bluetooth', url: 'https://github.com/junior875/usb_host_bluetooth' },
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
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="font-mono-dm text-xs uppercase tracking-[0.25em] text-primary mb-4">
            {t('Engineering Foundations', 'Fundamentos de Engenharia')}
          </p>
          <h2 className="font-display text-3xl md:text-5xl mb-4">
            {t('Beyond AI products:', 'Além de produtos de IA:')}
            <br />
            <span className="italic text-muted-foreground">{t('systems thinking.', 'pensamento sistêmico.')}</span>
          </h2>
          <p className="font-body font-light text-muted-foreground max-w-2xl">
            {t(
              'Real engineering depth across the stack — from BLE mesh protocols to multi-cloud deployments.',
              'Profundidade real de engenharia em toda a stack — de protocolos BLE mesh a deploys multi-cloud.'
            )}
          </p>
        </motion.div>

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
              <h3 className="font-mono-dm text-sm uppercase tracking-wider text-foreground">
                {t('Device Communication & Embedded', 'Comunicação de Dispositivos & Embarcado')}
              </h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <Wifi className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span><strong>BLE 5.0 mesh:</strong> {t('nRF52840 deep sleep (~5µA), custom advertising packets, hub aggregation', 'nRF52840 deep sleep (~5µA), pacotes advertising customizados, agregação via hub')}</span>
              </li>
              <li className="flex items-start gap-2">
                <Server className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span><strong>MQTT + 4G:</strong> {t('SIM7670G modem integration, retry strategies, offline-first edge behavior', 'Integração com modem SIM7670G, estratégias de retry, comportamento offline-first na borda')}</span>
              </li>
              <li className="flex items-start gap-2">
                <Code2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span><strong>{t('Firmware:', 'Firmware:')}</strong> {t('ESP32-CAM/C3, TinyGSM, sensor fusion, power optimization', 'ESP32-CAM/C3, TinyGSM, fusão de sensores, otimização de energia')}</span>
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
              <h3 className="font-mono-dm text-sm uppercase tracking-wider text-foreground">
                {t('Multi-Cloud & Infrastructure', 'Multi-Cloud & Infraestrutura')}
              </h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <Shield className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span><strong>AWS:</strong> {t('Fargate (isolated code execution), S3, ECR, API Gateway + SigV4 auth', 'Fargate (execução isolada de código), S3, ECR, API Gateway + auth SigV4')}</span>
              </li>
              <li className="flex items-start gap-2">
                <Server className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span><strong>{t('Why AWS for SentrIA:', 'Por que AWS para SentrIA:')}</strong> {t('Fargate sandbox isolation for untrusted code execution (16 vCPU/120GB)', 'Isolamento sandbox via Fargate para execução de código não confiável (16 vCPU/120GB)')}</span>
              </li>
              <li className="flex items-start gap-2">
                <Cloud className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span><strong>{t('Also:', 'Também:')}</strong> {t('Railway (this portfolio + services), DigitalOcean, Docker/docker-compose', 'Railway (este portfólio + serviços), DigitalOcean, Docker/docker-compose')}</span>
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
              <h3 className="font-mono-dm text-sm uppercase tracking-wider text-foreground">
                {t('Domain Modeling & Databases', 'Modelagem de Domínio & Bancos de Dados')}
              </h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <Database className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span><strong>PostgreSQL:</strong> {t('Multi-tenant schemas (HiveGrid), Neon serverless, pgvector for embeddings', 'Schemas multi-tenant (HiveGrid), Neon serverless, pgvector para embeddings')}</span>
              </li>
              <li className="flex items-start gap-2">
                <Code2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span><strong>ORMs:</strong> SQLAlchemy, SQLModel, Prisma · <strong>{t('Migrations:', 'Migrations:')}</strong> Alembic</span>
              </li>
              <li className="flex items-start gap-2">
                <Server className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span><strong>{t('Also:', 'Também:')}</strong> Redis, DuckDB, InfluxDB (time-series), {t('enterprise connectors (BigQuery, Snowflake, Databricks)', 'conectores enterprise (BigQuery, Snowflake, Databricks)')}</span>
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
              <h3 className="font-mono-dm text-sm uppercase tracking-wider text-foreground">
                {t('Security & Testing', 'Segurança & Testes')}
              </h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <Shield className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span><strong>{t('Auth:', 'Auth:')}</strong> JWT + RBAC, {t('multi-tenant isolation, SigV4 for AWS services', 'isolamento multi-tenant, SigV4 para serviços AWS')}</span>
              </li>
              <li className="flex items-start gap-2">
                <Code2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span><strong>SentrIA:</strong> {t('Sandboxed Fargate execution prevents untrusted code from accessing production infra', 'Execução sandboxed em Fargate impede código não confiável de acessar infra de produção')}</span>
              </li>
              <li className="flex items-start gap-2">
                <Server className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span><strong>{t('Patterns:', 'Padrões:')}</strong> {t('Pydantic validation, structured outputs, rate limiting, webhook verification', 'Validação Pydantic, structured outputs, rate limiting, verificação de webhooks')}</span>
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
          <h3 className="font-mono-dm text-xs uppercase tracking-[0.25em] text-primary mb-6">
            {t('Language Matrix — What I Built', 'Matriz de Linguagens — O Que Eu Construí')}
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-mono-dm text-xs uppercase tracking-wider text-muted-foreground">{t('Language', 'Linguagem')}</th>
                  <th className="text-left py-3 px-4 font-mono-dm text-xs uppercase tracking-wider text-muted-foreground">{t('Production Use', 'Uso em Produção')}</th>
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
