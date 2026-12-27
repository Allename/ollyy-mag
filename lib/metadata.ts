import type { Metadata } from "next"
import { siteName } from "@/lib/site"

type PageMeta = {
  /** Shown before " | Ollyymag" in the tab, and on its own in previews. */
  title: string
  /** About 150 characters: what someone gets from the page. */
  description: string
  /** The page's path, e.g. "/courses". */
  path: string
  /** Keep the page out of search results. */
  noIndex?: boolean
  /** A share image of the page's own, e.g. its opengraph-image route. */
  image?: { url: string; alt: string }
}

/**
 * Metadata for one page. Next replaces nested objects such as openGraph
 * between layout and page instead of merging them, so every page builds its
 * full set here. An images entry here beats a route's opengraph-image file,
 * so pages with their own image pass it in.
 */
/** The shared brand image (app/opengraph-image.tsx). Course pages make their own. */
const brandImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Ollyymag: climb from final year to first salary",
}

export function pageMetadata({ title, description, path, noIndex, image }: PageMeta): Metadata {
  const isHome = path === "/"
  const socialTitle = isHome ? siteName : `${title} | Ollyymag`
  const shareImage = image ? { ...brandImage, ...image } : brandImage
  return {
    title: isHome ? { absolute: siteName } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName,
      locale: "en_NG",
      url: path,
      title: socialTitle,
      description,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [shareImage],
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  }
}
