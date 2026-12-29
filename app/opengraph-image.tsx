import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { homeCopy } from "@/components/home/copy";

const [, headline, accent] = homeCopy.de.slides[0];

export const alt = `Leon Pllana IT-Solutions – ${headline} ${accent}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  // ImageResponse supports JPEG and PNG, but not the homepage's AVIF.
  const [logo, stack] = await Promise.all([
    readFile(join(process.cwd(), "public/icon.png"), "base64"),
    readFile(join(process.cwd(), "public/home/stack-share.jpg"), "base64"),
  ]);

  return new ImageResponse(
    <div style={{
      ...size,
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      padding: "55px 64px",
      backgroundColor: "#06060a",
      color: "#fff",
    }}>
      <div style={{
        position: "absolute", right: 0, top: 15, width: 600, height: 600, backgroundSize: "600px 600px",
        backgroundImage: `url(data:image/jpeg;base64,${stack})`,
      }} />
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{
          width: 57, height: 57, backgroundImage: `url(data:image/png;base64,${logo})`,
          backgroundSize: "57px 57px", backgroundRepeat: "no-repeat",
        }} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 32, letterSpacing: "-1.4px", WebkitTextStroke: "1px white" }}>Leon Pllana</div>
          <div style={{ fontSize: 13, letterSpacing: "4.5px", marginTop: 3 }}>IT-SOLUTIONS</div>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 17, fontSize: 17, letterSpacing: "3.2px", marginBottom: 27 }}>
          <div style={{ width: 52, height: 4, backgroundColor: "#bdabff" }} />
          IT-BERATUNG &amp; DIGITALISIERUNG
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 88, letterSpacing: "-3.1px", lineHeight: 1.05 }}>
          <div style={{ WebkitTextStroke: "2px white" }}>{headline}</div>
          <div style={{ color: "transparent", backgroundImage: "linear-gradient(155deg, #decdff, #926bfa)", backgroundClip: "text" }}>
            {accent}
          </div>
        </div>
      </div>
      <div style={{ fontSize: 23, letterSpacing: "-.5px", color: "#c9cbd6" }}>pllana.io</div>
    </div>,
    size,
  );
}
