export type Lang = "pt" | "en";
export type Lens = "recruiter" | "client";
export type ProjectCategory = "ia" | "saas" | "backend" | "web";

export interface ArchitectureNode {
  id: string;
  label: string;
  layer: string;
  tech: string;
  summaryPt: string;
  summaryEn: string;
}

export interface ProjectItem {
  slug: string;
  featured: boolean;
  category: ProjectCategory;
  stack: string[];
  liveUrl: string | null;
  repoUrl: string | null;
  repoPrivate: boolean;
  pt: {
    name: string;
    shortName: string;
    categoryLabel: string;
    visibility: string;
    pitch: string;
    problem: string;
    solution: string;
    bullets: string[];
  };
  en: {
    name: string;
    shortName: string;
    categoryLabel: string;
    visibility: string;
    pitch: string;
    problem: string;
    solution: string;
    bullets: string[];
  };
  architectureNodes: ArchitectureNode[];
}

export interface NoriaScenario {
  id: string;
  labelPt: string;
  labelEn: string;
  leadName: string;
  channel: "WhatsApp Oficial" | "Telegram";
  isAudio?: boolean;
  customerPt: string;
  customerEn: string;
  transcriptionPt?: string;
  transcriptionEn?: string;
  aiReplyPt: string;
  aiReplyEn: string;
  latencyLabel: string;
  targetTemp: "Morno" | "Quente";
  kanbanTagPt: string;
  kanbanTagEn: string;
}

export interface TechNode {
  name: string;
  category: string;
  usage: string;
  projects: string[];
}

export interface ServiceItem {
  icon: "saas" | "api" | "ai" | "wpp" | "web" | "mobile";
  pt: { title: string; desc: string };
  en: { title: string; desc: string };
}

export interface TimelineItem {
  periodPt: string;
  periodEn: string;
  highlight?: boolean;
  pt: { title: string; org: string; desc: string };
  en: { title: string; org: string; desc: string };
}

export type PresetKey = "vaga" | "saas" | "mcp" | "ideia";

export const PROFILE_META = {
  name: "Wesley Teles Bastos",
  shortName: "Wesley Bastos",
  location: "Maricá, RJ — Brasil",
  phoneDisplay: "+55 (21) 96709-5989",
  whatsappNumber: "5521967095989",
  email: "wesleyteles.bastos@gmail.com",
  noriaUrl: "https://www.noriasync.com.br",
  githubUrl: "https://github.com/IzzeiWTB",
  githubUser: "IzzeiWTB",
  linkedinUrl: "https://www.linkedin.com/in/wesley-bastos-a48300214/",
  education: {
    degreePt: "Bacharelado em Engenharia de Software",
    degreeEn: "B.Sc. in Software Engineering",
    school: "UniVassouras",
    periodPt: "Ago 2023 – Ago 2027",
    periodEn: "Aug 2023 – Aug 2027"
  }
} as const;

export const NORIA_SCENARIOS: NoriaScenario[] = [
  {
    id: "audio-testdrive",
    labelPt: "Áudio: Test-drive & entrada",
    labelEn: "Audio: Test-drive & down payment",
    leadName: "Marcos Silva · Loja Centro",
    channel: "WhatsApp Oficial",
    isAudio: true,
    customerPt: "Áudio (0:14) — \"Oi, vi o Civic 2022 no anúncio. Tenho R$ 28 mil de entrada e queria agendar test-drive amanhã.\"",
    customerEn: "Voice note (0:14) — \"Hi, saw the 2022 Civic listing. I have R$ 28k down payment and want a test-drive tomorrow.\"",
    transcriptionPt: "Transcrição automática: interesse em Civic 2022 · entrada R$ 28k · intenção de test-drive amanhã.",
    transcriptionEn: "Auto-transcribed: interested in 2022 Civic · R$ 28k down payment · test-drive intent tomorrow.",
    aiReplyPt: "Perfeito, Marcos! O Civic 2022 está disponível na unidade Centro. Com R$ 28 mil de entrada já simulei as condições e deixei dois horários pré-reservados para amanhã (10h ou 15h). Qual prefere?",
    aiReplyEn: "Great, Marcos! The 2022 Civic is available at our Centro store. With R$ 28k down I pre-checked financing options and held two test-drive slots tomorrow (10am or 3pm). Which works best?",
    latencyLabel: "18s",
    targetTemp: "Quente",
    kanbanTagPt: "Test-drive + Entrada R$ 28k",
    kanbanTagEn: "Test-drive + R$ 28k down"
  },
  {
    id: "pricing-b2b",
    labelPt: "Multifilial: Dúvida comercial",
    labelEn: "Multi-branch: Commercial inquiry",
    leadName: "Carla Mendes · Rede Sul",
    channel: "WhatsApp Oficial",
    isAudio: false,
    customerPt: "Boa tarde! Temos 3 lojas e queremos organizar o atendimento de WhatsApp sem perder histórico por vendedor.",
    customerEn: "Hi! We run 3 branches and need a shared WhatsApp CRM without losing chat history per rep.",
    aiReplyPt: "Olá Carla! A NORIA conecta os números das 3 unidades em um único painel multi-tenant com isolamento por equipe, distribuição de leads no Kanban e atendimento inicial 24/7 pela IA. Posso transferir para nosso consultor agendar uma demo ao vivo?",
    aiReplyEn: "Hi Carla! NORIA unifies all 3 store numbers inside one multi-tenant workspace with team isolation, Kanban routing, and 24/7 AI qualification. Would you like me to hand off to a specialist for a live demo?",
    latencyLabel: "12s",
    targetTemp: "Morno",
    kanbanTagPt: "3 Filiais · Qualificando escopo",
    kanbanTagEn: "3 Branches · Qualifying scope"
  },
  {
    id: "telegram-finance",
    labelPt: "Telegram: Financiamento",
    labelEn: "Telegram: Financing check",
    leadName: "Rafael Costa · Canal Telegram",
    channel: "Telegram",
    isAudio: false,
    customerPt: "Qual a parcela aproximada em 48x? Quero fechar essa semana se aprovar o cadastro.",
    customerEn: "What is the estimated 48-month installment? Looking to close this week if approved.",
    aiReplyPt: "Com o prazo em 48x e aprovação essa semana, já encaminhei seus dados no fluxo NORIA Finance e chamei o consultor responsável com 1 clique para enviar a simulação oficial agora.",
    aiReplyEn: "For 48-month terms closing this week, I logged your request into NORIA Finance and triggered a 1-click human handoff so our specialist sends your exact quote right away.",
    latencyLabel: "21s",
    targetTemp: "Quente",
    kanbanTagPt: "Pronto para fechamento",
    kanbanTagEn: "Ready for closing"
  }
];


export interface EstudioAgent {
  id: string;
  name: string;
  rolePt: string;
  roleEn: string;
  descPt: string;
  descEn: string;
}

