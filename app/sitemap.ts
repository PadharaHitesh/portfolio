import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";
const SITE = SITE_URL;

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITE}/` }, ...projects.map((p) => ({ url: `${SITE}/projects/${p.slug}/` }))];
}
