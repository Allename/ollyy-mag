import type { Metadata } from "next"
import { pageMetadata } from "@/lib/metadata"
import { EnquiryForm } from "@/components/site/enquiry-form"
import { PageIntro } from "@/components/site/ui"

export const metadata: Metadata = pageMetadata({
  title: "Hire a graduate",
  description:
    "Tell us the role and our recruitment team will find a graduate, intern or apprentice for you. A representative replies within 24 hours.",
  path: "/hire",
})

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
