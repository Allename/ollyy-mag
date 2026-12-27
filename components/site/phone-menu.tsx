"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { AnimatePresence, motion } from "motion/react"
import { mainNav } from "@/lib/site"
import { isCurrent } from "./nav-links"

/**
 * Below 760px the menu becomes one button. The panel drops down from the
 * header; Escape or a click outside closes it.
 */
function PhoneMenu() {
  const [open, setOpen] = React.useState(false)
  const pathname = usePathname()
  const rootRef = React.useRef<HTMLDivElement>(null)
  const buttonRef = React.useRef<HTMLButtonElement>(null)
  const panelId = React.useId()

  React.useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("keydown", onKey)
    document.addEventListener("pointerdown", onPointer)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("pointerdown", onPointer)
    }
  }, [open])

  return (
    <div ref={rootRef} className="menu:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className="flex min-h-11.5 cursor-pointer items-center rounded-control border-2 border-ink px-4.5 text-[17px] font-semibold"
      >
        {open ? "Close" : "Menu"}
      </button>
      <AnimatePresence>
        {open ? (
          <motion.nav
            id={panelId}
            aria-label="Phone menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute inset-x-0 top-full z-30 border-b-4 border-ink bg-paper px-5 pt-2 pb-6"
          >
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={
                  isCurrent(pathname, item.href) ? "page" : undefined
                }
                className="flex min-h-13 items-center text-xl font-semibold text-ink no-underline aria-[current=page]:text-step-blue"
              >
                {item.label}
              </Link>
            ))}
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

export { PhoneMenu }
