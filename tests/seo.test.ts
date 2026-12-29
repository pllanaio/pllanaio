import assert from "node:assert/strict";
import test from "node:test";
import { GET as readingGuide } from "../app/llms.txt/route";
import robots from "../app/robots";
import sitemap from "../app/sitemap";
import { getHubStructuredData, hubs } from "../lib/content-hubs";
import { homeStructuredData } from "../lib/home-structured-data";
import { privatePageMetadata, publisher, siteUrl, website } from "../lib/page-seo";
import { werkfolioSchema } from "../lib/products/seo";
import { servicePages } from "../lib/services/pages";
import { getServiceStructuredData } from "../lib/services/seo";

test("the reading guide only links to canonical sitemap pages and covers every service", async () => {
  const urls = sitemap().map(({ url }) => url);
  assert.equal(robots().sitemap, siteUrl + "/sitemap.xml");
  assert.equal(urls.length, new Set(urls).size);
  for (const url of urls) {
    assert.equal(new URL(url).origin, siteUrl);
    assert.doesNotMatch(url, /[?#]|\/api\/|\/report\/|\/confirm-marketing/);
  }

  const response = readingGuide();
  assert.equal(response.headers.get("Content-Type"), "text/plain; charset=utf-8");
  const links = [...(await response.text()).matchAll(/\]\(([^)]+)\)/g)].map(([, href]) => {
    const link = new URL(href);
    return link.origin + (link.pathname === "/" ? "" : link.pathname);
  });
  assert.deepEqual(new Set(links), new Set(urls));
  for (const page of servicePages) assert.ok(links.includes(siteUrl + page.href));
});

test("private pages opt out of indexing, canonical inheritance and referrer leakage", () => {
  const meta = privatePageMetadata("Ihr Website-Report");
  assert.deepEqual(meta.robots, { index: false, follow: false });
  assert.equal(meta.referrer, "no-referrer");
  assert.equal(meta.alternates, null);
  assert.equal(meta.openGraph, null);
  assert.equal(meta.twitter, null);
});

test("public entity identifiers and answers stay aligned with the visible content", () => {
  const [service, page] = homeStructuredData["@graph"];
  assert.deepEqual(page.publisher, publisher);
  assert.deepEqual(page.isPartOf, website);
  assert.equal(page.mentions["@id"], werkfolioSchema.mainEntity["@id"]);
  const about = getHubStructuredData(hubs["ueber-uns"]);
  assert.ok("mainEntity" in about);
  assert.deepEqual(about.mainEntity, publisher);

  const offers = service.hasOfferCatalog.itemListElement;
  assert.equal(offers.length, servicePages.length);
  servicePages.forEach((detail, index) => {
    const [node, detailPage] = getServiceStructuredData(detail)["@graph"];
    assert.equal(offers[index].itemOffered["@id"], node["@id"]);
    assert.deepEqual(detailPage.hasPart.map(({ name, acceptedAnswer }) => ({
      question: name,
      answer: acceptedAnswer.text,
    })), detail.copy.de.faqs);
  });
});
