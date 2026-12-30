import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/case-studies";
import { portfolioData } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...Object.keys(caseStudies).map((slug) => `/projects/${slug}`)].map((path) => ({ url: `${portfolioData.siteUrl}${path}` }));
}
