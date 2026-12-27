"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { h2 } from "./ui"
import { cn } from "@/lib/utils"

const listings = [
  { title: "Social media manager", employer: "[EMPLOYER NAME]", location: "Lagos", type: "Full time" },
  { title: "Virtual assistant", employer: "[EMPLOYER NAME]", location: "Remote", type: "Part time" },
  { title: "Graphic designer", employer: "[EMPLOYER NAME]", location: "Remote", type: "Freelance" },
  { title: "HR officer", employer: "[EMPLOYER NAME]", location: "Ibadan", type: "Full time" },
  { title: "Video editor", employer: "[EMPLOYER NAME]", location: "Lagos", type: "Temporary" },
  { title: "Web developer", employer: "[EMPLOYER NAME]", location: "Abuja", type: "Internship" },
]

const types = ["Any type", "Full time", "Part time", "Internship", "Freelance", "Temporary"]
const typeItems = types.map((t) => ({ label: t, value: t }))

/** Searches the listings in the browser; nothing is sent anywhere. */
function JobSearch() {
  const [query, setQuery] = React.useState({ keyword: "", location: "", type: "Any type" })
  const id = React.useId()

  const shown = listings.filter((job) => {
    const k = query.keyword.trim().toLowerCase()
    const l = query.location.trim().toLowerCase()
    return (
      (!k || `${job.title} ${job.employer}`.toLowerCase().includes(k)) &&
      (!l || job.location.toLowerCase().includes(l)) &&
      (query.type === "Any type" || job.type === query.type)
    )
  })

  return (
    <>
      <section className="wrap mt-10">
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault()
            const data = new FormData(e.currentTarget)
            setQuery({
              keyword: String(data.get("keyword") ?? "").slice(0, 100),
              location: String(data.get("location") ?? "").slice(0, 100),
              type: String(data.get("type") ?? "Any type"),
            })
          }}
          className="on-blue flex flex-wrap items-end gap-4.5 bg-step-blue p-6 text-paper"
        >
          <Field className="flex-[2_1_240px]">
            <FieldLabel htmlFor={`${id}-k`} className="text-paper">Role or keyword</FieldLabel>
            <Input id={`${id}-k`} name="keyword" maxLength={100} className="bg-paper" />
          </Field>
          <Field className="flex-[1_1_180px]">
            <FieldLabel htmlFor={`${id}-l`} className="text-paper">Location</FieldLabel>
            <Input id={`${id}-l`} name="location" maxLength={100} className="bg-paper" />
          </Field>
          <Field className="flex-[1_1_180px]">
            <FieldLabel id={`${id}-t-label`} htmlFor={`${id}-t`} className="text-paper">Job type</FieldLabel>
            <Select name="type" items={typeItems} defaultValue="Any type">
              <SelectTrigger id={`${id}-t`} aria-labelledby={`${id}-t-label`} className="w-full bg-paper">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {typeItems.map((t) => (
                  <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Button type="submit" variant="flag" className="flex-[0_0_auto]">Search jobs</Button>
        </form>
      </section>

      <section className="wrap section-gap">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
          <h2 className={cn(h2)}>Open roles</h2>
          <p className="text-muted-foreground">Example listings to show the layout.</p>
        </div>
        <p role="status" className="sr-only">
          {shown.length} {shown.length === 1 ? "role" : "roles"} found
        </p>
        {shown.length ? (
          <ul className="border-b-2 border-border">
            <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((job) => (
              <motion.li
                key={job.title}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.12 } }}
                transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
                className="flex flex-wrap items-baseline gap-x-7 gap-y-1 border-t-2 border-border py-5"
              >
                <h3 className="flex-[3_1_300px] text-[23px] leading-tight font-semibold tracking-[-0.015em]">{job.title}</h3>
                <span className="flex-[2_1_180px] text-muted-foreground">{job.employer}</span>
                <span className="flex-[1_1_100px]">{job.location}</span>
                <span className="flex-[1_1_110px]">{job.type}</span>
              </motion.li>
            ))}
            </AnimatePresence>
          </ul>
        ) : (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="border-t-2 border-border pt-5 text-lead"
          >
            No roles match that search. Try a broader keyword, or set the job type to Any type.
          </motion.p>
        )}
      </section>
    </>
  )
}

export { JobSearch }
