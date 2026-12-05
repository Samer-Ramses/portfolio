import { ImageResponse } from "next/og";
import { getProjectBySlug, samerData } from "@/data/samer";

export const alt = "Project Case Study";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export function generateStaticParams() {
  return samerData.projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  const title = project?.title ?? samerData.name;
  const tagline = project?.tagline ?? samerData.role;
  const label = project ? `PROJECT ${project.number} · ${project.category}` : "PORTFOLIO";
  const stackText = project ? project.stack.slice(0, 5).join(" · ") : "Next.js · TypeScript";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F0F5FA",
          color: "#0F1D2E",
          padding: "64px",
          fontFamily: "sans-serif",
          borderTop: "14px solid #255D96",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "2px solid #C2D4E6",
            paddingBottom: "24px",
            fontSize: "20px",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#255D96",
          }}
        >
          <span>{label}</span>
          <span>{samerData.name}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "72px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              color: "#0F1D2E",
            }}
          >
            {title}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "28px",
              color: "#506378",
              lineHeight: 1.35,
            }}
          >
            {tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #C2D4E6",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#255D96",
            fontWeight: 600,
          }}
        >
          <span>{stackText}</span>
          <span style={{ color: "#506378", fontWeight: 400 }}>{project?.role ?? ""}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
