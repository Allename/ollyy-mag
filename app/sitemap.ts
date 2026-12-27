import type { MetadataRoute } from "next"
import { courses } from "@/lib/courses"
import { siteUrl } from "@/lib/site"

const pages: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/courses", priority: 0.9 },
  { path: "/universities", priority: 0.8 },
  { path: "/cv", priority: 0.8 },
  { path: "/jobs", priority: 0.8 },
  { path: "/hire", priority: 0.7 },
  { path: "/advertise", priority: 0.6 },
  { path: "/skillshub", priority: 0.6 },
  { path: "/tutor", priority: 0.5 },
  { path: "/about", priority: 0.5 },
  { path: "/contact", priority: 0.5 },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((p) => ({ url: `${siteUrl}${p.path === "/" ? "" : p.path}`, priority: p.priority })),
    ...courses.map((c) => ({ url: `${siteUrl}/courses/${c.slug}`, priority: 0.7 })),
  ]
}
