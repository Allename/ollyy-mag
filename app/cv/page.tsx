import type { Metadata } from "next"
import { pageMetadata } from "@/lib/metadata"
import { EnquiryForm } from "@/components/site/enquiry-form"
import { ButtonLink, PageIntro } from "@/components/site/ui"
import { cn } from "@/lib/utils"

export const metadata: Metadata = pageMetadata({
  title: "CV and coaching",
  description:
    "Your own specialist CV writer, a first version in two days and changes for 12 months, from ₦10,000. Plus a free 30-minute session with a coach.",
  path: "/cv",
})

const packages = [
  {
    name: "Early career",
    who: "Up to 3 years of experience",
    price: "₦10,000",
    text: "Built around your studies, internships and skills, and how they carry into work. Suits recent graduates.",
    action: "Choose early career",
    tone: "bg-tint-1 text-ink",
    variant: "default" as const,
  },
  {
    name: "Advanced career",
    who: "10 or more years of experience",
    price: "₦30,000",
    text: "Built around leadership, results you can measure and how your career has grown. Suits senior professionals.",
    action: "Choose advanced career",
    tone: "bg-deep-navy text-paper",
    variant: "flag" as const,
  },
]

const included = [
  "A writer who specialises in your field",
  "A first version in two days",
  "Unlimited changes for 12 months",
  "A layout that application software can read",
]

export default function CvPage() {
  return (
    <>
      <PageIntro
        title="A CV that says what you can do"
        lead="Your own specialist writer, no templates, and a first version in two days."
      >
        <ButtonLink href="#packages">Choose a package</ButtonLink>
      </PageIntro>

      <section id="packages" className="wrap section-gap scroll-mt-6">
        <div className="flex flex-wrap gap-step-gap">
          {packages.map((p) => (
            <article key={p.name} className={cn("flex flex-[1_1_380px] flex-col items-start gap-4 p-[clamp(28px,4vw,56px)]", p.tone)}>
              <h2 className="text-[clamp(28px,3vw,40px)] leading-[1.08] font-bold tracking-[-0.03em]">{p.name}</h2>
              <p className="opacity-85">{p.who}</p>
              <p className="flex items-baseline gap-2.5">
                <span className="text-[clamp(38px,4vw,56px)] leading-none font-bold tracking-[-0.035em]">{p.price}</span>
                <span>a month</span>
              </p>
              <p className="max-w-[42ch]">{p.text}</p>
              <ButtonLink href="/contact" variant={p.variant} className="mt-auto">{p.action}</ButtonLink>
            </article>
          ))}
        </div>
        <h3 className="mt-14 mb-4 text-item">Included in both</h3>
        <ul className="grid gap-x-12 menu:grid-cols-2">
          {included.map((i) => (
            <li key={i} className="border-t-2 border-tint-2 py-4.5 text-xl font-medium">{i}</li>
          ))}
        </ul>
      </section>

      <section id="consultation" className="wrap section-gap scroll-mt-6">
        <EnquiryForm formId="consultation" />
      </section>
    </>
  )
}
