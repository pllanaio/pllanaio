import Link from "next/link";
import { NorthEast } from "@/components/home/icons";
import { PageHero, PageShell } from "@/components/interior";
import { NotFoundTracker } from "@/components/not-found-tracker";

export default function NotFound() {
  return (
    <PageShell lang="de">
      <NotFoundTracker />
      <PageHero
        preload={false}
        label="Fehler 404"
        title="Seite nicht"
        accent="gefunden."
        description="Die gewünschte Seite wurde verschoben oder existiert nicht mehr."
        art="arch"
        actions={<Link href="/" prefetch={false} className="home-action">Zur Startseite <NorthEast /></Link>}
      />
    </PageShell>
  );
}
