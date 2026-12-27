import { brandImage, ogSize } from "@/lib/og/brand-image"
import { COURSE_PRICE, courses, getCourse } from "@/lib/courses"

export const alt = "An Ollyymag online course"
export const size = ogSize
export const contentType = "image/png"

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const course = getCourse(slug)
  return brandImage({
    title: course?.name ?? "Online courses",
    kicker: course ? `${course.lessons} lessons and a certificate, ${COURSE_PRICE}` : undefined,
  })
}
