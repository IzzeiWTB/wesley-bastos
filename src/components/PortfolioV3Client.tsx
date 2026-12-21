"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  ArrowUpRight,
  Bot,
  Command,
  FileText,
  Globe,
  Layers,
  Mail,
  MessageSquare,
  Moon,
  Search,
  Send,
  Smartphone,
  Sparkles,
  Sun,
  Terminal,
  X
} from "lucide-react";
import {
  ESTUDIO_AGENTS,
  PRESET_MESSAGES,
  PROFILE_META,
  PROJECTS,
  SERVICES,
  TECH_CONSTELLATION,
  TIMELINE,
  type Lang,
  type Lens,
  type PresetKey,
  type ProjectCategory,
  type ServiceItem,
  type TechNode
} from "@/data/portfolio";
import type { ServiceHealth } from "@/app/api/status/route";
import type { ConciergeLink } from "@/lib/concierge";
import type { GitHubTelemetry } from "@/lib/github";
import { HeroField3D } from "./HeroField3D";
import { NoriaSimulator } from "./NoriaSimulator";
import { TechGlobe3D } from "./TechGlobe3D";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  links?: ConciergeLink[];
}

function ServiceIcon({ icon }: { icon: ServiceItem["icon"] }) {
  switch (icon) {
    case "saas":
      return <Layers size={18} aria-hidden="true" />;
    case "ai":
      return <Bot size={18} aria-hidden="true" />;
    case "wpp":
      return <MessageSquare size={18} aria-hidden="true" />;
    case "web":
      return <Globe size={18} aria-hidden="true" />;
    case "mobile":
      return <Smartphone size={18} aria-hidden="true" />;
    default:
      return <Terminal size={18} aria-hidden="true" />;
  }
}

