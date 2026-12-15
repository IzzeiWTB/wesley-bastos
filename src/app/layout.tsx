import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans"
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
    "Engenharia de software em produção: NORIA (SaaS B2B de WhatsApp Oficial & IA), Clareza (Java 25 + MCP), simulador ao vivo, estudos de arquitetura e telemetria real na Vercel.",
  openGraph: {
    title: "Wesley Teles Bastos — Co-Fundador @ NORIA | Full-Stack & IA",
    description:
      "Simulador ao vivo da NORIA, estudos de caso interativos (/projetos/[slug]), telemetria em tempo real e Concierge IA.",
    type: "website",
    locale: "pt_BR",
    siteName: "Wesley Teles Bastos"
  },
  twitter: {
    card: "summary_large_image",
    title: "Wesley Teles Bastos — Co-Fundador @ NORIA | Full-Stack & IA",
    description:
      "SaaS B2B em produção, APIs Java 25/Python/Next.js, protocolo MCP e telemetria ao vivo na Vercel."
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
