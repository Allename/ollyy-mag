"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { CourseRow } from "@/components/ollyymag"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { courseGroups, courses, type CourseGroup } from "@/lib/courses"

type Filter = CourseGroup | "all"

/**
 * Course rows with filter tabs. Each bar is the course's real lesson count
 * out of 50, the longest course.
 */
function CourseList({
  includeAll = false,
  limit,
  heading,
}: {
  /** Offer an "All 23" tab and start on it. */
  includeAll?: boolean
  /** Show at most this many rows. */
  limit?: number
  /** Optional heading placed beside the tabs. */
  heading?: React.ReactNode
}) {
  const [filter, setFilter] = React.useState<Filter>(includeAll ? "all" : "people")
  const tabId = `${React.useId()}-tab`
  const tabs: { value: Filter; label: string }[] = [
    ...(includeAll ? [{ value: "all" as const, label: `All ${courses.length}` }] : []),
    ...courseGroups,
  ]
  const shown = courses
    .filter((c) => filter === "all" || c.group === filter)
    .slice(0, limit)

  return (
    <>
      <div className="mb-7 flex flex-wrap items-end justify-between gap-7">
        {heading}
        <ToggleGroup
          variant="outline"
          spacing={2}
          aria-label="Filter courses"
          value={[filter]}
          onValueChange={(v: string[]) => {
            // Tabs, not toggles: pressing the current one keeps it.
            if (v[0]) setFilter(v[0] as Filter)
          }}
        >
          {tabs.map((t) => (
            <ToggleGroupItem
              key={t.value}
              value={t.value}
              className="relative aria-pressed:bg-background data-pressed:bg-background"
            >
              {/* The blue fill slides to the chosen tab */}
              {filter === t.value ? (
                <motion.span
                  aria-hidden="true"
                  layoutId={tabId}
                  transition={{ type: "spring", stiffness: 500, damping: 40 }}
                  className="absolute -inset-0.5 rounded-control bg-primary"
                />
              ) : null}
              <span className="relative">{t.label}</span>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
      <ul className="border-b-2 border-border">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((c) => (
            <motion.li
              key={c.slug}
              layout
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
              transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <CourseRow href={`/courses/${c.slug}`} title={c.name} lessons={c.lessons} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      <p role="status" className="sr-only">
        {shown.length} {shown.length === 1 ? "course" : "courses"} shown
      </p>
    </>
  )
}

export { CourseList }
