import Link from "next/link";
import { NorthEast } from "@/components/home/icons";
import { PageHero, PageShell } from "@/components/interior";

export default function ServiceNotFound() {
  return (
    <PageShell lang="de">
      <PageHero
        preload={false}
        label="Fehler 404"
        title="Leistung nicht"
        accent="gefunden."
        description="In der Übersicht finden Sie alle Angebote rund um Websites, Microsoft 365, Cloud und individuelle Projekte."
        art="stack"
        actions={<Link href="/leistungen" prefetch={false} className="home-action">Alle Leistungen <NorthEast /></Link>}
      />
    </PageShell>
  );
}
