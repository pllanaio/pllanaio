"use client";

import { useEffect, type ReactNode } from "react";
import { MotionContext } from "./motion-slot";
import { watchGlass } from "@/components/glass/motion";

function clamp(value: number) {
  return Math.max(0, Math.min(1, value));
}

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionContext value={<ScrollMotion />}>{children}</MotionContext>;
}

// Sample the native scroll position once per frame. Read geometry together,
// then write only on visible scenes, without rerendering their React trees.
function ScrollMotion() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const header = document.querySelector<HTMLElement>(".home-header");
    const scenes = Array.from(document.querySelectorAll<HTMLElement>(".homepage [data-scene]"));
    const models = scenes.map((scene) => watchGlass(scene, reduced));
    const tracks = scenes.map((scene) => scene.querySelector(".service-list") ?? scene);
    const stage = document.querySelector<HTMLElement>(".home-hero, .page-hero");
    const art = stage?.querySelector<HTMLElement>(".glass-stack, .page-art");
    let frame = 0;
    let pointerFrame = 0;
    let progress = -1;
    let heroPhase = "";

    function tilt(event: PointerEvent) {
      if (reduced.matches || event.pointerType !== "mouse" || !art || pointerFrame) return;
      pointerFrame = requestAnimationFrame(() => {
        pointerFrame = 0;
        const x = event.clientX / window.innerWidth - .5;
        const y = event.clientY / window.innerHeight - .5;
        art.style.setProperty("--pitch", `${-12 * y}deg`);
        art.style.setProperty("--yaw", `${16 * x}deg`);
      });
    }

    function center() {
      cancelAnimationFrame(pointerFrame);
      pointerFrame = 0;
      art?.style.removeProperty("--pitch");
      art?.style.removeProperty("--yaw");
    }

    function update() {
      frame = 0;
      const y = window.scrollY;
      const viewport = window.innerHeight;
      const range = y > 0 ? document.documentElement.scrollHeight - viewport : 0;
      const bounds = reduced.matches ? [] : tracks.map((track) => track.getBoundingClientRect());

      if (header) {
        const scrolled = y > 36;
        if ((header.dataset.scrolled === "true") !== scrolled) header.dataset.scrolled = String(scrolled);
        const next = clamp(y / Math.max(1, range));
        if (progress !== next) {
          progress = next;
          if (next) header.style.setProperty("--read", String(next));
          else header.style.removeProperty("--read");
        }
      }

      bounds.forEach(({ top, bottom, height }, index) => {
        if (top > viewport + 64 || bottom < -64) return;
        const scene = scenes[index];
        let phase = (viewport - top) / (viewport + height);
        switch (scene.dataset.scene) {
          case "hero":
            phase = -top / height;
            break;
          case "services":
            phase = (viewport * 0.62 - top) / (height + viewport * 0.18);
            break;
        }
        models[index]?.scroll(clamp(phase));
        if (scene.dataset.scene === "hero") {
          const next = phase > 0 ? clamp(phase).toFixed(4) : "";
          if (next !== heroPhase) {
            heroPhase = next;
            if (next) scene.style.setProperty("--phase", next);
            else scene.style.removeProperty("--phase");
          }
        }
      });
    }

    function requestUpdate() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function reset() {
      center();
      heroPhase = "";
      scenes.forEach((element) => element.style.removeProperty("--phase"));
      requestUpdate();
    }

    // A client navigation may resolve the hash before the loading view has
    // been replaced by the route containing the actual destination.
    if (location.hash && window.scrollY === 0) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
    }
    const observer = new ResizeObserver(requestUpdate);
    observer.observe(document.body);
    stage?.addEventListener("pointermove", tilt);
    stage?.addEventListener("pointerleave", center);
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    reduced.addEventListener("change", reset);
    requestUpdate();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      models.forEach((model) => model?.dispose());
      stage?.removeEventListener("pointermove", tilt);
      stage?.removeEventListener("pointerleave", center);
      center();
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      reduced.removeEventListener("change", reset);
    };
  }, []);

  return null;
}
