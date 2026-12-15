import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Lock } from "lucide-react";
import { ArchitectureExplorer } from "@/components/ArchitectureExplorer";
import { PROJECTS } from "@/data/portfolio";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Projeto não encontrado" };

  return {
    title: `${project.pt.shortName} — Wesley Teles Bastos`,
    description: project.pt.pitch,
    openGraph: {
      title: `${project.pt.name} — Wesley Teles Bastos`,
      description: project.pt.pitch,
      type: "article"
    }
  };
}

export default async function ProjectCasePage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = PROJECTS[index];
  const prevProject = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <div className="case-shell">
      <header className="v3-topbar">
        <div className="v3-container v3-topbar-inner">
          <Link href="/" className="v3-back-link">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Voltar ao portfólio</span>
          </Link>
          <div className="case-top-actions">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="v3-btn-accent"
              >
                <span>Abrir em Produção</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="v3-btn-ghost"
              >
                <span>GitHub</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ) : (
              <span className="v3-pill-badge">
                <Lock size={12} aria-hidden="true" />
                <span>Repositório privado</span>
              </span>
            )}
          </div>
        </div>
      </header>

      <main className="v3-container case-main">
        <div className="case-hero">
          <div className="case-meta-line">
            <span className="v3-pill-accent">{project.pt.categoryLabel}</span>
            <span className="v3-pill-badge">{project.pt.visibility}</span>
          </div>
          <h1 className="case-title">{project.pt.name}</h1>
          <p className="case-pitch">{project.pt.pitch}</p>
          <div className="case-stack-row">
            {project.stack.map((item) => (
              <span key={item} className="v3-stack-tag">
                {item}
              </span>
            ))}
          </div>
        </div>

        <section className="case-grid-2" aria-label="Problema e solução">
          <article className="case-card">
            <span className="v3-kicker">Desafio de Engenharia</span>
            <p className="case-card-copy">{project.pt.problem}</p>
          </article>
          <article className="case-card">
            <span className="v3-kicker">Arquitetura Aplicada</span>
            <p className="case-card-copy">{project.pt.solution}</p>
          </article>
        </section>

        <section className="case-arch-section" aria-labelledby="arch-heading">
          <div className="case-section-head">
            <span className="v3-kicker">Diagrama Interativo</span>
            <h2 id="arch-heading" className="v3-h2">
              Clique em cada bloco para inspecionar a camada
            </h2>
          </div>
          <ArchitectureExplorer nodes={project.architectureNodes} lang="pt" />
        </section>

        <section className="case-card" aria-labelledby="highlights-heading">
          <span className="v3-kicker">Entregas &amp; Decisões Verificadas</span>
          <h2 id="highlights-heading" className="case-sub-title">
            O que roda neste sistema
          </h2>
          <ul className="case-bullets">
            {project.pt.bullets.map((bullet) => (
              <li key={bullet}>
                <CheckCircle2 size={16} className="case-bullet-icon" aria-hidden="true" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </section>

        <nav className="case-pager" aria-label="Navegar entre projetos">
          <Link href={`/projetos/${prevProject.slug}`} className="case-pager-link">
            <ArrowLeft size={16} aria-hidden="true" />
            <div>
              <span className="case-pager-dir">Anterior</span>
              <strong>{prevProject.pt.shortName}</strong>
            </div>
          </Link>
          <Link href={`/projetos/${nextProject.slug}`} className="case-pager-link case-pager-next">
            <div>
              <span className="case-pager-dir">Próximo</span>
              <strong>{nextProject.pt.shortName}</strong>
            </div>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </nav>
      </main>
    </div>
  );
}
