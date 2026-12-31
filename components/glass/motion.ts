import type { Shape } from "./geometry";
import type { createRenderer } from "./renderer";

const limit = (v: number) => Math.max(-1, Math.min(1, v));

// Each object owns one WebGL context. Only load the renderer once its canvas
// reaches the viewport. Hidden dialogs, reduced motion and inactive tabs
// leave the server-rendered frame intact and do no work on the GPU.
export function watchGlass(scene: HTMLElement, reduced: MediaQueryList) {
  const element = scene.querySelector<HTMLElement>(".glass-object");
  const surface = element?.querySelector("canvas");
  if (!element || !surface) return;
  const object = element, canvas = surface;

  const shape = object.dataset.shape as Shape;
  const hero = scene.dataset.scene === "hero";
  // Keep legal documents still until the reader moves the model. The
  // initial frame already matches the mesh at rest.
  const autoplay = !scene.closest(".legal-heading");
  const stage = scene.closest("section") ?? scene;
  const base = object.closest<HTMLElement>(".page-art");
  let renderer: ReturnType<typeof createRenderer> = null;
  let activated = autoplay;
  let visible = false;
  let disposed = false;
  let loading = false;
  let lost = false;
  let frame = 0;
  let start = 0;
  let last = 0;
  let size = 0;
  let phase = 0, x = 0, y = 0;
  let targetPhase = 0, targetX = 0, targetY = 0;

  function canDraw() {
    return visible && !disposed && !lost && !document.hidden && !reduced.matches;
  }

  function requestFrame() {
    if (renderer && !frame && canDraw()) frame = requestAnimationFrame(animate);
  }

  function animate(now: number) {
    frame = 0;
    if (!canDraw() || !renderer || !size) return;
    if (!renderer.ready()) return requestFrame();
    if (!start) start = now;
    const delta = Math.min(160, now - last);
    last = now;
    const ease = 1 - Math.exp(-delta / 125);
    phase += (targetPhase - phase) * ease;
    x += (targetX - x) * ease;
    y += (targetY - y) * ease;

    // One finite sweep on entry. The mesh settles after the user's last
    // input instead of running a continuous draw loop while they read.
    const t = autoplay ? Math.min(1, (now - start) / 3400) : 1;
    const sweep = Math.sin(t * Math.PI) ** 2;
    const ripple = sweep * Math.sin(t * Math.PI * 2);
    const morph = limit(phase * .85 + x * .42 - y * .34 + ripple * .86);
    const scale = 1 - .1 * phase ** 2 - .06 * sweep;
    const yaw = (hero ? .92 : 1.48) * phase + x * .42 + sweep * .38;
    const pitch = .22 * Math.sin(phase * 3) + y * .25 + ripple * .19;
    const lightX = -phase * .85 - x * .72 + ripple * .72;
    const lightY = .34 * phase - y * .72 + sweep * .33;
    renderer.render(size, yaw, pitch, lightX, lightY, morph, scale);
    if (!object.dataset.active) object.dataset.active = "true";
    base?.style.setProperty("--spill-x", `${lightX * 12}%`);
    base?.style.setProperty("--spill-y", `${lightY * 9}%`);
    if (t < 1 || Math.abs(phase-targetPhase) + Math.abs(x-targetX) + Math.abs(y-targetY) > .001) requestFrame();
  }

  async function refresh() {
    if (!canDraw()) {
      cancelAnimationFrame(frame);
      frame = 0;
      if (lost || reduced.matches) {
        delete object.dataset.active;
        base?.style.removeProperty("--spill-x");
        base?.style.removeProperty("--spill-y");
        start = 0;
      }
      return;
    }
    if (!activated) return;
    if (!renderer && !loading) {
      loading = true;
      try {
        const { createRenderer } = await import("./renderer");
        if (canDraw()) renderer = createRenderer(canvas, shape);
      } catch {
        // A blocked module or unavailable graphics driver leaves the poster.
        return;
      } finally {
        loading = false;
      }
    }
    requestFrame();
  }

  function onInput() {
    if (activated) return requestFrame();
    activated = true;
    void refresh();
  }

  function point(event: PointerEvent) {
    if (!canDraw()) return;
    const rect = stage.getBoundingClientRect();
    targetX = limit(2 * (event.clientX - rect.left) / rect.width - 1);
    targetY = limit(2 * event.clientY / innerHeight - 1);
    onInput();
  }

  function center() {
    targetX = targetY = 0;
    requestFrame();
  }

  function onLoss(event: Event) {
    event.preventDefault();
    renderer = null;
    lost = true;
    void refresh();
  }

  function onRestore() {
    lost = false;
    void refresh();
  }

  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting && entry.intersectionRatio > 0;
    void refresh();
  }, { threshold: [0, .01] });
  const resize = new ResizeObserver(([entry]) => {
    size = Math.min(768, Math.round(entry.contentRect.width * Math.min(1.6, devicePixelRatio)));
    requestFrame();
  });
  resize.observe(object);
  intersection.observe(canvas);
  canvas.addEventListener("webglcontextlost", onLoss);
  canvas.addEventListener("webglcontextrestored", onRestore);
  document.addEventListener("visibilitychange", refresh);
  reduced.addEventListener("change", refresh);
  stage.addEventListener("pointerdown", point);
  stage.addEventListener("pointermove", point);
  stage.addEventListener("pointercancel", center);
  stage.addEventListener("pointerleave", center);
  return {
    scroll(progress: number) {
      const next = hero ? progress : progress * 2 - 1;
      if (targetPhase === next) return;
      targetPhase = next;
      onInput();
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
      canvas.removeEventListener("webglcontextlost", onLoss);
      canvas.removeEventListener("webglcontextrestored", onRestore);
      document.removeEventListener("visibilitychange", refresh);
      reduced.removeEventListener("change", refresh);
      stage.removeEventListener("pointerdown", point);
      stage.removeEventListener("pointermove", point);
      stage.removeEventListener("pointercancel", center);
      stage.removeEventListener("pointerleave", center);
      renderer?.dispose();
      delete object.dataset.active;
    },
  };
}
