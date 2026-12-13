import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/projects", "/cv", "/contact", "/mentions-legales"];
  return [
    ...pages.map((path) => ({ url: `${siteUrl}${path}`, priority: path === "" ? 1 : 0.8 })),
    ...projects.map((p) => ({ url: `${siteUrl}/projects/${p.slug}`, priority: 0.6 })),
  ];
}
