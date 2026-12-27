"use client"

import * as React from "react"
import { motion } from "motion/react"
import { useClimb } from "@/components/ollyymag/staircase"
import { cn } from "@/lib/utils"
import { Student } from "./student"

/**
 * The course outline as a staircase: pick a module and the student climbs
 * to that bar. The bars are 9% apart, ten modules from 19% to 100%.
 */
function CourseModules({ modules }: { modules: { title: string; lessons: number }[] }) {
  const [current, setCurrent] = React.useState(0)
  const { layoutTransition } = useClimb()
  const studentId = `${React.useId()}-student`
  const n = modules.length
  const stepPct = n > 1 ? 81 / (n - 1) : 0

  const choose = (i: number) => setCurrent(i)

  return (
    <div className="flex flex-wrap items-start gap-x-16 gap-y-10">
      <ol className="flex-[1_1_380px] border-b-2 border-border">
        {modules.map((m, i) => (
          <li key={m.title}>
            <button
              type="button"
              aria-pressed={i === current}
              onClick={() => choose(i)}
              className="group flex min-h-16 w-full cursor-pointer items-center gap-4.5 border-t-2 border-border py-3 text-left aria-pressed:font-semibold aria-pressed:text-step-blue"
            >
              <span className="w-7 flex-none text-muted-foreground tabular-nums group-aria-pressed:text-step-blue">
                {i + 1}
              </span>
              <span className="flex-1 text-[19px] leading-snug group-hover:text-step-blue">{m.title}</span>
              <span className="flex-none text-muted-foreground font-normal">
                {m.lessons} {m.lessons === 1 ? "lesson" : "lessons"}
              </span>
            </button>
          </li>
        ))}
      </ol>
      <div aria-hidden="true" className="sticky top-6 hidden flex-[1_1_320px] menu:block">
        <div className="flex h-[clamp(64px,6.4vw,92px)] justify-end">
          <div className="h-[44%] w-[clamp(34px,3.6vw,52px)] bg-flag-amber" />
          <div className="w-1.5 bg-step-blue" />
        </div>
        <div className="flex flex-col-reverse gap-1.25">
          {modules.map((m, i) => {
            const width = 19 + i * stepPct
            const active = i === current
            return (
              <div key={m.title} className="relative ml-auto" style={{ width: `${width}%` }}>
                {active ? (
                  <motion.div
                    layoutId={studentId}
                    transition={layoutTransition}
                    className="absolute bottom-full z-10"
                    style={{ left: `${(4.5 / width) * 100}%` }}
                  >
                    <div className="-translate-x-1/2">
                      <Student className="h-[clamp(48px,5.4vw,78px)]" />
                    </div>
                  </motion.div>
                ) : null}
                <div
                  className={cn(
                    "h-[clamp(20px,2.3vw,32px)] transition-colors duration-200",
                    active ? "bg-flag-amber" : "bg-step-blue"
                  )}
                />
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export { CourseModules }
