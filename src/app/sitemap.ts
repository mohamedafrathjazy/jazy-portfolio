import type { MetadataRoute } from "next";
import { profile } from "@/data/site";
import { publishedArticles } from "@/data/articles";
import { allProjects } from "@/data/projects";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => `${profile.siteUrl}${p}`;
  return [
    { url: u("/"), priority: 1 },
    { url: u("/knowledge/"), priority: 0.8 },
    ...publishedArticles.map((a) => ({ url: u(`/knowledge/${a.slug}/`), lastModified: a.date, priority: 0.6 })),
    ...allProjects.map((p) => ({ url: u(`/projects/${p.slug}/`), priority: 0.7 })),
  ];
}
