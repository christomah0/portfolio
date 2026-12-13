import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const alt = `${siteConfig.name} – ${siteConfig.jobTitle}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#f8fafc",
          color: "#0f172a",
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 700 }}>{siteConfig.name}</div>
        <div style={{ fontSize: 40, marginTop: 24, color: "#475569" }}>
          {siteConfig.jobTitle}
        </div>
        <div style={{ fontSize: 28, marginTop: 48, color: "#64748b" }}>
          {siteConfig.skills.slice(0, 6).join(" · ")}
        </div>
      </div>
    ),
    size
  );
}
