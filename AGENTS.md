# AGENTS.md — Portfólio Next.js 15 + Vercel (`IzzeiWTB/wesley-bastos`)

Contexto técnico do repositório do portfólio oficial na Vercel (**`https://wesley-bastos.vercel.app`**) de **Wesley Teles Bastos**.

## 1. Stack & Arquitetura
- **Framework:** Next.js 15 App Router + React 19 + TypeScript.
- **3D WebGL:** `three` empacotado localmente (`src/components/HeroField3D.tsx` e `src/components/TechGlobe3D.tsx`, ambos com fallback 2D).
- **Dados & Telemetria ISR:** `src/data/portfolio.ts` + `src/lib/github.ts` (`export const revalidate = 3600` em `src/app/page.tsx` buscando repositórios públicos de `IzzeiWTB` com fallback seguro).
- **Concierge IA (`/api/chat`):** `src/app/api/chat/route.ts` + `src/lib/concierge.ts` + `src/components/ConciergeWidget.tsx` (usa **Gemini 2.5 Flash** se `GEMINI_API_KEY` estiver configurada na Vercel; caso contrário responde via base verificada `verified-kb`).
- **OpenGraph & Analytics:** `src/app/opengraph-image.tsx` (`1200×630` PNG dinâmico) + `@vercel/analytics/next` em `src/app/layout.tsx`.
- **Currículo:** `public/curriculo.pdf` (1 página A4, `Ago 2023 – Ago 2027`).

## 2. Comandos Locais (Windows PowerShell 5.1)
```powershell
npm install
npm run dev     # http://localhost:3000
npm run build   # valida TypeScript, lint de build e rotas App Router
npm run start   # servidor local de produção
```
*(Configuração Git local recomendada antes de commitar: `git config user.name "Wesley Bastos"; git config user.email "wesleyteles.bastos@gmail.com"`).*

## 3. Variáveis de Ambiente (Vercel)
- `GEMINI_API_KEY` *(opcional)*: habilita respostas generativas com Gemini 2.5 Flash no `/api/chat`.
- `NEXT_PUBLIC_SITE_URL` *(opcional)*: URL canônica para `metadataBase` (já possui fallback automático para `VERCEL_PROJECT_PRODUCTION_URL`).

## 4. Regras de Segurança & Conteúdo
- Nunca linkar repositórios privados `404` (`App_extracao`, `App_extracao_API`, `JIWtech/Projeto-MCP-N8N`).
- Nunca expor a URL privada do Render do Clareza — manter apenas `https://controle-despesas-mensais-rho.vercel.app/`.
- Manter `NORIA` (`https://www.noriasync.com.br`) como projeto principal (*Co-Fundador*) e graduação `UniVassouras (Ago 2023 – Ago 2027)`.

## 5. Estado Atual (V3 — Obsidian Precision em Produção) & O Que Finalizar
- **Feito e verificado (`https://wesley-bastos.vercel.app`, commit `c420f26`):**
  - Redesign completo **Obsidian Precision** (`Plus Jakarta Sans` + `JetBrains Mono`, `#09090b` + `#10b981`) com alternância `PT-BR / EN`, lente **Recrutador / Cliente B2B**, paleta `Ctrl+K` e `HeroField3D`.
  - **Simulador ao vivo da NORIA** (`src/components/NoriaSimulator.tsx`) + **9 páginas `/projetos/[slug]`** com `ArchitectureExplorer` clicável e `/projetos/[slug]/opengraph-image`.
  - **Telemetria ao vivo (`/api/status`)** + GitHub ISR (`src/lib/github.ts`) + Concierge IA bilíngue (`/api/chat`).
  - Verificado `HTTP 200` em `/`, `/projetos/noria`, `/projetos/noria/opengraph-image`, `/api/status`, `/api/chat` e `/curriculo.pdf`, com prints desktop (`1440×900`) e mobile (`390×844`) validados.
- **Sincronização de links & CV concluída:** `public/curriculo.pdf` (`339624` bytes, 1 página A4), `LINKEDIN_COMPLETO.md`, `IzzeiWTB/IzzeiWTB` `README.md` (`df75cfa`) e LinkedIn (`Sobre` + `Em destaque`) atualizados para apontar para `https://wesley-bastos.vercel.app`.
- **Opcional agora:** adicionar `GEMINI_API_KEY` nas Environment Variables do projeto `wesley-bastos` na Vercel.
