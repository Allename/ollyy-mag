import type { Metadata } from "next"
import { pageMetadata } from "@/lib/metadata"
import { ButtonLink, PageIntro, TextLink, h2 } from "@/components/site/ui"
import { cn } from "@/lib/utils"

export const metadata: Metadata = pageMetadata({
  title: "About us",
  description:
    "Ollyymag Career Institute trains young people across Africa for work, then helps them find it. More than 300 trainees certified with partners.",
  path: "/about",
})

const work = [
  { title: "Be certified", text: "Practical online courses that help you move up.", action: "Browse courses", href: "/courses", tone: "bg-tint-1 text-ink menu:min-h-[min(260px,max(220px,27vw))]", link: "" },
  { title: "Quick employment", text: "We match people with the right skills to employers who need them.", action: "Find a job", href: "/jobs", tone: "bg-tint-2 text-ink menu:min-h-[min(320px,max(220px,27vw))]", link: "text-deep-navy" },
  { title: "Advertise your brand", text: "We put products and events in front of people who will care.", action: "Advertise with us", href: "/advertise", tone: "bg-deep-navy text-paper menu:min-h-[min(380px,max(220px,27vw))]", link: "text-paper hover:text-tint-1" },
]

export default function AboutPage() {
  return (
    <>
      <PageIntro
        title="We train people, then help them find work"
        lead="Many organisations do one or the other. Ollyymag Career Institute does both."
      />
      <section className="wrap section-gap flex flex-wrap gap-x-20 gap-y-8">
        <div className="flex flex-[1_1_380px] flex-col gap-5">
          <h2 className={h2}>Our aim</h2>
          <p className="max-w-[24ch] text-[clamp(22px,2.3vw,31px)] leading-snug font-medium text-step-blue">
            To be Africa’s leading agency for career training and recruitment.
          </p>
        </div>
        <div className="flex flex-[1_1_380px] flex-col gap-5 pt-2 text-lead">
          <p>
            We give young people, organisations and companies across Africa an easy way into good online
            training, so they can turn what they care about into work that pays.
          </p>
          <p>
            Over the years we have also run vocational and empowerment programmes with partners in Nigeria
            and abroad. More than 300 trainees were certified.
          </p>
        </div>
      </section>
      <section className="wrap section-gap">
        <h2 className={cn(h2, "mb-12")}>What we do</h2>
        <div className="flex flex-wrap items-end gap-step-gap">
          {work.map((w) => (
            <article key={w.title} className={cn("flex min-h-55 flex-[1_1_300px] flex-col gap-3.5 p-8", w.tone)}>
              <h3 className="text-[28px] leading-[1.1] font-bold tracking-[-0.025em]">{w.title}</h3>
              <p className="max-w-[34ch]">{w.text}</p>
              <div className="mt-auto">
                <TextLink href={w.href} className={w.link}>{w.action}</TextLink>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="wrap section-gap flex flex-wrap items-center justify-between gap-6">
        <h2 className={h2}>Want to teach with us?</h2>
        <ButtonLink href="/tutor">Become a tutor</ButtonLink>
      </section>
    </>
  )
}
