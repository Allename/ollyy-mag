import * as React from "react"
import { cn } from "cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-32 px-3.5 py-3 w-full min-w-0 rounded-control border-2 border-input bg-background text-body text-foreground transition-colors outline-none placeholder:text-muted-foreground hover:border-ink-soft focus-visible:border-ring-field focus-visible:outline-none on-blue:focus-visible:border-flag-amber disabled:pointer-events-none disabled:cursor-not-allowed disabled:border-tint-2 disabled:bg-tint-1 disabled:text-muted-foreground aria-invalid:border-3 aria-invalid:border-destructive",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
