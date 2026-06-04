import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — ${profile.roles.join(" · ")}`;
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
          justifyContent: "space-between",
          padding: "72px 80px",
          background:
            "radial-gradient(1100px 700px at 18% 12%, rgba(126,152,184,0.22), transparent 60%), radial-gradient(900px 600px at 100% 100%, rgba(126,152,184,0.14), transparent 55%), linear-gradient(140deg, #15171b 0%, #0b0c0e 100%)",
          color: "#e9e7e2",
          fontFamily: "sans-serif",
        }}
      >
        {/* blueprint grid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(126,152,184,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(126,152,184,0.10) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            display: "flex",
          }}
        />

        {/* top row — availability */}
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 12, height: 12, borderRadius: 99, background: "#34d399" }} />
          <div
            style={{
              fontSize: 22,
              letterSpacing: 6,
              textTransform: "uppercase",
              color: "rgba(233,231,226,0.7)",
            }}
          >
            Available for opportunities
          </div>
        </div>

        {/* name + roles */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 150,
              fontWeight: 700,
              lineHeight: 0.92,
              letterSpacing: -4,
              display: "flex",
            }}
          >
            {profile.name}
          </div>
          <div
            style={{
              marginTop: 26,
              fontSize: 34,
              fontWeight: 600,
              color: "#a9c0dc",
              display: "flex",
            }}
          >
            {profile.roles.join("  ·  ")}
          </div>
        </div>

        {/* bottom — statement + location */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.35,
              maxWidth: 760,
              color: "rgba(233,231,226,0.82)",
              display: "flex",
            }}
          >
            I architect and ship complete systems on AWS — accelerated by AI.
          </div>
          <div
            style={{
              fontSize: 24,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "rgba(233,231,226,0.55)",
              display: "flex",
            }}
          >
            {profile.location}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
