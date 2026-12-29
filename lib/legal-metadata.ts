import { pageMetadata, siteUrl } from "./page-seo";

export function legalMetadata(path: string, title: string, description: string) {
  return pageMetadata(title, description, siteUrl + path);
}
