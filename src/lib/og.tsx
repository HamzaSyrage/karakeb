import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

interface OgInput {
  title: string;
  kicker?: string;
  brand: string;
}

export function renderOg({ title, kicker, brand }: OgInput) {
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
          background: "#0b0b0c",
          color: "#ececec",
        }}
      >
        <div style={{ fontSize: 30, color: "#60a5fa", display: "flex" }}>
          {kicker ?? ""}
        </div>
        <div
          style={{
            fontSize: title.length > 48 ? 62 : 78,
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: -2,
            display: "flex",
          }}
        >
          {title}
        </div>
        <div style={{ fontSize: 32, color: "#9a9aa3", display: "flex" }}>{brand}</div>
      </div>
    ),
    ogSize,
  );
}
