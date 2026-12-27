import type { Metadata } from "next"
import { pageMetadata } from "@/lib/metadata"
import { CourseList } from "@/components/site/course-list"
import { Faq } from "@/components/site/faq"
import { HomeRoute } from "@/components/site/home-route"
import { ButtonLink, TextLink, h2 } from "@/components/site/ui"
import { cn } from "@/lib/utils"

export const metadata: Metadata = pageMetadata({
  title: "Ollyymag Career Institute",
  description:
    "Learn a skill employers ask for, earn a certificate, sharpen your CV and find work. Online courses, CV writing, coaching and jobs in Nigeria.",
  path: "/",
})

const ways = [
  {
    title: "Be certified",
    text: "Online courses in management, leadership, analytics, strategy and marketing, with quizzes and a certificate at the end.",
    action: "Get certified",
    href: "/courses",
    tone: "bg-tint-1 text-ink menu:min-h-[min(280px,max(220px,29vw))]",
    link: "text-step-blue",
  },
  {
    title: "Quick employment",
    text: "Search jobs, read company reviews and get your next application ready. Employers can post roles or ask us to find a graduate.",
    action: "Find a job",
    href: "/jobs",
    tone: "bg-tint-2 text-ink menu:min-h-[min(350px,max(220px,29vw))]",
    link: "text-deep-navy",
  },
  {
    title: "Advertise your brand",
    text: "Put your product or event in front of students, graduates and job seekers. New partners start free.",
    action: "Advertise with us",
    href: "/advertise",
    tone: "bg-deep-navy text-paper menu:min-h-[min(420px,max(220px,29vw))]",
    link: "text-paper hover:text-tint-1",
  },
]

const finalistPerks = [
  "One professional course of their choice",
  "Free CV Revamp for one year",
  "Free career and business counselling for one year",
  "Free entry to business seminars for one year",
  "A place in the international community group",
]

const quotes = [
  {
    text: "The website is a fantastic idea that provides solution to this generation.",
    by: "Head of Department, University of Ilorin",
  },
  {
    text: "I wished I had partnered with this organization during my time in school.",
    by: "Former SUG President, Yabatech",
  },
  {
    text: "It’s a game-changer for the educational system in Nigeria.",
    by: "Alumnus, University of Ibadan",
  },
]

const faq = [
  {
    q: "What does Ollyymag do?",
    a: "We train people for work and help them find it. You can take an online course and earn a certificate, get your CV rewritten, speak to a career coach, and search for jobs in one place.",
  },
  {
    q: "Who are the courses for?",
    a: "Young adults, university students and anyone looking for work or a better job. You can study alongside school or a job, because lessons are online and you keep access after you finish.",
  },
  {
    q: "How much is a course?",
    a: "Every course is ₦50,000. Final-year students at a registered university pay ₦17,500 through the University Package.",
  },
  {
    q: "Do you run hands-on vocational training?",
    a: "We have run vocational and empowerment programmes with partner organisations, and over 300 trainees were certified. New hands-on classes are being prepared under SkillsHub.",
  },
  {
    q: "How much does it cost to advertise?",
    a: "Advertising is free for new partners. After that, monthly plans run from ₦15,000 to ₦360,000.",
  },
]

