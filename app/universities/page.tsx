import type { Metadata } from "next"
import { pageMetadata } from "@/lib/metadata"
import { EnquiryForm } from "@/components/site/enquiry-form"
import { ButtonLink, PageIntro, StepList, h2, h2Panel } from "@/components/site/ui"
import { cn } from "@/lib/utils"

export const metadata: Metadata = pageMetadata({
  title: "University Package",
  description:
    "Give final-year students a professional course, a year of career counselling and a CV Revamp for ₦17,500 each. For universities with 4,000+ students.",
  path: "/universities",
})

const perks = [
  ["One professional course", "Their choice from the full catalogue of 23."],
  ["CV Revamp, free for a year", "A professional writer turns their experience into a CV employers will read."],
  ["Counselling, free for a year", "Career and business advice when they need it."],
  ["Business seminars, free for a year", "Plus a place in the international community group."],
]

export default function UniversitiesPage() {
  return (
    <>
      <PageIntro
        title="Send finalists out with more than a degree"
        lead="The University Package gives final-year students a professional course, career counselling and a professional CV before they graduate."
      >
        <ButtonLink href="#register">Register your university</ButtonLink>
      </PageIntro>

      <section className="wrap section-gap flex flex-wrap items-start gap-x-16 gap-y-12">
        <div className="flex-[3_1_420px]">
          <h2 className={cn(h2, "mb-7")}>What each student gets</h2>
          <ul className="border-b-2 border-border">
            {perks.map(([title, text]) => (
              <li key={title} className="flex flex-col gap-1.5 border-t-2 border-border py-5">
                <strong className="text-item font-semibold">{title}</strong>
                <span className="text-muted-foreground">{text}</span>
              </li>
            ))}
          </ul>
        </div>
        <aside className="flex flex-[2_1_320px] flex-col gap-7 bg-flag-amber p-[clamp(28px,4vw,48px)] text-ink">
          <div>
            <h2 className={cn(h2Panel, "mb-4")}>Who can join</h2>
            <ul className="text-lead">
              {[
                "Universities with at least 4,000 registered students",
                "Students in their final year",
                "Registration arranged with the university administration",
              ].map((i) => (
                <li key={i} className="border-t-2 border-ink py-3">{i}</li>
              ))}
            </ul>
          </div>
          <div className="border-t-4 border-ink pt-5">
            <p className="font-medium">Fee per student</p>
            <p className="text-[clamp(44px,5vw,68px)] leading-none font-bold tracking-[-0.04em]">₦17,500</p>
            <p className="mt-3 max-w-[38ch]">
              A single course normally costs ₦50,000. Each application form also has a ₦10,000 processing fee.
            </p>
          </div>
        </aside>
      </section>

      <section className="wrap section-gap">
        <h2 className={cn(h2, "max-w-[20ch]")}>How it works, from the bottom step up</h2>
        <StepList
          steps={[
            { title: "The university registers", text: "An administrator or the SUG fills in the form below." },
            { title: "We confirm eligibility", text: "We check student numbers and agree dates with the administration." },
            { title: "Finalists choose a course", text: "Each student pays ₦17,500 and picks one course." },
            { title: "Counselling and CV support begin", text: "Students study, get advice and have their CV rewritten." },
          ]}
        />
      </section>

      <section id="register" className="wrap section-gap scroll-mt-6">
        <EnquiryForm formId="university" />
      </section>
    </>
  )
}
