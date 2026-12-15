"use client";

import { useEffect, useMemo, useState } from "react";
import {
  FAQS,
  MARQUEE_ITEMS,
  PRESET_MESSAGES,
  PROCESS_STEPS,
  PROFILE_META,
  PROJECTS,
  SERVICES,
  TECH_CONSTELLATION,
  TIMELINE,
  type PresetKey,
  type ProjectCategory,
  type ServiceItem,
  type TechNode
} from "@/data/portfolio";
import type { GitHubTelemetry } from "@/lib/github";
import { ConciergeWidget } from "./ConciergeWidget";
import { HeroCanvas } from "./HeroCanvas";
import { ProjectSchematic } from "./ProjectSchematic";
import { TechGlobe3D } from "./TechGlobe3D";

function ServiceIcon({ icon }: { icon: ServiceItem["icon"] }) {
  switch (icon) {
    case "saas":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="4" width="18" height="14" rx="2" />
          <path d="M8 21h8M12 18v3" />
        </svg>
      );
    case "ai":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
        </svg>
      );
    case "wpp":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      );
    case "web":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      );
    case "mobile":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="7" y="2" width="10" height="20" rx="2" />
          <line x1="12" y1="18" x2="12.01" y2="18" />
        </svg>
      );
    default:
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h10" />
          <circle cx="19" cy="17" r="2" />
        </svg>
      );
  }
}

