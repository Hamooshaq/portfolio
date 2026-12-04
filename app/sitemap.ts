import type { MetadataRoute } from "next";
import { publishedProjects } from "@/lib/cms/public";
export const dynamic = "force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [
    "",
    "/full-stack",
    "/ai",
    "/business",
    "/services",
    "/resume",
    ...(await publishedProjects()).map((p) => `/work/${p.slug}`),
  ].map((path) => ({
    url: `https://portfolio-umber-chi-69.vercel.app${path}`,
  }));
}
