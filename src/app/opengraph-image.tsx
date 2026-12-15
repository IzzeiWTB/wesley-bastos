import { ImageResponse } from "next/og";

export const alt = "Wesley Teles Bastos — Co-Fundador @ NORIA | Full-Stack, IA & MCP";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const STACK_CHIPS = ["Java 25", "Python / FastAPI", "Next.js 15", "PostgreSQL", "Protocolo MCP"];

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
          padding: "58px 68px",
          backgroundColor: "#05070e",
          backgroundImage:
            "radial-gradient(circle at 86% 18%, rgba(0, 240, 255, 0.22) 0%, transparent 45%), radial-gradient(circle at 14% 88%, rgba(255, 77, 26, 0.22) 0%, transparent 48%)",
          color: "#f4f7fb",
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
            <span style={{ color: "#00f0ff" }}>WESLEY</span>
            <span style={{ color: "#ff4d1a" }}>/</span>
            <span>BASTOS</span>
          </div>
          <div
            style={{
              display: "flex",
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid rgba(0, 240, 255, 0.45)",
              backgroundColor: "rgba(0, 240, 255, 0.1)",
              color: "#00f0ff",
              fontSize: "20px",
              fontWeight: 700
            }}
          >
            noriasync.com.br · Maricá, RJ
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "22px",
              color: "#ff8a6b",
              fontWeight: 700,
              letterSpacing: "1px"
            }}
          >
            CO-FUNDADOR @ NORIA · FULL-STACK, IA &amp; MCP
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "74px",
              fontWeight: 900,
              lineHeight: 0.98,
              letterSpacing: "-1px"
            }}
          >
            WESLEY TELES BASTOS
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "28px",
              color: "#98a7bf",
              maxWidth: "960px",
              lineHeight: 1.35
            }}
          >
            SaaS B2B em produção, APIs de alta concorrência, agentes de IA conectados via MCP e WebGL 3D.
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
                backgroundColor: "#121a2d",
                border: "1px solid rgba(139, 155, 180, 0.35)",
                color: "#f4f7fb",
                fontSize: "20px",
                fontWeight: 700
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
