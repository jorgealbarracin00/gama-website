import sharp from "sharp";
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { features } from "@/registry";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "GAMA Dynamics · Apps, business software and games";
export default async function Image() {
  const icons = await Promise.all(
    features.map(async (p) => ({
      name: p.name,
      src:
        "data:image/png;base64," +
        (
          await sharp(await readFile("public" + p.icon))
            .resize(128, 128)
            .png()
            .toBuffer()
        ).toString("base64"),
    })),
  );
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        background: "linear-gradient(115deg,#ecfbff,#dbedff,#e9dcff)",
        flexDirection: "column",
        padding: 70,
        color: "#103654",
        justifyContent: "space-between",
      }}
    >
      <span style={{ fontSize: 32 }}>GAMA DYNAMICS</span>
      <span style={{ fontSize: 84, letterSpacing: -5 }}>
        Everyday apps. Serious play.
      </span>
      <div style={{ display: "flex", gap: 35 }}>
        {icons.map((i) => (
          <div
            key={i.name}
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 26,
              gap: 16,
            }}
          >
            <img
              alt=""
              width={92}
              height={92}
              style={{ borderRadius: 21 }}
              src={i.src}
            />
            {i.name}
          </div>
        ))}
      </div>
    </div>,
    size,
  );
}
