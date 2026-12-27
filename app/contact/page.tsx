import type { Metadata } from "next"
import { pageMetadata } from "@/lib/metadata"
import { EnquiryForm } from "@/components/site/enquiry-form"
import { PageIntro } from "@/components/site/ui"
import { contact, social } from "@/lib/site"

export const metadata: Metadata = pageMetadata({
  title: "Contact us",
  description:
    "Call 0806 994 6966, email or visit Ollyymag Career Institute at 304 Borno, off Hudges Avenue, Alagomeji, Lagos. We reply within 24 hours.",
  path: "/contact",
})

const linkClass = "text-ink underline decoration-2 underline-offset-5 hover:text-step-blue"

export default function ContactPage() {
  const socialLinks = social.filter((s) => s.href)
  return (
    <>
      <PageIntro
        title="How can we help?"
        lead="Send a message, call or visit. We reply within 24 hours."
      />
      <section className="wrap mt-12 flex flex-wrap items-start gap-x-16 gap-y-12">
        <div className="flex-[1_1_300px]">
          <dl className="text-[21px] font-medium">
            <div className="border-t-2 border-border py-5">
              <dt className="text-base font-normal text-muted-foreground">Phone</dt>
              <dd><a href={contact.phoneHref} className={linkClass}>{contact.phone}</a></dd>
            </div>
            <div className="border-t-2 border-border py-5">
              <dt className="text-base font-normal text-muted-foreground">Email</dt>
              <dd className="break-words"><a href={`mailto:${contact.email}`} className={linkClass}>{contact.email}</a></dd>
            </div>
            <div className="border-t-2 border-border py-5">
              <dt className="text-base font-normal text-muted-foreground">Office</dt>
              <dd>{contact.address}</dd>
            </div>
          </dl>
          {socialLinks.length ? (
            <ul className="flex flex-wrap gap-x-6 border-t-2 border-border pt-4">
              {socialLinks.map((s) => (
                <li key={s.label}>
                  <a href={s.href!} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-medium text-step-blue underline decoration-2 underline-offset-5">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <EnquiryForm formId="contact" className="flex-[2_1_440px]" />
      </section>
    </>
  )
}
