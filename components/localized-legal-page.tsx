import { headers } from "next/headers";
import { LegalPage, type LegalContent } from "@/components/legal-page";
import { getLocale, type Locale } from "@/lib/i18n";

export async function LocalizedLegalPage({ content }: { content: Record<Locale, LegalContent> }) {
  // Start with the browser's primary language so the document does not
  // reflow on first visit. A manual or saved choice takes precedence.
  const language = (await headers()).get("accept-language")?.split(/[-,;]/, 1)[0].trim().toLowerCase();
  return <LegalPage content={content} initialLocale={getLocale(language)} />;
}
