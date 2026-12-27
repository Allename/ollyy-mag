"use client"

import { MotionConfig } from "motion/react"

/** Turns off transform and layout motion for people who ask for less motion. */
function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}

export { MotionProvider }
