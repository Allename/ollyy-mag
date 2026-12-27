"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

type Step = {
  /** Four words at most. */
  title: string
  /** Dropped on phones. */
  note?: string
}

type StaircaseProps = Omit<React.ComponentProps<"ol">, "onChange"> & {
  /** In route order: the first step is the bottom one. Three to five steps. */
  steps: Step[]
  /** Index of the step you are on (flag-amber). */
  current?: number
  defaultCurrent?: number
  onCurrentChange?: (index: number) => void
}

/**
 * The signature: an ordered route, read from the bottom step up. Each step is
 * 14% narrower than the one below and they share a right edge, like the logo.
 * Use it only when there is an order.
 */
function Staircase({
  steps,
  current,
  defaultCurrent = 0,
  onCurrentChange,
  className,
  ...props
}: StaircaseProps) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultCurrent)
  const active = current ?? uncontrolled

  return (
    <ol
      data-slot="staircase"
      className={cn("flex flex-col-reverse gap-step-gap", className)}
      {...props}
    >
      {steps.map((step, i) => (
        <li
          key={step.title}
          className="ml-auto"
          style={{ width: `${100 - i * 14}%` }}
        >
          <button
            type="button"
            aria-pressed={i === active}
            onClick={() => {
              setUncontrolled(i)
              onCurrentChange?.(i)
            }}
            className="flex h-tread-sm w-full cursor-pointer items-center justify-between gap-6 rounded-step bg-primary px-6 text-left whitespace-nowrap text-primary-foreground transition-colors hover:bg-primary-hover aria-pressed:bg-highlight aria-pressed:text-highlight-foreground menu:h-tread"
          >
            <strong className="text-step-sm menu:text-step">{step.title}</strong>
            {step.note ? (
              <span className="hidden text-base menu:inline">{step.note}</span>
            ) : null}
          </button>
        </li>
      ))}
    </ol>
  )
}

export { Staircase, type Step }
