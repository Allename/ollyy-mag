import type { Metadata } from "next"
import { pageMetadata } from "@/lib/metadata"
import { EnquiryForm } from "@/components/site/enquiry-form"
import { ButtonLink, PageIntro, h2, h2Panel } from "@/components/site/ui"
import { cn } from "@/lib/utils"

export const metadata: Metadata = pageMetadata({
  title: "Advertise",
  description:
    "Put your product or event in front of students, graduates and job seekers. New partners start free; monthly plans from ₦15,000.",
  path: "/advertise",
})

/** Top to bottom: the plan you climb to, down to where you start. */
const plans = [
  { width: "64%", price: "Up to ₦360,000", name: "The largest monthly plans", text: "For products and events that need more reach.", start: false },
  { width: "82%", price: "From ₦15,000", name: "Monthly plans", text: "For products and events.", start: false },
  { width: "100%", price: "Free", name: "New partners", text: "Start here and see how it works for you.", start: true },
]

export default function AdvertisePage() {
  return (
    <>
      <PageIntro
        title="Reach students, graduates and job seekers"
        lead="Advertise your product or event to people who come to Ollyymag to learn and look for work. New partners start free."
      >
        <ButtonLink href="#advert">Submit an advert</ButtonLink>
      </PageIntro>

      <section className="wrap section-gap flex flex-wrap gap-step-gap">
        <div className="flex flex-[1_1_380px] flex-col gap-4 bg-tint-1 p-[clamp(28px,4vw,56px)]">
          <h2 className={h2Panel}>Advertise a product</h2>
          <p className="max-w-[44ch]">A listing with your photos, description and a link to buy.</p>
        </div>
        <div className="flex flex-[1_1_380px] flex-col gap-4 bg-tint-2 p-[clamp(28px,4vw,56px)]">
          <h2 className={h2Panel}>Promote an event</h2>
          <p className="max-w-[44ch]">Your flier, date, venue and booking details for a conference, seminar or show.</p>
        </div>
      </section>

      <section className="wrap section-gap">
        <h2 className={cn(h2, "mb-8 max-w-[18ch]")}>Start free, step up when it works</h2>
        <ol className="flex flex-col gap-step-gap">
          {plans.map((p) => (
            <li
              key={p.price}
              className={cn(
                "ml-auto flex min-w-65 flex-wrap items-center gap-x-8 gap-y-1 px-[clamp(16px,2vw,30px)] py-5.5",
                p.start ? "bg-flag-amber text-ink" : "bg-step-blue text-paper"
              )}
              style={{ width: p.width }}
            >
              <strong className="min-w-47.5 text-[clamp(26px,2.8vw,38px)] leading-tight font-bold tracking-[-0.03em]">{p.price}</strong>
              <span className="flex flex-col">
                <span className="font-semibold">{p.name}</span>
                <span>{p.text}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section id="advert" className="wrap section-gap scroll-mt-6">
        <EnquiryForm formId="advertise" />
      </section>
    </>
  )
}
