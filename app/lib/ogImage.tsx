import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE } from "./siteContent";

export const OG_SIZE = { width: 1200, height: 630 };

const TAGS = [
  { label: "SEO", color: "#22d3ee" },
  { label: "Google & Meta Ads", color: "#f472b6" },
  { label: "Web Development", color: "#a3e635" },
  { label: "Branding & Video", color: "#facc15" },
];

/** Social share card, rendered once at build time. */
export async function renderOgImage() {
  const logo = await readFile(join(process.cwd(), "public/logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#0c0a1d",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(139,92,246,0.55), transparent 45%), radial-gradient(circle at 10% 95%, rgba(34,211,238,0.35), transparent 45%)",
          color: "#f4f2ff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={84} height={84} alt="" style={{ borderRadius: 18, border: "3px solid #efeaff" }} />
          <div style={{ display: "flex", fontSize: 40, fontWeight: 800 }}>
            MrGFX<span style={{ color: "#8b5cf6" }}>Lab</span>&nbsp;India
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 70, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>Digital Marketing &amp;</div>
          <div style={{ fontSize: 70, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, color: "#22d3ee" }}>
            Web Development Agency
          </div>
          <div style={{ marginTop: 18, fontSize: 32, color: "#a9a4d1" }}>
            {`${SITE.city}, ${SITE.region}, ${SITE.country}`}
          </div>
        </div>

        <div style={{ display: "flex", gap: 16 }}>
          {TAGS.map((t) => (
            <div
              key={t.label}
              style={{
                display: "flex",
                padding: "12px 24px",
                borderRadius: 999,
                border: "3px solid #efeaff",
                background: t.color,
                color: "#14112b",
                fontSize: 26,
                fontWeight: 700,
                boxShadow: "5px 5px 0 0 #efeaff",
              }}
            >
              {t.label}
            </div>
          ))}
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
