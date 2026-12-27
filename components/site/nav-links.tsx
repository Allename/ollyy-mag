"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { mainNav } from "@/lib/site"
import { cn } from "@/lib/utils"

function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`)
}

/** Desktop navigation. Hidden below the 760px menu breakpoint. */
function NavLinks() {
  const pathname = usePathname()
  return (
    <nav
      aria-label="Main"
      className="hidden flex-wrap items-center gap-x-6.5 text-base menu:flex"
    >
      {mainNav.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
          className={cn(
            "inline-flex min-h-11 items-center text-ink no-underline hover:text-step-blue",
            "aria-[current=page]:text-step-blue aria-[current=page]:underline aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8"
          )}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  )
}

export { NavLinks, isCurrent }
