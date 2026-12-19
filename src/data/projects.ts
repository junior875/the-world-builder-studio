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
  ndaNoteEn: string;
  ndaNotePt: string;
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
    typeEn: 'Multi-agent Data Analysis Platform',
    typePt: 'Plataforma Multi-agente de Análise de Dados',
    descEn: 'Ask a question in natural language. Get a verified, executable chart. No SQL. No Python. No analyst on standby. The platform profiles datasets and routes questions through a proprietary multi-agent pipeline with isolated execution.',
    descPt: 'Faça uma pergunta em linguagem natural. Receba um gráfico verificado e executável. Sem SQL. Sem Python. Sem analista de plantão. A plataforma perfila datasets e roteia perguntas por um pipeline multi-agente proprietário com execução isolada.',
    stats: [
      { 
        value: '~55%', 
        labelEn: 'LLM token cost reduction', 
        labelPt: 'Redução de custo de tokens LLM',
        measurementEn: 'Achieved by redesigning context propagation across the agent pipeline',
        measurementPt: 'Alcançado via redesign de propagação de contexto no pipeline de agentes'
      },
      { 
        value: 'GB+', 
        labelEn: 'Dataset scale supported', 
        labelPt: 'Escala de datasets suportada' 
      },
      { 
        value: 'Isolated', 
        labelEn: 'Sandboxed execution', 
        labelPt: 'Execução isolada' 
      },
      { 
        value: 'Enterprise', 
        labelEn: 'Clients in homologation', 
        labelPt: 'Clientes em homologação' 
      },
    ],
    quoteEn: '"Code is the most flexible output an LLM can produce. With code, you can make it do anything."',
    quotePt: '"Código é a saída mais flexível que um LLM pode produzir. Com código, você pode fazer qualquer coisa."',
    stackTags: ['Python', 'Multi-agent AI', 'Cloud Infrastructure', 'Data Analysis'],
    isFlagship: true,
    caseStudy: {
      problemEn: 'Enterprise clients need data insights without depending on analysts or learning technical query languages. Early approaches consumed excessive tokens per analysis, making them cost-prohibitive at scale.',
      problemPt: 'Clientes enterprise precisam de insights de dados sem depender de analistas ou aprender linguagens técnicas de consulta. Abordagens iniciais consumiam tokens excessivos por análise, tornando-as proibitivas em escala.',
      constraintsEn: [
        'User-generated code must execute in a secure, isolated environment',
        'Must handle large-scale datasets without memory exhaustion',
        'Token costs must be sustainable for production workloads',
        'Multi-tenant data isolation required for enterprise trust'
      ],
      constraintsPt: [
        'Código gerado pelo usuário deve executar em ambiente seguro e isolado',
        'Deve lidar com datasets de grande escala sem esgotar memória',
        'Custos de tokens devem ser sustentáveis para workloads de produção',
        'Isolamento de dados multi-tenant necessário para confiança enterprise'
      ],
      architectureEn: 'Natural Language Query → Context & Orchestration Layer → Isolated Execution Sandbox → Validated Analytical Output. Each stage receives only the context it needs via optimized propagation.',
      architecturePt: 'Query em Linguagem Natural → Camada de Contexto & Orquestração → Sandbox de Execução Isolada → Saída Analítica Validada. Cada estágio recebe apenas o contexto necessário via propagação otimizada.',
      tradeoffsEn: [
        'Cold start latency vs. hot execution — accepted for security isolation',
        'Per-execution cost vs. shared compute — isolation wins for enterprise trust',
        'Token optimization required complete pipeline redesign, not incremental fixes'
      ],
      tradeoffsPt: [
        'Latência de cold start vs. execução quente — aceita pela segurança de isolamento',
        'Custo por execução vs. compute compartilhado — isolamento ganha para confiança enterprise',
        'Otimização de tokens exigiu redesign completo do pipeline, não correções incrementais'
      ],
      roleEn: 'Sole architect and primary engineer. Designed the multi-agent framework, built the sandbox execution system, and implemented context optimization.',
      rolePt: 'Único arquiteto e engenheiro principal. Projetei o framework multi-agente, construí o sistema de execução sandbox e implementei otimização de contexto.',
      ndaNoteEn: 'Internal implementation details and specific stack omitted under NDA.',
      ndaNotePt: 'Detalhes técnicos internos e stack específica omitidos por confidencialidade (NDA).'
    }
  },
  {
    id: 'hivegrid',
    name: 'HiveGrid',
    number: '02',
    badgeText: 'Live · 2 Clients',
    badgeColor: 'bg-primary/15 text-primary',
    typeEn: 'Industrial IoT Platform · Water Intelligence',
    typePt: 'Plataforma IoT Industrial · Inteligência Hídrica',
    descEn: 'Multi-tenant platform that makes any water meter intelligent — from legacy analog dials to modern digital displays. Edge devices capture readings, AI-based recognition extracts values, and an operations platform delivers insights via familiar channels.',
    descPt: 'Plataforma multi-tenant que torna qualquer hidrômetro inteligente — de dials analógicos legados a displays digitais modernos. Dispositivos de borda capturam leituras, reconhecimento baseado em IA extrai valores, e uma plataforma de operações entrega insights por canais familiares.',
    stats: [
      { 
        value: '30d', 
        labelEn: 'Field test to signed contract', 
        labelPt: 'Do teste em campo ao contrato',
        measurementEn: 'Both enterprise clients signed within 30 days of on-site validation',
        measurementPt: 'Ambos os clientes enterprise assinaram em 30 dias de validação on-site'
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
        measurementEn: 'AI agents handled field ops questions that previously went to dev team',
        measurementPt: 'Agentes IA responderam questões de operação que antes iam para o time dev'
      },
      { 
        value: 'AI', 
        labelEn: 'Broad meter coverage', 
        labelPt: 'Ampla cobertura de medidores' 
      },
    ],
    quoteEn: '"The intelligence adapts to whatever it sees — that\'s how we support diverse meter models without custom templates."',
    quotePt: '"A inteligência se adapta ao que vê — é assim que suportamos diversos modelos de medidores sem templates customizados."',
    stackTags: ['Embedded Systems', 'Applied AI', 'Cloud Platform', 'Field Operations'],
    isFlagship: true,
    caseStudy: {
      problemEn: 'Water utilities need meter readings without expensive hardware replacement. Traditional recognition approaches break on different meter models. Field teams are non-technical.',
      problemPt: 'Concessionárias de água precisam de leituras sem substituição cara de hardware. Abordagens tradicionais de reconhecimento quebram em diferentes modelos de medidores. Times de campo não são técnicos.',
      constraintsEn: [
        'Must work with existing analog and digital meters (no hardware swap)',
        'Field operators use only messaging apps — no custom app installs',
        'Connectivity varies: WiFi, cellular, or offline-first edge',
        'Multi-tenant data isolation for different clients'
      ],
      constraintsPt: [
        'Deve funcionar com medidores analógicos e digitais existentes (sem troca de hardware)',
        'Operadores de campo usam apenas apps de mensagem — sem instalar apps customizados',
        'Conectividade varia: WiFi, celular ou offline-first na borda',
        'Isolamento de dados multi-tenant para diferentes clientes'
      ],
      architectureEn: 'Field Sensors / Edge Nodes → Local Aggregation Gateway → Resilient Ingestion Pipeline → Operations & Monitoring Platform with AI-powered conversational access.',
      architecturePt: 'Sensores de Campo / Nós de Borda → Gateway de Agregação Local → Pipeline de Ingestão Resiliente → Plataforma de Operações & Monitoramento com acesso conversacional via IA.',
      tradeoffsEn: [
        'AI-based recognition costs more per read than rigid templates, but handles any meter model',
        'Messaging-only interface limits features but maximizes field adoption',
        'Cellular connectivity adds cost but enables remote locations'
      ],
      tradeoffsPt: [
        'Reconhecimento baseado em IA custa mais por leitura que templates rígidos, mas lida com qualquer modelo',
        'Interface só por mensagem limita recursos mas maximiza adoção em campo',
        'Conectividade celular adiciona custo mas habilita locais remotos'
      ],
      roleEn: 'Co-founder and lead engineer. Built the entire platform: firmware, backend, AI integrations, and field operations flows. Coordinated validation with enterprise clients.',
      rolePt: 'Co-fundador e engenheiro líder. Construí toda a plataforma: firmware, backend, integrações de IA e fluxos de operações de campo. Coordenei validação com clientes enterprise.',
      ndaNoteEn: 'Internal implementation details and specific stack omitted under NDA.',
      ndaNotePt: 'Detalhes técnicos internos e stack específica omitidos por confidencialidade (NDA).'
    }
  },
  {
    id: 'atmos',
    name: 'Atmos',
    number: '03',
    badgeText: 'Live',
    badgeColor: 'bg-primary/15 text-primary',
    typeEn: 'Wireless Sensor Network · Industrial Monitoring',
    typePt: 'Rede de Sensores Sem Fio · Monitoramento Industrial',
    descEn: 'Wireless industrial sensor network designed for multi-year battery life — no wiring, no infrastructure. Low-power sensors communicate via short-range wireless to a central hub. An AI agent provides natural language queries over historical sensor data.',
    descPt: 'Rede de sensores industriais sem fio projetada para vida útil de bateria de múltiplos anos — sem cabeamento, sem infraestrutura. Sensores de baixo consumo comunicam via wireless de curto alcance para um hub central. Um agente de IA fornece queries em linguagem natural sobre dados históricos dos sensores.',
    stats: [
      { 
        value: '2+y', 
        labelEn: 'Battery life on a single coin cell', 
        labelPt: 'Vida útil em uma única bateria moeda',
        measurementEn: 'Ultra-low-power sleep mode enables multi-year operation at typical read intervals',
        measurementPt: 'Modo de sleep ultra-baixo consumo permite operação por múltiplos anos em intervalos típicos de leitura'
      },
      { 
        value: 'µA', 
        labelEn: 'Ultra-low sleep current', 
        labelPt: 'Corrente de sleep ultra-baixa' 
      },
      { 
        value: 'Wireless', 
        labelEn: 'No wiring, no infrastructure', 
        labelPt: 'Sem fios, sem infraestrutura' 
      },
      { 
        value: 'AI', 
        labelEn: 'Natural language queries', 
        labelPt: 'Consultas em linguagem natural' 
      },
    ],
    quoteEn: '"A sensor that runs for years on a coin cell and connects to an AI that generates charts on demand — that\'s a shipped product, not a research project."',
    quotePt: '"Um sensor que funciona por anos com uma bateria moeda e se conecta a uma IA que gera gráficos sob demanda — isso é produto entregue, não projeto de pesquisa."',
    stackTags: ['Embedded C/C++', 'Short-range Wireless', 'Cloud Platform', 'AI Agent'],
    isFlagship: true,
    caseStudy: {
      problemEn: 'Industrial monitoring requires either expensive wired systems or battery-hungry wireless sensors. Clients also need to query historical data without complex dashboards.',
      problemPt: 'Monitoramento industrial requer sistemas cabeados caros ou sensores wireless que consomem muita bateria. Clientes também precisam consultar dados históricos sem dashboards complexos.',
      constraintsEn: [
        'Battery must last years (not months) on a coin cell',
        'No wiring or infrastructure changes at deployment site',
        'Must integrate with cloud monitoring platform',
        'Non-technical users need to query sensor data'
      ],
      constraintsPt: [
        'Bateria deve durar anos (não meses) com uma bateria moeda',
        'Sem fiação ou mudanças de infraestrutura no local de deploy',
        'Deve integrar com plataforma de monitoramento cloud',
        'Usuários não técnicos precisam consultar dados dos sensores'
      ],
      architectureEn: 'Field Sensors (ultra-low-power) → Short-range Wireless → Central Hub / Gateway → Cloud Ingestion → AI Agent for natural language interface.',
      architecturePt: 'Sensores de Campo (ultra-baixo consumo) → Wireless de Curto Alcance → Hub Central / Gateway → Ingestão Cloud → Agente IA para interface em linguagem natural.',
      tradeoffsEn: [
        'Short-range wireless limits coverage vs. WiFi — mitigated by hub placement',
        'Ultra-low-power MCU more expensive, but essential for multi-year battery life',
        'Custom wireless packets vs. standard profiles — simpler integration, less compatibility'
      ],
      tradeoffsPt: [
        'Wireless de curto alcance limita cobertura vs. WiFi — mitigado por posicionamento de hubs',
        'MCU ultra-baixo consumo mais caro, mas essencial para bateria de múltiplos anos',
        'Pacotes wireless customizados vs. perfis padrão — integração mais simples, menos compatibilidade'
      ],
      roleEn: 'Designed hardware architecture. Wrote firmware for sensors and hub. Integrated AI agent with sensor database.',
      rolePt: 'Projetei arquitetura de hardware. Escrevi firmware para sensores e hub. Integrei agente IA com banco de dados de sensores.',
      ndaNoteEn: 'Internal implementation details and specific stack omitted under NDA.',
      ndaNotePt: 'Detalhes técnicos internos e stack específica omitidos por confidencialidade (NDA).'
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
    typeEn: 'Field Operations via Messaging',
    typePt: 'Operações de Campo via Mensageria',
    descEn: 'Messaging-native field operations platform. Operators photograph meters, system validates and logs automatically. Built-in AI agent can modify the interface on demand — reduced frontend requests to dev team by ~60% during homologation.',
    descPt: 'Plataforma de operações de campo nativa em mensageria. Operadores fotografam hidrômetros, sistema valida e registra automaticamente. Agente IA integrado pode modificar a interface sob demanda — reduziu pedidos de frontend ao time dev em ~60% durante homologação.',
    stats: [
      { value: '~60%', labelEn: 'Fewer dev team requests (homologation)', labelPt: 'Menos pedidos ao time dev (homologação)' },
      { value: '70', labelEn: 'Paying users at launch', labelPt: 'Usuários pagantes no lançamento' },
    ],
    quoteEn: '"The client stopped calling the dev team to change a chart color. They just asked the AI."',
    quotePt: '"O cliente parou de ligar pro time de desenvolvimento para mudar a cor de um gráfico. Eles só pediram pra IA."',
    stackTags: ['Backend', 'Applied AI', 'Messaging Integration'],
  },
  {
    id: 'recruitment-ai',
    name: 'Recruitment AI',
    number: '05',
    badgeText: 'Live',
    badgeColor: 'bg-primary/15 text-primary',
    typeEn: 'Multi-agent Hiring Platform',
    typePt: 'Plataforma Multi-agente de Recrutamento',
    descEn: 'Multi-agent platform applied to hiring. Profiles and ranks candidates automatically. Web intelligence agents deliver real-time salary benchmarks for roles in Brazil.',
    descPt: 'Plataforma multi-agente aplicada ao recrutamento. Perfila e ranqueia candidatos automaticamente. Agentes de inteligência web entregam benchmarks salariais em tempo real para cargos no Brasil.',
    stats: [],
    quoteEn: '"The best architectures compound. The same patterns that analyze industrial datasets now profile candidates."',
    quotePt: '"As melhores arquiteturas se acumulam. Os mesmos padrões que analisam datasets industriais agora perfilam candidatos."',
    stackTags: ['Python', 'Multi-agent AI', 'Web Intelligence'],
  },
  {
    id: 'deliveryroute',
    name: 'DeliveryRoute AI',
    number: '06',
    badgeText: 'Built',
    badgeColor: 'bg-primary/15 text-primary',
    typeEn: 'Messaging AI Agent · Route Optimization',
    typePt: 'Agente IA em Mensageria · Otimização de Rotas',
    descEn: 'Messaging-native AI agent that helps delivery drivers find optimal routes for 10-20 stops. No app install, no subscription. Built for Brazilian gig workers.',
    descPt: 'Agente IA nativo em mensageria que ajuda entregadores a encontrar rotas ótimas para 10-20 paradas. Sem instalar app, sem assinatura. Construído para trabalhadores gig brasileiros.',
    stats: [
      { value: '10-20', labelEn: 'Stops optimized per conversation', labelPt: 'Paradas otimizadas por conversa' },
    ],
    quoteEn: '"The best interface for a delivery driver isn\'t a new app. It\'s the app they already have open all day."',
    quotePt: '"A melhor interface para um entregador não é um app novo. É o app que ele já tem aberto o dia todo."',
    stackTags: ['Python', 'AI Agent', 'Route Optimization'],
  },
  {
    id: 'izibar',
    name: 'IziBar',
    number: '07',
    badgeText: 'Shipped',
    badgeColor: 'bg-primary/15 text-primary',
    typeEn: 'Event Operations Platform · Full-Stack',
    typePt: 'Plataforma de Operações de Eventos · Full-Stack',
    descEn: 'Full event operations system (frontend + backend). Event discovery, menu flow, in-venue purchases. Shipped to real paying clients in actual event environments.',
    descPt: 'Sistema completo de operações de eventos (frontend + backend). Descoberta de eventos, fluxo de cardápio, compras no local. Entregue para clientes pagantes reais em ambientes de eventos.',
    imageSrc: '/izibar.png',
    imageAlt: 'IziBar app screenshots showing event flow and in-app menu',
    stats: [],
    quoteEn: '"The software didn\'t just market the event. It helped run the event itself."',
    quotePt: '"O software não só fazia marketing do evento. Ele ajudava a rodar o evento em si."',
    stackTags: ['TypeScript', 'Full-Stack', 'Mobile-first UI'],
  },
];

export const projects: Project[] = [...flagshipProjects, ...secondaryProjects];
