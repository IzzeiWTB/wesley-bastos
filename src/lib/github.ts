export interface GitHubRepoSummary {
  name: string;
  description: string;
  language: string;
  url: string;
  stars: number;
  pushedAt: string;
}

export interface GitHubTelemetry {
  source: "live" | "fallback";
  publicRepos: number;
  followers: number;
  topLanguages: string[];
  recentRepos: GitHubRepoSummary[];
  syncedAt: string;
}

const FALLBACK_REPOS: GitHubRepoSummary[] = [
  {
    name: "Controle-Despesas-Mensais",
    description: "Clareza — App financeiro self-hosted (Java 25, Spring Boot, Neon PostgreSQL, PWA/Android & MCP).",
    language: "Java",
    url: "https://github.com/IzzeiWTB/Controle-Despesas-Mensais",
    stars: 0,
    pushedAt: "2026-12-15"
  },
  {
    name: "Portfolio",
    description: "Versão estática em Three.js/HTML/CSS publicada no GitHub Pages.",
    language: "JavaScript",
    url: "https://github.com/IzzeiWTB/Portfolio",
    stars: 0,
    pushedAt: "2026-12-15"
  },
  {
    name: "Transflow",
    description: "Backend assíncrono em Python/FastAPI com RabbitMQ, FastStream, Redis e MongoDB.",
    language: "Python",
    url: "https://github.com/IzzeiWTB/Transflow",
    stars: 0,
    pushedAt: "2025-12-01"
  },
  {
    name: "Integra-o-Redis-Chat-FastAPI-MongoDB-",
    description: "Chat em tempo real via FastAPI WebSockets + Redis Pub/Sub + MongoDB.",
    language: "Python",
    url: "https://github.com/IzzeiWTB/Integra-o-Redis-Chat-FastAPI-MongoDB-",
    stars: 0,
    pushedAt: "2025-11-18"
  },
  {
    name: "Loja-de-Roupa",
    description: "E-commerce full-stack em Next.js, TypeScript e Supabase.",
    language: "TypeScript",
    url: "https://github.com/IzzeiWTB/Loja-de-Roupa",
    stars: 0,
    pushedAt: "2025-10-20"
  }
];

interface RawGitHubUser {
  public_repos?: number;
  followers?: number;
}

interface RawGitHubRepo {
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  stargazers_count?: number;
  pushed_at?: string;
  fork?: boolean;
}

export async function getGitHubTelemetry(): Promise<GitHubTelemetry> {
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "wesley-bastos-portfolio-vercel"
  };

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch("https://api.github.com/users/IzzeiWTB", {
        headers,
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(4000)
      }),
      fetch("https://api.github.com/users/IzzeiWTB/repos?sort=pushed&per_page=10", {
        headers,
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(4000)
      })
    ]);

    if (!userRes.ok || !reposRes.ok) {
      throw new Error(`GitHub status ${userRes.status}/${reposRes.status}`);
    }

    const user = (await userRes.json()) as RawGitHubUser;
    const rawRepos = (await reposRes.json()) as RawGitHubRepo[];

    const ownRepos = rawRepos.filter((r) => !r.fork && r.name.toLowerCase() !== "izzeiwtb");
    const langCounts = new Map<string, number>();
    for (const repo of ownRepos) {
      if (repo.language) {
        langCounts.set(repo.language, (langCounts.get(repo.language) ?? 0) + 1);
      }
    }

    const topLanguages = [...langCounts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([lang]) => lang);

    const recentRepos: GitHubRepoSummary[] = (ownRepos.length > 0 ? ownRepos : [])
      .slice(0, 6)
      .map((r) => ({
        name: r.name,
        description: r.description || "Repositório público no GitHub de Wesley Bastos.",
        language: r.language || "Multi-stack",
        url: r.html_url,
        stars: r.stargazers_count ?? 0,
        pushedAt: (r.pushed_at || "").slice(0, 10)
      }));

    return {
      source: "live",
      publicRepos: user.public_repos ?? 38,
      followers: user.followers ?? 0,
      topLanguages:
        topLanguages.length > 0 ? topLanguages : ["TypeScript", "Java", "Python", "JavaScript"],
      recentRepos: recentRepos.length > 0 ? recentRepos : FALLBACK_REPOS,
      syncedAt: new Date().toISOString()
    };
  } catch {
    return {
      source: "fallback",
      publicRepos: 38,
      followers: 0,
      topLanguages: ["Java", "Python", "TypeScript", "Next.js"],
      recentRepos: FALLBACK_REPOS,
      syncedAt: new Date().toISOString()
    };
  }
}
