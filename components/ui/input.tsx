import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-13 px-3.5 file:inline-flex file:h-8 file:border-0 file:bg-transparent file:text-body file:font-medium file:text-foreground w-full min-w-0 rounded-control border-2 border-input bg-background text-body text-foreground transition-colors outline-none placeholder:text-muted-foreground hover:border-ink-soft focus-visible:border-ring-field focus-visible:outline-none on-blue:focus-visible:border-flag-amber disabled:pointer-events-none disabled:cursor-not-allowed disabled:border-tint-2 disabled:bg-tint-1 disabled:text-muted-foreground aria-invalid:border-3 aria-invalid:border-destructive",
        className
      )}
      {...props}
    />
  )
}

export { Input }
