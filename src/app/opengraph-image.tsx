import { ImageResponse } from "next/og";
import { release } from "@/data/release";

export const alt = "Plug — a database-agnostic query language and runtime";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#171717",
          color: "#F8FAFC",
          padding: "72px 80px",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -140,
            right: -100,
            width: 520,
            height: 520,
            borderRadius: 9999,
            background: "rgba(163, 230, 53, 0.12)",
            display: "flex",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              borderRadius: 10,
              border: "1px solid rgba(163, 230, 53, 0.4)",
              background: "rgba(163, 230, 53, 0.12)",
              color: "#A3E635",
              padding: "10px 18px",
              fontSize: 24,
            }}
          >
            {release.version} · {release.channel}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: "-0.04em" }}>
            Plug
          </div>
          <div style={{ display: "flex", fontSize: 48, fontWeight: 600, letterSpacing: "-0.02em" }}>
            One query language.
            <span style={{ color: "#A3E635", marginLeft: 14 }}>Any database.</span>
          </div>
          <div style={{ fontSize: 26, color: "#A3A3A3" }}>
            Mock · PostgreSQL · MongoDB — one chained .plug script, validated plans, native execution.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #262626",
            paddingTop: 28,
            fontSize: 22,
            color: "#A3A3A3",
            fontFamily: "monospace",
          }}
        >
          <span>github.com/vaydar-2/plug</span>
          <span style={{ color: "#A3E635" }}>plug.connect(driver: ...)</span>
        </div>
      </div>
    ),
    size
  );
}