export const ESTUDIO_AGENTS: EstudioAgent[] = [
  { id: "ceo", name: "CEO Estrategista", rolePt: "Estratégia & foco", roleEn: "Strategy & focus", descPt: "Define prioridades, valida metas e decide onde o time concentra energia a cada ciclo.", descEn: "Sets priorities, validates goals, and decides where the team focuses each cycle." },
  { id: "cmo", name: "CMO Growth", rolePt: "Pesquisa & growth", roleEn: "Research & growth", descPt: "Minera referências, tendências e oportunidades de distribuição para as duas frentes.", descEn: "Mines references, trends, and distribution opportunities for both tracks." },
  { id: "cto", name: "CTO Produtor", rolePt: "Produção & engenharia", roleEn: "Production & engineering", descPt: "Transforma briefings em entregáveis: vídeo programático, automações e ferramentas.", descEn: "Turns briefs into deliverables: programmatic video, automations, and tooling." },
  { id: "cfo", name: "CFO QA Compliance", rolePt: "Qualidade & conformidade", roleEn: "Quality & compliance", descPt: "Audita padrão técnico, custos e regras antes de qualquer publicação ou entrega.", descEn: "Audits technical standards, costs, and rules before anything ships." },
  { id: "sdr", name: "SDR B2B", rolePt: "Prospecção B2B", roleEn: "B2B prospecting", descPt: "Mapeia prospects locais e prepara abordagens e demos com aprovação humana.", descEn: "Maps local prospects and prepares outreach and demos with human approval." }
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "noria",
    featured: true,
    category: "ia",
    stack: [
      "Supabase",
      "PostgreSQL",
      "React / TypeScript",
      "WhatsApp Oficial",
      "Telegram",
      "Agentes de IA",
      "CRM Kanban",
      "Multi-tenant LGPD"
    ],
    liveUrl: "https://www.noriasync.com.br",
    repoUrl: null,
    repoPrivate: true,
    pt: {
      name: "NORIA — Central de WhatsApp Oficial, CRM Kanban & IA",
      shortName: "NORIA (Sócio)",
      categoryLabel: "Sócio & SaaS B2B em Produção",
      visibility: "Produção Ativa",
      pitch:
        "Plataforma B2B multi-tenant da qual sou co-fundador e desenvolvedor: centraliza WhatsApp Oficial e Telegram com SDR de IA 24/7 (< 30s), transcrição de áudio, scoring Frio/Morno/Quente e CRM Kanban em tempo real.",
      problem:
        "Operações comerciais com alto volume de leads no WhatsApp perdem vendas por demora no primeiro contato, áudios sem resposta e conversas presas em aparelhos pessoais sem rastreabilidade.",
      solution:
        "Ecossistema modular de 6 blocos (SDR, Pipeline, Flow Kanban, Agenda, Finance e Intelligence) sobre Supabase/PostgreSQL com isolamento estrito por empresa (LGPD) e handoff humanizado em 1 clique.",
      bullets: [
        "Ecossistema integrado: NORIA SDR, Pipeline, Flow (Kanban), Agenda, Finance e Intelligence",
        "Qualificação automática em < 30s, transcrição de áudio e classificação Frio/Morno/Quente",
        "Handoff humanizado em 1 clique preservando todo o contexto da conversa para o vendedor",
        "Arquitetura multi-tenant em Supabase/PostgreSQL preparada para redes multifiliais e concessionárias"
      ]
    },
    en: {
      name: "NORIA — Official WhatsApp Hub, AI SDR & Kanban CRM",
      shortName: "NORIA (Co-Founder)",
      categoryLabel: "Co-Founder & Live B2B SaaS",
      visibility: "Live Production",
      pitch:
        "Multi-tenant B2B SaaS I co-founded and engineer: unifies Official WhatsApp and Telegram with 24/7 AI SDR (< 30s), voice note transcription, Cold/Warm/Hot scoring, and real-time Kanban.",
      problem:
        "High-volume sales teams lose revenue to slow first responses, unanswered audio messages, and fragmented chats locked inside personal phones.",
      solution:
        "Six-module architecture (SDR, Pipeline, Flow Kanban, Agenda, Finance, Intelligence) built on multi-tenant Supabase/PostgreSQL (LGPD compliant) with 1-click human handoff.",
      bullets: [
        "Six integrated modules: NORIA SDR, Pipeline, Flow Kanban, Agenda, Finance, and Intelligence",
        "Automated < 30s lead qualification, voice transcription, and Cold/Warm/Hot scoring",
        "One-click human handoff preserving full context for closing reps",
        "Multi-tenant isolation on Supabase/PostgreSQL serving multi-branch dealerships and teams"
      ]
    },
    architectureNodes: [
      {
        id: "channels",
        label: "WhatsApp Oficial + Telegram",
        layer: "Ingestão Omnichannel",
        tech: "Webhooks · Áudio & Texto",
        summaryPt: "Recebe mensagens de múltiplos números oficiais e canais Telegram em fila única sem depender de aparelho ligado.",
        summaryEn: "Ingests Official WhatsApp and Telegram streams across multiple business numbers without phone-tethering."
      },
      {
        id: "sdr-ai",
        label: "NORIA SDR Engine",
        layer: "Qualificação IA (< 30s)",
        tech: "Transcrição + Scoring",
        summaryPt: "Transcreve áudios automaticamente, extrai intenção (veículo, entrada, financiamento) e classifica entre Frio, Morno e Quente.",
        summaryEn: "Transcribes voice notes, extracts buyer intent (vehicle, down payment, financing), and scores Cold/Warm/Hot."
      },
      {
        id: "kanban",
        label: "Flow Kanban & Handoff",
        layer: "Operação Comercial",
        tech: "Tempo Real · 1 Clique",
        summaryPt: "Atualiza etapas no funil em tempo real e permite assumir o atendimento humano com 1 clique mantendo histórico completo.",
        summaryEn: "Updates funnel stages live and hands off seamlessly to human reps in one click with full context."
      },
      {
        id: "tenant-db",
        label: "Supabase + PostgreSQL",
        layer: "Dados Multi-Tenant",
        tech: "RLS · LGPD · 6 Módulos",
        summaryPt: "Isolamento rigoroso por empresa em todos os 6 módulos (SDR, Pipeline, Flow, Agenda, Finance e Intelligence).",
        summaryEn: "Strict per-tenant isolation across all 6 modules (SDR, Pipeline, Flow, Agenda, Finance, Intelligence)."
      }
    ]
  },
  {
    slug: "clareza",
    featured: false,
    category: "saas",
    stack: [
      "Java 25",
      "Spring Boot",
      "Neon PostgreSQL",
      "Flyway",
      "PWA + Capacitor",
      "Playwright E2E",
      "MCP WhatsApp"
    ],
    liveUrl: "https://controle-despesas-mensais-rho.vercel.app/",
    repoUrl: "https://github.com/IzzeiWTB/Controle-Despesas-Mensais",
    repoPrivate: false,
    pt: {
      name: "Clareza — Plataforma Financeira Self-Hosted & MCP",
      shortName: "Clareza",
      categoryLabel: "SaaS & Full-Stack",
      visibility: "Código Público + Demo",
      pitch:
        "Controle financeiro pessoal self-hosted em Java 25 Spring Boot, Neon PostgreSQL, PWA + APK Android (Capacitor), Open Finance (Meu Pluggy), testes Playwright E2E e servidor MCP para WhatsApp.",
      problem:
        "Apps financeiros comuns misturam fatura aberta com parcelas futuras e não oferecem controle real de dados nem integração direta com assistentes via MCP.",
      solution:
        "API em Java 25 com 98 testes automatizados e migrações Flyway V1–V9 que separa fatura atual de limite utilizado, oferece importação OFX/CSV e expõe 7 ferramentas MCP seguras em /api/mcp.",
      bullets: [
        "Backend Java 25 + Spring Boot conectado ao Neon PostgreSQL com Flyway (98 testes aprovados)",
        "PWA instalável + APK Android nativo empacotado via Capacitor com exportação SAF",
        "Integração Meu Pluggy separando fatura aberta real vs. limite utilizado + importador OFX/CSV",
        "Servidor MCP Streamable HTTP com chave isolada (MUSE_API_KEY) e zero ferramentas destrutivas"
      ]
    },
    en: {
      name: "Clareza — Self-Hosted Finance Platform & MCP Server",
      shortName: "Clareza",
      categoryLabel: "SaaS & Full-Stack",
      visibility: "Open Source + Demo",
      pitch:
        "Self-hosted personal finance platform built with Java 25 Spring Boot, Neon PostgreSQL, PWA + Android APK (Capacitor), Pluggy Open Finance, Playwright E2E, and WhatsApp MCP server.",
      problem:
        "Typical finance apps conflate current credit card bills with future installments and lock personal financial data inside proprietary clouds.",
      solution:
        "Single-owner Java 25 API with 98 automated tests and Flyway migrations that separates open bills from total credit usage, imports OFX/CSV, and exposes 7 safe MCP tools at /api/mcp.",
      bullets: [
        "Java 25 + Spring Boot API backed by Neon PostgreSQL & Flyway (98 backend tests passing)",
        "Installable PWA + native Android APK packaged via Capacitor with native CSV export",
        "Pluggy Open Finance sync separating open bill vs. total credit limit + OFX/CSV importer",
        "Stateless Streamable HTTP MCP server with isolated key auth and non-destructive tools"
      ]
    },
    architectureNodes: [
      {
        id: "clients",
        label: "PWA + APK Android",
        layer: "Camada Cliente",
        tech: "Vanilla JS · Capacitor",
        summaryPt: "Mesma base web sincronizada para Docker/Render e Android nativo, com modo privacidade e chave apenas em sessionStorage.",
        summaryEn: "Single web codebase synced to Render and native Android APK, with privacy mask and session-only API key."
      },
      {
        id: "spring-api",
        label: "Java 25 + Spring Boot",
        layer: "Core API & Segurança",
        tech: "Flyway · MessageDigest",
        summaryPt: "Autenticação constant-time por X-API-Key, categorização em cascata (histórico > heurística > Gemini) e 98 testes H2.",
        summaryEn: "Constant-time X-API-Key guard, cascaded categorization (history > rules > Gemini), and 98 H2 integration tests."
      },
      {
        id: "open-finance",
        label: "Meu Pluggy + OFX/CSV",
        layer: "Ingestão Financeira",
        tech: "/bills · /v2/transactions",
        summaryPt: "Separa fatura atual de limite comprometido consultando /bills e deduplica transações por id_externo.",
        summaryEn: "Separates current open bill from total committed limit via /bills and deduplicates entries by external ID."
      },
      {
        id: "mcp-server",
        label: "Servidor MCP (/api/mcp)",
        layer: "Agente WhatsApp",
        tech: "Streamable HTTP · JSON-RPC",
        summaryPt: "Expõe resumo_financeiro, simular_compra e registrar_lancamento com chave própria e zero comandos de exclusão.",
        summaryEn: "Exposes summary, purchase simulation, and additive logging with an isolated token and zero delete operations."
      }
    ]
  },
  {
    slug: "estudio-ia",
    featured: false,
    category: "ia",
    stack: [
      "Agentes de IA",
      "MCP Streamable HTTP",
      "Paperclip",
      "Orquestração Multiagente",
      "Obsidian",
      "HyperFrames + FFmpeg"
    ],
    liveUrl: null,
    repoUrl: null,
    repoPrivate: true,
    pt: {
      name: "Estúdio IA — Time Multiagente Orquestrado via MCP",
      shortName: "Estúdio IA",
      categoryLabel: "IA Multiagente & MCP",
      visibility: "Operação Privada",
      pitch:
        "Estúdio de conteúdo e criativos operado por 5 agentes especializados (CEO, CMO, CTO, CFO/QA e SDR) orquestrados via MCP Streamable HTTP, com duas frentes: Canais Dark & Shorts e Agência IA & Criativos B2B.",
      problem:
        "Produzir conteúdo e criativos B2B de forma consistente exige pesquisa, produção, revisão de qualidade e prospecção ao mesmo tempo — gargalo clássico de operação solo.",
      solution:
        "Time multiagente com papéis claros e aprovação humana nos pontos críticos, conectado por um servidor MCP próprio que expõe status, tarefas e aprovações de forma segura para o assistente pessoal.",
      bullets: [
        "5 agentes com papéis definidos: CEO Estrategista, CMO Growth, CTO Produtor, CFO QA Compliance e SDR B2B",
        "Frente A — Canais Dark & Shorts: pesquisa de referências e produção programática de vídeo 9:16",
        "Frente B — Agência IA & Criativos B2B: prospecção local, demos e criativos sob demanda",
        "Servidor MCP Streamable HTTP próprio integrando o estúdio ao assistente pessoal, sem expor dados internos"
      ]
    },
    en: {
      name: "Estúdio IA — Multi-Agent Team Orchestrated via MCP",
      shortName: "Estúdio IA",
      categoryLabel: "Multi-Agent AI & MCP",
      visibility: "Private Operation",
      pitch:
        "Content and creative studio run by 5 specialized agents (CEO, CMO, CTO, CFO/QA, and SDR) orchestrated over Streamable HTTP MCP, across two tracks: Dark Channels & Shorts and an AI Creative Agency for B2B.",
      problem:
        "Shipping content and B2B creatives consistently requires research, production, quality review, and prospecting at once — the classic solo-operator bottleneck.",
      solution:
        "A multi-agent team with clear roles and human approval at critical checkpoints, wired through a custom MCP server that safely exposes status, tasks, and approvals to a personal assistant.",
      bullets: [
        "5 agents with defined roles: CEO Strategist, CMO Growth, CTO Producer, CFO QA Compliance, and SDR B2B",
        "Track A — Dark Channels & Shorts: reference mining and programmatic 9:16 video production",
        "Track B — AI Agency & B2B Creatives: local prospecting, demos, and on-demand creatives",
        "Custom Streamable HTTP MCP server connecting the studio to a personal assistant without exposing internals"
      ]
    },
    architectureNodes: [
      {
        id: "agents",
        label: "5 Agentes Especializados",
        layer: "Time Multiagente",
        tech: "CEO · CMO · CTO · CFO/QA · SDR",
        summaryPt: "Papéis separados de estratégia, growth, produção, qualidade e prospecção, cada um com escopo e entregáveis próprios.",
        summaryEn: "Separate strategy, growth, production, quality, and prospecting roles, each with its own scope and deliverables."
      },
      {
        id: "paperclip",
        label: "Paperclip",
        layer: "Gestão da Operação",
        tech: "Projetos · Tarefas · Aprovações",
        summaryPt: "Centraliza projetos das duas frentes, tarefas por agente e aprovações humanas antes de publicar ou abordar clientes.",
        summaryEn: "Centralizes both tracks' projects, per-agent tasks, and human approvals before publishing or outreach."
      },
      {
        id: "mcp-bridge",
        label: "Servidor MCP (Streamable HTTP)",
        layer: "Integração Segura",
        tech: "JSON-RPC · Bearer",
        summaryPt: "Expõe status e operações do estúdio para o assistente pessoal com autenticação, sem abrir dados internos ao público.",
        summaryEn: "Exposes studio status and operations to a personal assistant with authentication, without opening internals to the public."
      },
      {
        id: "obsidian",
        label: "Obsidian Vault",
        layer: "Memória & Diretrizes",
        tech: "Plano-Mestre · Log Semanal",
        summaryPt: "Base de conhecimento versionada com plano, ofertas, diretrizes e registro semanal que orienta todos os agentes.",
        summaryEn: "Versioned knowledge base with plan, offers, directives, and weekly log guiding every agent."
      }
    ]
  },
  {
    slug: "app-extracao",
    featured: false,
    category: "saas",
    stack: [
      "Next.js 14",
      "TypeScript",
      "Supabase RLS",
      "Mercado Pago",
      "Resend",
      "Python + FastAPI",
      "Selenium",
      "Docker"
    ],
    liveUrl: "https://extracao-leilao.vercel.app/",
    repoUrl: null,
    repoPrivate: true,
    pt: {
      name: "LeilõesCaixa (App Extração)",
      shortName: "LeilõesCaixa",
      categoryLabel: "MicroSaaS & API",
      visibility: "Produção / Privado",
      pitch:
        "MicroSaaS de busca automatizada de leilões com painel administrativo, gestão de API Keys, assinaturas PIX/cartão no Mercado Pago, e-mails no Resend e motor FastAPI + Selenium.",
      problem:
        "Consultar oportunidades em portais dinâmicos de leilão exige raspagem resiliente, controle de cotas por cliente e cobrança recorrente automatizada.",
      solution:
        "Portal Next.js 14 + Supabase RLS conectado a checkout Mercado Pago e webhooks que liberam cotas para o motor dedicado em Python/FastAPI + Selenium containerizado.",
      bullets: [
        "Frontend Next.js 14 + Tailwind CSS com autenticação e RLS no Supabase",
        "Checkout integrado ao Mercado Pago (PIX e cartão) + e-mails transacionais no Resend",
        "Motor de extração dedicado em Python, FastAPI, BeautifulSoup e Selenium",
        "Controle de quotas por API Key e deploy containerizado com Docker no Render"
      ]
    },
    en: {
      name: "LeilõesCaixa (Extraction SaaS)",
      shortName: "LeilõesCaixa",
      categoryLabel: "MicroSaaS & API",
      visibility: "Live / Private Code",
      pitch:
        "Automated auction search MicroSaaS featuring admin dashboard, API key quota management, Mercado Pago PIX/card billing, Resend emails, and a FastAPI + Selenium engine.",
      problem:
        "Mining dynamic auction portals reliably requires headless scraping, per-tenant rate quotas, and automated Brazilian PIX/card subscription provisioning.",
      solution:
        "Next.js 14 + Supabase RLS portal wired to Mercado Pago webhooks that provision API keys for a containerized Python/FastAPI + Selenium extraction service.",
      bullets: [
        "Next.js 14 + Tailwind frontend backed by Supabase Auth & Row-Level Security",
        "Mercado Pago PIX & card checkout plus automated Resend transactional emails",
        "Dedicated Python/FastAPI + BeautifulSoup + Selenium scraping engine",
        "Per-key quota enforcement and Dockerized deployment on Render"
      ]
    },
    architectureNodes: [
      {
        id: "nextjs-portal",
        label: "Portal Next.js 14",
        layer: "Frontend & Auth",
        tech: "TypeScript · Tailwind",
        summaryPt: "Painel de busca, histórico de extrações e gestão de chaves de API autenticadas.",
        summaryEn: "Search portal, extraction history, and authenticated API key management dashboard."
      },
      {
        id: "billing",
        label: "Mercado Pago + Resend",
        layer: "Monetização",
        tech: "PIX · Cartão · Webhooks",
        summaryPt: "Confirmação automática de pagamento liberando planos, cotas e notificações por e-mail.",
        summaryEn: "Automated payment webhooks unlocking plans, request quotas, and transactional emails."
      },
      {
        id: "supabase-rls",
        label: "Supabase RLS",
        layer: "Persistência",
        tech: "PostgreSQL · Políticas",
        summaryPt: "Controle de usuários, saldo de créditos e auditoria de consumo por chave.",
        summaryEn: "User accounts, credit balances, and per-key consumption audit logs."
      },
      {
        id: "scraper-api",
        label: "FastAPI + Selenium",
        layer: "Motor de Extração",
        tech: "Docker · BS4",
        summaryPt: "Executa raspagem estruturada em container Docker sob demanda validando cotas em tempo real.",
        summaryEn: "Runs containerized headless extraction on demand while enforcing real-time API key quotas."
      }
    ]
  },
  {
    slug: "mcp-n8n",
    featured: false,
    category: "ia",
    stack: [
      "Protocolo MCP",
      "n8n",
      "Evolution API",
      "Vaultwarden",
      "PostgreSQL",
      "Redis",
      "Docker",
      "Oracle Cloud ARM"
    ],
    liveUrl: null,
    repoUrl: null,
    repoPrivate: true,
    pt: {
      name: "Projeto-MCP-N8N — Hub de Agentes",
      shortName: "MCP-N8N",
      categoryLabel: "IA & Infra Self-Hosted",
      visibility: "Produção / Privado",
      pitch:
        "Ecossistema self-hosted para agentes de IA com hub de credenciais MCP, workflows n8n, Evolution API (WhatsApp), Vaultwarden, PostgreSQL e Redis em Oracle Cloud ARM A1.",
      problem:
        "Orquestrar múltiplos agentes e automações WhatsApp sem vazar credenciais nem depender de SaaS caros de automação.",
      solution:
        "Stack Docker Compose self-hosted sobre Oracle Cloud ARM A1 unindo cofre Vaultwarden, hub MCP, filas Redis e Evolution API.",
      bullets: [
        "Hub centralizado de credenciais e ferramentas expostas via protocolo MCP",
        "Fluxos visuais e webhooks orquestrados no n8n + Evolution API (WhatsApp)",
        "Cofre self-hosted com Vaultwarden + persistência PostgreSQL e Redis",
        "Rodando em containers Docker sobre instância Oracle Cloud ARM A1"
      ]
    },
    en: {
      name: "Projeto-MCP-N8N — Self-Hosted AI Hub",
      shortName: "MCP-N8N",
      categoryLabel: "AI & Self-Hosted Infra",
      visibility: "Live / Private Code",
      pitch:
        "Self-hosted AI automation stack combining an MCP credential hub, n8n workflows, Evolution API (WhatsApp), Vaultwarden, PostgreSQL, and Redis on Oracle Cloud ARM A1.",
      problem:
        "Running multi-agent WhatsApp automations safely without leaking API keys or paying per-task SaaS markups.",
      solution:
        "Docker Compose stack on Oracle Cloud ARM A1 pairing Vaultwarden secret storage, MCP tooling, Redis queues, and Evolution API.",
      bullets: [
        "Centralized credential hub exposing tools securely via Model Context Protocol",
        "n8n workflow orchestration integrated with Evolution API for WhatsApp",
        "Self-hosted Vaultwarden secrets vault backed by PostgreSQL & Redis",
        "Containerized deployment on Oracle Cloud ARM A1 Free Tier"
      ]
    },
    architectureNodes: [
      {
        id: "mcp-hub",
        label: "MCP Credential Hub",
        layer: "Orquestração IA",
        tech: "Protocolo MCP",
        summaryPt: "Centraliza ferramentas e autorizações para agentes acessarem serviços externos com segurança.",
        summaryEn: "Centralizes tools and scoped authorizations so AI agents call external services safely."
      },
      {
        id: "n8n-engine",
        label: "n8n + Evolution API",
        layer: "Automação WhatsApp",
        tech: "Webhooks · Filas",
        summaryPt: "Executa fluxos orientados a evento recebendo e respondendo mensagens no WhatsApp.",
        summaryEn: "Executes event-driven workflows handling incoming and outgoing WhatsApp triggers."
      },
      {
        id: "vault",
        label: "Vaultwarden",
        layer: "Segurança",
        tech: "Zero-Knowledge Vault",
        summaryPt: "Armazena tokens e segredos operacionais fora do código e fora de planilhas.",
        summaryEn: "Stores operational tokens and secrets outside source code and spreadsheets."
      },
      {
        id: "arm-infra",
        label: "Oracle ARM + PG/Redis",
        layer: "Infraestrutura",
        tech: "Docker Compose",
        summaryPt: "Banco relacional, cache e containers isolados em servidor ARM de custo zero.",
        summaryEn: "Relational storage, Redis cache, and isolated Docker services on ARM compute."
      }
    ]
  },
  {
    slug: "projeto-dark",
    featured: false,
    category: "ia",
    stack: [
      "Python",
      "Gemini Multimodal API",
      "Pydantic",
      "Edge-TTS",
      "FFmpeg",
      "HyperFrames",
      "YouTube Data API v3"
    ],
    liveUrl: null,
    repoUrl: null,
    repoPrivate: true,
    pt: {
      name: "Projeto Dark — Pipeline Multimodal IA",
      shortName: "Projeto Dark",
      categoryLabel: "IA Multimodal & Vídeo",
      visibility: "Local CLI / Privado",
      pitch:
        "Pipeline em Python que descobre vídeos virais, analisa cenas quadro a quadro com Gemini Interactions API, sintetiza voz em Edge-TTS, queima legendas FFmpeg e publica no YouTube Shorts.",
      problem:
        "Produzir narrações cronometradas sobre vídeos curtos sem colisão de áudio, dessincronia de legenda ou upload cego sem revisão.",
      solution:
        "Pipeline em 2 passadas com Structured Output (Pydantic), alinhamento exato por amostra WAV (80ms guard), filtro .ass relativo no FFmpeg e fila de revisão humana antes do upload OAuth2.",
      bullets: [
        "Visão multimodal em 2 passadas via Gemini Interactions API + Structured Output",
        "Alinhamento exato por amostra WAV (Edge-TTS + FFmpeg atempo sem sobreposição)",
        "Legendas dinâmicas .ass + renderização programática em código com HyperFrames",
        "Fila semi-automática de revisão e upload resumable via YouTube Data API v3"
      ]
    },
    en: {
      name: "Projeto Dark — Multimodal Video Pipeline",
      shortName: "Projeto Dark",
      categoryLabel: "Multimodal AI & Video",
      visibility: "Local CLI / Private",
      pitch:
        "Python CLI pipeline that discovers viral videos, analyzes scenes frame-by-frame via Gemini Interactions API, aligns Edge-TTS audio, burns FFmpeg captions, and uploads Shorts.",
      problem:
        "Generating frame-accurate comedic voiceovers without overlapping audio segments, subtitle drift, or unreviewed auto-publishing.",
      solution:
        "Two-pass Gemini Structured Output pipeline with sample-exact WAV timeline assembly, relative FFmpeg .ass burning, and human review queue before OAuth2 upload.",
      bullets: [
        "Two-pass multimodal scene analysis via Gemini Interactions API + Pydantic schemas",
        "Sample-exact WAV timeline builder (Edge-TTS + FFmpeg atempo with 80ms gap guard)",
        "Dynamic .ass captions and programmatic HTML-to-MP4 rendering with HyperFrames",
        "Semi-automatic review queue and resumable YouTube Data API v3 OAuth2 uploads"
      ]
    },
    architectureNodes: [
      {
        id: "discover",
        label: "Discover + yt-dlp",
        layer: "Mineração",
        tech: "YouTube API · ffprobe",
        summaryPt: "Filtra vídeos por views e duração evitando duplicatas via histórico local.",
        summaryEn: "Ranks candidate Shorts by views and duration while deduplicating against local history."
      },
      {
        id: "gemini-2pass",
        label: "Gemini 2-Pass Analyzer",
        layer: "Visão & Roteiro",
        tech: "Interactions API · Pydantic",
        summaryPt: "Turno 1 mapeia timestamps visuais; Turno 2 refina o humor em JSON estrito.",
        summaryEn: "Turn 1 maps visual timestamps; Turn 2 refines punchlines into strict Pydantic JSON."
      },
      {
        id: "wav-ffmpeg",
        label: "WAV Guard + FFmpeg",
        layer: "Áudio & Render 9:16",
        tech: "Edge-TTS · .ass",
        summaryPt: "Ajusta atempo automaticamente e monta faixa única 44.1kHz + legendas 1080×1920.",
        summaryEn: "Applies bounded atempo and builds collision-free 44.1kHz master audio + 1080×1920 render."
      },
      {
        id: "review-upload",
        label: "Review Queue + OAuth2",
        layer: "Publicação Segura",
        tech: "YouTube Data API v3",
        summaryPt: "Permite editar falas, re-renderizar na hora e publicar somente após aprovação.",
        summaryEn: "Enables instant script edits, re-renders, and human-approved resumable uploads."
      }
    ]
  },
  {
    slug: "transflow",
    featured: false,
    category: "backend",
    stack: ["Python", "FastAPI", "RabbitMQ", "FastStream", "MongoDB", "Redis", "Docker Compose"],
    liveUrl: null,
    repoUrl: "https://github.com/IzzeiWTB/Transflow",
    repoPrivate: false,
    pt: {
      name: "TransFlow — Backend Assíncrono",
      shortName: "TransFlow",
      categoryLabel: "Mensageria & Backend",
      visibility: "Repositório Público",
      pitch:
        "Arquitetura orientada a eventos para corridas em tempo real usando FastAPI, mensageria assíncrona com RabbitMQ + FastStream, cache em Redis e persistência em MongoDB.",
      problem:
        "Processar eventos de corrida e atualização de saldo sem travar requisições HTTP síncronas sob alta concorrência.",
      solution:
        "Desacoplamento produtor/consumidor via RabbitMQ + FastStream, leitura rápida em Redis e persistência flexível em MongoDB orquestrados em Docker Compose.",
      bullets: [
        "Processamento assíncrono desacoplado com brokers RabbitMQ e FastStream",
        "Cache de baixa latência em Redis combinado com armazenamento NoSQL no MongoDB",
        "Ambiente completo orquestrado via Docker Compose para reprodutibilidade"
      ]
    },
    en: {
      name: "TransFlow — Event-Driven Backend",
      shortName: "TransFlow",
      categoryLabel: "Messaging & Backend",
      visibility: "Public Repo",
      pitch:
        "Event-driven architecture for real-time ride processing using FastAPI, RabbitMQ + FastStream async workers, Redis caching, and MongoDB persistence.",
      problem:
        "Handling concurrent ride events and balance updates without blocking synchronous HTTP request handlers.",
      solution:
        "Producer/consumer decoupling over RabbitMQ + FastStream paired with Redis low-latency state and MongoDB storage in Docker Compose.",
      bullets: [
        "Decoupled asynchronous workers over RabbitMQ and FastStream",
        "Low-latency Redis caching combined with MongoDB document persistence",
        "Reproducible multi-container orchestration with Docker Compose"
      ]
    },
    architectureNodes: [
      {
        id: "fastapi-in",
        label: "FastAPI Producer",
        layer: "Entrada HTTP",
        tech: "Python Async",
        summaryPt: "Valida payloads e publica eventos de corrida imediatamente na fila sem bloquear.",
        summaryEn: "Validates incoming payloads and publishes ride events asynchronously."
      },
      {
        id: "rabbitmq",
        label: "RabbitMQ + FastStream",
        layer: "Broker de Mensagens",
        tech: "AMQP · Workers",
        summaryPt: "Garante entrega e processamento desacoplado de eventos em segundo plano.",
        summaryEn: "Guarantees delivery and decoupled background consumption across workers."
      },
      {
        id: "redis-cache",
        label: "Redis",
        layer: "Estado Rápido",
        tech: "In-Memory Cache",
        summaryPt: "Mantém saldos e leituras frequentes em memória para resposta imediata.",
        summaryEn: "Keeps hot balances and lookups in memory for sub-millisecond reads."
      },
      {
        id: "mongodb",
        label: "MongoDB",
        layer: "Persistência NoSQL",
        tech: "Documentos",
        summaryPt: "Registra histórico completo de corridas e eventos processados.",
        summaryEn: "Stores full ride history and processed event records."
      }
    ]
  },
  {
    slug: "chat-redis",
    featured: false,
    category: "backend",
    stack: ["Python", "FastAPI", "WebSockets", "Redis Pub/Sub", "MongoDB", "Docker Compose"],
    liveUrl: null,
    repoUrl: "https://github.com/IzzeiWTB/Integra-o-Redis-Chat-FastAPI-MongoDB-",
    repoPrivate: false,
    pt: {
      name: "Chat Real-Time WebSockets + Redis",
      shortName: "Chat Redis",
      categoryLabel: "Tempo Real & Concorrência",
      visibility: "Repositório Público",
      pitch:
        "Sistema de chat em tempo real com FastAPI WebSockets, broadcast distribuído via Redis Pub/Sub, cache de histórico em Redis LIST e persistência definitiva em MongoDB.",
      problem:
        "Escalar salas de chat WebSocket entre múltiplas instâncias sem perder mensagens nem sobrecarregar o banco a cada conexão.",
      solution:
        "Broadcast distribuído por canais Redis Pub/Sub, aquecimento instantâneo das últimas mensagens via Redis LIST e gravação durável no MongoDB.",
      bullets: [
        "Conexões full-duplex WebSockets em Python/FastAPI para baixa latência",
        "Pub/Sub no Redis para sincronização entre instâncias + LIST para histórico rápido",
        "Persistência em MongoDB com setup Docker Compose pronto para produção"
      ]
    },
    en: {
      name: "Real-Time Chat — WebSockets + Redis",
      shortName: "Chat Redis",
      categoryLabel: "Real-Time & Concurrency",
      visibility: "Public Repo",
      pitch:
        "Real-time chat engine built with FastAPI WebSockets, distributed Redis Pub/Sub broadcasting, Redis LIST recent history cache, and MongoDB persistence.",
      problem:
        "Scaling WebSocket rooms across multiple backend workers without losing messages or hammering the database on reconnects.",
      solution:
        "Distributed Redis Pub/Sub fan-out, instant recent-history hydration via Redis LIST, and durable MongoDB storage.",
      bullets: [
        "Full-duplex Python/FastAPI WebSockets for low-latency messaging",
        "Redis Pub/Sub cross-instance broadcasting + Redis LIST history cache",
        "MongoDB persistence packaged with Docker Compose"
      ]
    },
    architectureNodes: [
      {
        id: "ws-gateway",
        label: "FastAPI WebSockets",
        layer: "Conexão Full-Duplex",
        tech: "ASGI · AsyncIO",
        summaryPt: "Gerencia sessões simultâneas em tempo real com baixa latência.",
        summaryEn: "Manages concurrent full-duplex client sockets with low overhead."
      },
      {
        id: "pubsub",
        label: "Redis Pub/Sub",
        layer: "Broadcast Distribuído",
        tech: "Canais em Memória",
        summaryPt: "Propaga mensagens entre múltiplas instâncias conectadas na mesma sala.",
        summaryEn: "Fans out messages across multiple backend instances subscribed to the room."
      },
      {
        id: "redis-list",
        label: "Redis LIST Cache",
        layer: "Histórico Recente",
        tech: "LPUSH / LRANGE",
        summaryPt: "Entrega o contexto inicial imediato ao entrar na sala sem consultar o disco.",
        summaryEn: "Hydrates recent messages instantly on join without hitting disk storage."
      },
      {
        id: "mongo-store",
        label: "MongoDB",
        layer: "Histórico Durável",
        tech: "Coleções",
        summaryPt: "Persiste mensagens completas para auditoria e consultas históricas.",
        summaryEn: "Persists full chat transcripts durably for long-term queries."
      }
    ]
  },
  {
    slug: "sua-loja",
    featured: false,
    category: "saas",
    stack: ["Next.js", "TypeScript", "React", "Supabase", "Tailwind CSS"],
    liveUrl: null,
    repoUrl: "https://github.com/IzzeiWTB/Loja-de-Roupa",
    repoPrivate: false,
    pt: {
      name: "Sua Loja — E-Commerce Full-Stack",
      shortName: "Sua Loja",
      categoryLabel: "E-Commerce & Admin",
      visibility: "Repositório Público",
      pitch:
        "Vitrine digital e painel administrativo completo para loja de moda construído com Next.js, TypeScript e banco/autenticação no Supabase.",
      problem:
        "Unir vitrine rápida mobile-first com gestão autônoma de produtos e pedidos pelo lojista.",
      solution:
        "Aplicação Next.js + TypeScript integrada ao Supabase para autenticação administrativa e catálogo dinâmico.",
      bullets: [
        "Catálogo responsivo em Next.js + TypeScript com foco em conversão",
        "Painel administrativo integrado ao Supabase para gestão de catálogo e pedidos"
      ]
    },
    en: {
      name: "Sua Loja — Full-Stack E-Commerce",
      shortName: "Sua Loja",
      categoryLabel: "E-Commerce & Admin",
      visibility: "Public Repo",
      pitch:
        "Digital storefront and full admin dashboard for a fashion retail brand built with Next.js, TypeScript, and Supabase.",
      problem:
        "Combining a fast mobile-first storefront with self-service catalog and order management.",
      solution:
        "Responsive Next.js + TypeScript application connected to Supabase auth and product storage.",
      bullets: [
        "Responsive Next.js + TypeScript catalog engineered for conversion",
        "Integrated Supabase admin panel for inventory and order management"
      ]
    },
    architectureNodes: [
      {
        id: "storefront",
        label: "Vitrine Next.js",
        layer: "Frontend",
        tech: "React · Tailwind",
        summaryPt: "Navegação rápida por coleções e variações com layout responsivo.",
        summaryEn: "Fast responsive browsing across collections and product variants."
      },
      {
        id: "admin-ui",
        label: "Painel Admin",
        layer: "Gestão",
        tech: "TypeScript",
        summaryPt: "CRUD de produtos, estoque e acompanhamento de pedidos.",
        summaryEn: "Product CRUD, inventory updates, and order tracking."
      },
      {
        id: "supabase-auth",
        label: "Supabase Auth",
        layer: "Autenticação",
        tech: "Sessão Protegida",
        summaryPt: "Protege rotas administrativas garantindo acesso exclusivo do lojista.",
        summaryEn: "Secures admin routes for store owner access only."
      },
      {
        id: "supabase-db",
        label: "PostgreSQL Supabase",
        layer: "Dados",
        tech: "Catálogo & Pedidos",
        summaryPt: "Persistência relacional para produtos, categorias e registros de venda.",
        summaryEn: "Relational persistence for products, categories, and order records."
      }
    ]
  },
  {
    slug: "sites-comerciais",
    featured: false,
    category: "web",
    stack: ["Next.js", "HTML5", "CSS3", "JavaScript", "TypeScript", "Vercel"],
    liveUrl: null,
    repoUrl: "https://github.com/IzzeiWTB?tab=repositories",
    repoPrivate: false,
    pt: {
      name: "Sites Comerciais (JIWtech & Clientes)",
      shortName: "Web & Clientes",
      categoryLabel: "Interfaces Comerciais",
      visibility: "Repositórios Públicos",
      pitch:
        "Conjunto de interfaces e landing pages sob medida para clínicas odontológicas e estéticas, escritórios de advocacia, blindagem automotiva e barbearias.",
      problem:
        "Negócios locais perdem agendamentos por sites lentos, genéricos ou sem caminho claro para o WhatsApp.",
      solution:
        "Landing pages leves com identidade própria, SEO técnico e conversão direta em 1 clique.",
      bullets: [
        "Entregas reais publicadas: yokota-odontologia, Nesi-adv, Advocacia, clinica-estetica e ukajblindagem",
        "Foco em clareza visual, carregamento rápido e conversão direta para WhatsApp"
      ]
    },
    en: {
      name: "Commercial Websites (JIWtech & Clients)",
      shortName: "Client Web",
      categoryLabel: "Commercial Interfaces",
      visibility: "Public Repos",
      pitch:
        "Bespoke landing pages and commercial sites delivered for dental & aesthetics clinics, law firms, automotive armoring, and local businesses.",
      problem:
        "Local businesses lose bookings to slow, generic templates with unclear WhatsApp conversion paths.",
      solution:
        "Fast custom interfaces with technical SEO and direct 1-click lead capture.",
      bullets: [
        "Delivered builds: yokota-odontologia, Nesi-adv, Advocacia, clinica-estetica, and ukajblindagem",
        "Built for visual clarity, fast load times, and direct WhatsApp conversion"
      ]
    },
    architectureNodes: [
      {
        id: "brand-ui",
        label: "Identidade Sob Medida",
        layer: "Design & UI",
        tech: "Next.js · CSS",
        summaryPt: "Hierarquia visual adaptada ao segmento (saúde, jurídico, automotivo).",
        summaryEn: "Tailored visual hierarchy per vertical (healthcare, legal, automotive)."
      },
      {
        id: "seo",
        label: "SEO & Performance",
        layer: "Descoberta",
        tech: "Meta · Semântica",
        summaryPt: "Estrutura semântica leve otimizada para carregamento rápido no mobile.",
        summaryEn: "Lightweight semantic markup optimized for mobile speed."
      },
      {
        id: "cta-wpp",
        label: "Conversão WhatsApp",
        layer: "Captação",
        tech: "Deep Links",
        summaryPt: "Botões contextuais com mensagem pronta para acelerar o agendamento.",
        summaryEn: "Contextual deep links with pre-filled messages to speed up bookings."
      },
      {
        id: "vercel-cdn",
        label: "Edge CDN (Vercel)",
        layer: "Entrega Global",
        tech: "HTTPS · Cache",
        summaryPt: "Deploy contínuo com SSL automático e baixa latência.",
        summaryEn: "Continuous deployments with automatic SSL and edge caching."
      }
    ]
  }
];