export function PortfolioClient({ github }: { github: GitHubTelemetry }) {
  const [scrollRatio, setScrollRatio] = useState(0);
  const [activeBuildKey, setActiveBuildKey] = useState<string>("noria");
  const [activeFilter, setActiveFilter] = useState<"all" | ProjectCategory>("all");
  const [selectedTech, setSelectedTech] = useState<TechNode>(TECH_CONSTELLATION[0]);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [mapModalOpen, setMapModalOpen] = useState(false);
  const [projectModalIndex, setProjectModalIndex] = useState<number | null>(null);

  const [activePreset, setActivePreset] = useState<PresetKey>("vaga");
  const [contactMsg, setContactMsg] = useState<string>(PRESET_MESSAGES.vaga.text);
  const [contactName, setContactName] = useState<string>("");
  const [copyFeedback, setCopyFeedback] = useState<string>("");

  useEffect(() => {
    const saved = window.localStorage.getItem("wesley-theme");
    if (saved === "light") {
      document.documentElement.setAttribute("data-theme", "light");
    }
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollRatio(ratio);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setMapModalOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setMapModalOpen(false);
        setProjectModalIndex(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function toggleTheme() {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    if (isLight) {
      document.documentElement.removeAttribute("data-theme");
      window.localStorage.setItem("wesley-theme", "dark");
    } else {
      document.documentElement.setAttribute("data-theme", "light");
      window.localStorage.setItem("wesley-theme", "light");
    }
  }

  function openProjectModalById(projectId: string) {
    const idx = PROJECTS.findIndex((p) => p.id === projectId);
    setProjectModalIndex(idx >= 0 ? idx : 0);
  }

  const activeSwitcherProject = useMemo(
    () => PROJECTS.find((p) => p.buildKey === activeBuildKey) || PROJECTS[0],
    [activeBuildKey]
  );

  const visibleProjects = useMemo(
    () => (activeFilter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === activeFilter)),
    [activeFilter]
  );

  const modalProject =
    projectModalIndex !== null
      ? PROJECTS[(projectModalIndex + PROJECTS.length) % PROJECTS.length]
      : null;

  const trimmedMsg = contactMsg.trim();
  const trimmedSender = contactName.trim();
  const fullWaText = trimmedSender ? `${trimmedMsg}\n\nAssinado: ${trimmedSender}` : trimmedMsg;
  const waHref = `https://wa.me/${PROFILE_META.whatsappNumber}?text=${encodeURIComponent(fullWaText)}`;
  const mailHref = `mailto:${PROFILE_META.email}?subject=${encodeURIComponent(
    `Contato pelo Portfólio — ${PRESET_MESSAGES[activePreset].label}`
  )}&body=${encodeURIComponent(fullWaText)}`;

  const doubledMarquee = useMemo(() => [...MARQUEE_ITEMS, ...MARQUEE_ITEMS], []);
  const iaProjects = useMemo(() => PROJECTS.filter((p) => p.category === "ia"), []);
  const fsProjects = useMemo(() => PROJECTS.filter((p) => p.category !== "ia"), []);

  return (
    <>
      <div className="scroll-track" aria-hidden="true">
        <div
          className="scroll-bar"
          style={{ transform: `scaleX(${scrollRatio.toFixed(4)})` }}
        />
      </div>

      <header className="hud-nav" id="hud-nav">
        <div className="container nav-inner">
          <a href="#inicio" className="brand-mark" aria-label="Início — Wesley Bastos">
            <span className="brand-accent">WESLEY</span>
            <span className="brand-sep">/</span>
            <span>BASTOS</span>
          </a>

          <nav className="nav-links" aria-label="Navegação principal">
            <button
              type="button"
              className="nav-map-btn"
              onClick={() => setMapModalOpen(true)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
                <line x1="9" y1="3" x2="9" y2="18" />
                <line x1="15" y1="6" x2="15" y2="21" />
              </svg>
              <span>Mapa</span>
              <kbd className="kbd-hint">Ctrl K</kbd>
            </button>
            <a href="#servicos" className="nav-link">Serviços</a>
            <a href="#projetos" className="nav-link">Projetos</a>
            <a href="#stack" className="nav-link">Stack 3D</a>
            <a href="#processo" className="nav-link">Processo</a>
            <a href="#duvidas" className="nav-link">Dúvidas</a>
            <a href="/curriculo.pdf" className="nav-link" target="_blank" rel="noopener noreferrer">
              Currículo
            </a>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={toggleTheme}
              aria-label="Alternar tema claro e escuro"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            </button>
            <a href="#contato" className="cta-pill">
              <span>Contato</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="M7 17L17 7M7 7h10v10" />
              </svg>
            </a>
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMapModalOpen(true)}
              aria-label="Abrir mapa de navegação"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* SEÇÃO 1: HERO CÓSMICO 3D */}
        <section className="hero-stage" id="inicio">
          <HeroCanvas />
          <div className="hero-vignette" aria-hidden="true" />

          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="hero-location">Co-Fundador @ NORIA — Maricá, Rio de Janeiro</p>
              <h1 className="hero-title">
                <span className="title-line">WESLEY BASTOS</span>
                <span className="title-line title-accent">FULL-STACK, IA &amp; SAAS</span>
              </h1>
              <p className="hero-lead">
                Projeto e coloco em produção sistemas B2B, agentes de IA conectados via protocolo MCP e plataformas como a NORIA (noriasync.com.br) e o Clareza.
              </p>

              <div className="hero-ctas">
                <a href="#projetos" className="btn-primary">Explorar Projetos</a>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setMapModalOpen(true)}
                >
                  Abrir Mapa 3D
                </button>
                <a href="/curriculo.pdf" className="btn-ghost" target="_blank" rel="noopener noreferrer">
                  Baixar Currículo PDF
                </a>
              </div>

              <dl className="hero-metrics" aria-label="Fatos verificados do portfólio">
                <div className="metric-item">
                  <dt>SaaS em operação</dt>
                  <dd>Sócio @ NORIA</dd>
                </div>
                <div className="metric-item">
                  <dt>Repositórios públicos</dt>
                  <dd>{github.publicRepos} no GitHub</dd>
                </div>
                <div className="metric-item">
                  <dt>Núcleo técnico</dt>
                  <dd>Java, Python e TS</dd>
                </div>
                <div className="metric-item">
                  <dt>Plataforma Web</dt>
                  <dd>Next.js 15 + Vercel</dd>
                </div>
              </dl>
            </div>

            <aside className="build-switcher" aria-label="Seletor interativo de sistemas em produção">
              <div className="switcher-head">
                <span className="switcher-label">Sistemas em destaque</span>
                <span className="switcher-tag">{activeSwitcherProject.visibility}</span>
              </div>

              <div className="switcher-tabs" role="tablist" aria-label="Projetos principais">
                {PROJECTS.slice(0, 4).map((proj) => (
                  <button
                    key={proj.buildKey}
                    type="button"
                    className={`switcher-tab ${activeBuildKey === proj.buildKey ? "is-active" : ""}`}
                    role="tab"
                    aria-selected={activeBuildKey === proj.buildKey}
                    onClick={() => setActiveBuildKey(proj.buildKey)}
                  >
                    {proj.shortName}
                  </button>
                ))}
              </div>

              <div className="switcher-body" role="tabpanel">
                <div className="switcher-preview">
                  <ProjectSchematic kind={activeSwitcherProject.artKind} />
                </div>
                <h2 className="switcher-title">{activeSwitcherProject.name}</h2>
                <p className="switcher-desc">{activeSwitcherProject.pitch}</p>
                <div className="switcher-stack">
                  {activeSwitcherProject.stack.slice(0, 5).map((item) => (
                    <span key={item} className="stack-pill-dark">
                      {item}
                    </span>
                  ))}
                </div>
                <div className="switcher-footer">
                  <button
                    type="button"
                    className="btn-inline"
                    onClick={() => openProjectModalById(activeSwitcherProject.id)}
                  >
                    Inspecionar arquitetura
                  </button>
                  {activeSwitcherProject.liveUrl ? (
                    <a
                      href={activeSwitcherProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-link"
                    >
                      Abrir sistema
                    </a>
                  ) : activeSwitcherProject.repoUrl ? (
                    <a
                      href={activeSwitcherProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-link"
                    >
                      Ver no GitHub
                    </a>
                  ) : null}
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* FAIXA MARQUEE */}
        <div className="marquee-band" aria-label="Stack de tecnologias utilizadas">
          <div className="marquee-track">
            {doubledMarquee.map((item, i) => (
              <span key={`${item}-${i}`} className="marquee-item">
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* SEÇÃO 2: SERVIÇOS */}
        <section className="editorial-band services-band" id="servicos">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="section-label">{"// serviços e especialidades"}</p>
                <h2 className="section-title">
                  O QUE EU PROJETO E COLOCO <span className="editorial-accent">NO AR</span>
                </h2>
              </div>
              <p className="section-intro">
                Atuação ponta a ponta para times de engenharia e negócios que precisam de software em produção, automação com IA e entrega rápida.
              </p>
            </div>

            <div className="services-grid">
              {SERVICES.map((service) => (
                <article key={service.title} className="service-card">
                  <div className="service-icon">
                    <ServiceIcon icon={service.icon} />
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SEÇÃO 3: PROJETOS */}
        <section className="editorial-band" id="projetos">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="section-label">{"// arquivo de engenharia"}</p>
                <h2 className="section-title">
                  PROJETOS QUE SAÍRAM DO <span className="editorial-accent">CÓDIGO PARA PRODUÇÃO</span>
                </h2>
              </div>
              <p className="section-intro">
                Da co-fundação de um SaaS B2B ativo (NORIA) a sistemas públicos em Java 25, Python e Next.js. Clique em qualquer card para abrir a ficha técnica.
              </p>
            </div>

            <div className="filter-bar" role="toolbar" aria-label="Filtrar projetos por categoria">
              {(
                [
                  ["all", "Todos"],
                  ["ia", "IA & Agentes"],
                  ["saas", "SaaS & Full-Stack"],
                  ["backend", "Backend & Infra"],
                  ["web", "Web & Clientes"]
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  className={`filter-chip ${activeFilter === key ? "is-active" : ""}`}
                  onClick={() => setActiveFilter(key)}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="projects-grid">
              {visibleProjects.map((proj) => (
                <article
                  key={proj.id}
                  className={`project-card ${proj.featured ? "is-featured" : ""}`}
                >
                  <div className="project-art">
                    <ProjectSchematic kind={proj.artKind} />
                  </div>
                  <div className="project-content">
                    <div className="project-meta-row">
                      <span className="project-cat">{proj.categoryLabel}</span>
                      <span className="project-vis">{proj.visibility}</span>
                    </div>
                    <h3 className="project-name">{proj.name}</h3>
                    <p className="project-pitch">{proj.pitch}</p>
                    <div className="project-tags">
                      {proj.stack.slice(0, proj.featured ? 8 : 5).map((tag) => (
                        <span key={tag} className="project-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="project-actions">
                      <button
                        type="button"
                        className="project-inspect-btn"
                        onClick={() => openProjectModalById(proj.id)}
                      >
                        Inspecionar arquitetura
                      </button>
                      <div className="project-ext-links">
                        {proj.liveUrl && (
                          <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer">
                            Abrir plataforma
                          </a>
                        )}
                        {proj.repoUrl ? (
                          <a href={proj.repoUrl} target="_blank" rel="noopener noreferrer">
                            GitHub
                          </a>
                        ) : (
                          <span className="private-badge">Código privado</span>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SEÇÃO 4: GLOBO 3D + TELEMETRIA GITHUB ISR */}
        <section className="cosmic-band" id="stack">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="section-label label-cyan">{"// telemetria de stack"}</p>
                <h2 className="section-title title-light">
                  ESFERA INTERATIVA DE <span className="cyan-accent">TECNOLOGIAS</span>
                </h2>
              </div>
              <p className="section-intro intro-light">
                Arraste o globo 3D para girar a constelação ou clique em qualquer tecnologia para ver onde ela roda em produção.
              </p>
            </div>

            <div className="globe-layout">
              <TechGlobe3D
                items={TECH_CONSTELLATION}
                selectedName={selectedTech.name}
                onSelect={setSelectedTech}
              />

              <div className="tech-inspector">
                <div className="inspector-top">
                  <span className="inspector-kicker">{selectedTech.category}</span>
                  <h3 className="inspector-name">{selectedTech.name}</h3>
                  <p className="inspector-usage">{selectedTech.usage}</p>
                  <div className="inspector-projects">
                    {selectedTech.projects.map((projName) => (
                      <span key={projName} className="stack-pill-dark">
                        {projName}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="stack-matrix">
                  <div className="matrix-col">
                    <h4>Frontend &amp; Produto</h4>
                    <ul>
                      <li>Next.js 15 e React 19</li>
                      <li>TypeScript e JavaScript</li>
                      <li>Tailwind CSS e Three.js</li>
                      <li>PWA e Capacitor Android</li>
                    </ul>
                  </div>
                  <div className="matrix-col">
                    <h4>Backend &amp; Dados</h4>
                    <ul>
                      <li>Java 25 (Spring Boot)</li>
                      <li>Python (FastAPI e FastStream)</li>
                      <li>PostgreSQL, Supabase e MongoDB</li>
                      <li>Redis Pub/Sub e RabbitMQ</li>
                    </ul>
                  </div>
                  <div className="matrix-col">
                    <h4>IA &amp; Automação</h4>
                    <ul>
                      <li>WhatsApp Oficial e Protocolo MCP</li>
                      <li>n8n e Gemini Multimodal API</li>
                      <li>Selenium e BeautifulSoup</li>
                      <li>Evolution API e Edge-TTS</li>
                    </ul>
                  </div>
                  <div className="matrix-col">
                    <h4>Cloud, DevOps &amp; QA</h4>
                    <ul>
                      <li>Docker e Docker Compose</li>
                      <li>Vercel, Render e Oracle Cloud ARM</li>
                      <li>Playwright E2E</li>
                      <li>Mercado Pago e Resend</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* TELEMETRIA AO VIVO GITHUB (ISR VERCEL) */}
            <div className="telemetry-strip" aria-label="Atividade pública recente do GitHub via Vercel ISR">
              <div className="telemetry-head">
                <span className="telemetry-title">
                  {`// github.com/IzzeiWTB · ${github.publicRepos} repositórios públicos · atualização ISR (Vercel)`}
                </span>
                <div className="telemetry-langs">
                  {github.topLanguages.map((lang) => (
                    <span key={lang} className="stack-pill-dark">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              <div className="telemetry-grid">
                {github.recentRepos.slice(0, 6).map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="repo-pill-card"
                  >
                    <div className="repo-pill-top">
                      <span className="repo-pill-name">{repo.name}</span>
                      <span className="repo-pill-lang">{repo.language}</span>
                    </div>
                    <p className="repo-pill-desc">{repo.description}</p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SEÇÃO 5: PROCESSO */}
        <section className="editorial-band process-band" id="processo">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="section-label">{"// método de entrega"}</p>
                <h2 className="section-title">
                  DO ALINHAMENTO AO <span className="editorial-accent">SISTEMA NO AR</span>
                </h2>
              </div>
              <p className="section-intro">
                Fluxo objetivo para evitar retrabalho: arquitetura validada cedo, código limpo e entrega com testes em produção.
              </p>
            </div>

            <div className="process-grid">
              {PROCESS_STEPS.map((step) => (
                <article key={step.num} className="process-card">
                  <span className="process-num">{step.num}</span>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SEÇÃO 6: TRAJETÓRIA & WESLEY.JSON */}
        <section className="editorial-band timeline-band" id="trajetoria">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="section-label">{"// sobre e trajetória"}</p>
                <h2 className="section-title">
                  ENGENHARIA, PRODUTO E <span className="editorial-accent">OPERAÇÃO REAL</span>
                </h2>
              </div>
              <p className="section-intro">
                Da gestão em campo à co-fundação de SaaS B2B e construção de backends escaláveis.
              </p>
            </div>

            <div className="about-split">
              <div className="timeline-grid">
                {TIMELINE.map((item) => (
                  <article
                    key={`${item.period}-${item.title}`}
                    className={`timeline-item ${item.highlight ? "timeline-highlight" : ""}`}
                  >
                    <span className="timeline-year">{item.period}</span>
                    <h3>{item.title}</h3>
                    <p className="timeline-org">{item.org}</p>
                    <p className="timeline-desc">{item.desc}</p>
                  </article>
                ))}
              </div>

              <aside className="code-card" aria-label="Perfil estruturado wesley.json">
                <div className="code-card-head">
                  <span className="code-file">wesley.json</span>
                  <span className="code-badge">vercel: edge + node</span>
                </div>
                <pre className="code-body">
                  <code>
                    {"{\n  "}
                    <span className="ck">&quot;nome&quot;</span>
                    {": "}
                    <span className="cs">&quot;Wesley Teles Bastos&quot;</span>
                    {",\n  "}
                    <span className="ck">&quot;papel&quot;</span>
                    {": "}
                    <span className="cs">&quot;Co-Fundador @ NORIA &amp; Full-Stack&quot;</span>
                    {",\n  "}
                    <span className="ck">&quot;base&quot;</span>
                    {": "}
                    <span className="cs">&quot;Maricá, RJ — Brasil&quot;</span>
                    {",\n  "}
                    <span className="ck">&quot;formacao&quot;</span>
                    {": "}
                    <span className="cs">&quot;Engenharia de Software (2023–2027)&quot;</span>
                    {",\n  "}
                    <span className="ck">&quot;idiomas&quot;</span>
                    {": ["}
                    <span className="cs">&quot;Português (nativo)&quot;</span>
                    {", "}
                    <span className="cs">&quot;Inglês (avançado)&quot;</span>
                    {"],\n  "}
                    <span className="ck">&quot;producao&quot;</span>
                    {": [\n    "}
                    <span className="cs">&quot;noriasync.com.br&quot;</span>
                    {",\n    "}
                    <span className="cs">&quot;Clareza (Java 25 + APK + MCP)&quot;</span>
                    {",\n    "}
                    <span className="cs">&quot;LeilõesCaixa (Next.js + FastAPI)&quot;</span>
                    {"\n  ],\n  "}
                    <span className="ck">&quot;foco&quot;</span>
                    {": ["}
                    <span className="cs">&quot;Full-Stack&quot;</span>
                    {", "}
                    <span className="cs">&quot;Agentes IA&quot;</span>
                    {", "}
                    <span className="cs">&quot;MCP&quot;</span>
                    {"]\n}"}
                  </code>
                </pre>
              </aside>
            </div>
          </div>
        </section>

        {/* SEÇÃO 7: FAQ */}
        <section className="editorial-band faq-band" id="duvidas">
          <div className="container faq-split">
            <div>
              <p className="section-label">{"// dúvidas frequentes"}</p>
              <h2 className="section-title">
                RESPOSTAS RÁPIDAS ANTES DA <span className="editorial-accent">CONVERSA</span>
              </h2>
              <p className="section-intro faq-intro">
                Transparência sobre disponibilidade para vagas, projetos sob medida e entregas em produção.
              </p>
              <a href="#contato" className="btn-secondary-light faq-cta">
                Ir para o contato
              </a>
            </div>

            <div className="faq-list">
              {FAQS.map((item, idx) => {
                const expanded = openFaqIdx === idx;
                return (
                  <div key={item.q} className="faq-item">
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={expanded}
                      onClick={() => setOpenFaqIdx(expanded ? null : idx)}
                    >
                      <span>{item.q}</span>
                      <span className="faq-plus" aria-hidden="true">
                        {expanded ? "-" : "+"}
                      </span>
                    </button>
                    {expanded && <div className="faq-answer">{item.a}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SEÇÃO 8: CARTÃO POSTAL DE CONTATO */}
        <section className="editorial-band contact-band" id="contato">
          <div className="container">
            <div className="postcard-shell">
              <div className="postcard-left">
                <p className="section-label">{"// contato direto"}</p>
                <h2 className="postcard-title">
                  AGORA É A SUA VEZ DE <span className="editorial-accent">ESCREVER</span>
                </h2>
                <p className="postcard-sub">
                  Escolha um assunto pronto, preencha seu nome e veja abaixo a prévia exata que abre no WhatsApp ou no seu cliente de e-mail.
                </p>

                <div className="preset-chips" role="group" aria-label="Assuntos rápidos">
                  {(Object.keys(PRESET_MESSAGES) as PresetKey[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      className={`preset-chip ${activePreset === key ? "is-active" : ""}`}
                      onClick={() => {
                        setActivePreset(key);
                        setContactMsg(PRESET_MESSAGES[key].text);
                      }}
                    >
                      {PRESET_MESSAGES[key].label}
                    </button>
                  ))}
                </div>

                <form className="postcard-form" onSubmit={(e) => e.preventDefault()}>
                  <div className="field-group">
                    <label htmlFor="contact-msg">Mensagem</label>
                    <textarea
                      id="contact-msg"
                      rows={3}
                      value={contactMsg}
                      onChange={(e) => setContactMsg(e.target.value)}
                    />
                  </div>
                  <div className="field-group">
                    <label htmlFor="contact-name">Assinado,</label>
                    <input
                      type="text"
                      id="contact-name"
                      placeholder="Seu nome ou empresa"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                    />
                  </div>

                  <div className="wa-preview-box" aria-live="polite">
                    <span className="wa-preview-label">Prévia da mensagem no WhatsApp</span>
                    <p className="wa-preview-text">
                      {trimmedMsg}
                      {trimmedSender && (
                        <>
                          {"\n\nAssinado: "}
                          <span className="wa-token">{trimmedSender}</span>
                        </>
                      )}
                    </p>
                  </div>

                  <div className="postcard-actions">
                    <a
                      href={waHref}
                      className="btn-primary"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Enviar no WhatsApp
                    </a>
                    <a href={mailHref} className="btn-secondary-light">
                      Enviar por E-mail
                    </a>
                    <button
                      type="button"
                      className="btn-copy"
                      onClick={async () => {
                        try {
                          await navigator.clipboard.writeText(PROFILE_META.email);
                          setCopyFeedback(`E-mail copiado: ${PROFILE_META.email}`);
                        } catch {
                          setCopyFeedback(`E-mail: ${PROFILE_META.email}`);
                        }
                      }}
                    >
                      Copiar e-mail
                    </button>
                  </div>
                  <p className="copy-feedback" aria-live="polite">
                    {copyFeedback}
                  </p>
                </form>
              </div>

              <aside className="postcard-right" aria-label="Dados de contato e selo">
                <div className="stamp-box">
                  <span className="stamp-code">BR | RJ</span>
                  <span className="stamp-city">MARICÁ</span>
                  <span className="stamp-year">2026</span>
                </div>

                <div className="postcard-meta">
                  <div>
                    <span className="meta-label">WhatsApp</span>
                    <p className="meta-value">{PROFILE_META.phoneDisplay}</p>
                  </div>
                  <div>
                    <span className="meta-label">E-mail</span>
                    <p className="meta-value">{PROFILE_META.email}</p>
                  </div>
                  <div>
                    <span className="meta-label">SaaS Co-Fundado</span>
                    <p className="meta-value">
                      <a
                        href={PROFILE_META.noriaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-accent-link"
                      >
                        noriasync.com.br
                      </a>
                    </p>
                  </div>
                  <div>
                    <span className="meta-label">Redes &amp; Código</span>
                    <div className="meta-links">
                      <a href={PROFILE_META.githubUrl} target="_blank" rel="noopener noreferrer">
                        GitHub
                      </a>
                      <a href={PROFILE_META.linkedinUrl} target="_blank" rel="noopener noreferrer">
                        LinkedIn
                      </a>
                      <a href="/curriculo.pdf" target="_blank" rel="noopener noreferrer">
                        Currículo PDF
                      </a>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>

      {/* SEÇÃO 9: CRÉDITOS */}
      <footer className="cinema-footer" id="creditos">
        <div className="horizon-glow" aria-hidden="true" />
        <div className="container footer-inner">
          <p className="credits-kicker">Créditos Finais</p>
          <h2 className="credits-title">ARQUITETADO E PROGRAMADO POR WESLEY TELES BASTOS</h2>

          <div className="credits-columns">
            <div>
              <h3>Elenco de Sistemas</h3>
              <p>NORIA (Sócio), Clareza, LeilõesCaixa, Projeto-MCP-N8N, Projeto Dark, TransFlow, Chat WebSockets + Redis, Sua Loja.</p>
            </div>
            <div>
              <h3>Tecnologias da Cena</h3>
              <p>Next.js 15 App Router, TypeScript, React 19, Three.js WebGL, Vercel ISR + Serverless, OpenGraph Dinâmico e Analytics.</p>
            </div>
            <div>
              <h3>Base Operacional</h3>
              <p>Maricá, Rio de Janeiro, Brasil — Co-Fundador @ NORIA e Engenharia de Software (UniVassouras, Ago 2023 – Ago 2027).</p>
            </div>
          </div>

          <div className="footer-bottom">
            <div className="footer-links">
              <a href={PROFILE_META.noriaUrl} target="_blank" rel="noopener noreferrer">
                NORIA SaaS
              </a>
              <a href={PROFILE_META.githubUrl} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a href={PROFILE_META.linkedinUrl} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href="/curriculo.pdf" target="_blank" rel="noopener noreferrer">
                Currículo PDF
              </a>
              <a href={`mailto:${PROFILE_META.email}`}>{PROFILE_META.email}</a>
            </div>
            <a href="#inicio" className="back-top-btn">
              Voltar ao topo
            </a>
          </div>
        </div>
      </footer>

      {/* MODAL 1: MAPA DE NAVEGAÇÃO */}
      {mapModalOpen && (
        <div
          className="modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMapModalOpen(false);
          }}
        >
          <div className="modal-panel map-panel" role="dialog" aria-modal="true" aria-labelledby="map-modal-title">
            <div className="modal-head">
              <div>
                <p className="modal-kicker">Diretório Rápido</p>
                <h2 id="map-modal-title">Por onde começar?</h2>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={() => setMapModalOpen(false)}
                aria-label="Fechar mapa"
              >
                Fechar
              </button>
            </div>

            <div className="map-columns">
              <div className="map-col">
                <h3>Seções</h3>
                <ul className="map-list">
                  <li>
                    <a href="#inicio" onClick={() => setMapModalOpen(false)}>
                      Início &amp; Núcleo 3D
                    </a>
                  </li>
                  <li>
                    <a href="#servicos" onClick={() => setMapModalOpen(false)}>
                      Serviços &amp; Especialidades
                    </a>
                  </li>
                  <li>
                    <a href="#projetos" onClick={() => setMapModalOpen(false)}>
                      Arquivo de Projetos
                    </a>
                  </li>
                  <li>
                    <a href="#stack" onClick={() => setMapModalOpen(false)}>
                      Esfera 3D &amp; GitHub ISR
                    </a>
                  </li>
                  <li>
                    <a href="#processo" onClick={() => setMapModalOpen(false)}>
                      Processo em 5 Etapas
                    </a>
                  </li>
                  <li>
                    <a href="#duvidas" onClick={() => setMapModalOpen(false)}>
                      Perguntas Frequentes
                    </a>
                  </li>
                  <li>
                    <a href="#contato" onClick={() => setMapModalOpen(false)}>
                      Cartão Postal de Contato
                    </a>
                  </li>
                </ul>
              </div>
              <div className="map-col">
                <h3>IA, SaaS B2B &amp; Automação</h3>
                <ul className="map-list">
                  {iaProjects.map((p) => (
                    <li key={p.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setMapModalOpen(false);
                          openProjectModalById(p.id);
                        }}
                      >
                        {p.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="map-col">
                <h3>Full-Stack &amp; Backend</h3>
                <ul className="map-list">
                  {fsProjects.map((p) => (
                    <li key={p.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setMapModalOpen(false);
                          openProjectModalById(p.id);
                        }}
                      >
                        {p.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: INSPETOR DE PROJETO */}
      {modalProject && projectModalIndex !== null && (
        <div
          className="modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setProjectModalIndex(null);
          }}
        >
          <div className="modal-panel project-panel" role="dialog" aria-modal="true" aria-labelledby="pm-title">
            <div className="modal-head">
              <div>
                <p className="modal-kicker">
                  {modalProject.categoryLabel} — {modalProject.visibility}
                </p>
                <h2 id="pm-title">{modalProject.name}</h2>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={() => setProjectModalIndex(null)}
                aria-label="Fechar ficha do projeto"
              >
                Fechar
              </button>
            </div>

            <div className="pm-body">
              <div className="pm-visual">
                <ProjectSchematic kind={modalProject.artKind} />
              </div>
              <div className="pm-details">
                <p className="pm-summary">{modalProject.pitch}</p>
                <div className="pm-highlights">
                  <h3>Arquitetura &amp; Entregas</h3>
                  <ul>
                    {modalProject.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
                <div className="pm-stack">
                  {modalProject.stack.map((tech) => (
                    <span key={tech} className="project-tag">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="pm-links">
                  {modalProject.liveUrl && (
                    <a
                      href={modalProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                    >
                      Abrir Deploy ao Vivo
                    </a>
                  )}
                  {modalProject.repoUrl ? (
                    <a
                      href={modalProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary-light"
                    >
                      Abrir GitHub
                    </a>
                  ) : (
                    <span className="project-tag">Repositório privado em produção</span>
                  )}
                </div>
              </div>
            </div>

            <div className="pm-nav">
              <button
                type="button"
                className="btn-secondary-light"
                onClick={() =>
                  setProjectModalIndex((projectModalIndex - 1 + PROJECTS.length) % PROJECTS.length)
                }
              >
                Anterior
              </button>
              <span className="pm-counter">
                {(projectModalIndex % PROJECTS.length) + 1} / {PROJECTS.length}
              </span>
              <button
                type="button"
                className="btn-secondary-light"
                onClick={() => setProjectModalIndex((projectModalIndex + 1) % PROJECTS.length)}
              >
                Próximo
              </button>
            </div>
          </div>
        </div>
      )}

      <ConciergeWidget />
    </>
  );
}
