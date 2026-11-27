import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";

export const dynamic = "force-static";
const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://padharahitesh.github.io";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITE}/` }, ...projects.map((p) => ({ url: `${SITE}/projects/${p.slug}/` }))];
}
