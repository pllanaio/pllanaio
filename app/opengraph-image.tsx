import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { homeCopy } from "@/components/home/copy";

const [topic, headline, accent] = homeCopy.de.slides[0];

export const alt = `Leon Pllana IT-Solutions – ${headline} ${accent}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  // ImageResponse supports JPEG and PNG, but not the homepage's AVIF.
  const [logo, loop] = await Promise.all([
    readFile(join(process.cwd(), "public/logo.png"), "base64"),
    readFile(join(process.cwd(), "public/home/loop-share.jpg"), "base64"),
  ]);

  return new ImageResponse(
    <div style={{
      ...size,
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      padding: "55px 64px",
      backgroundColor: "#000",
      color: "#fff",
    }}>
      <div style={{
        position: "absolute", right: 20, top: 45, width: 540, height: 540,
        backgroundImage: `url(data:image/jpeg;base64,${loop})`,
      }} />
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{
          width: 51, height: 58, backgroundImage: `url(data:image/png;base64,${logo})`,
          backgroundSize: "107px 107px", backgroundPosition: "-29px -24px", backgroundRepeat: "no-repeat",
        }} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 32, letterSpacing: "-1.4px", WebkitTextStroke: "1px white" }}>Leon Pllana</div>
          <div style={{ fontSize: 13, letterSpacing: "4.5px", marginTop: 3 }}>IT-SOLUTIONS</div>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 17, fontSize: 17, letterSpacing: "3.2px", marginBottom: 27 }}>
          <div style={{ width: 52, height: 4, backgroundColor: "#234bff" }} />
          {topic.toUpperCase()}
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 80, letterSpacing: "-3.1px", lineHeight: 1.05 }}>
          <div style={{ WebkitTextStroke: "2px white" }}>{headline}</div>
          <div style={{ color: "transparent", backgroundImage: "linear-gradient(155deg, #eaedff, #435eff)", backgroundClip: "text" }}>
            {accent}
          </div>
        </div>
      </div>
      <div style={{ fontSize: 23, letterSpacing: "-.5px", color: "#c9cbd6" }}>pllana.io</div>
    </div>,
    size,
  );
}
