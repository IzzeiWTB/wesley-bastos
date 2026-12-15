import type { Metadata } from "next";
import { Barlow_Condensed, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-display"
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body"
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-mono"
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://wesley-bastos.vercel.app");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Wesley Teles Bastos — Co-Fundador @ NORIA | Full-Stack, IA & MCP",
  description:
    "Portfólio em Next.js + WebGL 3D de Wesley Teles Bastos: Co-Fundador da NORIA (noriasync.com.br), Desenvolvedor Full-Stack (Java 25, Python, Next.js, TypeScript), agentes de IA e servidores MCP.",
  openGraph: {
    title: "Wesley Teles Bastos — Co-Fundador @ NORIA | Full-Stack & IA",
    description:
      "SaaS B2B em produção (NORIA), plataforma Clareza (Java 25 + MCP), APIs assíncronas e portfólio interativo 3D na Vercel.",
    type: "website",
    locale: "pt_BR",
    siteName: "Wesley Teles Bastos — Portfólio"
  },
  twitter: {
    card: "summary_large_image",
    title: "Wesley Teles Bastos — Co-Fundador @ NORIA | Full-Stack & IA",
    description:
      "SaaS B2B em produção, APIs Java/Python/Next.js, agentes de IA via protocolo MCP e Three.js WebGL."
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={`${barlowCondensed.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