export const TECH_CONSTELLATION: TechNode[] = [
  { name: "Supabase + PostgreSQL", category: "Multi-tenant & Dados", usage: "Isolamento por empresa, autenticação e RLS em produção na NORIA (noriasync.com.br), App Extração e Sua Loja.", projects: ["NORIA", "App Extração", "Sua Loja"] },
  { name: "Java 25 + Spring Boot", category: "Backend & Plataforma", usage: "Base do Clareza com API REST, Neon PostgreSQL, Flyway e empacotamento PWA + Capacitor Android.", projects: ["Clareza"] },
  { name: "Next.js 15 + Vercel", category: "Frontend & Serverless", usage: "App Router, ISR com cache de API, rotas /api/status e /api/chat, OpenGraph dinâmico e deploys contínuos.", projects: ["Portfólio V3", "App Extração", "Sua Loja"] },
  { name: "Python + FastAPI", category: "Backend & Automação", usage: "APIs assíncronas de alta performance, WebSockets, pipelines multimodais de IA e raspagem.", projects: ["App Extração", "TransFlow", "Chat Redis", "Projeto Dark"] },
  { name: "WhatsApp Oficial + IA", category: "Produto B2B em Produção", usage: "Central multi-número da NORIA com atendimento 24/7 (< 30s), transcrição de áudio e handoff humanizado.", projects: ["NORIA", "Projeto-MCP-N8N"] },
  { name: "Protocolo MCP", category: "IA & Agentes", usage: "Exposição padronizada de ferramentas para agentes de IA atuarem no WhatsApp e integrarem credenciais no n8n.", projects: ["Clareza", "Estúdio IA", "Projeto-MCP-N8N"] },
  { name: "TypeScript", category: "Linguagem & Segurança", usage: "Tipagem estrita entre camadas de interface, contratos de API e integração com bancos e gateways.", projects: ["NORIA", "Portfólio V3", "App Extração", "Sua Loja"] },
  { name: "Three.js WebGL", category: "Gráficos & UI", usage: "Campo topológico interativo e esfera de constelação tecnológica com fallback Canvas 2D.", projects: ["Portfólio V3"] },
  { name: "Neon PostgreSQL", category: "Banco Relacional", usage: "Persistência serverless escalável para transações e métricas financeiras no projeto Clareza.", projects: ["Clareza"] },
  { name: "Redis", category: "Mensageria & Cache", usage: "Pub/Sub distribuído para chats em tempo real, cache de histórico em LIST e suporte a filas no n8n.", projects: ["Chat Real-Time", "TransFlow", "Projeto-MCP-N8N"] },
  { name: "RabbitMQ + FastStream", category: "Eventos & Filas", usage: "Comunicação assíncrona entre produtores e consumidores no backend orientado a eventos TransFlow.", projects: ["TransFlow"] },
  { name: "MongoDB", category: "Banco NoSQL", usage: "Armazenamento flexível de histórico de mensagens e registros de corrida em serviços Python.", projects: ["TransFlow", "Chat Real-Time"] },
  { name: "Docker", category: "Containers & Infra", usage: "Empacotamento de APIs FastAPI, RabbitMQ, Redis, MongoDB e stacks self-hosted com Docker Compose.", projects: ["App Extração", "Projeto-MCP-N8N", "TransFlow", "Chat Redis"] },
  { name: "n8n", category: "Orquestração de Fluxos", usage: "Automação de processos conectando webhooks, agentes de IA, WhatsApp e bancos em nuvem.", projects: ["Projeto-MCP-N8N"] },
  { name: "Gemini Multimodal", category: "IA Generativa", usage: "Análise de vídeo quadro a quadro via Interactions API com saída estruturada JSON e IA analítica.", projects: ["Projeto Dark", "Clareza", "Concierge V3"] },
  { name: "Playwright E2E", category: "Qualidade & Testes", usage: "Testes automatizados ponta a ponta validando fluxos críticos em produção no Clareza.", projects: ["Clareza"] },
  { name: "Selenium + BS4", category: "Extração de Dados", usage: "Coleta automatizada e parser estruturado de portais dinâmicos para alimentar APIs de busca.", projects: ["App Extração"] },
  { name: "Capacitor Android", category: "Mobile Híbrido", usage: "Compilação de aplicação web PWA em APK Android nativo pronto para distribuição.", projects: ["Clareza"] },
  { name: "Oracle Cloud ARM", category: "Cloud & Self-Hosting", usage: "Hospedagem de infraestrutura completa de automação (MCP, n8n, Evolution API e Vaultwarden).", projects: ["Projeto-MCP-N8N"] },
  { name: "Mercado Pago + Resend", category: "Pagamentos & E-mail", usage: "Assinaturas PIX/cartão e disparo automatizado de API Keys e notificações transacionais.", projects: ["App Extração"] }
];

