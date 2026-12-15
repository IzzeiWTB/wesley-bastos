import { ImageResponse } from "next/og";

export const alt = "Wesley Teles Bastos — Co-Fundador @ NORIA | Full-Stack, IA & MCP";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const STACK_CHIPS = ["Next.js 15", "Java 25", "Python / FastAPI", "PostgreSQL", "Protocolo MCP"];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 68px",
          backgroundColor: "#09090b",
          backgroundImage:
            "radial-gradient(circle at 86% 18%, rgba(16, 185, 129, 0.22) 0%, transparent 45%), radial-gradient(circle at 12% 88%, rgba(245, 158, 11, 0.14) 0%, transparent 44%)",
          color: "#fafafa",
          fontFamily: "sans-serif"
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "24px", fontWeight: 800 }}>
            <span style={{ color: "#10b981" }}>wesley</span>
            <span style={{ color: "#52525b" }}>/</span>
            <span>bastos</span>
          </div>
          <div
            style={{
              display: "flex",
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid rgba(16, 185, 129, 0.45)",
              backgroundColor: "rgba(16, 185, 129, 0.12)",
              color: "#34d399",
              fontSize: "20px",
              fontWeight: 700
            }}
          >
            noriasync.com.br · Maricá, RJ
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ display: "flex", fontSize: "22px", color: "#34d399", fontWeight: 700 }}>
            Co-Fundador @ NORIA · Engenharia Full-Stack, IA &amp; MCP
          </div>
          <div style={{ display: "flex", fontSize: "72px", fontWeight: 800, lineHeight: 1.02, letterSpacing: "-1.5px" }}>
            Wesley Teles Bastos
          </div>
          <div style={{ display: "flex", fontSize: "27px", color: "#a1a1aa", maxWidth: "960px", lineHeight: 1.35 }}>
            Simulador ao vivo da NORIA, arquitetura interativa de sistemas e telemetria real em produção.
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
          {STACK_CHIPS.map((chip) => (
            <div
              key={chip}
              style={{
                display: "flex",
                padding: "10px 18px",
                borderRadius: "999px",
                backgroundColor: "#18181c",
                border: "1px solid rgba(255, 255, 255, 0.14)",
                color: "#fafafa",
                fontSize: "20px",
                fontWeight: 600
              }}
            >
              {chip}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
