# AGENTS.md — Portfólio Next.js 15 + Vercel (`IzzeiWTB/wesley-bastos`)

Contexto técnico do repositório do portfólio oficial na Vercel (**`https://wesley-bastos.vercel.app`**) de **Wesley Teles Bastos**.

## 1. Stack & Arquitetura
- **Framework:** Next.js 15 App Router + React 19 + TypeScript.
- **3D WebGL:** `three` empacotado localmente (`src/components/HeroCanvas.tsx` e `src/components/TechGlobe3D.tsx`, ambos com fallback 2D).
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

## 5. Em Andamento Agora (Redesign V3 — Obsidian Precision)
- **Status:** `Em execução — preparando dependências e arquitetura V3` (`lucide-react` + `framer-motion`).
- **Escopo V3 em construção:**
  - Novo tema **Obsidian Precision** (`Plus Jakarta Sans` + `JetBrains Mono`, `#09090b` + `#10b981`) com alternância `PT-BR / EN`, lente **Recrutador / Cliente B2B** e `HeroField3D`.
  - **Simulador ao vivo da NORIA** direto na home (cenários -> IA SDR `< 30s` -> CRM Kanban -> handoff 1 clique).
  - **Páginas `/projetos/[slug]`** com `ArchitectureExplorer` clicável e `/projetos/[slug]/opengraph-image`.
  - **Rota `/api/status`** (health/latência em `ms` de produção com cache `s-maxage=300`) + Concierge IA bilíngue (`/api/chat`).
- **Como continuar:** rodar `npm install lucide-react framer-motion`, implementar arquivos V3, validar `npm run build` + smoke test local, enviar para `main` de `IzzeiWTB/wesley-bastos` (auto-deploy Vercel), verificar rotas e capturas desktop/mobile e atualizar esta seção para concluído.

## 6. Estado Base Anterior & O Que Finalizar
- **Feito e verificado anteriormente (`https://wesley-bastos.vercel.app`):** deploy V2 `READY` na Vercel, `HTTP 200` em `/`, `/opengraph-image`, `/curriculo.pdf` e `POST /api/chat`.
- **Opcional agora:** adicionar `GEMINI_API_KEY` nas Environment Variables do projeto `wesley-bastos` na Vercel e atualizar os links do LinkedIn/GitHub/CV para `https://wesley-bastos.vercel.app`.
