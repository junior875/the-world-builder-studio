import { motion } from 'framer-motion';
import { useI18n } from '@/lib/i18n';

const hardSkills = [
  {
    categoryEn: 'AI & LLM Engineering',
    categoryPt: 'Engenharia de IA & LLM',
    skillsEn: 'Multi-agent orchestration (Planner→Executor), LangGraph, MCP, context window optimization, RAG, pgvector, structured outputs, function calling, multi-LLM routing (OpenAI, Anthropic, Gemini), prompt engineering.',
    skillsPt: 'Orquestração multi-agente (Planner→Executor), LangGraph, MCP, otimização de janela de contexto, RAG, pgvector, structured outputs, function calling, roteamento multi-LLM (OpenAI, Anthropic, Gemini), prompt engineering.',
  },
  {
    categoryEn: 'Backend & APIs',
    categoryPt: 'Backend & APIs',
    skillsEn: 'Python, FastAPI, TypeScript, Node.js, REST API design, JWT + RBAC, Pydantic, SQLAlchemy, SQLModel, Prisma, Alembic migrations, Nginx.',
    skillsPt: 'Python, FastAPI, TypeScript, Node.js, design de API REST, JWT + RBAC, Pydantic, SQLAlchemy, SQLModel, Prisma, migrations Alembic, Nginx.',
  },
  {
    categoryEn: 'Databases',
    categoryPt: 'Bancos de Dados',
    skillsEn: 'PostgreSQL (multi-tenant), Neon, Redis, DuckDB, InfluxDB. Enterprise connectors: BigQuery, Snowflake, Databricks.',
    skillsPt: 'PostgreSQL (multi-tenant), Neon, Redis, DuckDB, InfluxDB. Conectores enterprise: BigQuery, Snowflake, Databricks.',
  },
  {
    categoryEn: 'Cloud & Infrastructure',
    categoryPt: 'Cloud & Infraestrutura',
    skillsEn: 'AWS (Fargate, S3, ECR, API Gateway, SigV4), Docker, Railway, DigitalOcean. Sandboxed code execution, presigned URLs, cold start optimization.',
    skillsPt: 'AWS (Fargate, S3, ECR, API Gateway, SigV4), Docker, Railway, DigitalOcean. Execução de código sandboxed, URLs presigned, otimização de cold start.',
  },
  {
    categoryEn: 'Embedded & IoT',
    categoryPt: 'Embarcado & IoT',
    skillsEn: 'ESP32, ESP32-CAM, nRF52840, Embedded C++ (Arduino), BLE 5.0 mesh, MQTT, TinyGSM, SIM7670G 4G modem, deep sleep optimization, sensor fusion.',
    skillsPt: 'ESP32, ESP32-CAM, nRF52840, C++ Embarcado (Arduino), BLE 5.0 mesh, MQTT, TinyGSM, modem 4G SIM7670G, otimização de deep sleep, fusão de sensores.',
  },
  {
    categoryEn: 'ML & Data',
    categoryPt: 'ML & Dados',
    skillsEn: 'Computer vision, OCR pipelines, Random Forest, Isolation Forest, KNN, scikit-learn, pandas, numpy, matplotlib, seaborn, plotly.',
    skillsPt: 'Visão computacional, pipelines OCR, Random Forest, Isolation Forest, KNN, scikit-learn, pandas, numpy, matplotlib, seaborn, plotly.',
  },
];

