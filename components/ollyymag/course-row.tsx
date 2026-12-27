import * as React from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"

import { MAX_LESSONS } from "@/lib/courses"

type CourseRowProps = Omit<React.ComponentProps<typeof Link>, "children"> & {
  title: string
  lessons: number
}

/** A course in a list: its name, and a bar showing its real lesson count. */
function CourseRow({ title, lessons, className, ...props }: CourseRowProps) {
  return (
    <Link
      data-slot="course-row"
      className={cn(
        "group flex flex-wrap items-center gap-x-7 gap-y-1.5 border-t-2 border-border py-4.5 text-foreground no-underline",
        className
      )}
      {...props}
    >
      <span className="flex-[3_1_300px] text-[21px] leading-tight font-medium tracking-[-0.01em] group-hover:text-step-blue">
        {title}
      </span>
      {/* A length, not progress: the count is in the text beside it. */}
      <span aria-hidden="true" className="block h-3.5 flex-[3_1_160px] bg-tint-1">
        <span
          className="block h-3.5 bg-step-blue"
          style={{ width: `${Math.round((lessons / MAX_LESSONS) * 100)}%` }}
        />
      </span>
      <span className="flex-[0_0_96px] text-muted-foreground">
        {lessons} lessons
      </span>
    </Link>
  )
}

export { CourseRow, MAX_LESSONS }