export function PortfolioV3Client({ github }: { github: GitHubTelemetry }) {
  const [lang, setLang] = useState<Lang>("pt");
  const [lens, setLens] = useState<Lens>("recruiter");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [activeFilter, setActiveFilter] = useState<"all" | ProjectCategory>("all");
  const [selectedTech, setSelectedTech] = useState<TechNode>(TECH_CONSTELLATION[0]);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteQuery, setPaletteQuery] = useState("");

  const [servicesHealth, setServicesHealth] = useState<ServiceHealth[]>([
    { id: "noria", name: "NORIA (noriasync.com.br)", url: PROFILE_META.noriaUrl, online: true, statusCode: 200, latencyMs: null },
    { id: "clareza", name: "Clareza (Vercel Demo)", url: "https://controle-despesas-mensais-rho.vercel.app/", online: true, statusCode: 200, latencyMs: null },
    { id: "extracao", name: "LeilõesCaixa (App Extração)", url: "https://extracao-leilao.vercel.app/", online: true, statusCode: 200, latencyMs: null }
  ]);
  const [healthLoading, setHealthLoading] = useState(true);

  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "init",
      role: "assistant",
      content:
        "Pergunte sobre a arquitetura da NORIA, o código do Clareza (Java 25 + MCP), stack ou disponibilidade para contratação.",
      links: [
        { label: "NORIA Case", href: "/projetos/noria" },
        { label: "Currículo PDF", href: "/curriculo.pdf" }
      ]
    }
  ]);

  const [activePreset, setActivePreset] = useState<PresetKey>("vaga");
  const [contactMsg, setContactMsg] = useState<string>(PRESET_MESSAGES.vaga.textPt);
  const [contactName, setContactName] = useState("");
  const [copyFeedback, setCopyFeedback] = useState("");

  const isEn = lang === "en";

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("wesley-theme");
    if (savedTheme === "light") {
      document.documentElement.setAttribute("data-theme", "light");
      setTheme("light");
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/status")
      .then((res) => res.json())
      .then((data: { services?: ServiceHealth[] }) => {
        if (active && Array.isArray(data.services)) {
          setServicesHealth(data.services);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setHealthLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setPaletteOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    if (next === "light") {
      document.documentElement.setAttribute("data-theme", "light");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    window.localStorage.setItem("wesley-theme", next);
  }

  function handlePresetChange(key: PresetKey, nextLang: Lang = lang) {
    setActivePreset(key);
    setContactMsg(nextLang === "en" ? PRESET_MESSAGES[key].textEn : PRESET_MESSAGES[key].textPt);
  }

  function toggleLang() {
    const next: Lang = lang === "pt" ? "en" : "pt";
    setLang(next);
    setContactMsg(next === "en" ? PRESET_MESSAGES[activePreset].textEn : PRESET_MESSAGES[activePreset].textPt);
  }

  function handleCardPointerMove(e: React.PointerEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty("--mx", `${x.toFixed(1)}%`);
    e.currentTarget.style.setProperty("--my", `${y.toFixed(1)}%`);
  }

  async function askConcierge(rawQuestion: string) {
    const text = rawQuestion.trim();
    if (!text || chatLoading) return;

    const userMsg: ChatMessage = { id: `u-${Date.now()}`, role: "user", content: text };
    const nextMessages = [...chatMessages, userMsg];
    setChatMessages(nextMessages);
    setChatInput("");
    setChatLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          lang,
          lens,
          history: nextMessages.slice(-4).map((m) => ({ role: m.role, content: m.content }))
        })
      });
      const data = (await res.json()) as {
        reply?: string;
        error?: string;
        links?: ConciergeLink[];
      };
      setChatMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: data.reply || data.error || "Não foi possível responder agora.",
          links: data.links
        }
      ]);
    } catch {
      setChatMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          content: isEn
            ? "Connection issue with /api/chat. Use the direct links below."
            : "Falha ao consultar /api/chat. Use os links diretos abaixo.",
          links: [
            { label: "WhatsApp", href: `https://wa.me/${PROFILE_META.whatsappNumber}` },
            { label: "NORIA", href: PROFILE_META.noriaUrl }
          ]
        }
      ]);
    } finally {
      setChatLoading(false);
    }
  }

  const visibleProjects = useMemo(
    () => (activeFilter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === activeFilter)),
    [activeFilter]
  );

  const paletteFilteredProjects = useMemo(() => {
    const q = paletteQuery.trim().toLowerCase();
    if (!q) return PROJECTS;
    return PROJECTS.filter((p) => {
      const copy = isEn ? p.en : p.pt;
      return (
        copy.name.toLowerCase().includes(q) ||
        p.stack.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [paletteQuery, isEn]);

  const trimmedMsg = contactMsg.trim();
  const trimmedSender = contactName.trim();
  const fullWaText = trimmedSender ? `${trimmedMsg}\n\n${isEn ? "Signed" : "Assinado"}: ${trimmedSender}` : trimmedMsg;
  const waHref = `https://wa.me/${PROFILE_META.whatsappNumber}?text=${encodeURIComponent(fullWaText)}`;
  const mailHref = `mailto:${PROFILE_META.email}?subject=${encodeURIComponent(
    `${isEn ? "Portfolio Inquiry" : "Contato pelo Portfólio"} — ${
      isEn ? PRESET_MESSAGES[activePreset].labelEn : PRESET_MESSAGES[activePreset].labelPt
    }`
  )}&body=${encodeURIComponent(fullWaText)}`;

  const heroTitle =
    lens === "client"
      ? isEn
        ? "Production SaaS, AI Agents & WhatsApp Systems"
        : "SaaS em Produção, Agentes de IA & Sistemas WhatsApp"
      : isEn
        ? "Full-Stack & AI Engineer Building Live Products"
        : "Engenheiro Full-Stack & IA com Sistemas no Ar";

  const heroSubtitle =
    lens === "client"
      ? isEn
        ? "Co-founder at NORIA. I architect multi-tenant platforms, CRM automation, and custom APIs ready for real customers."
        : "Co-fundador da NORIA. Projeto plataformas multi-tenant, automações no WhatsApp e APIs sob medida em operação."
      : isEn
        ? "Co-founder at NORIA & Software Engineering @ UniVassouras. Live NORIA, Clareza with Open Finance, and a multi-agent AI studio — Java 25, Python/FastAPI, Next.js 15, and MCP servers."
        : "Co-fundador @ NORIA e Engenharia de Software (UniVassouras). NORIA em produção, Clareza com Open Finance e Estúdio IA multiagente — Java 25, Python/FastAPI, Next.js 15 e servidores MCP.";

  const quickPrompts = isEn
    ? [
        "How does NORIA work?",
        "Explain Clareza architecture",
        "Core backend stack",
        "Availability & hiring"
      ]
    : [
        "Como funciona a NORIA?",
        "Arquitetura do Clareza",
        "Qual sua stack principal?",
        "Disponibilidade e vaga"
      ];

  return (
    <div className="v3-root">
      {/* TOPBAR */}
      <header className="v3-topbar">
        <div className="v3-container v3-topbar-inner">
          <a href="#top" className="v3-brand">
            <span className="v3-brand-accent">wesley</span>
            <span className="v3-brand-slash">/</span>
            <span>bastos</span>
          </a>

          <nav className="v3-nav" aria-label={isEn ? "Main navigation" : "Navegação principal"}>
            <a href="#simulador-noria" className="v3-nav-link">
              {isEn ? "NORIA Demo" : "Simulador NORIA"}
            </a>
            <a href="#estudio-ia" className="v3-nav-link">
              {isEn ? "AI Studio" : "Estúdio IA"}
            </a>
            <a href="#projetos" className="v3-nav-link">
              {isEn ? "Projects" : "Projetos"}
            </a>
            <a href="#telemetria" className="v3-nav-link">
              {isEn ? "Telemetry" : "Telemetria"}
            </a>
            <a href="#concierge" className="v3-nav-link">
              {isEn ? "AI Chat" : "Concierge IA"}
            </a>
            <a href="#contato" className="v3-nav-link">
              {isEn ? "Contact" : "Contato"}
            </a>
          </nav>

          <div className="v3-top-actions">
            <button
              type="button"
              className="v3-icon-btn"
              onClick={() => setPaletteOpen(true)}
              aria-label={isEn ? "Open command palette" : "Abrir paleta de comandos"}
            >
              <Command size={15} aria-hidden="true" />
              <span className="v3-kbd-text">Ctrl K</span>
            </button>

            <button
              type="button"
              className="v3-lang-btn"
              onClick={toggleLang}
              aria-label={isEn ? "Switch to Portuguese" : "Mudar para inglês"}
            >
              {lang === "pt" ? "EN" : "PT"}
            </button>

            <button
              type="button"
              className="v3-icon-btn"
              onClick={toggleTheme}
              aria-label={isEn ? "Toggle theme" : "Alternar tema"}
            >
              {theme === "dark" ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
            </button>

            <a
              href="/curriculo.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="v3-btn-accent v3-nav-cv"
            >
              <FileText size={15} aria-hidden="true" />
              <span>{isEn ? "Resume" : "Currículo"}</span>
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* HERO SECTION — ABOVE THE FOLD AT 1280x800 */}
        <section className="v3-hero">
          <HeroField3D lens={lens} />
          <div className="v3-hero-scrim" aria-hidden="true" />

          <div className="v3-container v3-hero-grid">
            <div className="v3-hero-copy">
              <div className="v3-lens-bar" role="group" aria-label={isEn ? "Audience mode" : "Modo de visualização"}>
                <button
                  type="button"
                  className={`v3-lens-btn ${lens === "recruiter" ? "is-active" : ""}`}
                  onClick={() => setLens("recruiter")}
                >
                  {isEn ? "Recruiter View" : "Visão Recrutador"}
                </button>
                <button
                  type="button"
                  className={`v3-lens-btn ${lens === "client" ? "is-active" : ""}`}
                  onClick={() => setLens("client")}
                >
                  {isEn ? "B2B Client View" : "Visão Cliente B2B"}
                </button>
              </div>

              <h1 className="v3-hero-title">{heroTitle}</h1>
              <p className="v3-hero-sub">{heroSubtitle}</p>

              <ul className="v3-proof-strip" aria-label={isEn ? "Proof of work" : "Prova de trabalho"}>
                <li><strong>NORIA</strong><span>{isEn ? "WhatsApp + AI SaaS in production" : "SaaS WhatsApp + IA em produção"}</span></li>
                <li><strong>Clareza</strong><span>{isEn ? "Open Finance + MCP server" : "Open Finance + servidor MCP"}</span></li>
                <li><strong>Estúdio IA</strong><span>{isEn ? "5 agents orchestrated via MCP" : "5 agentes orquestrados via MCP"}</span></li>
              </ul>

              <div className="v3-hero-actions">
                <a href="#projetos" className="v3-btn-accent">
                  <span>{isEn ? "See Projects" : "Ver Projetos"}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <a href="#simulador-noria" className="v3-btn-ghost">
                  <span>{isEn ? "Test NORIA Simulator" : "Testar Simulador NORIA"}</span>
                </a>
                <a href={PROFILE_META.githubUrl} target="_blank" rel="noopener noreferrer" className="v3-btn-ghost">
                  <span>GitHub</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <a href="#contato" className="v3-btn-ghost">
                  <span>{isEn ? "Contact" : "Contato"}</span>
                </a>
              </div>

              {lens === "recruiter" && (
                <p className="v3-availability">
                  <span className="v3-health-indicator" aria-hidden="true" />
                  {isEn
                    ? "Open to remote development internships, or roles that count toward my Software Engineering degree at UniVassouras."
                    : "Aberto a estágio remoto em desenvolvimento, ou que conte horas para minha graduação em Engenharia de Software na UniVassouras."}
                </p>
              )}
            </div>

            {/* LIVE TELEMETRY MISSION CARD */}
            <aside className="v3-mission-card" aria-label={isEn ? "Live production status" : "Status em produção"}>
              <div className="v3-mission-head">
                <span className="v3-mono-label">
                  <Activity size={14} aria-hidden="true" />
                  <span>{isEn ? "Live Vercel Probe" : "Telemetria Real (/api/status)"}</span>
                </span>
                <span className="v3-pill-accent">{github.publicRepos} repos GitHub</span>
              </div>

              <div className="v3-health-list">
                {servicesHealth.map((svc) => (
                  <a
                    key={svc.id}
                    href={svc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="v3-health-row"
                  >
                    <div className="v3-health-name">
                      <span className={`v3-health-indicator ${svc.online ? "is-up" : "is-warn"}`} />
                      <span>{svc.name}</span>
                    </div>
                    <span className="v3-health-meta">
                      {healthLoading
                        ? "..."
                        : svc.online
                          ? `${svc.latencyMs ?? "--"} ms`
                          : "check"}
                    </span>
                  </a>
                ))}
              </div>

              <div className="v3-mission-foot">
                <span>{PROFILE_META.location}</span>
                <Link href="/projetos/noria" className="v3-inline-link">
                  <span>{isEn ? "Inspect NORIA" : "Abrir Case NORIA"}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </section>

        {/* SIMULADOR AO VIVO DA NORIA */}
        <NoriaSimulator lang={lang} />

        {/* ESTÚDIO IA — TIME MULTIAGENTE */}
        <section className="v3-section estudio-section" id="estudio-ia" aria-labelledby="estudio-heading">
          <div className="v3-container">
            <div className="v3-section-head">
              <div>
                <span className="v3-kicker">{isEn ? "Multi-Agent Operation" : "Operação Multiagente"}</span>
                <h2 id="estudio-heading" className="v3-h2">
                  {isEn ? "Estúdio IA: a 5-Agent Team via MCP" : "Estúdio IA: um time de 5 agentes via MCP"}
                </h2>
              </div>
              <p className="v3-lead-muted">
                {isEn
                  ? "Two tracks — Dark Channels & Shorts and an AI Creative Agency for B2B — run by specialized agents with human approval at critical checkpoints."
                  : "Duas frentes — Canais Dark & Shorts e Agência IA & Criativos B2B — tocadas por agentes especializados, com aprovação humana nos pontos críticos."}
              </p>
            </div>

            <div className="estudio-flow" aria-hidden="true">
              <span>{isEn ? "Personal assistant" : "Assistente pessoal"}</span>
              <span className="estudio-flow-arrow">→</span>
              <span>MCP Streamable HTTP</span>
              <span className="estudio-flow-arrow">→</span>
              <span>Paperclip</span>
              <span className="estudio-flow-arrow">→</span>
              <span>{isEn ? "5 agents" : "5 agentes"}</span>
            </div>

            <div className="estudio-grid">
              {ESTUDIO_AGENTS.map((agent) => (
                <article key={agent.id} className="estudio-card" onPointerMove={handleCardPointerMove}>
                  <div className="estudio-card-icon"><Bot size={18} aria-hidden="true" /></div>
                  <span className="v3-mono-label">{isEn ? agent.roleEn : agent.rolePt}</span>
                  <h3>{agent.name}</h3>
                  <p>{isEn ? agent.descEn : agent.descPt}</p>
                </article>
              ))}
              <article className="estudio-card estudio-card-cta" onPointerMove={handleCardPointerMove}>
                <div className="estudio-card-icon"><Sparkles size={18} aria-hidden="true" /></div>
                <span className="v3-mono-label">{isEn ? "Architecture case" : "Estudo de caso"}</span>
                <h3>{isEn ? "How the studio is wired" : "Como o estúdio é conectado"}</h3>
                <p>{isEn ? "Agents, Paperclip, MCP bridge, and Obsidian memory — inspect the full architecture." : "Agentes, Paperclip, ponte MCP e memória no Obsidian — veja a arquitetura completa."}</p>
                <Link href="/projetos/estudio-ia" className="v3-case-link">
                  <span>{isEn ? "Inspect Architecture" : "Estudo de Caso"}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </article>
            </div>
          </div>
        </section>

        {/* BENTO GRID DE PROJETOS + ESTUDOS DE CASO */}
        <section className="v3-section" id="projetos" aria-labelledby="projects-heading">
          <div className="v3-container">
            <div className="v3-section-head">
              <div>
                <span className="v3-kicker">
                  {isEn ? "Engineering Archive" : "Engenharia em Produção"}
                </span>
                <h2 id="projects-heading" className="v3-h2">
                  {isEn ? `${PROJECTS.length} Systems with Architecture Deep-Dives` : `${PROJECTS.length} Sistemas com Arquitetura Clicável`}
                </h2>
              </div>

              <div className="v3-filter-row" role="toolbar" aria-label={isEn ? "Filter projects" : "Filtrar projetos"}>
                {(
                  [
                    ["all", isEn ? "All" : "Todos"],
                    ["ia", isEn ? "AI & Agents" : "IA & Agentes"],
                    ["saas", "SaaS & Full-Stack"],
                    ["backend", "Backend & Infra"],
                    ["web", isEn ? "Client Web" : "Web & Clientes"]
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    className={`v3-filter-chip ${activeFilter === key ? "is-active" : ""}`}
                    onClick={() => setActiveFilter(key)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="bento-grid">
              {visibleProjects.map((project) => {
                const copy = isEn ? project.en : project.pt;
                return (
                  <article
                    key={project.slug}
                    className={`bento-card ${project.featured ? "bento-featured" : ""}`}
                    onPointerMove={handleCardPointerMove}
                  >
                    <div className="bento-top">
                      <span className="v3-pill-accent">{copy.categoryLabel}</span>
                      <span className="v3-pill-badge">{copy.visibility}</span>
                    </div>

                    <h3 className="bento-title">{copy.name}</h3>
                    <p className="bento-pitch">{copy.pitch}</p>

                    <div className="bento-stack">
                      {project.stack.slice(0, project.featured ? 8 : 5).map((tech) => (
                        <span key={tech} className="v3-stack-tag">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="bento-foot">
                      <Link href={`/projetos/${project.slug}`} className="v3-case-link">
                        <span>{isEn ? "Inspect Architecture" : "Estudo de Caso"}</span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </Link>

                      <div className="bento-ext">
                        {project.liveUrl && (
                          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                            {isEn ? "Live" : "Abrir"}
                          </a>
                        )}
                        {project.repoUrl && (
                          <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                            GitHub
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SERVIÇOS / CAPACIDADES */}
        <section className="v3-section" id="servicos" aria-labelledby="services-heading">
          <div className="v3-container">
            <div className="v3-section-head">
              <div>
                <span className="v3-kicker">
                  {isEn ? "Capabilities" : "Especialidades Técnicas"}
                </span>
                <h2 id="services-heading" className="v3-h2">
                  {isEn ? "What I Architect & Ship" : "O que eu projeto e coloco no ar"}
                </h2>
              </div>
            </div>

            <div className="services-v3-grid">
              {SERVICES.map((svc) => {
                const copy = isEn ? svc.en : svc.pt;
                return (
                  <article key={copy.title} className="service-v3-card" onPointerMove={handleCardPointerMove}>
                    <div className="service-v3-icon">
                      <ServiceIcon icon={svc.icon} />
                    </div>
                    <h3>{copy.title}</h3>
                    <p>{copy.desc}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* TELEMETRIA GITHUB ISR + GLOBO 3D */}
        <section className="v3-section" id="telemetria" aria-labelledby="telemetry-heading">
          <div className="v3-container">
            <div className="v3-section-head">
              <div>
                <span className="v3-kicker">
                  {isEn ? "Vercel ISR + 3D Constellation" : "Telemetria GitHub ISR + Constelação 3D"}
                </span>
                <h2 id="telemetry-heading" className="v3-h2">
                  {isEn ? "Interactive Stack & Live Code Activity" : "Esfera 3D & Atividade Real no GitHub"}
                </h2>
              </div>
              <p className="v3-lead-muted">
                {isEn
                  ? "Drag the 3D sphere or click any technology to inspect where it runs in production."
                  : "Arraste a esfera 3D ou clique em qualquer tecnologia para ver onde ela roda."}
              </p>
            </div>

            <div className="telemetry-v3-layout">
              <TechGlobe3D
                items={TECH_CONSTELLATION}
                selectedName={selectedTech.name}
                onSelect={setSelectedTech}
              />

              <div className="telemetry-v3-side">
                <div className="inspector-v3-card">
                  <span className="v3-kicker">{selectedTech.category}</span>
                  <h3 className="inspector-v3-title">{selectedTech.name}</h3>
                  <p className="inspector-v3-copy">{selectedTech.usage}</p>
                  <div className="bento-stack">
                    {selectedTech.projects.map((p) => (
                      <span key={p} className="v3-stack-tag">
                        {p}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lang-breakdown-card">
                  <div className="lang-head">
                    <span className="v3-mono-label">github.com/IzzeiWTB</span>
                    <span className="v3-pill-badge">
                      {github.publicRepos} {isEn ? "public repos" : "repos públicos"}
                    </span>
                  </div>
                  <div className="lang-bars">
                    {github.languageBreakdown.map((item) => (
                      <div key={item.name} className="lang-row">
                        <div className="lang-row-label">
                          <span>{item.name}</span>
                          <span>{item.pct}%</span>
                        </div>
                        <div className="lang-track">
                          <div className="lang-fill" style={{ width: `${item.pct}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="repos-v3-grid">
              {github.recentRepos.slice(0, 6).map((repo) => (
                <a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="repo-v3-card"
                >
                  <div className="repo-v3-top">
                    <strong>{repo.name}</strong>
                    <span className="v3-pill-badge">{repo.language}</span>
                  </div>
                  <p>{repo.description}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* CONCIERGE IA EMBUTIDO */}
        <section className="v3-section" id="concierge" aria-labelledby="concierge-heading">
          <div className="v3-container">
            <div className="concierge-v3-panel">
              <div className="concierge-v3-intro">
                <span className="v3-kicker">
                  <Sparkles size={13} aria-hidden="true" />
                  <span>Vercel Serverless · /api/chat</span>
                </span>
                <h2 id="concierge-heading" className="v3-h2">
                  {isEn ? "Ask the Portfolio AI Assistant" : "Pergunte ao Concierge Técnico"}
                </h2>
                <p className="v3-lead-muted">
                  {isEn
                    ? "Grounded strictly in Wesley's real projects, architecture, and verified background."
                    : "Baseado exclusivamente nos projetos reais, arquitetura e formação verificada do Wesley."}
                </p>

                <div className="concierge-v3-chips">
                  {quickPrompts.map((q) => (
                    <button
                      key={q}
                      type="button"
                      className="v3-filter-chip"
                      onClick={() => void askConcierge(q)}
                      disabled={chatLoading}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>

              <div className="concierge-v3-box">
                <div className="concierge-v3-stream" aria-live="polite">
                  {chatMessages.map((msg) => (
                    <div key={msg.id} className={`v3-chat-msg v3-chat-${msg.role}`}>
                      <p>{msg.content}</p>
                      {msg.links && msg.links.length > 0 && (
                        <div className="v3-chat-links">
                          {msg.links.map((link) =>
                            link.href.startsWith("/") && !link.href.endsWith(".pdf") ? (
                              <Link key={`${msg.id}-${link.href}`} href={link.href} className="v3-chat-link">
                                {link.label}
                              </Link>
                            ) : (
                              <a
                                key={`${msg.id}-${link.href}`}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="v3-chat-link"
                              >
                                {link.label}
                              </a>
                            )
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                  {chatLoading && (
                    <div className="v3-chat-msg v3-chat-assistant">
                      <p>{isEn ? "Inspecting architecture..." : "Consultando arquitetura..."}</p>
                    </div>
                  )}
                </div>

                <form
                  className="concierge-v3-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    void askConcierge(chatInput);
                  }}
                >
                  <input
                    type="text"
                    value={chatInput}
                    maxLength={600}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder={
                      isEn ? "Ask about NORIA, Clareza, stack..." : "Pergunte sobre NORIA, Clareza, stack..."
                    }
                    aria-label={isEn ? "Question for portfolio AI" : "Pergunta para o assistente"}
                  />
                  <button type="submit" className="v3-btn-accent" disabled={chatLoading || !chatInput.trim()}>
                    <Send size={15} aria-hidden="true" />
                    <span>{isEn ? "Ask" : "Enviar"}</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* TRAJETÓRIA & CONTATO */}
        <section className="v3-section" id="contato" aria-labelledby="contact-heading">
          <div className="v3-container contact-v3-grid">
            <div className="timeline-v3-col">
              <span className="v3-kicker">{isEn ? "Background" : "Trajetória"}</span>
              <h2 className="v3-h2">
                {isEn ? "Experience & Education" : "Experiência & Formação"}
              </h2>

              <div className="timeline-v3-list">
                {TIMELINE.map((item) => {
                  const copy = isEn ? item.en : item.pt;
                  return (
                    <article
                      key={copy.title}
                      className={`timeline-v3-item ${item.highlight ? "is-highlight" : ""}`}
                    >
                      <span className="v3-mono-label">{isEn ? item.periodEn : item.periodPt}</span>
                      <h3>{copy.title}</h3>
                      <p className="timeline-v3-org">{copy.org}</p>
                      <p className="timeline-v3-desc">{copy.desc}</p>
                    </article>
                  );
                })}
              </div>
            </div>

            <div className="contact-v3-card">
              <span className="v3-kicker">{isEn ? "Direct Channel" : "Contato Direto"}</span>
              <h2 id="contact-heading" className="v3-h2">
                {isEn ? "Let's Build or Talk" : "Vamos conversar"}
              </h2>

              <div className="v3-preset-row">
                {(Object.keys(PRESET_MESSAGES) as PresetKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    className={`v3-filter-chip ${activePreset === key ? "is-active" : ""}`}
                    onClick={() => handlePresetChange(key)}
                  >
                    {isEn ? PRESET_MESSAGES[key].labelEn : PRESET_MESSAGES[key].labelPt}
                  </button>
                ))}
              </div>

              <form className="contact-v3-form" onSubmit={(e) => e.preventDefault()}>
                <label className="v3-field">
                  <span>{isEn ? "Message" : "Mensagem"}</span>
                  <textarea
                    rows={3}
                    value={contactMsg}
                    onChange={(e) => setContactMsg(e.target.value)}
                  />
                </label>

                <label className="v3-field">
                  <span>{isEn ? "Your name or company" : "Seu nome ou empresa"}</span>
                  <input
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder={isEn ? "Optional" : "Opcional"}
                  />
                </label>

                <div className="contact-v3-actions">
                  <a href={waHref} target="_blank" rel="noopener noreferrer" className="v3-btn-accent">
                    <span>WhatsApp</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                  <a href={mailHref} className="v3-btn-ghost">
                    <Mail size={15} aria-hidden="true" />
                    <span>E-mail</span>
                  </a>
                  <button
                    type="button"
                    className="v3-btn-ghost"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(PROFILE_META.email);
                        setCopyFeedback(PROFILE_META.email);
                      } catch {
                        setCopyFeedback(PROFILE_META.email);
                      }
                    }}
                  >
                    <span>{copyFeedback ? `${isEn ? "Copied:" : "Copiado:"} ${copyFeedback}` : isEn ? "Copy Email" : "Copiar E-mail"}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="v3-footer">
        <div className="v3-container v3-footer-inner">
          <div>
            <strong>{PROFILE_META.name}</strong>
            <p className="v3-footer-meta">
              {PROFILE_META.education.degreePt} · {PROFILE_META.education.school} ({PROFILE_META.education.periodPt})
            </p>
          </div>
          <div className="v3-footer-links">
            <a href={PROFILE_META.noriaUrl} target="_blank" rel="noopener noreferrer">NORIA</a>
            <a href={PROFILE_META.githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={PROFILE_META.linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="/curriculo.pdf" target="_blank" rel="noopener noreferrer">
              {isEn ? "Resume PDF" : "Currículo PDF"}
            </a>
          </div>
        </div>
      </footer>

      {/* COMMAND PALETTE (CTRL+K) */}
      {paletteOpen && (
        <div
          className="v3-modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPaletteOpen(false);
          }}
        >
          <div className="v3-palette" role="dialog" aria-modal="true" aria-label="Command Palette">
            <div className="v3-palette-head">
              <Search size={16} aria-hidden="true" />
              <input
                type="text"
                autoFocus
                value={paletteQuery}
                onChange={(e) => setPaletteQuery(e.target.value)}
                placeholder={isEn ? "Search projects, stack, or actions..." : "Buscar projetos, stack ou ações..."}
              />
              <button type="button" onClick={() => setPaletteOpen(false)} aria-label="Fechar">
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            <div className="v3-palette-body">
              <div className="v3-palette-group">
                <span className="v3-mono-label">{isEn ? "Case Studies (/projetos/[slug])" : "Estudos de Caso (/projetos/[slug])"}</span>
                {paletteFilteredProjects.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/projetos/${p.slug}`}
                    className="v3-palette-item"
                    onClick={() => setPaletteOpen(false)}
                  >
                    <span>{isEn ? p.en.name : p.pt.name}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
