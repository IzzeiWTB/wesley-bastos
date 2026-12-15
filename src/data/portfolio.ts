export type ProjectCategory = "ia" | "saas" | "backend" | "web";

export type ArtKind =
  | "noria"
  | "clareza"
  | "extracao"
  | "mcp"
  | "dark"
  | "transflow"
  | "chat"
  | "loja"
  | "clientes";

export interface ProjectItem {
  id: string;
  buildKey: string;
  featured: boolean;
  name: string;
  shortName: string;
  category: ProjectCategory;
  categoryLabel: string;
  visibility: string;
  pitch: string;
  bullets: string[];
  stack: string[];
  liveUrl: string | null;
  repoUrl: string | null;
  repoPrivate: boolean;
  artKind: ArtKind;
}

export interface TechNode {
  name: string;
  category: string;
  usage: string;
  projects: string[];
}

export interface ServiceItem {
  title: string;
  desc: string;
  icon: "saas" | "api" | "ai" | "wpp" | "web" | "mobile";
}

export interface ProcessStep {
  num: string;
  title: string;
  desc: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface TimelineItem {
  period: string;
  title: string;
  org: string;
  desc: string;
  highlight?: boolean;
}

export type PresetKey = "vaga" | "saas" | "mcp" | "ideia";

export const PROFILE_META = {
  name: "Wesley Teles Bastos",
  shortName: "Wesley Bastos",
  location: "Maricá, Rio de Janeiro, Brasil",
  phoneDisplay: "+55 (21) 96709-5989",
  whatsappNumber: "5521967095989",
  email: "wesleyteles.bastos@gmail.com",
  noriaUrl: "https://www.noriasync.com.br",
  githubUrl: "https://github.com/IzzeiWTB",
  githubUser: "IzzeiWTB",
  linkedinUrl: "https://www.linkedin.com/in/wesley-bastos-a48300214/",
  education: {
    degree: "Bacharelado em Engenharia de Software",
    school: "UniVassouras",
    period: "Ago 2023 – Ago 2027"
  }
} as const;

export const MARQUEE_ITEMS: string[] = [
  "NORIA SaaS B2B",
  "Next.js 15 App Router",
  "Java 25",
  "Spring Boot",
  "Python",
  "FastAPI",
  "TypeScript",
  "React 19",
  "Supabase + RLS",
  "PostgreSQL",
  "Redis Pub/Sub",
  "RabbitMQ",
  "Docker",
  "Protocolo MCP",
  "n8n",
  "Playwright E2E",
  "Three.js WebGL"
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "noria",
    buildKey: "noria",
    featured: true,
    name: "NORIA — Central de WhatsApp Oficial, CRM Kanban & IA",
    shortName: "01 NORIA (Sócio)",
    category: "ia",
    categoryLabel: "Sócio & SaaS B2B em Produção",
    visibility: "Sócio / Produção Ativa",
    pitch:
      "Plataforma B2B multi-tenant da qual sou sócio e desenvolvedor: centraliza múltiplos números de WhatsApp Oficial e Telegram com IA que qualifica leads 24/7, transcreve áudios, classifica temperatura e organiza o funil em Kanban em tempo real.",
    bullets: [
      "Ecossistema de 6 módulos integrados: NORIA SDR, Pipeline, Flow (Kanban), Agenda, Finance e Intelligence",
      "Qualificação automatizada por IA (< 30s), transcrição automática de áudio, classificação Frio/Morno/Quente e handoff humanizado em 1 clique",
      "Arquitetura multiempresa com isolamento de dados no Supabase/PostgreSQL, criptografia ponta a ponta e conformidade LGPD",
      "Atende operações de alto volume, incluindo concessionárias (test-drive, veículo, entrada e financiamento) e redes multifiliais"
    ],
    stack: [
      "Supabase",
      "PostgreSQL",
      "React / TypeScript",
      "WhatsApp Oficial",
      "Telegram",
      "Agentes de IA",
      "CRM Kanban",
      "Multi-tenant"
    ],
    liveUrl: "https://www.noriasync.com.br",
    repoUrl: null,
    repoPrivate: true,
    artKind: "noria"
  },
  {
    id: "clareza",
    buildKey: "clareza",
    featured: false,
    name: "Clareza — Plataforma Financeira",
    shortName: "02 Clareza",
    category: "saas",
    categoryLabel: "SaaS & Full-Stack",
    visibility: "Público + Demo Ao Vivo",
    pitch:
      "Plataforma completa de controle financeiro self-hosted com backend Java 25 Spring Boot, Neon PostgreSQL, PWA, APK Android via Capacitor, testes Playwright E2E e servidor MCP para WhatsApp.",
    bullets: [
      "Backend em Java 25 + Spring Boot conectado ao Neon PostgreSQL e migrações Flyway",
      "Empacotamento multiplataforma: Web PWA + APK Android via Capacitor",
      "Integração Open Finance (Pluggy) separando fatura atual vs. limite utilizado e servidor MCP Streamable HTTP para WhatsApp",
      "Suíte automatizada de testes ponta a ponta com Playwright E2E e 98 testes de backend"
    ],
    stack: [
      "Java 25",
      "Spring Boot",
      "Neon PostgreSQL",
      "PWA",
      "Capacitor Android",
      "Playwright E2E",
      "MCP WhatsApp"
    ],
    liveUrl: "https://controle-despesas-mensais-rho.vercel.app/",
    repoUrl: "https://github.com/IzzeiWTB/Controle-Despesas-Mensais",
    repoPrivate: false,
    artKind: "clareza"
  },
  {
    id: "app-extracao",
    buildKey: "extracao",
    featured: false,
    name: "LeilõesCaixa (App Extração)",
    shortName: "03 App Extração",
    category: "saas",
    categoryLabel: "MicroSaaS & API",
    visibility: "Produção / Código Privado",
    pitch:
      "MicroSaaS de busca automatizada de leilões com painel administrativo, gestão de API Keys, planos via Mercado Pago (PIX/cartão), e-mails transacionais no Resend e API FastAPI + Selenium.",
    bullets: [
      "Frontend Next.js 14 + Tailwind CSS com autenticação e RLS no Supabase",
      "Checkout integrado ao Mercado Pago (PIX e cartão) e disparo via Resend",
      "Motor de extração dedicado em Python, FastAPI, Requests, BeautifulSoup e Selenium",
      "Controle de quotas por API Key e deploy containerizado com Docker no Render"
    ],
    stack: [
      "Next.js 14",
      "TypeScript",
      "Supabase RLS",
      "Mercado Pago",
      "FastAPI",
      "Selenium",
      "Docker",
      "Vercel + Render"
    ],
    liveUrl: "https://extracao-leilao.vercel.app/",
    repoUrl: null,
    repoPrivate: true,
    artKind: "extracao"
  },
  {
    id: "mcp-n8n",
    buildKey: "mcp",
    featured: false,
    name: "Projeto-MCP-N8N",
    shortName: "04 MCP-N8N",
    category: "ia",
    categoryLabel: "IA & Infraestrutura MCP",
    visibility: "Produção / Código Privado",
    pitch:
      "Ecossistema self-hosted para agentes de IA com hub de credenciais MCP, automações n8n, Evolution API (WhatsApp), Vaultwarden, PostgreSQL e Redis rodando em Oracle Cloud ARM A1.",
    bullets: [
      "Orquestração de workflows e ferramentas via protocolo MCP e n8n",
      "Automação conversacional no WhatsApp com Evolution API",
      "Cofre de segredos self-hosted com Vaultwarden + persistência PostgreSQL e Redis",
      "Provisionado em containers Docker sobre Oracle Cloud Free Tier ARM A1"
    ],
    stack: [
      "MCP Protocol",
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
    artKind: "mcp"
  },
  {
    id: "projeto-dark",
    buildKey: "dark",
    featured: false,
    name: "Projeto Dark — Pipeline Multimodal IA",
    shortName: "05 Projeto Dark",
    category: "ia",
    categoryLabel: "IA Multimodal & Vídeo",
    visibility: "Local CLI / Código Privado",
    pitch:
      "Pipeline em Python que descobre vídeos virais, analisa cenas frame a frame com Gemini Multimodal Interactions API, sintetiza voz sincronizada em Edge-TTS, queima legendas FFmpeg e publica no YouTube Shorts.",
    bullets: [
      "Análise multimodal de vídeo em duas passadas via Gemini Interactions API + Structured Output",
      "Alinhamento exato de áudio por amostra WAV (Edge-TTS + FFmpeg atempo sem colisão de voz)",
      "Geração de legendas dinâmicas .ass e renderização programática em código com HyperFrames",
      "Fila semi-automática de revisão e upload resumable via YouTube Data API v3 OAuth2"
    ],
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
    artKind: "dark"
  },
  {
    id: "transflow",
    buildKey: "transflow",
    featured: false,
    name: "TransFlow — Backend Assíncrono",
    shortName: "06 TransFlow",
    category: "backend",
    categoryLabel: "Mensageria & Backend",
    visibility: "Repositório Público",
    pitch:
      "Arquitetura orientada a eventos para corridas em tempo real usando FastAPI, mensageria assíncrona com RabbitMQ + FastStream, cache em Redis e persistência em MongoDB.",
    bullets: [
      "Processamento assíncrono desacoplado com brokers RabbitMQ e FastStream",
      "Cache de baixa latência em Redis combinado com armazenamento NoSQL no MongoDB",
      "Ambiente completo orquestrado via Docker Compose para reprodutibilidade"
    ],
    stack: ["Python", "FastAPI", "RabbitMQ", "FastStream", "MongoDB", "Redis", "Docker Compose"],
    liveUrl: null,
    repoUrl: "https://github.com/IzzeiWTB/Transflow",
    repoPrivate: false,
    artKind: "transflow"
  },
  {
    id: "chat-redis",
    buildKey: "chat",
    featured: false,
    name: "Chat Real-Time WebSockets + Redis",
    shortName: "07 Chat Redis",
    category: "backend",
    categoryLabel: "Tempo Real & Concorrência",
    visibility: "Repositório Público",
    pitch:
      "Sistema de chat em tempo real com FastAPI WebSockets, broadcast distribuído via Redis Pub/Sub, cache de histórico em Redis LIST e persistência definitiva em MongoDB.",
    bullets: [
      "Conexões full-duplex WebSockets em Python/FastAPI para baixa latência",
      "Pub/Sub no Redis para sincronização entre instâncias + LIST para histórico rápido",
      "Persistência em MongoDB com setup Docker Compose pronto para produção"
    ],
    stack: ["Python", "FastAPI", "WebSockets", "Redis Pub/Sub", "MongoDB", "Docker Compose"],
    liveUrl: null,
    repoUrl: "https://github.com/IzzeiWTB/Integra-o-Redis-Chat-FastAPI-MongoDB-",
    repoPrivate: false,
    artKind: "chat"
  },
  {
    id: "sua-loja",
    buildKey: "loja",
    featured: false,
    name: "Sua Loja — E-Commerce Full-Stack",
    shortName: "08 Sua Loja",
    category: "saas",
    categoryLabel: "E-Commerce & Admin",
    visibility: "Repositório Público",
    pitch:
      "Vitrine digital e painel administrativo completo para loja de moda construído com Next.js, TypeScript e banco/autenticação no Supabase.",
    bullets: [
      "Catálogo responsivo em Next.js + TypeScript com foco em conversão",
      "Painel administrativo integrado ao Supabase para gestão de catálogo e pedidos"
    ],
    stack: ["Next.js", "TypeScript", "React", "Supabase", "Tailwind CSS"],
    liveUrl: null,
    repoUrl: "https://github.com/IzzeiWTB/Loja-de-Roupa",
    repoPrivate: false,
    artKind: "loja"
  },
  {
    id: "sites-comerciais",
    buildKey: "clientes",
    featured: false,
    name: "Sites Comerciais (JIWtech & Clientes)",
    shortName: "09 Web & Clientes",
    category: "web",
    categoryLabel: "Interfaces Comerciais",
    visibility: "Repositórios Públicos",
    pitch:
      "Conjunto de interfaces e landing pages sob medida para clínicas odontológicas e estéticas, escritórios de advocacia, blindagem automotiva e barbearias.",
    bullets: [
      "Entregas reais publicadas: yokota-odontologia, Nesi-adv, Advocacia, clinica-estetica e ukajblindagem",
      "Foco em clareza visual, carregamento rápido e conversão direta para WhatsApp"
    ],
    stack: ["Next.js", "HTML5", "CSS3", "JavaScript", "TypeScript", "Vercel"],
    liveUrl: null,
    repoUrl: "https://github.com/IzzeiWTB?tab=repositories",
    repoPrivate: false,
    artKind: "clientes"
  }
];

export const TECH_CONSTELLATION: TechNode[] = [
  {
    name: "Supabase + PostgreSQL",
    category: "Multi-tenant & Dados",
    usage: "Isolamento por empresa, autenticação e RLS em produção na NORIA (noriasync.com.br), no App Extração e na Sua Loja.",
    projects: ["NORIA", "App Extração", "Sua Loja"]
  },
  {
    name: "Java 25 + Spring Boot",
    category: "Backend & Plataforma",
    usage: "Base do Clareza em produção com API REST, Neon PostgreSQL e empacotamento multiplataforma PWA + Capacitor Android.",
    projects: ["Clareza"]
  },
  {
    name: "Next.js 15 + Vercel",
    category: "Frontend & Edge/Serverless",
    usage: "App Router, ISR com cache de API, rotas serverless, OpenGraph dinâmico e deploys contínuos na Vercel.",
    projects: ["Portfólio Vercel", "App Extração", "Sua Loja", "Nesi-adv"]
  },
  {
    name: "Python + FastAPI",
    category: "Backend & Automação",
    usage: "APIs assíncronas de alta performance, WebSockets, pipelines multimodais de IA e motores de raspagem.",
    projects: ["App Extração API", "TransFlow", "Chat Redis", "Projeto Dark"]
  },
  {
    name: "WhatsApp Oficial + IA",
    category: "Produto B2B em Produção",
    usage: "Central multi-número da NORIA com atendimento 24/7 (< 30s), transcrição de áudio e handoff humanizado para equipe.",
    projects: ["NORIA", "Projeto-MCP-N8N"]
  },
  {
    name: "Protocolo MCP",
    category: "IA & Agentes",
    usage: "Exposição padronizada de ferramentas para agentes de IA atuarem no WhatsApp e integrarem credenciais no n8n.",
    projects: ["Clareza", "Projeto-MCP-N8N"]
  },
  {
    name: "TypeScript",
    category: "Linguagem & Segurança",
    usage: "Tipagem estrita entre camadas de interface, contratos de API e integração com bancos e gateways.",
    projects: ["NORIA", "Portfólio Vercel", "App Extração", "Sua Loja"]
  },
  {
    name: "Three.js WebGL",
    category: "Gráficos & UI",
    usage: "Renderização 3D em tempo real no navegador: núcleo neural interativo e esfera de constelação tecnológica.",
    projects: ["Portfólio Vercel"]
  },
  {
    name: "Neon PostgreSQL",
    category: "Banco Relacional",
    usage: "Persistência serverless escalável para transações e métricas financeiras no projeto Clareza.",
    projects: ["Clareza"]
  },
  {
    name: "Redis",
    category: "Mensageria & Cache",
    usage: "Pub/Sub distribuído para chats em tempo real, cache de histórico em LIST e suporte a filas no n8n.",
    projects: ["Chat Real-Time", "TransFlow", "Projeto-MCP-N8N"]
  },
  {
    name: "RabbitMQ + FastStream",
    category: "Eventos & Filas",
    usage: "Comunicação assíncrona entre produtores e consumidores no backend orientado a eventos TransFlow.",
    projects: ["TransFlow"]
  },
  {
    name: "MongoDB",
    category: "Banco NoSQL",
    usage: "Armazenamento flexível de histórico de mensagens e registros de corrida em serviços Python.",
    projects: ["TransFlow", "Chat Real-Time"]
  },
  {
    name: "Docker",
    category: "Containers & Infra",
    usage: "Empacotamento de APIs FastAPI, RabbitMQ, Redis, MongoDB e stacks self-hosted com Docker Compose.",
    projects: ["App Extração API", "Projeto-MCP-N8N", "TransFlow", "Chat Real-Time"]
  },
  {
    name: "n8n",
    category: "Orquestração de Fluxos",
    usage: "Automação de processos conectando webhooks, agentes de IA, WhatsApp e bancos em nuvem.",
    projects: ["Projeto-MCP-N8N"]
  },
  {
    name: "Gemini Multimodal",
    category: "IA Generativa",
    usage: "Análise de vídeo quadro a quadro via Interactions API com saída estruturada JSON (Pydantic) e IA analítica.",
    projects: ["Projeto Dark", "Clareza", "Concierge Portfólio"]
  },
  {
    name: "Playwright E2E",
    category: "Qualidade & Testes",
    usage: "Testes automatizados ponta a ponta validando fluxos críticos em produção no Clareza.",
    projects: ["Clareza"]
  },
  {
    name: "Selenium + BS4",
    category: "Extração de Dados",
    usage: "Coleta automatizada e parser estruturado de portais dinâmicos para alimentar APIs de busca.",
    projects: ["App Extração API"]
  },
  {
    name: "Capacitor Android",
    category: "Mobile Híbrido",
    usage: "Compilação de aplicação web PWA em APK Android nativo pronto para distribuição.",
    projects: ["Clareza"]
  },
  {
    name: "Oracle Cloud ARM",
    category: "Cloud & Self-Hosting",
    usage: "Hospedagem de infraestrutura completa de automação (MCP, n8n, Evolution API e Vaultwarden).",
    projects: ["Projeto-MCP-N8N"]
  },
  {
    name: "Mercado Pago + Resend",
    category: "Pagamentos & E-mail",
    usage: "Assinaturas PIX/cartão e disparo automatizado de API Keys e notificações transacionais.",
    projects: ["App Extração"]
  }
];

export const SERVICES: ServiceItem[] = [
  {
    title: "SaaS & MicroSaaS do Zero",
    desc: "Da autenticação multiempresa e pagamentos PIX/cartão até painel administrativo e deploy contínuo em produção.",
    icon: "saas"
  },
  {
    title: "Sistemas Web & APIs",
    desc: "APIs REST e assíncronas em Java Spring Boot, Python FastAPI ou Node.js com PostgreSQL, Redis, MongoDB e Docker.",
    icon: "api"
  },
  {
    title: "Agentes de IA & Protocolo MCP",
    desc: "Agentes conectados a dados reais, qualificação automática de leads, transcrição de áudio e servidores MCP.",
    icon: "ai"
  },
  {
    title: "WhatsApp Oficial & CRM Kanban",
    desc: "Centrais de atendimento 24/7 com classificação automática de funil, follow-up e handoff para equipe humana.",
    icon: "wpp"
  },
  {
    title: "Landing Pages de Alta Conversão",
    desc: "Interfaces responsivas rápidas com foco em clareza comercial, SEO técnico e captação direta pelo WhatsApp.",
    icon: "web"
  },
  {
    title: "PWA & Mobile Android (APK)",
    desc: "Aplicações web progressivas empacotadas para Android via Capacitor com testes automatizados Playwright E2E.",
    icon: "mobile"
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  { num: "01", title: "Diagnóstico", desc: "Alinhamento do problema real, meta de negócio, integrações críticas e escopo enxuto." },
  { num: "02", title: "Arquitetura", desc: "Definição do banco, API, fluxos de IA/automação e infraestrutura antes da primeira linha de UI." },
  { num: "03", title: "Interface & Fluxo", desc: "Prototipagem clara orientada à ação do usuário, sem excesso visual ou atrito." },
  { num: "04", title: "Engenharia & Testes", desc: "Desenvolvimento full-stack com tipagem forte, Docker e validação automatizada." },
  { num: "05", title: "Deploy & Operação", desc: "Publicação em nuvem (Vercel, Render, Oracle ARM), monitoramento e evolução contínua." }
];

export const TIMELINE: TimelineItem[] = [
  {
    period: "Fev 2018 – Nov 2022",
    title: "Técnico em Administração",
    org: "Escola Estadual Elisiário Matta",
    desc: "Base estruturada em processos organizacionais e lógica de negócios."
  },
  {
    period: "Mai 2023 – Fev 2025",
    title: "Educador Sanitário",
    org: "FAS — Atendimento e Gestão",
    desc: "Liderança de rotinas, comunicação clara e documentação operacional."
  },
  {
    period: "Ago 2023 – Ago 2027",
    title: "Engenharia de Software",
    org: "UniVassouras",
    desc: "Arquitetura de software, bancos relacionais e engenharia de sistemas."
  },
  {
    period: "2025",
    title: "MicroSaaS & Mensageria",
    org: "LeilõesCaixa & TransFlow",
    desc: "SaaS com PIX/cartão Mercado Pago, FastAPI, RabbitMQ, Redis e Docker."
  },
  {
    period: "2025 – Atual",
    title: "Co-Fundador @ NORIA & Clareza",
    org: "noriasync.com.br e Java 25 + MCP",
    desc: "SaaS B2B de WhatsApp + IA em operação, Clareza PWA/APK e pipelines multimodais.",
    highlight: true
  }
];

export const FAQS: FaqItem[] = [
  {
    q: "Você está disponível para vagas CLT/PJ ou projetos sob demanda?",
    a: "Sim. Atuo como sócio e desenvolvedor na NORIA e estou aberto a oportunidades como Desenvolvedor Full-Stack / IA (remoto ou RJ) e a projetos B2B sob medida."
  },
  {
    q: "Quais tecnologias formam seu núcleo principal hoje?",
    a: "Java 25 (Spring Boot), Python (FastAPI), TypeScript, React e Next.js no código; PostgreSQL (Neon/Supabase), Redis, MongoDB e RabbitMQ em dados; Docker, Playwright, n8n e Protocolo MCP em infra e IA."
  },
  {
    q: "O que você construiu na prática na NORIA (noriasync.com.br)?",
    a: "Como sócio e desenvolvedor, atuo na plataforma B2B multi-tenant que centraliza WhatsApp Oficial e Telegram, qualifica leads 24/7 com IA, transcreve áudios, organiza oportunidades em Kanban e entrega o lead pronto para a equipe fechar."
  },
  {
    q: "Por que alguns projetos aparecem como código privado?",
    a: "Sistemas em operação comercial com clientes reais (como NORIA, LeilõesCaixa e Projeto-MCP-N8N) ficam em repositórios privados por segurança e propriedade intelectual, enquanto projetos abertos como Clareza, TransFlow e Chat Redis têm código público no GitHub."
  },
  {
    q: "Você também desenvolve soluções com WhatsApp, n8n e MCP para empresas?",
    a: "Sim. Estruturo desde centrais multi-atendimento com handoff humano até fluxos conectados a CRM, pagamento PIX/cartão, bancos de dados e agentes de IA via protocolo MCP."
  },
  {
    q: "Como funciona um primeiro contato para vaga ou projeto?",
    a: "Basta escolher um assunto no Cartão Postal abaixo, perguntar ao Assistente IA no canto da tela ou enviar direto pelo WhatsApp/e-mail."
  }
];

export const PRESET_MESSAGES: Record<PresetKey, { label: string; text: string }> = {
  vaga: {
    label: "Tenho uma vaga Full-Stack / IA",
    text: "Olá Wesley! Vi seu portfólio e seu trabalho na NORIA e gostaria de conversar sobre uma vaga na área de Full-Stack / IA."
  },
  saas: {
    label: "Quero desenvolver um SaaS",
    text: "Olá Wesley! Tenho interesse em desenvolver um SaaS ou sistema sob medida e quero alinhar escopo e prazo."
  },
  mcp: {
    label: "Automação WhatsApp / MCP",
    text: "Olá Wesley! Preciso estruturar automações com WhatsApp, CRM Kanban, agentes de IA ou MCP para nossa operação."
  },
  ideia: {
    label: "Trocar uma ideia técnica",
    text: "Olá Wesley! Curti a arquitetura dos seus projetos (NORIA, Clareza e TransFlow) e quero trocar uma ideia técnica."
  }
};