export const SERVICES: ServiceItem[] = [
  {
    icon: "saas",
    pt: { title: "SaaS & MicroSaaS do Zero", desc: "Da arquitetura multi-tenant e pagamentos PIX/cartão até painel administrativo e deploy contínuo." },
    en: { title: "SaaS & MicroSaaS End-to-End", desc: "From multi-tenant schemas and billing webhooks to admin dashboards and production CI/CD." }
  },
  {
    icon: "api",
    pt: { title: "Sistemas Web & APIs", desc: "APIs REST e assíncronas em Java Spring Boot, Python FastAPI ou Node.js com PostgreSQL, Redis, MongoDB e Docker." },
    en: { title: "Web Systems & APIs", desc: "REST and event-driven APIs in Java Spring Boot, Python FastAPI, or Node.js with PostgreSQL, Redis, MongoDB, and Docker." }
  },
  {
    icon: "ai",
    pt: { title: "Agentes de IA & Protocolo MCP", desc: "Agentes conectados a dados reais, qualificação automática de leads, transcrição de áudio e servidores MCP." },
    en: { title: "AI Agents & MCP Servers", desc: "Agents wired to live databases, automated lead qualification, voice transcription, and custom MCP tools." }
  },
  {
    icon: "wpp",
    pt: { title: "WhatsApp Oficial & CRM Kanban", desc: "Centrais de atendimento 24/7 com classificação automática de funil, follow-up e handoff para equipe humana." },
    en: { title: "Official WhatsApp & Kanban CRM", desc: "24/7 messaging hubs with automated funnel scoring, follow-ups, and 1-click human handoff." }
  },
  {
    icon: "web",
    pt: { title: "Landing Pages de Alta Conversão", desc: "Interfaces responsivas rápidas com foco em clareza comercial, SEO técnico e captação direta pelo WhatsApp." },
    en: { title: "High-Conversion Landing Pages", desc: "Fast responsive pages engineered for visual clarity, technical SEO, and direct lead capture." }
  },
  {
    icon: "mobile",
    pt: { title: "PWA & Mobile Android (APK)", desc: "Aplicações web progressivas empacotadas para Android via Capacitor com testes automatizados Playwright E2E." },
    en: { title: "PWA & Android Mobile (APK)", desc: "Progressive web apps packaged natively for Android via Capacitor with Playwright E2E coverage." }
  }
];