export default function HomePage() {
  return (
    <>
      {/* Hero: the route from final year to first salary */}
      <section className="wrap pt-[clamp(28px,4vw,60px)]">
        <div className="relative z-10 flex max-w-[700px] flex-col items-start gap-6">
          <h1 className="text-[clamp(44px,5.7vw,80px)] leading-none font-bold tracking-[-0.045em]">
            Climb from final year to first salary.
          </h1>
          <p className="max-w-[400px] text-lead text-muted-foreground">
            Learn a skill employers ask for, earn a certificate, sharpen your CV
            and find work. Ollyymag is with you on every step.
          </p>
          <ButtonLink href="/courses">Browse courses</ButtonLink>
        </div>
        <HomeRoute />
      </section>

      {/* Three ways: blocks that rise, because they go up in commitment */}
      <section className="wrap section-gap">
        <h2 className={cn(h2, "mb-12 max-w-[17ch]")}>Three ways to work with us</h2>
        <div className="flex flex-wrap items-end gap-step-gap">
          {ways.map((w) => (
            <article
              key={w.title}
              className={cn("flex min-h-55 flex-[1_1_300px] flex-col gap-3.5 p-8", w.tone)}
            >
              <h3 className="text-[32px] leading-[1.1] font-bold tracking-[-0.025em]">
                {w.title}
              </h3>
              <p className="max-w-[36ch]">{w.text}</p>
              <div className="mt-auto">
                <TextLink href={w.href} className={w.link}>
                  {w.action}
                </TextLink>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Courses */}
      <section className="wrap section-gap">
        <CourseList
          limit={4}
          heading={
            <h2 className={cn(h2, "max-w-[15ch]")}>23 courses, one price: ₦50,000 each</h2>
          }
        />
        <div className="mt-7">
          <ButtonLink href="/courses">See all 23 courses</ButtonLink>
        </div>
      </section>

      {/* University Package: the one amber offer on the page */}
      <section className="mt-[clamp(72px,9vw,136px)] bg-flag-amber text-ink">
        <div className="wrap flex flex-wrap gap-x-20 gap-y-12 py-[clamp(56px,7vw,104px)]">
          <div className="flex flex-[1_1_420px] flex-col items-start gap-6">
            <h2 className={h2}>Bring Ollyymag to your whole final-year class</h2>
            <p className="max-w-[46ch] text-lead">
              The University Package adds a professional course to a student’s
              degree for ₦17,500 per student. The university registers, and each
              finalist chooses what to study.
            </p>
            <ButtonLink href="/universities" variant="ink">
              Register your university
            </ButtonLink>
          </div>
          <div className="flex-[1_1_420px]">
            <h3 className="mb-3.5 text-item">Each finalist gets</h3>
            <ul>
              {finalistPerks.map((p) => (
                <li key={p} className="border-t-2 border-ink py-4.5 text-xl font-medium">
                  {p}
                </li>
              ))}
            </ul>
            <p className="border-t-2 border-ink pt-4.5">
              Open to universities with at least 4,000 registered students.
            </p>
          </div>
        </div>
      </section>

      {/* CV and coaching */}
      <section className="wrap section-gap flex flex-wrap gap-x-20 gap-y-14">
        <div className="flex flex-[1_1_400px] flex-col items-start gap-5">
          <h2 className={h2}>A CV written for you, not from a template</h2>
          <p className="max-w-[48ch] text-muted-foreground">
            You get your own specialist writer, a first version in two days, and
            changes for 12 months. It is laid out so application software can
            read it.
          </p>
          <ButtonLink href="/cv">See CV packages</ButtonLink>
        </div>
        <div className="flex flex-[1_1_400px] flex-col items-start gap-5">
          <h2 className={h2}>Not sure what comes next? Ask a coach</h2>
          <p className="max-w-[48ch] text-muted-foreground">
            Tell us where you are and we match you with someone from your field.
            The session is 30 minutes, free, and ends with a plan.
          </p>
          <ButtonLink href="/cv#consultation">Book a free session</ButtonLink>
        </div>
      </section>

      {/* What people say */}
      <section className="wrap section-gap">
        <figure className="mb-14 flex flex-col gap-5">
          <blockquote className="max-w-[24ch] text-[clamp(28px,3.7vw,50px)] leading-[1.16] font-semibold tracking-[-0.03em] text-step-blue">
            “They’ve been really helpful in supplementing my university education.”
          </blockquote>
          <figcaption className="text-muted-foreground">Former SUG President, FUNAAB</figcaption>
        </figure>
        <div className="flex flex-wrap gap-x-12 gap-y-9">
          {quotes.map((q) => (
            <figure key={q.by} className="flex flex-[1_1_250px] flex-col gap-3.5">
              <blockquote className="text-lg">“{q.text}”</blockquote>
              <figcaption className="text-base text-muted-foreground">{q.by}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* SkillsHub */}
      <section className="wrap section-gap">
        <div className="flex flex-col items-start gap-7 bg-tint-1 p-[clamp(28px,5vw,72px)]">
          <h2 className={h2}>Hands-on classes are coming to SkillsHub</h2>
          <p className="max-w-[44ch] text-[clamp(20px,2.1vw,28px)] leading-normal font-medium text-deep-navy">
            Fashion design, ICT, event management, graphic design, photography,
            beauty therapy, management, catering, interior design, makeup
            artistry and automotive service.
          </p>
          <ButtonLink href="/skillshub">Tell me when classes open</ButtonLink>
        </div>
      </section>

      <Faq items={faq} />
    </>
  )
}
