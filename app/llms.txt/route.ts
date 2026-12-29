import { hubs } from "../../lib/content-hubs";
import { businessName, siteUrl } from "../../lib/page-seo";
import { servicePages } from "../../lib/services/pages";
import { contactEmail } from "../../lib/site-content";

export const dynamic = "force-static";

// Keep the reading guide aligned with the public German page copy.
export function GET() {
  const services = servicePages.map(({ name, href, copy }) =>
    `- [${name}](${siteUrl}${href}) – ${copy.de.seoDescription}`,
  );
  const topics = Object.values(hubs).map(({ eyebrow, slug, summary }) =>
    `- [${eyebrow}](${siteUrl}/${slug}) – ${summary}`,
  );

  return new Response(`# ${businessName}

> IT-Beratung, Softwareentwicklung und laufende IT-Betreuung für Unternehmen. Der Firmensitz liegt in Fürstenfeldbruck bei München.

${businessName} arbeitet mit Unternehmen vor Ort und remote. Anfragen sind über das [Kontaktformular](${siteUrl}/#kontakt) oder per E-Mail an ${contactEmail} möglich.

## Leistungen

- [Leistungsübersicht](${siteUrl}/leistungen)
${services.join("\n")}
- [IT-Pakete](${siteUrl}/pakete) – Leistungsumfang, Preise und Bedingungen der laufenden Betreuung.

## Produkte und Werkzeuge

- [Produkte](${siteUrl}/produkte)
- [Werkfolio](${siteUrl}/produkte/werkfolio) – Software für Angebote, Einsatzplanung, Zeiterfassung und Nachkalkulation im Handwerk.
- [Website-Check](${siteUrl}/website-check) – Kostenlose Analyse öffentlich erreichbarer Websites. Die Messwerte sind Momentaufnahmen.

## Beratung und Zusammenarbeit

${topics.join("\n")}
- [FAQ](${siteUrl}/faq) – Antworten zur Zusammenarbeit und IT-Betreuung.
- [Referenzen](${siteUrl}/referenzen) – Kunden und typische Projektbeispiele. Die Beispiele sind keinem bestimmten Kunden zugeordnet.

## Optional

- [Impressum](${siteUrl}/impressum)
- [Datenschutz](${siteUrl}/datenschutz)
- [AGB](${siteUrl}/agb)
- [Cookie-Richtlinie](${siteUrl}/cookie-richtlinie)
`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
