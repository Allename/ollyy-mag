import type { Metadata } from "next"
import { pageMetadata } from "@/lib/metadata"
import Link from "next/link"
import { notFound } from "next/navigation"
import { CourseRow } from "@/components/ollyymag"
import { CourseModules } from "@/components/site/course-modules"
import { ButtonLink, TextLink, h2 } from "@/components/site/ui"
import {
  COURSE_PRICE,
  UNIVERSITY_PRICE,
  courseDetails,
  courses,
  getCourse,
} from "@/lib/courses"
import { cn } from "@/lib/utils"

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: PageProps<"/courses/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const course = getCourse(slug)
  if (!course) return { title: "Course not found", robots: { index: false } }
  const summary = courseDetails[slug]?.summary
  return pageMetadata({
    title: `${course.name} course`,
    description: summary
      ? `${summary} ${course.lessons} online lessons, ${COURSE_PRICE}, with a certificate.`
      : `Learn ${course.name.toLowerCase()} online with Ollyymag: ${course.lessons} lessons, quizzes and a certificate, for ${COURSE_PRICE}.`,
    path: `/courses/${slug}`,
    image: { url: `/courses/${slug}/opengraph-image`, alt: `${course.name}, an Ollyymag online course` },
  })
}

export default async function CoursePage({ params }: PageProps<"/courses/[slug]">) {
  const { slug } = await params
  const course = getCourse(slug)
  if (!course) notFound()
  const detail = courseDetails[slug]
  const related = (detail?.related ?? courses.filter((c) => c.group === course.group && c.slug !== slug).slice(0, 3).map((c) => c.slug))
    .map(getCourse)
    .filter((c) => c !== undefined)

  const facts = [
    ["Lessons", `${course.lessons}, online`],
    ...(detail
      ? [
          ["Quiz", detail.quizzes],
          ["Duration", detail.duration],
          ["Level", detail.level],
          ["Language", detail.language],
        ]
      : []),
  ]

  return (
    <>
      <section className="wrap flex flex-wrap items-start gap-x-20 gap-y-10 pt-[clamp(28px,4vw,56px)]">
        <div className="flex flex-[2_1_440px] flex-col items-start gap-6">
          <TextLink href="/courses">All courses</TextLink>
          <h1 className="max-w-[14ch] text-[clamp(44px,6.2vw,88px)] leading-none font-bold tracking-[-0.045em]">
            {course.name}
          </h1>
          <p className="max-w-[48ch] text-lead text-muted-foreground">
            {detail?.summary ??
              "The full outline for this course is being written up. Get in touch and we will send you what it covers."}
          </p>
        </div>
        <div className="flex flex-[1_1_300px] flex-col items-start gap-5">
          <p className="text-[clamp(38px,4vw,56px)] leading-none font-bold tracking-[-0.035em]">{COURSE_PRICE}</p>
          <ButtonLink href="/contact" className="max-menu:hidden">Enrol in this course</ButtonLink>
          <p className="max-w-[34ch] text-muted-foreground">
            In your final year?{" "}
            <Link href="/universities" className="font-medium text-step-blue underline decoration-2 underline-offset-5">
              Your university can get it for you at {UNIVERSITY_PRICE}.
            </Link>
          </p>
          <dl className="mt-2 w-full">
            {facts.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-t-2 border-border py-3">
                <dt className="text-muted-foreground">{k}</dt>
                <dd className="font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {detail ? (
        <section className="wrap section-gap">
          <h2 className={cn(h2, "mb-8 max-w-[18ch]")}>
            {detail.modules.length === 10 ? "Ten" : detail.modules.length} modules, one step at a time
          </h2>
          <CourseModules modules={detail.modules} />
        </section>
      ) : null}

      <section className="wrap section-gap flex flex-wrap gap-x-12 gap-y-8">
        {[
          ["What you need", "A secondary school certificate or its equivalent, and a way to get online."],
          ["What you finish with", detail?.finishWith ?? `An Ollyymag certificate in ${course.name.toLowerCase()}, ready to add to your CV.`],
          ["Your tutor", detail?.tutor ?? "[TUTOR NAME]. [ONE LINE ABOUT THEM]"],
        ].map(([title, text]) => (
          <div key={title} className="flex flex-[1_1_260px] flex-col gap-2.5 border-t-2 border-border pt-5">
            <h2 className="text-item">{title}</h2>
            <p className="text-muted-foreground">{text}</p>
          </div>
        ))}
      </section>

      {related.length ? (
        <section className="wrap section-gap">
          <h2 className={cn(h2, "mb-7")}>Goes well with</h2>
          <ul className="border-b-2 border-border">
            {related.map((c) => (
              <li key={c.slug}>
                <CourseRow href={`/courses/${c.slug}`} title={c.name} lessons={c.lessons} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* Phone: keep the price and the next step in reach */}
      <div className="sticky bottom-0 z-20 mt-10 flex items-center justify-between gap-4 border-t-2 border-border bg-paper px-5 py-3 menu:hidden">
        <span className="text-[22px] font-bold tracking-[-0.02em]">{COURSE_PRICE}</span>
        <ButtonLink href="/contact">Enrol</ButtonLink>
      </div>
    </>
  )
}
