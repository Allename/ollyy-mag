import Link from "next/link"
import { contact, footerNav, social } from "@/lib/site"
import { Logo } from "./logo"

/** Four bars that climb to the right, sitting on top of the footer. */
function FooterStairs() {
  return (
    <div aria-hidden="true" className="mt-[clamp(80px,9vw,136px)] flex w-full flex-col gap-1.25 pb-1.25">
      {["22%", "40%", "58%", "76%"].map((w) => (
        <div key={w} className="ml-auto h-3.5 bg-step-blue" style={{ width: w }} />
      ))}
    </div>
  )
}

const footerLink =
  "inline-flex min-h-10 items-center text-base text-footer-text no-underline hover:text-paper hover:underline"

function SiteFooter() {
  const socialLinks = social.filter((s) => s.href)
  return (
    <>
      <FooterStairs />
      <footer className="bg-ink text-footer-text">
        <div className="wrap flex flex-col gap-14 pt-18 pb-10">
          <div className="flex flex-wrap gap-x-14 gap-y-10">
            <div className="flex flex-[2_1_300px] flex-col gap-4.5">
              <Logo tone="on-ink" />
              <p className="max-w-[34ch]">
                Training, certificates and career support for people starting
                out in Nigeria and across Africa.
              </p>
              <address className="not-italic">
                <a href={contact.phoneHref} className="text-footer-text no-underline hover:underline">
                  {contact.phone}
                </a>
                <br />
                <a href={`mailto:${contact.email}`} className="text-footer-text no-underline hover:underline">
                  {contact.email}
                </a>
                <br />
                {contact.address}
              </address>
            </div>
            {footerNav.map((group) => (
              <div key={group.title} className="flex flex-[1_1_170px] flex-col">
                <h2 className="mb-2 text-[17px] font-semibold text-paper">{group.title}</h2>
                {group.links.map((l) => (
                  <Link key={l.label} href={l.href} className={footerLink}>
                    {l.label}
                  </Link>
                ))}
                {group.title === "Ollyymag"
                  ? socialLinks.map((s) => (
                      <a
                        key={s.label}
                        href={s.href!}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={footerLink}
                      >
                        {s.label}
                      </a>
                    ))
                  : null}
              </div>
            ))}
          </div>
          <p className="text-[15px]">© 2026 Ollyymag Career Institute</p>
        </div>
      </footer>
    </>
  )
}

export { SiteFooter }