const softSkills = [
  {
    titleEn: 'Deep focus on complex problems',
    titlePt: 'Foco profundo em problemas complexos',
    descEn: 'When a hard problem clicks, I go deep until it\'s solved. That\'s how entire pipeline architectures get redesigned overnight.',
    descPt: 'Quando um problema difícil encaixa, mergulho fundo até resolver. É assim que arquiteturas inteiras de pipeline são redesenhadas de uma noite para outra.',
  },
  {
    titleEn: 'Cross-domain pattern recognition',
    titlePt: 'Reconhecimento de padrões entre domínios',
    descEn: 'I see connections between IoT hardware behavior, AI pipeline design, and product decisions that specialists in a single area tend to miss.',
    descPt: 'Vejo conexões entre comportamento de hardware IoT, design de pipeline de IA e decisões de produto que especialistas em uma única área tendem a perder.',
  },
  {
    titleEn: 'Problem-first thinking',
    titlePt: 'Pensamento orientado ao problema',
    descEn: 'Fall in love with the problem before touching the keyboard. Everything I\'ve shipped started from a real pain, not a cool technology.',
    descPt: 'Se apaixonar pelo problema antes de tocar no teclado. Tudo que entreguei começou de uma dor real, não de uma tecnologia legal.',
  },
  {
    titleEn: 'Stakeholder communication',
    titlePt: 'Comunicação com stakeholders',
    descEn: 'Translating technical decisions into language clients and managers actually understand. Done this at FlexSim, T&D Sustentável, Jockey Club, and Condomínio Saturno.',
    descPt: 'Traduzir decisões técnicas para linguagem que clientes e gerentes realmente entendem. Fiz isso na FlexSim, T&D Sustentável, Jockey Club e Condomínio Saturno.',
  },
  {
    titleEn: 'Fast prototyping and validation',
    titlePt: 'Prototipagem e validação rápidas',
    descEn: 'Ship something real before overthinking. Both Rio enterprise clients were validated with working hardware prototypes in 30 days.',
    descPt: 'Entregar algo real antes de pensar demais. Ambos os clientes enterprise do Rio foram validados com protótipos de hardware funcionando em 30 dias.',
  },
  {
    titleEn: 'Scientific rigor',
    titlePt: 'Rigor científico',
    descEn: 'Published research at VIII Simpósio de Iniciação Científica (UNIFEI), funded by CNPq and FAPEMIG. I treat engineering problems the same way: hypothesize, test, measure, iterate.',
    descPt: 'Pesquisa publicada no VIII Simpósio de Iniciação Científica (UNIFEI), financiada por CNPq e FAPEMIG. Trato problemas de engenharia da mesma forma: hipótese, teste, medição, iteração.',
  },
];

