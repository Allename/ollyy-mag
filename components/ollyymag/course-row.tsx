import * as React from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { Progress } from "@/components/ui/progress"

/** The longest course has 50 lessons: every bar is out of this. */
const MAX_LESSONS = 50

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
        "flex flex-wrap items-center gap-x-7 gap-y-1.5 border-t-2 border-border py-4.5 text-foreground no-underline",
        className
      )}
      {...props}
    >
      <b className="flex-[3_1_260px] text-[21px] font-medium tracking-[-0.01em]">
        {title}
      </b>
      <Progress
        value={lessons}
        max={MAX_LESSONS}
        aria-label={`${lessons} lessons`}
        className="flex-[3_1_160px]"
      />
      <small className="flex-[0_0_96px] text-body text-muted-foreground">
        {lessons} lessons
      </small>
    </Link>
  )
}

export { CourseRow, MAX_LESSONS }
