export const siteName = "Ollyymag Career Institute"

/**
 * The public address of the site, used for canonical links, the sitemap and
 * social previews. NEXT_PUBLIC_SITE_URL overrides it, e.g. for a custom domain.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://ollyy-mag.vercel.app").replace(/\/$/, "")

export const mainNav = [
  { href: "/courses", label: "Courses" },
  { href: "/jobs", label: "Jobs" },
  { href: "/cv", label: "CV and coaching" },
  { href: "/universities", label: "Universities" },
  { href: "/advertise", label: "Advertise" },
] as const

export const footerNav = [
  {
    title: "Learn",
    links: [
      { href: "/courses", label: "All courses" },
      { href: "/universities", label: "University Package" },
      { href: "/skillshub", label: "SkillsHub" },
      { href: "/tutor", label: "Become a tutor" },
    ],
  },
  {
    title: "Work",
    links: [
      { href: "/jobs", label: "Find a job" },
      { href: "/cv", label: "CV Revamp" },
      { href: "/cv#consultation", label: "Free consultation" },
      { href: "/hire", label: "Hire a graduate" },
    ],
  },
  {
    title: "Ollyymag",
    links: [
      { href: "/about", label: "About us" },
      { href: "/advertise", label: "Advertise your brand" },
      { href: "/contact", label: "Contact us" },
    ],
  },
] as const

export const contact = {
  phone: "0806 994 6966",
  phoneHref: "tel:+2348069946966",
  email: "Ollyymagcareer@gmail.com",
  address: "304 Borno, off Hudges Avenue, Alagomeji, Lagos",
} as const

/**
 * Social profiles. The designs link to "#": add the real URLs here and the
 * footer and contact page pick them up. Entries without a URL are hidden.
 */
export const social: { label: string; href: string | null }[] = [
  { label: "Facebook", href: null },
  { label: "Instagram", href: null },
  { label: "LinkedIn", href: null },
  { label: "X", href: null },
]
