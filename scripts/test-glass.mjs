/**
 * Optional pixel test with a local Chromium and playwright-core.
 * Install the test runner outside the production dependencies if needed.
 * CHROME_PATH=/usr/bin/chromium node scripts/test-glass.mjs
 */
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import ts from "typescript";

const { chromium } = createRequire(import.meta.url)("playwright-core");
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
try {
  const page = await browser.newPage({ viewport: { width: 393, height: 852 }, isMobile: true, deviceScaleFactor: 3 });
  // Serve the actual renderer and its ES module imports without a Next server.
  await page.route("**/*", async (route) => {
    const { pathname } = new URL(route.request().url());
    if (pathname === "/") return route.fulfill({ contentType: "text/html", body: "<!doctype html>" });
    if (!["/geometry", "/material", "/renderer"].includes(pathname)) return route.abort();
    const source = readFileSync(`components/glass${pathname}.ts`, "utf8");
    const compilerOptions = { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.ESNext };
    const body = ts.transpileModule(source, { compilerOptions }).outputText;
    await route.fulfill({ contentType: "text/javascript", body });
  });
  await page.goto("https://glass.test/");
  await page.evaluate(async () => {
    const { createRenderer } = await import("/renderer");
    for (const shape of ["orb", "loop", "arch", "cube", "stack", "rings", "helix", "knot"]) {
      const size = 256;
      const canvas = document.createElement("canvas");
      const renderer = createRenderer(canvas, shape);
      if (!renderer) throw Error("WebGL2 unavailable or shader link failed");
      const gl = canvas.getContext("webgl2");
      const draw = gl.drawElements.bind(gl);

      function capture(offset) {
        gl.depthRange(0, 1);
        gl.drawElements = (...args) => {
          draw(...args);
          // Perturb only subsequent passes by a few depth-buffer units.
          // This used to drop front fragments when their depths had to match.
          gl.depthRange(0, 1 - offset);
        };
        renderer.render(size, -.54, -.2, .27, -.22, -.45, .97);
        const pixels = new Uint8Array(size * size * 4);
        gl.readPixels(0, 0, size, size, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
        if (gl.getError() || !pixels.some(value => value)) throw Error("Invalid frame for " + shape);
        return pixels;
      }

      const first = capture(0);
      const second = capture(2 ** -21);
      if (first.some((value, i) => value !== second[i])) throw Error("Unstable depth on " + shape);
      renderer.dispose();
    }
  });
  console.log("All eight glass meshes passed the depth stability check.");
} finally {
  await browser.close();
}
