"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const ContactForm = dynamic(() => import("./contact-form").then(module => module.ContactForm));

// Keep the scroll and focus target in the initial HTML. Selecting an offer
// can jump straight here before the form has entered the preload margin.
export function DeferredContactForm({ title }: { title: string }) {
  const target = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (ready || !target.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setReady(true);
    }, { rootMargin: "1200px 0px" });
    observer.observe(target.current);
    return () => observer.disconnect();
  }, [ready]);

  return (
    <div
      id="angebotsanfrage"
      ref={target}
      role="group"
      aria-label={title}
      tabIndex={ready ? -1 : 0}
      onFocus={() => setReady(true)}
      className="min-w-0 scroll-mt-24 empty:min-h-[46rem] sm:empty:min-h-[34rem]"
    >
      {ready && <ContactForm home />}
    </div>
  );
}
