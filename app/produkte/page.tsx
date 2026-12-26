import { ProductsOverview } from "@/components/products/products-overview";
import { serializeJsonLd } from "@/lib/page-seo";
import { productsMetadata, productsSchema } from "@/lib/products/seo";

export const metadata = productsMetadata;

export default function ProductsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(productsSchema) }} />
      <ProductsOverview />
    </>
  );
}
