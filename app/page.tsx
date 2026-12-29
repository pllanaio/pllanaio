import { HomeContent } from "@/components/home/content";
import { homeStructuredData } from "@/lib/home-structured-data";
import { serializeJsonLd } from "@/lib/page-seo";

export default function Home() {
  return (
    <main>
      <link rel="preload" as="image" href="/home/traces.svg" fetchPriority="high" />
      <link rel="preload" as="image" href="/home/glass-700.avif" media="(max-width: 640px)" fetchPriority="high" />
      <link rel="preload" as="image" href="/home/glass-1280.avif" media="(width > 640px)" fetchPriority="high" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeStructuredData) }} />
      <HomeContent />
    </main>
  );
}
