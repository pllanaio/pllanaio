"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Measure the scrollport, not the moving logos, so the mask stays still during a swipe.
export function LogoScroller({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    function updateEdges() {
      if (!el) return;
      const remaining = el.scrollWidth - el.clientWidth - el.scrollLeft;
      el.toggleAttribute("data-left", el.scrollLeft > 1);
      el.toggleAttribute("data-right", remaining > 1);
    }

    const observer = new ResizeObserver(updateEdges);
    observer.observe(el);
    for (const child of el.children) observer.observe(child);
    el.addEventListener("scroll", updateEdges, { passive: true });
    updateEdges();
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", updateEdges);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="logo-scroller no-scrollbar flex snap-x snap-mandatory gap-8 overflow-x-auto px-8 md:hidden"
      aria-label="Kundenlogos horizontal scrollen"
    >
      {children}
    </div>
  );
}
