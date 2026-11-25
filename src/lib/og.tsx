import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

interface OgInput {
  title: string;
  kicker?: string;
  brand: string;
}

const asset = (name: string) => fs.readFileSync(path.join(process.cwd(), "src/assets", name));

const fonts = [
  { name: "Geist", data: asset("Geist-Regular.ttf"), style: "normal" as const, weight: 400 as const },
  { name: "Geist", data: asset("Geist-Bold.ttf"), style: "normal" as const, weight: 700 as const },
  { name: "DroidKufi", data: asset("DroidKufi-Regular.ttf"), style: "normal" as const, weight: 400 as const },
  { name: "DroidKufi", data: asset("DroidKufi-Bold.ttf"), style: "normal" as const, weight: 700 as const },
];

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
          fontFamily: "Geist, DroidKufi",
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
    { ...ogSize, fonts },
  );
}
