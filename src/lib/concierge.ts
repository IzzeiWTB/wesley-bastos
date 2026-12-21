import { PROFILE_META, PROJECTS, type Lang, type Lens } from "@/data/portfolio";

export interface ConciergeLink {
  label: string;
  href: string;
}

export interface ConciergeResult {
  reply: string;
  mode: "gemini" | "verified-kb";
  links: ConciergeLink[];
}

function normalizeText(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export function answerPortfolioQuestion(
  question: string,
  lang: Lang = "pt",
  lens: Lens = "recruiter"
): ConciergeResult {
  const q = normalizeText(question);

  if (/(noria|noriasync|socio|co-founder|crm|sdr|kanban|whatsapp oficial)/.test(q)) {
    return {
      reply:
        lang === "en"
          ? "NORIA (noriasync.com.br) is the B2B SaaS platform Wesley co-founded and engineers. It unifies Official WhatsApp and Telegram with 24/7 AI SDR (< 30s), voice-note transcription, Cold/Warm/Hot scoring, real-time Kanban, and 1-click human handoff across 6 modules on multi-tenant Supabase/PostgreSQL (LGPD compliant)."
          : "A NORIA (noriasync.com.br) é a plataforma SaaS B2B da qual o Wesley é co-fundador e desenvolvedor. Ela centraliza WhatsApp Oficial e Telegram com SDR de IA 24/7 (< 30s), transcrição de áudios, scoring Frio/Morno/Quente, Kanban em tempo real e handoff humano em 1 clique sobre Supabase/PostgreSQL multi-tenant (LGPD).",
      mode: "verified-kb",
      links: [
        { label: lang === "en" ? "Open noriasync.com.br" : "Abrir noriasync.com.br", href: PROFILE_META.noriaUrl },
        { label: lang === "en" ? "NORIA Case Study" : "Estudo de Caso NORIA", href: "/projetos/noria" }
      ]
    };
  }

  if (/(estudio|multiagente|multi-agent|agentes|paperclip|canais dark|shorts|criativos)/.test(q)) {
    return {
      reply:
        lang === "en"
          ? "Estúdio IA is Wesley's multi-agent content and creative studio: 5 specialized agents (CEO Strategist, CMO Growth, CTO Producer, CFO QA Compliance, SDR B2B) orchestrated over a custom Streamable HTTP MCP server, across Dark Channels & Shorts and an AI Creative Agency for B2B, with human approval at critical checkpoints."
          : "O Estúdio IA é o estúdio de conteúdo e criativos multiagente do Wesley: 5 agentes especializados (CEO Estrategista, CMO Growth, CTO Produtor, CFO QA Compliance e SDR B2B) orquestrados por um servidor MCP Streamable HTTP próprio, nas frentes Canais Dark & Shorts e Agência IA & Criativos B2B, com aprovação humana nos pontos críticos.",
      mode: "verified-kb",
      links: [
        { label: lang === "en" ? "Estúdio IA Case Study" : "Estudo de Caso Estúdio IA", href: "/projetos/estudio-ia" }
      ]
    };
  }

  if (/(clareza|despesa|pluggy|muse|finance|capacitor|apk|open finance)/.test(q)) {
    return {
      reply:
        lang === "en"
          ? "Clareza is Wesley's self-hosted finance platform: Java 25 + Spring Boot API backed by Neon PostgreSQL & Flyway (98 passing backend tests), installable PWA + Android APK (Capacitor), Pluggy Open Finance separating open credit card bills from total credit limit, OFX/CSV import, and a WhatsApp MCP server (/api/mcp)."
          : "O Clareza é a plataforma financeira self-hosted do Wesley: API Java 25 + Spring Boot com Neon PostgreSQL e Flyway (98 testes aprovados), PWA + APK Android (Capacitor), Open Finance (Meu Pluggy) separando fatura aberta de limite utilizado, importação OFX/CSV e servidor MCP (/api/mcp) para WhatsApp.",
      mode: "verified-kb",
      links: [
        { label: lang === "en" ? "Open Live Demo" : "Abrir Demo Vercel", href: "https://controle-despesas-mensais-rho.vercel.app/" },
        { label: lang === "en" ? "Case Study" : "Ver Arquitetura", href: "/projetos/clareza" },
        { label: "GitHub", href: "https://github.com/IzzeiWTB/Controle-Despesas-Mensais" }
      ]
    };
  }

  if (/(leil|extracao|auction|mercado pago|pix|selenium|resend)/.test(q)) {
    return {
      reply:
        lang === "en"
          ? "LeilõesCaixa is a live MicroSaaS combining Next.js 14 + Tailwind CSS + Supabase RLS, Mercado Pago PIX/card subscriptions, Resend transactional emails, and a containerized Python/FastAPI + Selenium scraping engine with per-key rate quotas."
          : "O LeilõesCaixa (App Extração) é um MicroSaaS em produção com Next.js 14 + Supabase RLS, assinaturas PIX/cartão no Mercado Pago, e-mails no Resend e motor dedicado em Python/FastAPI + Selenium em Docker com controle de cotas por API Key.",
      mode: "verified-kb",
      links: [
        { label: lang === "en" ? "Open App" : "Abrir Plataforma", href: "https://extracao-leilao.vercel.app/" },
        { label: lang === "en" ? "Case Study" : "Ver Arquitetura", href: "/projetos/app-extracao" }
      ]
    };
  }

  if (/(mcp|n8n|oracle|evolution|dark|video|ffmpeg|hyperframes|transflow|rabbitmq|redis|websocket)/.test(q)) {
    return {
      reply:
        lang === "en"
          ? "Across AI infrastructure and async backends, Wesley built Projeto-MCP-N8N (MCP hub, n8n, Evolution API, Vaultwarden, Postgres & Redis on Oracle ARM), Projeto Dark (Python + Gemini Multimodal + Edge-TTS + FFmpeg), TransFlow (FastAPI + RabbitMQ + FastStream + MongoDB + Redis), and Real-Time Chat (WebSockets + Redis Pub/Sub)."
          : "Em infraestrutura de IA e backends assíncronos, Wesley construiu o Projeto-MCP-N8N (hub MCP, n8n, Evolution API, Vaultwarden, Postgres e Redis em Oracle ARM), Projeto Dark (Python + Gemini Multimodal + Edge-TTS + FFmpeg), TransFlow (FastAPI + RabbitMQ + FastStream + MongoDB + Redis) e Chat Real-Time (WebSockets + Redis Pub/Sub).",
      mode: "verified-kb",
      links: [
        { label: "TransFlow", href: "/projetos/transflow" },
        { label: "Chat Redis", href: "/projetos/chat-redis" },
        { label: "MCP-N8N", href: "/projetos/mcp-n8n" }
      ]
    };
  }

  if (/(stack|tecnologia|linguag|java|python|next|typescript|banco|postgres|docker|playwright)/.test(q)) {
    return {
      reply:
        lang === "en"
          ? "Core stack: Frontend (Next.js 15, React 19, TypeScript, Tailwind, Three.js WebGL, PWA & Capacitor Android), Backend (Java 25 + Spring Boot, Python + FastAPI/FastStream, Node.js, WebSockets), Data & Messaging (PostgreSQL/Neon, Supabase RLS, MongoDB, Redis Pub/Sub, RabbitMQ), and AI/DevOps (MCP, Gemini API, n8n, Docker, Playwright E2E, Vercel, Render, Oracle ARM)."
          : "Stack principal: Frontend (Next.js 15, React 19, TypeScript, Tailwind, Three.js WebGL, PWA e Capacitor Android), Backend (Java 25 + Spring Boot, Python + FastAPI/FastStream, Node.js, WebSockets), Dados & Filas (PostgreSQL/Neon, Supabase RLS, MongoDB, Redis Pub/Sub, RabbitMQ) e IA/DevOps (MCP, Gemini API, n8n, Docker, Playwright E2E, Vercel, Render, Oracle ARM).",
      mode: "verified-kb",
      links: [
        { label: "GitHub (IzzeiWTB)", href: PROFILE_META.githubUrl },
        { label: lang === "en" ? "Resume PDF" : "Currículo PDF", href: "/curriculo.pdf" }
      ]
    };
  }

  if (/(formac|faculdade|univassouras|graduac|ingles|educa|experienc|degree|university|fas)/.test(q)) {
    return {
      reply:
        lang === "en"
          ? "Wesley is pursuing a B.Sc. in Software Engineering at UniVassouras (Aug 2023 – Aug 2027), holds a Business Administration diploma (2018–2022), worked at FAS (May 2023 – Feb 2025), and speaks native Portuguese and advanced English — while co-founding NORIA."
          : "Wesley cursa Bacharelado em Engenharia de Software pela UniVassouras (Ago 2023 – Ago 2027), tem Técnico em Administração (2018–2022), atuou na FAS (Mai 2023 – Fev 2025) e tem Inglês avançado — atuando hoje como Co-Fundador & Desenvolvedor Full-Stack na NORIA.",
      mode: "verified-kb",
      links: [
        { label: "LinkedIn", href: PROFILE_META.linkedinUrl },
        { label: lang === "en" ? "Resume PDF" : "Currículo PDF", href: "/curriculo.pdf" }
      ]
    };
  }

  if (/(vaga|contrat|hire|freelance|orcamento|contato|whatsapp|email|disponivel|marica|remoto|remote)/.test(q)) {
    const isClient = lens === "client";
    return {
      reply:
        lang === "en"
          ? isClient
            ? "Wesley takes B2B SaaS, API, WhatsApp + Kanban CRM, and AI/MCP automation projects from Maricá (RJ) remotely. Reach out directly via WhatsApp (+55 21 96709-5989) or wesleyteles.bastos@gmail.com."
            : "Wesley is based in Maricá (RJ, Brazil) and available for remote or Rio de Janeiro Full-Stack / AI Engineering roles (CLT or PJ). Fastest contact: WhatsApp (+55 21 96709-5989) or wesleyteles.bastos@gmail.com."
          : isClient
            ? "Wesley atende projetos B2B sob medida (SaaS, APIs, WhatsApp + CRM Kanban e agentes MCP) remotamente a partir de Maricá (RJ). Contato rápido pelo WhatsApp (+55 21 96709-5989) ou wesleyteles.bastos@gmail.com."
            : "Wesley está baseado em Maricá (RJ) com disponibilidade para vagas Full-Stack / IA (remoto ou RJ). O contato mais rápido é via WhatsApp (+55 21 96709-5989) ou wesleyteles.bastos@gmail.com.",
      mode: "verified-kb",
      links: [
        { label: "WhatsApp", href: `https://wa.me/${PROFILE_META.whatsappNumber}` },
        { label: "LinkedIn", href: PROFILE_META.linkedinUrl },
        { label: lang === "en" ? "Resume PDF" : "Currículo PDF", href: "/curriculo.pdf" }
      ]
    };
  }

  return {
    reply:
      lang === "en"
        ? "I'm Wesley Teles Bastos's portfolio assistant — Co-Founder & Full-Stack Engineer at NORIA (noriasync.com.br) and Software Engineering student (UniVassouras, Aug 2023 – Aug 2027). Ask about NORIA, Clareza (Java 25 + MCP), LeilõesCaixa, TransFlow, stack, or hiring."
        : "Sou o assistente técnico do portfólio do Wesley Teles Bastos — Co-Fundador & Desenvolvedor Full-Stack na NORIA (noriasync.com.br) e graduando em Engenharia de Software (UniVassouras, Ago 2023 – Ago 2027). Pergunte sobre NORIA, Clareza, LeilõesCaixa, TransFlow, stack ou contato.",
    mode: "verified-kb",
    links: [
      { label: "NORIA (SaaS)", href: PROFILE_META.noriaUrl },
      { label: "WhatsApp", href: `https://wa.me/${PROFILE_META.whatsappNumber}` },
      { label: lang === "en" ? "Resume PDF" : "Currículo PDF", href: "/curriculo.pdf" }
    ]
  };
}

function buildGeminiContext(lang: Lang, lens: Lens): string {
  const catalog = PROJECTS.map((p) => {
    const copy = lang === "en" ? p.en : p.pt;
    return `- ${copy.name} (${copy.categoryLabel}): ${copy.pitch} Stack: ${p.stack.join(", ")}.${p.liveUrl ? ` Live: ${p.liveUrl}` : ""}${p.repoUrl ? ` GitHub: ${p.repoUrl}` : ""}`;
  }).join("\n");

  return `You are the technical portfolio assistant for ${PROFILE_META.name}.
Reply in ${lang === "en" ? "English" : "Brazilian Portuguese"}, concisely (max 105 words), tailored for a ${lens === "client" ? "B2B client evaluating custom software/AI" : "technical recruiter or engineering manager"}.
Use ONLY the verified facts below. Never invent metrics, pricing, or unverified links.

VERIFIED FACTS:
- Location: ${PROFILE_META.location} | WhatsApp: ${PROFILE_META.phoneDisplay} | Email: ${PROFILE_META.email}
- Education: ${PROFILE_META.education.degreePt} at ${PROFILE_META.education.school} (${PROFILE_META.education.periodPt}); Business Tech Diploma (2018–2022); Advanced English; FAS (May 2023 – Feb 2025).
- Co-founded SaaS: NORIA (${PROFILE_META.noriaUrl}) — Co-Founder & Full-Stack Developer.
- GitHub: ${PROFILE_META.githubUrl} | LinkedIn: ${PROFILE_META.linkedinUrl}

PROJECTS:
${catalog}`;
}

export async function runConcierge(
  message: string,
  history: Array<{ role: "user" | "assistant"; content: string }> = [],
  lang: Lang = "pt",
  lens: Lens = "recruiter"
): Promise<ConciergeResult> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  const fallback = answerPortfolioQuestion(message, lang, lens);

  if (!apiKey) {
    return fallback;
  }

  try {
    const contents = [
      ...history.slice(-4).map((item) => ({
        role: item.role === "assistant" ? "model" : "user",
        parts: [{ text: item.content.slice(0, 600) }]
      })),
      {
        role: "user",
        parts: [{ text: message }]
      }
    ];

    const res = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: buildGeminiContext(lang, lens) }] },
          contents,
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: 280
          }
        }),
        signal: AbortSignal.timeout(8000)
      }
    );

    if (!res.ok) {
      return fallback;
    }

    const data = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const text = data.candidates?.[0]?.content?.parts
      ?.map((p) => p.text || "")
      .join("")
      .trim();

    if (!text) {
      return fallback;
    }

    return {
      reply: text,
      mode: "gemini",
      links: fallback.links
    };
  } catch {
    return fallback;
  }
}
