import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** Shared social-sharing card used by the home page and each case study. */
export function ogImage({
  eyebrow,
  title,
  subtitle,
  footer,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  footer: string;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(circle at 85% 0%, #1d2612 0%, #111315 55%)",
          color: "#f4f5f0",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 3, textTransform: "uppercase", color: "#a6adb2" }}>
          <span style={{ color: "#a3ff38" }}>●</span>&nbsp;&nbsp;{eyebrow}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize: 76, lineHeight: 1.05, maxWidth: 980, letterSpacing: -2 }}>{title}</div>
          {subtitle && (
            <div style={{ display: "flex", fontSize: 34, lineHeight: 1.35, maxWidth: 960, color: "#a6adb2" }}>
              {subtitle}
            </div>
          )}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #343b40",
            paddingTop: 28,
            fontSize: 26,
            color: "#a6adb2",
          }}
        >
          <span style={{ color: "#f4f5f0" }}>David Owino</span>
          <span>{footer}</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
