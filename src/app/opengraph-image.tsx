import { ImageResponse } from "next/og";

import { siteConfig } from "@/lib/data";

export const alt = `${siteConfig.name} — ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Open Graph card generated at build time (no binary asset to maintain).
 * Sub-chromatic graphite (#141518) canvas with silver typography.
 */
export default function OpenGraphImage() {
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
          backgroundColor: "#141518",
          backgroundImage:
            "radial-gradient(circle at 50% 0%, rgba(244,245,247,0.10), transparent 55%), radial-gradient(circle at 100% 100%, rgba(244,245,247,0.05), transparent 50%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
            marginBottom: "40px",
          }}
        >
          <div
            style={{
              width: "72px",
              height: "72px",
              borderRadius: "18px",
              background: "linear-gradient(180deg, #FAFBFC, #8F96A3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#15161A",
              fontSize: "40px",
              fontWeight: 700,
            }}
          >
            A
          </div>
          <div
            style={{
              color: "#94a3b8",
              fontSize: "28px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            Portfolio
          </div>
        </div>

        <div
          style={{
            fontSize: "88px",
            fontWeight: 700,
            color: "#F8FAFC",
            letterSpacing: "-0.03em",
            marginBottom: "24px",
          }}
        >
          {siteConfig.name}
        </div>

        <div
          style={{
            fontSize: "36px",
            color: "#C9CED8",
            marginBottom: "40px",
          }}
        >
          AI Engineer • Full-Stack Developer • Automation Specialist
        </div>

        <div
          style={{
            display: "flex",
            gap: "14px",
          }}
        >
          {["AI/ML", "Next.js", "Automation", "Cloud"].map((tag) => (
            <div
              key={tag}
              style={{
                padding: "10px 24px",
                borderRadius: "999px",
                border: "1px solid rgba(248,250,252,0.25)",
                color: "#F8FAFC",
                fontSize: "24px",
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
