"use client"

import * as React from "react"
import Link from "next/link"
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react"
import { Staircase } from "@/components/ollyymag"
import { textLink } from "./ui"

const route = [
  {
    title: "Pick a course",
    note: "23 courses, ₦50,000 each",
    detail: "Choose from management, business and personal skills. Lessons are online and you study at your own pace.",
    action: "Browse courses",
    href: "/courses",
  },
  {
    title: "Earn your certificate",
    note: "Lessons, then quizzes",
    detail: "Work through the lessons, take the quizzes, and finish with a certificate you can add to your CV.",
    action: "See how courses work",
    href: "/courses",
  },
  {
    title: "Fix your CV",
    note: "Back in two days",
    detail: "A specialist writer rewrites your CV around what you can do. You can ask for changes for 12 months.",
    action: "See CV packages",
    href: "/cv",
  },
  {
    title: "Talk to a coach",
    note: "Free, 30 minutes",
    detail: "Book a free session with a coach from your field and leave with an action plan.",
    action: "Book a free session",
    href: "/cv#consultation",
  },
  {
    title: "Get hired",
    note: "Jobs board",
    detail: "Search openings on the jobs board, or let our recruitment team put you forward to employers.",
    action: "Find a job",
    href: "/jobs",
  },
]

const TOP = route.length - 1
/** Pause on each step before walking on. */
const PAUSE_MS = 600

/**
 * The route from final year to first salary. When the staircase comes into
 * view, the student walks up on their own, one step at a time, crosses the
 * top step to the flag, and only then does the confetti go off. Choosing a
 * step stops the walk and sends them there; choosing the top one ends at the
 * flag again. Reduce Motion: they start at the flag, no confetti.
 */
function HomeRoute() {
  const [current, setCurrent] = React.useState(0)
  const [atFlag, setAtFlag] = React.useState(false)
  const [walking, setWalking] = React.useState(true)
  const [celebration, setCelebration] = React.useState(0)
  const reduceMotion = useReducedMotion()
  const stairsRef = React.useRef<HTMLDivElement>(null)
  const inView = useInView(stairsRef, { once: true, amount: 0.6 })
  const timer = React.useRef<number | undefined>(undefined)

  const later = React.useCallback((fn: () => void) => {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(fn, PAUSE_MS)
  }, [])
  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  // First step up, once the stairs are on screen. The rest chain from onArrive.
  React.useEffect(() => {
    if (inView && walking && !reduceMotion) later(() => setCurrent((c) => (c === 0 ? 1 : c)))
  }, [inView, walking, reduceMotion, later])

  const onArrive = (index: number, underFlag: boolean) => {
    if (reduceMotion) return
    if (underFlag) {
      setWalking(false)
      setCelebration((n) => n + 1)
    } else if (index === TOP) {
      later(() => setAtFlag(true))
    } else if (walking && index === current) {
      later(() => setCurrent(index + 1))
    }
  }

  // With Reduce Motion the student simply stands at the flag.
  const shownCurrent = reduceMotion && walking ? TOP : current
  const shownAtFlag = reduceMotion && walking ? true : atFlag
  const step = route[shownCurrent]

  return (
    <>
      <div ref={stairsRef} className="mt-[clamp(-300px,calc(800px-100vw),28px)]">
        <Staircase
          label="The route from final year to first salary"
          steps={route}
          current={shownCurrent}
          atFlag={shownAtFlag}
          celebration={celebration}
          onArrive={onArrive}
          onCurrentChange={(i) => {
            window.clearTimeout(timer.current)
            setWalking(false)
            setAtFlag(false)
            setCurrent(i)
          }}
        />
      </div>
      <div
        // Quiet while the student walks up on their own; announce choices.
        aria-live={walking ? "off" : "polite"}
        className="flex flex-wrap items-center justify-between gap-x-10 gap-y-3 py-6.5"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="flex flex-1 flex-wrap items-center justify-between gap-x-10 gap-y-3"
          >
            <p className="max-w-[74ch] flex-[1_1_420px] text-lead">
              <strong className="font-semibold">{step.title}.</strong> {step.detail}
            </p>
            <Link href={step.href} className={textLink}>
              {step.action}
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  )
}

export { HomeRoute }