export const TIMELINE: TimelineItem[] = [
  {
    periodPt: "Fev 2018 – Nov 2022",
    periodEn: "Feb 2018 – Nov 2022",
    pt: { title: "Técnico em Administração", org: "E.E. Elisiário Matta", desc: "Base estruturada em processos organizacionais e lógica de negócios." },
    en: { title: "Business Administration Diploma", org: "E.E. Elisiário Matta", desc: "Structured foundation in organizational processes and business operations." }
  },
  {
    periodPt: "Mai 2023 – Fev 2025",
    periodEn: "May 2023 – Feb 2025",
    pt: { title: "Educador Sanitário", org: "FAS — Atendimento e Gestão", desc: "Liderança de rotinas, comunicação direta e documentação operacional." },
    en: { title: "Health & Operations Educator", org: "FAS", desc: "Field routine leadership, stakeholder communication, and operational documentation." }
  },
  {
    periodPt: "Ago 2023 – Ago 2027",
    periodEn: "Aug 2023 – Aug 2027",
    pt: { title: "Engenharia de Software", org: "UniVassouras", desc: "Arquitetura de software, bancos relacionais e engenharia de sistemas." },
    en: { title: "B.Sc. Software Engineering", org: "UniVassouras", desc: "Software architecture, relational databases, and distributed systems." }
  },
  {
    periodPt: "2025 – Atual",
    periodEn: "2025 – Present",
    highlight: true,
    pt: { title: "Co-Fundador @ NORIA & Full-Stack", org: "noriasync.com.br · Clareza · Estúdio IA", desc: "SaaS B2B de WhatsApp + IA em operação, Java 25 + MCP, time multiagente e backends assíncronos." },
    en: { title: "Co-Founder @ NORIA & Full-Stack", org: "noriasync.com.br · Clareza · Estúdio IA", desc: "Live B2B WhatsApp + AI SaaS, Java 25 + MCP, multi-agent team, and event-driven Python backends." }
  }
];

