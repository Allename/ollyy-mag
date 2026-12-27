import type { Metadata } from "next"
import { EnquiryForm } from "@/components/site/enquiry-form"
import { PageIntro } from "@/components/site/ui"

export const metadata: Metadata = {
  title: "Hire a graduate",
  description: "Tell us who you need and our recruitment team will look for you.",
}

export default function HirePage() {
  return (
    <>
      <PageIntro
        title="Hire a graduate, intern or apprentice"
        lead="Tell us who you need and our recruitment team will look for you. A representative replies within 24 hours."
      />
      <section className="wrap mt-12">
        <EnquiryForm formId="hire" basis="300px" />
      </section>
    </>
  )
}
