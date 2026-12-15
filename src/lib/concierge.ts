import { PROFILE_META, PROJECTS } from "@/data/portfolio";

export interface ConciergeLink {
  label: string;
  href: string;
}

export interface ConciergeResult {
  reply: string;
  mode: "gemini" | "verified-kb";
  links: ConciergeLink[];
}

const DEFAULT_LINKS: ConciergeLink[] = [
  { label: "NORIA (SaaS)", href: PROFILE_META.noriaUrl },
  { label: "WhatsApp Direto", href: `https://wa.me/${PROFILE_META.whatsappNumber}` },
  { label: "Currículo PDF", href: "/curriculo.pdf" }
];

function normalizeText(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export function answerPortfolioQuestion(question: string): ConciergeResult {
  const q = normalizeText(question);

  if (/(noria|noriasync|socio|crm|sdr|kanban|whatsapp oficial)/.test(q)) {
    return {
      reply:
        "A NORIA (noriasync.com.br) é a plataforma SaaS B2B da qual o Wesley é co-fundador e desenvolvedor. Ela centraliza WhatsApp Oficial e Telegram com SDR de IA 24/7 (< 30s), transcrição automática de áudios, classificação Frio/Morno/Quente, Kanban em tempo real, handoff humano em 1 clique e 6 módulos integrados (SDR, Pipeline, Flow, Agenda, Finance e Intelligence) sobre Supabase/PostgreSQL multi-tenant com conformidade LGPD.",
      mode: "verified-kb",
      links: [
        { label: "Abrir noriasync.com.br", href: PROFILE_META.noriaUrl },
        { label: "Falar sobre projeto similar", href: `https://wa.me/${PROFILE_META.whatsappNumber}` }
      ]
    };
  }

  if (/(clareza|despesa|pluggy|muse|finance|capacitor|apk|open finance)/.test(q)) {
    return {
      reply:
        "O Clareza é a plataforma financeira self-hosted do Wesley: API em Java 25 + Spring Boot conectada ao Neon PostgreSQL (com migrações Flyway e 98 testes automatizados), PWA + APK Android empacotado via Capacitor, integração Open Finance via Meu Pluggy (separando fatura atual de limite utilizado), importação OFX/CSV e servidor MCP Streamable HTTP para interação via WhatsApp. Você pode testar a demo interativa sem login na Vercel ou estudar o código completo no GitHub.",
      mode: "verified-kb",
      links: [
        { label: "Abrir Demo Clareza", href: "https://controle-despesas-mensais-rho.vercel.app/" },
        { label: "Código no GitHub", href: "https://github.com/IzzeiWTB/Controle-Despesas-Mensais" }
      ]
    };
  }

  if (/(leil|extracao|mercado pago|pix|selenium|resend)/.test(q)) {
    return {
      reply:
        "O LeilõesCaixa (App Extração) é um MicroSaaS em produção que combina frontend Next.js 14 + Tailwind CSS + Supabase RLS, pagamentos PIX/cartão via Mercado Pago, e-mails transacionais pelo Resend e API dedicada em Python/FastAPI + Selenium/BeautifulSoup rodando em Docker no Render com controle de quotas por API Key.",
      mode: "verified-kb",
      links: [
        { label: "Abrir App Extração", href: "https://extracao-leilao.vercel.app/" },
        { label: "Falar com Wesley", href: `https://wa.me/${PROFILE_META.whatsappNumber}` }
      ]
    };
  }

  if (/(mcp|n8n|oracle|evolution|dark|video|ffmpeg|hyperframes|transflow|rabbitmq|redis|websocket)/.test(q)) {
    return {
      reply:
        "Em infraestrutura de IA, automação e mensageria assíncrona, o Wesley construiu o Projeto-MCP-N8N (MCP Hub, n8n, Evolution API, Vaultwarden, Postgres e Redis em Oracle Cloud ARM A1), o Projeto Dark (pipeline multimodal em Python + Gemini Interactions API + Edge-TTS + FFmpeg + HyperFrames), o TransFlow (FastAPI + RabbitMQ + FastStream + MongoDB + Redis) e o Chat Real-Time (FastAPI WebSockets + Redis Pub/Sub + LIST cache).",
      mode: "verified-kb",
      links: [
        { label: "TransFlow (GitHub)", href: "https://github.com/IzzeiWTB/Transflow" },
        { label: "Chat Redis (GitHub)", href: "https://github.com/IzzeiWTB/Integra-o-Redis-Chat-FastAPI-MongoDB-" }
      ]
    };
  }

  if (/(stack|tecnologia|linguag|java|python|next|typescript|banco|postgres|docker|playwright)/.test(q)) {
    return {
      reply:
        "O núcleo técnico do Wesley cobre toda a ponta de produto e engenharia: Frontend (Next.js 14/15, React, TypeScript, Tailwind CSS, Three.js WebGL, PWA e Capacitor Android), Backend (Java 25 + Spring Boot, Python + FastAPI/FastStream, Node.js, WebSockets), Dados & Filas (PostgreSQL/Neon, Supabase RLS, MongoDB, Redis Pub/Sub, RabbitMQ) e IA/DevOps (Protocolo MCP, Gemini Multimodal API, n8n, Evolution API, Docker, Oracle Cloud ARM, Vercel, Render e Playwright E2E).",
      mode: "verified-kb",
      links: [
        { label: "GitHub (IzzeiWTB)", href: PROFILE_META.githubUrl },
        { label: "Currículo PDF", href: "/curriculo.pdf" }
      ]
    };
  }

  if (/(formac|faculdade|univassouras|graduac|ingles|educa|experienc|fas)/.test(q)) {
    return {
      reply:
        "Wesley cursa Bacharelado em Engenharia de Software pela UniVassouras (Ago 2023 – Ago 2027), possui Técnico em Administração pela E.E. Elisiário Matta (2018–2022), atuou como Educador Sanitário na FAS (Mai 2023 – Fev 2025) e fala Português (nativo) e Inglês (avançado). Hoje atua como Co-Fundador & Desenvolvedor Full-Stack na NORIA e em projetos SaaS/IA.",
      mode: "verified-kb",
      links: [
        { label: "LinkedIn", href: PROFILE_META.linkedinUrl },
        { label: "Baixar Currículo PDF", href: "/curriculo.pdf" }
      ]
    };
  }

  if (/(vaga|contrat|freelance|orcamento|contato|whatsapp|email|disponivel|marica|remoto)/.test(q)) {
    return {
      reply:
        "Wesley está baseado em Maricá (RJ) com disponibilidade para atuação remota ou híbrida/RJ — tanto para oportunidades Full-Stack / Engenharia de IA quanto para projetos B2B sob medida (SaaS, APIs, WhatsApp + CRM e agentes MCP). O contato direto mais rápido é via WhatsApp (+55 21 96709-5989) ou wesleyteles.bastos@gmail.com.",
      mode: "verified-kb",
      links: [
        { label: "Chamar no WhatsApp", href: `https://wa.me/${PROFILE_META.whatsappNumber}` },
        { label: "LinkedIn", href: PROFILE_META.linkedinUrl },
        { label: "Currículo PDF", href: "/curriculo.pdf" }
      ]
    };
  }

  return {
    reply:
      "Sou o assistente técnico do portfólio do Wesley Teles Bastos — Co-Fundador & Desenvolvedor Full-Stack na NORIA (noriasync.com.br) e graduando em Engenharia de Software (UniVassouras, Ago 2023 – Ago 2027). Posso explicar detalhes da arquitetura da NORIA, do Clareza (Java 25 + MCP), LeilõesCaixa, TransFlow, stack completa ou formas de contato para vagas e projetos.",
    mode: "verified-kb",
    links: DEFAULT_LINKS
  };
}

function buildGeminiContext(): string {
  const catalog = PROJECTS.map(
    (p) =>
      `- ${p.name} (${p.categoryLabel}, ${p.visibility}): ${p.pitch} Stack: ${p.stack.join(", ")}.${p.liveUrl ? ` Deploy: ${p.liveUrl}` : ""}${p.repoUrl ? ` GitHub: ${p.repoUrl}` : ""}`
  ).join("\n");

  return `Você é o assistente técnico do portfólio de ${PROFILE_META.name}.
Responda sempre em português brasileiro, de forma direta, precisa e concisa (máximo 110 palavras), usando APENAS os fatos verificados abaixo. Nunca invente links, métricas, preços ou empresas não listados.

FATOS VERIFICADOS:
- Base: ${PROFILE_META.location} | WhatsApp: ${PROFILE_META.phoneDisplay} | E-mail: ${PROFILE_META.email}
- Formação: ${PROFILE_META.education.degree} na ${PROFILE_META.education.school} (${PROFILE_META.education.period}); Técnico em Administração (2018–2022); Inglês avançado; Educador Sanitário na FAS (Mai 2023 – Fev 2025).
- SaaS Co-Fundado: NORIA (${PROFILE_META.noriaUrl}) — Co-fundador & Desenvolvedor Full-Stack.
- GitHub: ${PROFILE_META.githubUrl} | LinkedIn: ${PROFILE_META.linkedinUrl}

PROJETOS:
${catalog}`;
}

export async function runConcierge(
  message: string,
  history: Array<{ role: "user" | "assistant"; content: string }> = []
): Promise<ConciergeResult> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  const fallback = answerPortfolioQuestion(message);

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
          systemInstruction: { parts: [{ text: buildGeminiContext() }] },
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
