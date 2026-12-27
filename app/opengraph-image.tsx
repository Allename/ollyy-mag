import { brandImage, ogSize } from "@/lib/og/brand-image"

export const alt = "Ollyymag: climb from final year to first salary"
export const size = ogSize
export const contentType = "image/png"

export default function Image() {
  return brandImage({ title: "Climb from final year to first salary." })
}