export const PRESET_MESSAGES: Record<
  PresetKey,
  { labelPt: string; labelEn: string; textPt: string; textEn: string }
> = {
  vaga: {
    labelPt: "Vaga Full-Stack / IA",
    labelEn: "Full-Stack / AI Role",
    textPt: "Olá Wesley! Vi seu portfólio na Vercel e seu trabalho na NORIA e gostaria de conversar sobre uma vaga na área de Full-Stack / IA.",
    textEn: "Hi Wesley! I saw your Vercel portfolio and work at NORIA and would love to discuss a Full-Stack / AI Engineer role."
  },
  saas: {
    labelPt: "Desenvolver um SaaS",
    labelEn: "Build a SaaS",
    textPt: "Olá Wesley! Tenho interesse em desenvolver um SaaS ou sistema sob medida e quero alinhar escopo e prazo.",
    textEn: "Hi Wesley! I'm interested in building a custom SaaS or web system and would like to align scope and timeline."
  },
  mcp: {
    labelPt: "Automação WhatsApp / MCP",
    labelEn: "WhatsApp / MCP Automation",
    textPt: "Olá Wesley! Preciso estruturar automações com WhatsApp, CRM Kanban, agentes de IA ou protocolo MCP para nossa operação.",
    textEn: "Hi Wesley! We need WhatsApp, Kanban CRM, AI agents, or MCP protocol automation for our operations."
  },
  ideia: {
    labelPt: "Trocar ideia técnica",
    labelEn: "Technical Chat",
    textPt: "Olá Wesley! Curti a arquitetura dos seus projetos (NORIA, Clareza e TransFlow) e quero trocar uma ideia técnica.",
    textEn: "Hi Wesley! Really liked the architecture behind NORIA, Clareza, and TransFlow — let's connect!"
  }
};
