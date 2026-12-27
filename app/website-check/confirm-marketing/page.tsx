import type { Metadata } from "next";
import { NorthEast } from "@/components/home/icons";
import { PageHero, PageShell } from "@/components/interior";
import Link from "next/link";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "E-Mail-Anmeldung bestätigen | Leon Pllana IT-Solutions",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default async function ConfirmMarketingPage({ searchParams }: { searchParams: Promise<{ invalid?: string }> }) {
  const { invalid } = await searchParams;

  return (
    <PageShell lang="de">
      <PageHero
        titleId="confirm-marketing-title"
        label="Double-Opt-in"
        title="E-Mail-Anmeldung"
        accent="bestätigen"
        description={invalid
          ? "Der Bestätigungslink ist unvollständig oder abgelaufen. Eine Anmeldung wurde nicht vorgenommen."
          : "Bestätigen Sie aktiv, dass Sie gelegentlich praktische Website-Tipps und Informationen zu den Leistungen von Leon Pllana IT-Solutions erhalten möchten."
        }
        art="orb"
        compact
      >
        {!invalid && (
          <form action="/api/website-check/confirm-marketing" method="post" className="mt-8">
            <button type="submit" className="home-action py-3">E-Mail-Adresse verbindlich bestätigen <NorthEast /></button>
            <p className="mt-5 max-w-xl text-sm leading-6 text-muted-foreground">Erst nach dieser bewussten Bestätigung wird Ihre Einwilligung als abgeschlossen behandelt.</p>
          </form>
        )}
        <div className="mt-8 flex flex-wrap gap-6 text-sm underline underline-offset-4">
          <Link href="/datenschutz" prefetch={false}>Datenschutz</Link>
          <Link href="/website-check" prefetch={false}>Zum Website-Check</Link>
        </div>
      </PageHero>
    </PageShell>
  );
}