const AboutSection = () => {
  const { t, lang } = useI18n();

  return (
    <section id="about" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-3xl md:text-5xl mb-8 text-foreground"
            >
              {t('Engineer.', 'Engenheiro.')}
              <br />
              <span className="italic text-muted-foreground">{t('Builder. Shipper.', 'Construtor. Entregador.')}</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="font-body font-light text-sm text-muted-foreground leading-relaxed space-y-4"
            >
              <p>
                {lang === 'en' ? (
                  <>
                    I build systems end-to-end — from ESP32 firmware to multi-agent AI pipelines running on AWS. Co-founder and lead engineer at{' '}
                    <strong className="text-foreground">HiveGrid</strong>, where I've shipped AI-powered industrial IoT products to enterprise clients. 
                    Also working as AI Software Engineer at{' '}
                    <a href="https://www.instagram.com/experienceyourfuture" target="_blank" rel="noopener noreferrer" className="text-primary hover:opacity-75">
                      <strong>EYF</strong>
                    </a>{' '}
                    (SentrIA) and{' '}
                    <a href="https://flexsim.com.br" target="_blank" rel="noopener noreferrer" className="text-primary hover:opacity-75">
                      <strong>FlexSim Brasil</strong>
                    </a>{' '}
                    (Recruitment AI platform).
                  </>
                ) : (
                  <>
                    Construo sistemas de ponta a ponta — de firmware ESP32 a pipelines de IA multi-agente rodando na AWS. Co-fundador e engenheiro líder na{' '}
                    <strong className="text-foreground">HiveGrid</strong>, onde entreguei produtos IoT industriais com IA para clientes enterprise. 
                    Também trabalho como Engenheiro de Software de IA na{' '}
                    <a href="https://www.instagram.com/experienceyourfuture" target="_blank" rel="noopener noreferrer" className="text-primary hover:opacity-75">
                      <strong>EYF</strong>
                    </a>{' '}
                    (SentrIA) e na{' '}
                    <a href="https://flexsim.com.br" target="_blank" rel="noopener noreferrer" className="text-primary hover:opacity-75">
                      <strong>FlexSim Brasil</strong>
                    </a>{' '}
                    (plataforma de recrutamento IA).
                  </>
                )}
              </p>
              <p>
                {t(
                  "What I'm really in love with is the problem itself. That became clear at Startup Weekend — 54 hours to go from nothing to a product with software, hardware, and a pitch. No safety net, no time to overthink. You fall in love with the problem fast or you ship nothing. I've carried that instinct into everything since.",
                  'O que eu realmente amo é o problema em si. Isso ficou claro no Startup Weekend — 54 horas para sair do zero até um produto com software, hardware e pitch. Sem rede de segurança, sem tempo para pensar demais. Você se apaixona pelo problema rápido ou não entrega nada. Carrego esse instinto em tudo desde então.'
                )}
              </p>
              <p>
                {lang === 'en' ? (
                  <>
                    Completing my Computer Engineering degree at{' '}
                    <a href="https://unifei.edu.br" target="_blank" rel="noopener noreferrer" className="text-primary hover:opacity-75">
                      <strong>Universidade Federal de Itajubá (UNIFEI)</strong>
                    </a>
                    . The thesis is the only thing left.
                  </>
                ) : (
                  <>
                    Completando minha graduação em Engenharia da Computação na{' '}
                    <a href="https://unifei.edu.br" target="_blank" rel="noopener noreferrer" className="text-primary hover:opacity-75">
                      <strong>Universidade Federal de Itajubá (UNIFEI)</strong>
                    </a>
                    . Só falta o TCC.
                  </>
                )}
              </p>
              <p>
                {t(
                  "Outside of engineering: I cook seriously. Bread from scratch, regional Brazilian cuisine, experimenting with flavor the same way I experiment with architectures — until it's actually good.",
                  'Fora da engenharia: cozinho de verdade. Pão do zero, culinária regional brasileira, experimentando com sabores da mesma forma que experimento com arquiteturas — até ficar bom de verdade.'
                )}
              </p>
            </motion.div>
          </div>

          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-10"
            >
              <h3 className="font-mono-dm text-xs uppercase tracking-[0.25em] text-primary mb-6">
                {t('Technical Skills', 'Habilidades Técnicas')}
              </h3>
              <div className="space-y-0 border border-border rounded-xl overflow-hidden">
                {hardSkills.map((skill, i) => (
                  <div key={i} className="border-b border-border last:border-b-0 px-4 py-3 bg-card/40 hover:bg-secondary/30 transition-colors">
                    <p className="font-mono-dm text-xs text-primary mb-1">{t(skill.categoryEn, skill.categoryPt)}</p>
                    <p className="text-sm leading-relaxed text-muted-foreground">{t(skill.skillsEn, skill.skillsPt)}</p>
                  </div>
                ))}
                <div className="px-4 py-3 bg-card/40 hover:bg-secondary/30 transition-colors flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono-dm text-xs text-primary mb-1">{t('Languages', 'Idiomas')}</p>
                    <p className="text-sm text-muted-foreground">{t('Portuguese (Native) · English (Advanced)', 'Português (Nativo) · Inglês (Avançado)')}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <h3 className="font-mono-dm text-xs uppercase tracking-[0.25em] text-primary mb-6">
                {t('Soft Skills', 'Soft Skills')}
              </h3>
              <div className="space-y-0 border border-border rounded-xl overflow-hidden">
                {softSkills.map((skill, i) => (
                  <div key={i} className="border-b border-border last:border-b-0 px-4 py-3 bg-card/40 hover:bg-secondary/30 transition-colors">
                    <p className="font-mono-dm text-xs text-foreground mb-1">{t(skill.titleEn, skill.titlePt)}</p>
                    <p className="text-sm leading-relaxed text-muted-foreground">{t(skill.descEn, skill.descPt)}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
