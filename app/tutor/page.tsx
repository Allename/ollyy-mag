import type { Metadata } from "next"
import { EnquiryForm } from "@/components/site/enquiry-form"
import { ButtonLink, PageIntro, StepList, h2 } from "@/components/site/ui"

export const metadata: Metadata = {
  title: "Become a tutor",
  description: "Join Ollyymag as a tutor or career consultant.",
}

export default function TutorPage() {
  return (
    <>
      <PageIntro
        title="Teach what you know"
        lead="Join us as a tutor or career consultant and help students learn a skill or find their next step."
      >
        <ButtonLink href="#apply">Apply now</ButtonLink>
      </PageIntro>
      <section className="wrap section-gap">
        <h2 className={h2}>How to join</h2>
        <StepList
          steps={[
            { title: "Send your details", text: "Fill in the form and attach your CV." },
            { title: "We review it", text: "Our team goes through your application." },
            { title: "We meet", text: "We contact you to arrange an interview." },
          ]}
        />
      </section>
      <section id="apply" className="wrap section-gap scroll-mt-6">
        <EnquiryForm formId="tutor" />
      </section>
    </>
  )
}
