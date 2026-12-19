export interface ProjectMeta {
  label: string;
  valueEn: string;
  valuePt: string;
}

export interface ProjectStat {
  value: string;
  labelEn: string;
  labelPt: string;
  measurementEn?: string;
  measurementPt?: string;
}

export interface CaseStudy {
  problemEn: string;
  problemPt: string;
  constraintsEn: string[];
  constraintsPt: string[];
  architectureEn: string;
  architecturePt: string;
  tradeoffsEn: string[];
  tradeoffsPt: string[];
  roleEn: string;
  rolePt: string;
  securityEn?: string;
  securityPt?: string;
  cicdEn?: string;
  cicdPt?: string;
}

export interface Project {
  id: string;
  name: string;
  number: string;
  badgeText: string;
  badgeColor: string;
  typeEn: string;
  typePt: string;
  descEn: string;
  descPt: string;
  imageSrc?: string;
  imageAlt?: string;
  stats: ProjectStat[];
  quoteEn: string;
  quotePt: string;
  meta?: ProjectMeta[];
  stackTags: string[];
  repoUrl?: string;
  caseStudy?: CaseStudy;
  isFlagship?: boolean;
}

export const flagshipProjects: Project[] = [
  {
    id: 'sentria',
    name: 'SentrIA',
    number: '01',
    badgeText: 'Staging · Enterprise',
    badgeColor: 'bg-amber-500/15 text-amber-400',
    typeEn: 'Multi-agent Data Analysis Platform · Proprietary Framework · Enterprise Connectors',
    typePt: 'Plataforma Multi-agente de Análise de Dados · Framework Proprietário · Conectores Enterprise',
    descEn: 'Ask a question in natural language. Get a verified, executable chart. No SQL. No Python. No analyst on standby. SentrIA profiles any dataset — CSV, Excel, SQLite — and routes the question through a proprietary multi-agent pipeline with sandboxed code execution.',
    descPt: 'Faça uma pergunta em linguagem natural. Receba um gráfico verificado e executável. Sem SQL. Sem Python. Sem analista de plantão. O SentrIA perfila qualquer dataset — CSV, Excel, SQLite — e roteia a pergunta por um pipeline multi-agente proprietário com execução de código isolada.',
    stats: [
      { 
        value: '~55%', 
        labelEn: 'LLM token cost reduction in production', 
        labelPt: 'Redução de custo de tokens LLM em produção',
        measurementEn: 'Measured by redesigning context propagation: each agent receives only what it needs, not full trace',
        measurementPt: 'Medido via redesign de propagação de contexto: cada agente recebe apenas o necessário, não o trace completo'
      },
      { 
        value: '16 vCPU', 
        labelEn: 'Isolated Fargate container', 
        labelPt: 'Container Fargate isolado' 
      },
      { 
        value: '120GB', 
        labelEn: 'RAM for GB-scale data', 
        labelPt: 'RAM para dados em GB' 
      },
      { 
        value: 'TB', 
        labelEn: 'Scale — BigQuery, Databricks connectors', 
        labelPt: 'Escala — conectores BigQuery, Databricks' 
      },
    ],
    quoteEn: '"Code is the most flexible output an LLM can produce. With code, you can make it do anything — and that\'s exactly the insight SentrIA is built on."',
    quotePt: '"Código é a saída mais flexível que um LLM pode produzir. Com código, você pode fazer qualquer coisa — e é exatamente essa a ideia sobre a qual o SentrIA foi construído."',
    meta: [
      { label: 'Pipeline', valueEn: 'Planner → Codegen → Executor (isolated Fargate)', valuePt: 'Planner → Codegen → Executor (Fargate isolado)' },
      { label: 'Infra', valueEn: 'AWS Fargate · S3 · ECR · API Gateway + SigV4', valuePt: 'AWS Fargate · S3 · ECR · API Gateway + SigV4' },
      { label: 'Connectors', valueEn: 'BigQuery · Databricks · Snowflake · Redshift', valuePt: 'BigQuery · Databricks · Snowflake · Redshift' },
    ],
    stackTags: ['Python', 'FastAPI', 'AWS Fargate', 'DuckDB', 'OpenAI', 'TypeScript'],
    isFlagship: true,
    caseStudy: {
      problemEn: 'Enterprise clients need data insights without depending on analysts or learning SQL/Python. Early LLM approaches consumed hundreds of thousands of tokens per analysis, making them cost-prohibitive.',
      problemPt: 'Clientes enterprise precisam de insights de dados sem depender de analistas ou aprender SQL/Python. Abordagens iniciais com LLM consumiam centenas de milhares de tokens por análise, tornando-as proibitivamente caras.',
      constraintsEn: [
        'Untrusted code execution (user prompts generate Python)',
        'Must handle GB-scale datasets without memory issues',
        'Token costs must be sustainable at scale',
        'Multi-tenant isolation required'
      ],
      constraintsPt: [
        'Execução de código não confiável (prompts do usuário geram Python)',
        'Deve lidar com datasets em GB sem problemas de memória',
        'Custos de tokens devem ser sustentáveis em escala',
        'Isolamento multi-tenant necessário'
      ],
      architectureEn: 'Planner agent reasons about the goal → Codegen agent writes Python → Executor runs in sandboxed AWS Fargate container (16 vCPU/120GB). Each agent receives only the context it needs via redesigned propagation system.',
      architecturePt: 'Agente Planner raciocina sobre o objetivo → Agente Codegen escreve Python → Executor roda em container AWS Fargate isolado (16 vCPU/120GB). Cada agente recebe apenas o contexto necessário via sistema de propagação redesenhado.',
      tradeoffsEn: [
        'Fargate cold starts (~10-15s) vs. hot execution — accepted for security isolation',
        'Per-container cost vs. shared compute — isolation wins for enterprise trust',
        'Token optimization required complete pipeline redesign, not incremental fixes'
      ],
      tradeoffsPt: [
        'Cold starts do Fargate (~10-15s) vs. execução quente — aceito pela segurança de isolamento',
        'Custo por container vs. compute compartilhado — isolamento ganha para confiança enterprise',
        'Otimização de tokens exigiu redesign completo do pipeline, não correções incrementais'
      ],
      roleEn: 'Sole architect and primary engineer. Designed the multi-agent framework, built the Fargate sandbox system, implemented context optimization, and integrated enterprise connectors.',
      rolePt: 'Único arquiteto e engenheiro principal. Projetei o framework multi-agente, construí o sistema sandbox Fargate, implementei otimização de contexto e integrei conectores enterprise.',
      securityEn: 'Sandboxed Fargate execution prevents untrusted code from accessing production infra. JWT + RBAC for API auth. SigV4 for AWS service calls. Multi-tenant data isolation.',
      securityPt: 'Execução sandboxed em Fargate impede código não confiável de acessar infra de produção. JWT + RBAC para auth de API. SigV4 para chamadas AWS. Isolamento de dados multi-tenant.',
      cicdEn: 'Docker images built and pushed to ECR. Fargate task definitions updated via API. Presigned S3 URLs for secure data transfer.',
      cicdPt: 'Imagens Docker construídas e enviadas ao ECR. Definições de task Fargate atualizadas via API. URLs S3 presigned para transferência segura de dados.'
    }
  },
  {
    id: 'hivegrid',
    name: 'HiveGrid',
    number: '02',
    badgeText: 'Live · 2 Clients',
    badgeColor: 'bg-primary/15 text-primary',
    typeEn: 'Industrial IoT SaaS · Water Intelligence · LLM-based OCR',
    typePt: 'SaaS IoT Industrial · Inteligência Hídrica · OCR baseado em LLM',
    descEn: 'Multi-tenant platform that makes any water meter intelligent — from 1970s analog dials to modern digital displays. ESP32-CAM captures the meter, Gemini Vision reads it. Broad meter-model coverage via LLM-based OCR without field hardware swaps.',
    descPt: 'Plataforma multi-tenant que torna qualquer hidrômetro inteligente — de dials analógicos dos anos 70 a displays digitais modernos. ESP32-CAM captura o hidrômetro, Gemini Vision lê. Ampla cobertura de modelos de medidores via OCR baseado em LLM sem troca de hardware em campo.',
    stats: [
      { 
        value: '30d', 
        labelEn: 'Field test to signed contract', 
        labelPt: 'Do teste em campo ao contrato',
        measurementEn: 'Both Jockey Club RJ and Condomínio Saturno signed within 30 days of on-site validation',
        measurementPt: 'Tanto Jockey Club RJ quanto Condomínio Saturno assinaram em 30 dias de validação on-site'
      },
      { 
        value: '2', 
        labelEn: 'Enterprise clients (Rio de Janeiro)', 
        labelPt: 'Clientes enterprise (Rio de Janeiro)' 
      },
      { 
        value: '~60%', 
        labelEn: 'Dev support tickets reduced', 
        labelPt: 'Tickets de suporte reduzidos',
        measurementEn: 'During homologation, TD-Edge + E.VA AI agents handled field ops questions that previously went to dev team',
        measurementPt: 'Durante homologação, agentes IA TD-Edge + E.VA responderam questões de operação que antes iam para o time dev'
      },
      { 
        value: 'LLM', 
        labelEn: 'Broad meter coverage — no brittle templates', 
        labelPt: 'Ampla cobertura de medidores — sem templates frágeis' 
      },
    ],
    quoteEn: '"The intelligence is in the LLM, not the hardware — that\'s how we read any meter model without custom OCR templates."',
    quotePt: '"A inteligência está no LLM, não no hardware — é assim que lemos qualquer modelo de medidor sem templates de OCR customizados."',
    meta: [
      { label: 'Clients', valueEn: 'Jockey Club RJ · Condomínio Saturno RJ', valuePt: 'Jockey Club RJ · Condomínio Saturno RJ' },
      { label: 'Hardware', valueEn: 'ESP32-CAM · ESP32-C3 · BLE · SIM7670G 4G modem', valuePt: 'ESP32-CAM · ESP32-C3 · BLE · modem 4G SIM7670G' },
      { label: 'AI', valueEn: 'Gemini Vision · Fluviex OCR pipeline', valuePt: 'Gemini Vision · pipeline OCR Fluviex' },
    ],
    stackTags: ['FastAPI', 'TypeScript', 'Gemini Vision', 'Redis', 'PostgreSQL', 'ESP32', 'MQTT'],
    repoUrl: 'https://github.com/junior875/hivegrid-sync',
    isFlagship: true,
    caseStudy: {
      problemEn: 'Water utilities need meter readings without expensive hardware replacement. Traditional OCR breaks on different meter models. Field teams are non-technical.',
      problemPt: 'Concessionárias de água precisam de leituras sem substituição cara de hardware. OCR tradicional quebra em diferentes modelos de medidores. Times de campo não são técnicos.',
      constraintsEn: [
        'Must work with existing analog and digital meters (no hardware swap)',
        'Field operators use only WhatsApp — no app installs',
        'Connectivity varies: WiFi, 4G, or offline-first edge',
        'Multi-tenant data isolation for different clients'
      ],
      constraintsPt: [
        'Deve funcionar com medidores analógicos e digitais existentes (sem troca de hardware)',
        'Operadores de campo usam apenas WhatsApp — sem instalar apps',
        'Conectividade varia: WiFi, 4G ou offline-first na borda',
        'Isolamento de dados multi-tenant para diferentes clientes'
      ],
      architectureEn: 'ESP32-CAM captures image → Gemini Vision extracts reading via LLM (not brittle OCR) → FastAPI backend validates and stores → WhatsApp integration via Z-API for field ops. BIA agent provides conversational access to consumption data.',
      architecturePt: 'ESP32-CAM captura imagem → Gemini Vision extrai leitura via LLM (não OCR frágil) → Backend FastAPI valida e armazena → Integração WhatsApp via Z-API para operações de campo. Agente BIA fornece acesso conversacional aos dados de consumo.',
      tradeoffsEn: [
        'LLM-based OCR costs more per read than traditional OCR, but handles any meter model',
        'WhatsApp-only interface limits features but maximizes field adoption',
        '4G modem (SIM7670G) adds hardware cost but enables remote locations'
      ],
      tradeoffsPt: [
        'OCR baseado em LLM custa mais por leitura que OCR tradicional, mas lida com qualquer modelo',
        'Interface só WhatsApp limita recursos mas maximiza adoção em campo',
        'Modem 4G (SIM7670G) adiciona custo de hardware mas habilita locais remotos'
      ],
      roleEn: 'Co-founder and lead engineer. Built the entire platform: firmware, backend, AI integrations, WhatsApp flows. Coordinated field validation with enterprise clients.',
      rolePt: 'Co-fundador e engenheiro líder. Construí toda a plataforma: firmware, backend, integrações de IA, fluxos WhatsApp. Coordenei validação em campo com clientes enterprise.',
      securityEn: 'Multi-tenant PostgreSQL schemas. JWT auth for API. Signed image uploads. Rate limiting on WhatsApp webhooks.',
      securityPt: 'Schemas PostgreSQL multi-tenant. JWT auth para API. Uploads de imagem assinados. Rate limiting em webhooks WhatsApp.'
    }
  },
  {
    id: 'atmos',
    name: 'Atmos',
    number: '03',
    badgeText: 'Live',
    badgeColor: 'bg-primary/15 text-primary',
    typeEn: 'Wireless BLE Sensor Network · Industrial Temperature Monitoring',
    typePt: 'Rede de Sensores BLE Sem Fio · Monitoramento Industrial de Temperatura',
    descEn: 'Wireless industrial sensor network that runs for years on a coin cell — no wiring, no infrastructure. nRF52840 sensors in deep sleep (~5µA), ESP32-C3 hub aggregates via BLE and pushes to HiveGrid. E.VA agent provides natural language queries over sensor data.',
    descPt: 'Rede de sensores industriais sem fio que funciona por anos com uma bateria moeda — sem cabeamento, sem infraestrutura. Sensores nRF52840 em deep sleep (~5µA), hub ESP32-C3 agrega via BLE e envia ao HiveGrid. Agente E.VA fornece queries em linguagem natural sobre dados dos sensores.',
    stats: [
      { 
        value: '2+y', 
        labelEn: 'Battery life on a single coin cell', 
        labelPt: 'Vida útil em uma única bateria moeda',
        measurementEn: 'nRF52840 deep sleep draws ~5µA; CR2032 at 220mAh lasts 2+ years at typical read intervals',
        measurementPt: 'nRF52840 em deep sleep consome ~5µA; CR2032 de 220mAh dura 2+ anos em intervalos típicos de leitura'
      },
      { 
        value: '~5µA', 
        labelEn: 'Deep sleep current (nRF52840)', 
        labelPt: 'Corrente em deep sleep (nRF52840)' 
      },
      { 
        value: 'BLE 5', 
        labelEn: 'No wiring, no infrastructure', 
        labelPt: 'Sem fios, sem infraestrutura' 
      },
      { 
        value: 'E.VA', 
        labelEn: 'AI agent queries sensor data', 
        labelPt: 'Agente IA consulta dados do sensor' 
      },
    ],
    quoteEn: '"A sensor that runs for years on a coin cell and connects to an LLM that generates charts on demand — that\'s a shipped product, not a research project."',
    quotePt: '"Um sensor que funciona por anos com uma bateria moeda e se conecta a um LLM que gera gráficos sob demanda — isso é produto entregue, não projeto de pesquisa."',
    meta: [
      { label: 'Chip', valueEn: 'nRF52840 (Seeed XIAO) · ESP32-C3 hub', valuePt: 'nRF52840 (Seeed XIAO) · hub ESP32-C3' },
      { label: 'Protocol', valueEn: 'BLE 5.0 · MQTT · HiveGrid cloud', valuePt: 'BLE 5.0 · MQTT · cloud HiveGrid' },
      { label: 'AI', valueEn: 'E.VA — conversational sensor intelligence', valuePt: 'E.VA — inteligência conversacional para sensores' },
    ],
    stackTags: ['C++ (Arduino)', 'BLE 5.0', 'MQTT', 'nRF52840', 'ESP32-C3', 'FastAPI'],
    isFlagship: true,
    caseStudy: {
      problemEn: 'Industrial temperature monitoring requires either expensive wired systems or battery-hungry wireless sensors. Clients also need to query historical data without dashboards.',
      problemPt: 'Monitoramento industrial de temperatura requer sistemas cabeados caros ou sensores wireless que consomem muita bateria. Clientes também precisam consultar dados históricos sem dashboards.',
      constraintsEn: [
        'Battery must last years (not months) on a coin cell',
        'No wiring or infrastructure changes at deployment site',
        'Must integrate with HiveGrid cloud platform',
        'Non-technical users need to query sensor data'
      ],
      constraintsPt: [
        'Bateria deve durar anos (não meses) com uma bateria moeda',
        'Sem fiação ou mudanças de infraestrutura no local de deploy',
        'Deve integrar com plataforma cloud HiveGrid',
        'Usuários não técnicos precisam consultar dados dos sensores'
      ],
      architectureEn: 'nRF52840 sensors in deep sleep (~5µA) wake only to read and advertise via BLE → ESP32-C3 central hub aggregates readings → MQTT to HiveGrid backend → E.VA agent (backed by SentrIA) provides natural language interface.',
      architecturePt: 'Sensores nRF52840 em deep sleep (~5µA) acordam apenas para ler e anunciar via BLE → Hub central ESP32-C3 agrega leituras → MQTT para backend HiveGrid → Agente E.VA (baseado no SentrIA) fornece interface em linguagem natural.',
      tradeoffsEn: [
        'BLE range limited vs. WiFi — mitigated by mesh-like hub placement',
        'nRF52840 more expensive than ESP32, but essential for µA-level sleep',
        'Custom advertising packets vs. standard BLE profiles — simpler integration, less compatibility'
      ],
      tradeoffsPt: [
        'Alcance BLE limitado vs. WiFi — mitigado por posicionamento de hubs em mesh',
        'nRF52840 mais caro que ESP32, mas essencial para sleep em nível de µA',
        'Pacotes advertising customizados vs. perfis BLE padrão — integração mais simples, menos compatibilidade'
      ],
      roleEn: 'Designed hardware architecture. Wrote nRF52840 firmware (C++/Arduino). Built ESP32-C3 hub firmware. Integrated E.VA agent with sensor database.',
      rolePt: 'Projetei arquitetura de hardware. Escrevi firmware nRF52840 (C++/Arduino). Construí firmware do hub ESP32-C3. Integrei agente E.VA com banco de dados de sensores.'
    }
  },
];

