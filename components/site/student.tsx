import { cn } from "@/lib/utils"

/**
 * The student who climbs the staircase: an amber top for "here", the blues of
 * the brand, and Nigerian skin tones. Purely decorative.
 */
function Student({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 60 112"
      className={cn("block w-auto", className)}
    >
      <rect x="8" y="40" width="14" height="32" rx="5" fill="#243694" />
      <rect x="19" y="66" width="10" height="40" fill="#020626" />
      <rect x="33" y="66" width="10" height="40" fill="#020626" />
      <path d="M17 106h14v6H17zM33 106h14v6H33z" fill="#0460E9" />
      <rect x="17" y="35" width="28" height="37" rx="7" fill="#F2B01E" />
      <path d="M41 41 L56 26" stroke="#7A4526" strokeWidth="7" strokeLinecap="round" />
      <rect x="27" y="28" width="8" height="10" fill="#6B3B20" />
      <circle cx="31" cy="20" r="12" fill="#7A4526" />
      <path d="M18 19a13 13 0 0 1 26 0c-4-5-9-6-13-6s-9 1-13 6z" fill="#020626" />
    </svg>
  )
}

export { Student }
