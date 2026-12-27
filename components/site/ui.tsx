import * as React from "react"
import Link from "next/link"
import { type VariantProps } from "class-variance-authority"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/** A link styled as a button: use for navigation, never for actions. */
function ButtonLink({
  href,
  variant,
  size,
  className,
  ...props
}: React.ComponentProps<typeof Link> & VariantProps<typeof buttonVariants>) {
  return (
    <Link
      href={href}
      className={cn(buttonVariants({ variant, size }), "no-underline", className)}
      {...props}
    />
  )
}

/** Plain blue link with the brand's thick, offset underline. */
const textLink =
  "inline-flex min-h-11 items-center font-medium text-step-blue underline decoration-2 underline-offset-5 hover:text-deep-navy"

function TextLink({
  className,
  ...props
}: React.ComponentProps<typeof Link>) {
  return <Link className={cn(textLink, className)} {...props} />
}

/** h1 and lead paragraph that open an inner page. */
function PageIntro({
  title,
  lead,
  children,
}: {
  title: string
  lead: string
  children?: React.ReactNode
}) {
  return (
    <section className="wrap flex flex-col items-start gap-5.5 pt-[clamp(36px,5vw,80px)]">
      <h1 className="max-w-[17ch] text-[clamp(40px,5.4vw,76px)] leading-[1.02] font-bold tracking-[-0.045em]">
        {title}
      </h1>
      <p className="max-w-[56ch] text-lead text-muted-foreground">{lead}</p>
      {children}
    </section>
  )
}

/** Section heading: 54px desktop, 32px phone. */
const h2 =
  "text-[clamp(32px,4vw,54px)] leading-[1.08] font-bold tracking-[-0.03em]"
/** Smaller section heading used inside panels and forms. */
const h2Panel =
  "text-[clamp(28px,3vw,40px)] leading-[1.08] font-bold tracking-[-0.03em]"
/** Item heading: rows, questions, small headings. */
const h3Item = "text-item"

/**
 * A short ordered process drawn as a staircase, read from the bottom step up.
 * Pass steps in order (first = bottom); each one sits further right.
 */
function StepList({ steps }: { steps: { title: string; text: string }[] }) {
  const n = steps.length
  return (
    <ol reversed className="mt-7 flex flex-col gap-step-gap">
      {[...steps].reverse().map((s, i) => {
        const level = n - 1 - i
        return (
          <li
            key={s.title}
            className="flex flex-col gap-1 bg-step-blue px-[clamp(16px,2vw,30px)] py-5 text-paper"
            style={{ marginLeft: `calc(${level} * clamp(30px, 20vw - 48px, 225px))` }}
          >
            <strong className="text-[22px] font-semibold tracking-[-0.015em]">
              {level + 1}. {s.title}
            </strong>
            <span>{s.text}</span>
          </li>
        )
      })}
    </ol>
  )
}

export { ButtonLink, TextLink, textLink, PageIntro, StepList, h2, h2Panel, h3Item }
