import type { Metadata } from "next"
import { pageMetadata } from "@/lib/metadata"
import { JobSearch } from "@/components/site/job-search"
import { ButtonLink, PageIntro, TextLink, h2Panel } from "@/components/site/ui"

export const metadata: Metadata = pageMetadata({
  title: "Jobs",
  description:
    "Search openings from employers in Lagos, Abuja, Ibadan and remote, for people ready to start. Full time, part time, internships and freelance.",
  path: "/jobs",
})

export default function JobsPage() {
  return (
    <>
      <PageIntro
        title="Find work that fits"
        lead="Search openings from employers who want people ready to start."
      />
      <JobSearch />
      <section className="wrap section-gap flex flex-wrap gap-step-gap">
        <div className="flex flex-[1_1_380px] flex-col items-start gap-4 bg-tint-1 p-[clamp(28px,4vw,56px)]">
          <h2 className={h2Panel}>Get your CV ready first</h2>
          <p className="max-w-[44ch]">A specialist writer can have a new version back to you in two days.</p>
          <TextLink href="/cv">See CV packages</TextLink>
        </div>
        <div className="flex flex-[1_1_380px] flex-col items-start gap-4 bg-tint-2 p-[clamp(28px,4vw,56px)]">
          <h2 className={h2Panel}>Hiring?</h2>
          <p className="max-w-[44ch]">Tell us the role and we will find a graduate for you.</p>
          <ButtonLink href="/hire" className="bg-deep-navy hover:bg-ink">Hire a graduate</ButtonLink>
        </div>
      </section>
    </>
  )
}
