import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { locales } from "../lib/i18n";
import { featureIds, productsCopy, werkfolioCopy, werkfolioImage } from "../lib/products/content";
import { productsMetadata, productsSchema, werkfolioMetadata, werkfolioSchema } from "../lib/products/seo";
import { werkfolioUrls } from "../lib/site-content";

test("each product page has its own canonical URL, social metadata and breadcrumb", () => {
  const products = "https://pllana.io/produkte";
  const detail = products + "/werkfolio";
  for (const [metadata, schema, url] of [
    [productsMetadata, productsSchema, products],
    [werkfolioMetadata, werkfolioSchema, detail],
  ] as const) {
    assert.equal(metadata.alternates?.canonical, url);
    assert.equal(metadata.openGraph?.url, url);
    assert.equal(metadata.twitter?.description, schema.description);
    assert.equal(schema.url, url);
    assert.equal(schema.breadcrumb.itemListElement.at(-1)?.item, url);
  }
  assert.equal(productsSchema.mainEntity.itemListElement[0].url, detail);
  assert.deepEqual(werkfolioSchema.breadcrumb.itemListElement.map((item) => item.item), ["https://pllana.io", products, detail]);
  assert.equal(werkfolioSchema.mainEntity.url, werkfolioUrls.de);
  assert.deepEqual(werkfolioSchema.mainEntity.featureList, featureIds.map(id => werkfolioCopy.de.features[id][0]));
});

test("every locale has a complete Werkfolio tour, local screenshots and matching product URL", () => {
  assert.deepEqual([...featureIds], ["angebot", "kalender", "zeiten", "akte", "berichte", "ergebnis"]);
  for (const { code } of locales) {
    assert.ok(productsCopy[code].discover.length);
    assert.equal(werkfolioUrls[code], "https://werkfolio.pllana.io/" + (code === "de" ? "" : code + "/"));
    for (const id of featureIds) {
      const [title, description] = werkfolioCopy[code].features[id];
      assert.ok(title.trim() && description.trim());
    }
    for (const view of ["mobil", "ueberblick", "ergebnis"] as const) {
      const path = werkfolioImage(code, view);
      assert.ok(existsSync("public" + path), path);
    }
  }
});
