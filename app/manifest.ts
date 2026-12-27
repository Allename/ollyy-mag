import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ollyymag Career Institute",
    short_name: "Ollyymag",
    description: "Training, certificates and career support for people starting out in Nigeria and across Africa.",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#0460e9",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  }
}
