import * as React from "react"
import { cn } from "@/lib/utils"

/**
 * Three blocks that rise left to right (tint-1, tint-2, deep-navy), for
 * options that go up in order, such as advert plans. Square, no shadows.
 */
function RisingBlocks({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="rising-blocks"
      className={cn(
        "flex flex-col gap-step-gap menu:flex-row menu:items-end",
        className
      )}
      {...props}
    />
  )
}

const rise = [
  "bg-tint-1 text-foreground menu:min-h-50",
  "bg-tint-2 text-foreground menu:min-h-60",
  "bg-deep-navy text-paper menu:min-h-70",
] as const

function RisingBlock({
  level,
  title,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { level: 0 | 1 | 2; title: string }) {
  return (
    <div
      data-slot="rising-block"
      className={cn(
        "flex flex-1 flex-col gap-3 rounded-step p-block",
        rise[level],
        className
      )}
      {...props}
    >
      <h3 className="text-[26px] leading-[1.1] font-bold tracking-[-0.025em]">
        {title}
      </h3>
      {children}
    </div>
  )
}

export { RisingBlocks, RisingBlock }
