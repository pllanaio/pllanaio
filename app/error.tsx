"use client";

import { useEffect } from "react";
import { Refresh } from "@/components/home/icons";
import { PageHero, PageShell } from "@/components/interior";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <PageShell lang="de">
      <PageHero
        label="Systemhinweis"
        title="Fehler beim"
        accent="Laden."
        description={<>Bitte versuchen Sie es erneut. Falls das Problem bestehen bleibt, erreichen Sie uns unter <a className="underline" href="mailto:info@pllana.io">info@pllana.io</a>.</>}
        art="knot"
        actions={<button type="button" className="home-action" onClick={reset}>Erneut versuchen <Refresh /></button>}
      />
    </PageShell>
  );
}
