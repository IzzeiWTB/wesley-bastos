import { ImageResponse } from "next/og";
import { PROJECTS } from "@/data/portfolio";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function ProjectOpenGraphImage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug) ?? PROJECTS[0];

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
            "radial-gradient(circle at 85% 20%, rgba(16, 185, 129, 0.22) 0%, transparent 45%), radial-gradient(circle at 12% 85%, rgba(245, 158, 11, 0.14) 0%, transparent 42%)",
          color: "#fafafa",
          fontFamily: "sans-serif"
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "24px", fontWeight: 700 }}>
            <span style={{ color: "#10b981" }}>wesley-bastos.vercel.app</span>
            <span style={{ color: "#52525b" }}>/projetos/{project.slug}</span>
          </div>
          <div
            style={{
              display: "flex",
              padding: "9px 18px",
              borderRadius: "999px",
              border: "1px solid rgba(16, 185, 129, 0.45)",
              backgroundColor: "rgba(16, 185, 129, 0.12)",
              color: "#34d399",
              fontSize: "19px",
              fontWeight: 700
            }}
          >
            {project.pt.categoryLabel}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ display: "flex", fontSize: "22px", color: "#fbbf24", fontWeight: 700 }}>
            Estudo de Caso &amp; Arquitetura · {project.pt.visibility}
          </div>
          <div style={{ display: "flex", fontSize: "58px", fontWeight: 800, lineHeight: 1.06, letterSpacing: "-1px" }}>
            {project.pt.name}
          </div>
          <div style={{ display: "flex", fontSize: "25px", color: "#a1a1aa", maxWidth: "980px", lineHeight: 1.38 }}>
            {project.pt.pitch}
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          {project.stack.slice(0, 6).map((tech) => (
            <div
              key={tech}
              style={{
                display: "flex",
                padding: "9px 16px",
                borderRadius: "999px",
                backgroundColor: "#18181c",
                border: "1px solid rgba(255, 255, 255, 0.14)",
                color: "#fafafa",
                fontSize: "19px",
                fontWeight: 600
              }}
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
