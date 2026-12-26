import { WerkfolioDetail } from "@/components/products/werkfolio-detail";
import { serializeJsonLd } from "@/lib/page-seo";
import { werkfolioMetadata, werkfolioSchema } from "@/lib/products/seo";

export const metadata = werkfolioMetadata;

export default function WerkfolioPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(werkfolioSchema) }} />
      <WerkfolioDetail />
    </>
  );
}