export const secondaryProjects: Project[] = [
  {
    id: 'td-edge',
    name: 'TD-Edge',
    number: '04',
    badgeText: 'Launching · 70 Users',
    badgeColor: 'bg-blue-500/15 text-blue-400',
    typeEn: 'HiveGrid Sub-product · Field Ops via WhatsApp',
    typePt: 'Sub-produto HiveGrid · Operações de Campo via WhatsApp',
    descEn: 'WhatsApp-native field operations for T&D Sustentável. Operators photograph meters, system validates and logs automatically. Built-in AI agent modifies the frontend on demand — reduced frontend requests to dev team by ~60% during homologation.',
    descPt: 'Operações de campo via WhatsApp para T&D Sustentável. Operadores fotografam hidrômetros, sistema valida e registra automaticamente. Agente IA integrado modifica o frontend sob demanda — reduziu pedidos de frontend ao time dev em ~60% durante homologação.',
    stats: [
      { value: '~60%', labelEn: 'Fewer dev team requests (homologation)', labelPt: 'Menos pedidos ao time dev (homologação)' },
      { value: '70', labelEn: 'Paying users at launch', labelPt: 'Usuários pagantes no lançamento' },
    ],
    quoteEn: '"The client stopped calling the dev team to change a chart color. They just asked the AI."',
    quotePt: '"O cliente parou de ligar pro time de desenvolvimento para mudar a cor de um gráfico. Eles só pediram pra IA."',
    stackTags: ['FastAPI', 'Gemini Vision', 'Z-API', 'LLM UI Agent'],
  },
  {
    id: 'recruitment-ai',
    name: 'Recruitment AI',
    number: '05',
    badgeText: 'Live',
    badgeColor: 'bg-primary/15 text-primary',
    typeEn: 'Multi-agent Hiring Platform · Salary Intelligence',
    typePt: 'Plataforma Multi-agente de Recrutamento · Inteligência Salarial',
    descEn: 'Same proprietary agent framework as SentrIA — applied to hiring. Profiles and ranks candidates automatically. Web-scraping agent delivers real-time salary benchmarks for any role in Brazil.',
    descPt: 'Mesmo framework proprietário de agentes do SentrIA — aplicado ao recrutamento. Perfila e ranqueia candidatos automaticamente. Agente de web scraping entrega benchmarks salariais em tempo real para qualquer cargo no Brasil.',
    stats: [],
    quoteEn: '"The best architectures compound. The same framework that analyzes industrial datasets now profiles candidates."',
    quotePt: '"As melhores arquiteturas se acumulam. O mesmo framework que analisa datasets industriais agora perfila candidatos."',
    stackTags: ['Python', 'FastAPI', 'Web scraping', 'LLM APIs'],
  },
  {
    id: 'deliveryroute',
    name: 'DeliveryRoute AI',
    number: '06',
    badgeText: 'Built',
    badgeColor: 'bg-primary/15 text-primary',
    typeEn: 'WhatsApp AI Agent · Route Optimization',
    typePt: 'Agente IA WhatsApp · Otimização de Rotas',
    descEn: 'WhatsApp-native AI agent that helps delivery drivers find optimal routes for 10-20 stops. No app install, no GPS subscription. Built for Brazilian gig workers.',
    descPt: 'Agente IA nativo no WhatsApp que ajuda entregadores a encontrar rotas ótimas para 10-20 paradas. Sem instalar app, sem assinatura de GPS. Construído para trabalhadores gig brasileiros.',
    stats: [
      { value: '10-20', labelEn: 'Stops optimized per conversation', labelPt: 'Paradas otimizadas por conversa' },
    ],
    quoteEn: '"The best interface for a delivery driver isn\'t a new app. It\'s the app they already have open all day."',
    quotePt: '"A melhor interface para um entregador não é um app novo. É o app que ele já tem aberto o dia todo."',
    stackTags: ['Python', 'LLM Agent', 'Z-API', 'Route optimization'],
  },
  {
    id: 'izibar',
    name: 'IziBar',
    number: '07',
    badgeText: 'Shipped',
    badgeColor: 'bg-primary/15 text-primary',
    typeEn: 'Event Operations Platform · TypeScript Full-Stack',
    typePt: 'Plataforma de Operações de Eventos · Full-Stack TypeScript',
    descEn: 'Full event operations system in TypeScript (frontend + backend). Event discovery, menu flow, in-venue purchases. Shipped to real paying clients in actual event environments.',
    descPt: 'Sistema completo de operações de eventos em TypeScript (frontend + backend). Descoberta de eventos, fluxo de cardápio, compras no local. Entregue para clientes pagantes reais em ambientes de eventos.',
    imageSrc: '/izibar.png',
    imageAlt: 'IziBar app screenshots showing event flow and in-app menu',
    stats: [],
    quoteEn: '"The software didn\'t just market the event. It helped run the event itself."',
    quotePt: '"O software não só fazia marketing do evento. Ele ajudava a rodar o evento em si."',
    stackTags: ['TypeScript', 'React', 'Node.js', 'Mobile-first UI'],
  },
];

export const projects: Project[] = [...flagshipProjects, ...secondaryProjects];
