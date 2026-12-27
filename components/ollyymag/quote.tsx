import * as React from "react"
import { cn } from "@/lib/utils"

/** A student's words in step-blue, with who said it underneath. */
function Quote({
  cite,
  className,
  children,
  ...props
}: React.ComponentProps<"figure"> & { cite: React.ReactNode }) {
  return (
    <figure data-slot="quote" className={cn(className)} {...props}>
      <blockquote className="max-w-[24ch] text-[36px] leading-[1.16] font-semibold tracking-[-0.03em] text-primary">
        {children}
      </blockquote>
      <figcaption className="mt-4 text-muted-foreground">{cite}</figcaption>
    </figure>
  )
}

export { Quote }
