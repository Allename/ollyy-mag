import type { Metadata } from "next"
import { pageMetadata } from "@/lib/metadata"
import { CourseList } from "@/components/site/course-list"
import { PageIntro } from "@/components/site/ui"

export const metadata: Metadata = pageMetadata({
  title: "Courses",
  description:
    "23 online courses in leadership, business and personal skills, ₦50,000 each. Study at your own pace, take quizzes and earn a certificate.",
  path: "/courses",
})

const promises = [
  { title: "Study when you can", text: "Lessons are online, so you can fit them around lectures or work." },
  { title: "Check yourself as you go", text: "Quizzes along the way show you what has stuck." },
  { title: "Keep it for life", text: "Come back to any lesson after you finish." },
]

export default function CoursesPage() {
  return (
    <>
      <PageIntro
        title="Pick your first step"
        lead="Every course is ₦50,000, taught online, and yours to keep. The bar shows how long each one is, so you can choose one that fits your time."
      />
      <section className="wrap mt-12">
        <CourseList includeAll />
      </section>
      <section className="wrap section-gap flex flex-wrap gap-x-12 gap-y-8">
        {promises.map((p) => (
          <div key={p.title} className="flex flex-[1_1_260px] flex-col gap-2.5 border-t-2 border-border pt-5">
            <h2 className="text-item">{p.title}</h2>
            <p className="text-muted-foreground">{p.text}</p>
          </div>
        ))}
      </section>
    </>
  )
}
