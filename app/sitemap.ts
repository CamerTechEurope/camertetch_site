import type { MetadataRoute } from "next";
import { CHEMINS, SITE } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return CHEMINS.map((c) => ({ url: SITE + (c === "/" ? "" : c), lastModified: new Date() }));
}
