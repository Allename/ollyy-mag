import Link from "next/link"
import { cn } from "@/lib/utils"

/** The staircase mark: four steps and a flag at the top. */
function LogoMark({
  className,
  stepColor = "var(--step-blue)",
  flagColor = "var(--step-blue)",
}: {
  className?: string
  stepColor?: string
  flagColor?: string
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 137 132"
      className={cn("block flex-none", className)}
    >
      <path
        fill={stepColor}
        d="M1 110h136v21H1zM25 88h112v21H25zM42 65h95v21H42zM59 42h78v21H59zM132 1h5v41h-5z"
      />
      <path fill={flagColor} d="M95 1h37v21H95z" />
    </svg>
  )
}

/** Blue on white, or white with an amber flag on ink. */
function Logo({ tone = "blue" }: { tone?: "blue" | "on-ink" }) {
  const onInk = tone === "on-ink"
  return (
    <Link
      href="/"
      aria-label="Ollyymag home"
      className={cn(
        "flex items-end gap-2.25 no-underline",
        onInk ? "text-paper" : "text-step-blue"
      )}
    >
      <LogoMark
        className={onInk ? "h-10.5 w-10.75" : "h-9.5 w-9.75"}
        stepColor={onInk ? "var(--paper)" : "var(--step-blue)"}
        flagColor={onInk ? "var(--flag-amber)" : "var(--step-blue)"}
      />
      <span
        className={cn(
          "font-wordmark leading-none font-bold tracking-[-0.01em]",
          onInk ? "text-[33px]" : "text-[30px]"
        )}
      >
        Ollyymag
      </span>
    </Link>
  )
}

export { Logo, LogoMark }
