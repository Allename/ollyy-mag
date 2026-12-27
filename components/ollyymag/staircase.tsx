"use client"

import * as React from "react"
import { motion, useReducedMotion } from "motion/react"
import { Student } from "@/components/site/student"
import { cn } from "@/lib/utils"

type Step = {
  /** Four words at most. */
  title: string
  /** Drops off on narrow screens. */
  note?: string
}

/**
 * The one movement in the system: the student walks up to a step, starting
 * gently and settling gently. Instant when Reduce Motion is on.
 */
export const climbTransition = {
  duration: 0.8,
  ease: [0.45, 0, 0.55, 1],
} as const

/** The transition for the student's move between steps. */
function useClimb() {
  const reduceMotion = useReducedMotion()
  return { layoutTransition: reduceMotion ? { duration: 0 } : climbTransition }
}

const confettiColors = ["#0460e9", "#f2b01e", "#243694", "#cfe0ff", "#f2b01e"]

/** A burst of brand-coloured paper from the top of the flag pole. */
function Confetti() {
  // Random paths are made on the client only: this renders after an effect.
  const [pieces] = React.useState(() =>
    Array.from({ length: 42 }, (_, i) => {
      const angle = Math.PI * (0.15 + Math.random() * 0.7) // up and out
      const force = 120 + Math.random() * 170
      return {
        id: i,
        color: confettiColors[i % confettiColors.length],
        x: -Math.cos(angle) * force * 1.6,
        y: -Math.sin(angle) * force,
        fall: 160 + Math.random() * 160,
        spin: (Math.random() - 0.5) * 900,
        w: 6 + Math.random() * 6,
        h: 10 + Math.random() * 8,
        delay: Math.random() * 0.12,
      }
    })
  )
  return (
    <div aria-hidden="true" className="pointer-events-none absolute top-0 right-1 z-20">
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          className="absolute block"
          style={{ width: p.w, height: p.h, backgroundColor: p.color }}
          initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
          animate={{
            x: [0, p.x, p.x * 1.15],
            y: [0, p.y, p.y + p.fall],
            rotate: p.spin,
            opacity: [1, 1, 0],
          }}
          transition={{ duration: 1.8, delay: p.delay, ease: "easeOut", times: [0, 0.35, 1] }}
        />
      ))}
    </div>
  )
}

type StaircaseProps = Omit<React.ComponentProps<"div">, "onChange"> & {
  /** In route order: the first step is the bottom one. Three to five steps. */
  steps: Step[]
  /** Index of the step you are on (flag-amber, student standing on it). */
  current: number
  onCurrentChange: (index: number) => void
  label?: string
  /** On the top step: walk over to stand under the flag. */
  atFlag?: boolean
  /** Called when the student has finished a move and is standing still. */
  onArrive?: (index: number, atFlag: boolean) => void
  /** Changes each time the student should celebrate at the top. 0 = never. */
  celebration?: number
}

/**
 * The signature: an ordered route read from the bottom step up. Each step is
 * 14% narrower than the one below and they share a right edge, like the logo,
 * with the logo's flag on top.
 */
function Staircase({
  steps,
  current,
  onCurrentChange,
  label = "Your route",
  celebration = 0,
  atFlag = false,
  onArrive,
  className,
  ...props
}: StaircaseProps) {
  const { layoutTransition } = useClimb()
  const studentId = `${React.useId()}-student`
  const stepHeight = "h-[clamp(64px,6.2vw,88px)]"

  return (
    <div data-slot="staircase" className={cn("relative", className)} {...props}>
      {celebration ? <Confetti key={celebration} /> : null}
      {/* The flag at the top of the stairs */}
      <div aria-hidden="true" className="flex h-[clamp(84px,9vw,124px)] justify-end">
        <div className="h-2/5 w-[clamp(52px,6vw,84px)] bg-flag-amber" />
        <div className="w-2 bg-step-blue" />
      </div>
      <ol aria-label={label} className="flex flex-col-reverse gap-step-gap">
        {steps.map((step, i) => {
          const width = 100 - i * 14
          const active = i === current
          const underFlag = atFlag && i === steps.length - 1
          return (
            <li key={step.title} className="relative ml-auto" style={{ width: `${width}%` }}>
              {active ? (
                // Stands 7% of the staircase in from this step's left end, or
                // under the middle of the flag once they have made it.
                <motion.div
                  layoutId={studentId}
                  transition={layoutTransition}
                  onLayoutAnimationComplete={() => onArrive?.(i, underFlag)}
                  className="pointer-events-none absolute bottom-full z-10"
                  style={{
                    left: underFlag
                      ? "calc(100% - 8px - clamp(26px, 3vw, 42px))"
                      : `${(7 / width) * 100}%`,
                  }}
                >
                  <div className="-translate-x-1/2">
                    <Student className="h-[clamp(76px,9vw,112px)]" />
                  </div>
                </motion.div>
              ) : null}
              <button
                type="button"
                aria-pressed={active}
                onClick={() => {
                  if (!active) onCurrentChange(i)
                }}
                className={cn(
                  "flex w-full cursor-pointer flex-wrap content-start justify-between gap-x-6 overflow-hidden rounded-step px-[clamp(12px,2vw,30px)] text-left transition-colors duration-200",
                  stepHeight,
                  active
                    ? "bg-highlight text-highlight-foreground"
                    : "bg-primary text-primary-foreground hover:bg-primary-hover"
                )}
              >
                <span
                  className={cn(
                    "flex items-center text-[clamp(17px,2.1vw,30px)] font-semibold tracking-[-0.02em] whitespace-nowrap",
                    stepHeight
                  )}
                >
                  {step.title}
                </span>
                {step.note ? (
                  <span className={cn("flex items-center whitespace-nowrap", stepHeight)}>
                    {step.note}
                  </span>
                ) : null}
              </button>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

export { Staircase, useClimb, type Step }
