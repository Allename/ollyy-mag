import type { Metadata } from "next"
import { pageMetadata } from "@/lib/metadata"
import { EnquiryForm } from "@/components/site/enquiry-form"
import { ButtonLink, PageIntro, h2 } from "@/components/site/ui"
import { forms } from "@/lib/forms"
import { cn } from "@/lib/utils"

export const metadata: Metadata = pageMetadata({
  title: "SkillsHub",
  description:
    "Hands-on classes in fashion design, ICT, photography, catering, makeup artistry and more are coming to SkillsHub. Get told when enrolment opens.",
  path: "/skillshub",
})

const classes = forms.skillshub.sections[0].fields.find((f) => f.name === "class")?.options ?? []

export default function SkillsHubPage() {
  return (
    <>
      <PageIntro
        title="Hands-on classes, coming soon"
        lead="SkillsHub is our vocational training programme. We are building the courses now, for trades people are hiring for."
      >
        <ButtonLink href="#notify">Tell me when classes open</ButtonLink>
      </PageIntro>
      <section className="wrap section-gap">
        <h2 className={cn(h2, "mb-8")}>What you will be able to learn</h2>
        <ul className="flex flex-wrap gap-x-10">
          {classes.map((c) => (
            <li key={c} className="flex-[1_1_340px] border-t-2 border-border py-5 text-[clamp(22px,2.2vw,30px)] font-semibold tracking-[-0.02em]">
              {c}
            </li>
          ))}
          <li aria-hidden="true" className="flex-[1_1_340px]" />
        </ul>
      </section>
      <section id="notify" className="wrap section-gap scroll-mt-6">
        <EnquiryForm formId="skillshub" />
      </section>
    </>
  )
}
