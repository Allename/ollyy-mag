"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { sendEnquiry } from "@/app/actions"
import { forms, type FormField, type FormId, type FormState } from "@/lib/forms"
import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"
import { h2Panel } from "./ui"

const initialState: FormState = { status: "idle" }

function FormControl({
  field,
  id,
  invalid,
  describedBy,
}: {
  field: FormField
  id: string
  invalid: boolean
  describedBy?: string
}) {
  const common = {
    id,
    name: field.name,
    required: field.required,
    "aria-invalid": invalid || undefined,
    "aria-describedby": describedBy,
  }
  switch (field.type) {
    case "textarea":
      return <Textarea {...common} maxLength={4000} />
    case "select": {
      const items = (field.options ?? []).map((o) => ({ label: o, value: o }))
      return (
        <Select name={field.name} items={items} defaultValue={items[0]?.value}>
          <SelectTrigger
            id={id}
            aria-labelledby={`${id}-label`}
            aria-invalid={invalid || undefined}
            aria-describedby={describedBy}
            className="w-full"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {items.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )
    }
    case "file":
      return (
        <Input
          {...common}
          type="file"
          accept={field.accept?.join(",")}
          className="cursor-pointer py-0 pl-0 file:mr-3.5 file:h-12 file:cursor-pointer file:border-0 file:border-r-2 file:border-tint-2 file:bg-tint-1 file:px-4.5"
        />
      )
    default:
      return (
        <Input
          {...common}
          type={field.type}
          autoComplete={field.autoComplete}
          min={field.min}
          maxLength={field.type === "number" || field.type === "date" ? undefined : 200}
          inputMode={field.type === "number" ? "numeric" : undefined}
        />
      )
  }
}

/**
 * Renders any form from lib/forms.ts on tint-1 panels and validates it on the
 * server. Submitting without a page reload keeps what people typed when a
 * field needs fixing.
 */
function EnquiryForm({
  formId,
  basis = "260px",
  className,
}: {
  formId: FormId
  /** Narrowest a field gets before the row wraps. */
  basis?: string
  className?: string
}) {
  const definition = forms[formId]
  const [state, formAction, pending] = React.useActionState(sendEnquiry, initialState)
  const baseId = React.useId()
  const statusId = `${baseId}-status`
  const last = definition.sections.length - 1
  const formRef = React.useRef<HTMLFormElement>(null)

  // After a failed submit, take people to the first field that needs fixing.
  React.useEffect(() => {
    if (state.status !== "invalid" || !state.errors) return
    const first = Object.keys(state.errors)[0]
    if (!first) return
    formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(`${baseId}-${first}`)}`)?.focus()
  }, [state, baseId])

  return (
    <form
      ref={formRef}
      noValidate
      aria-describedby={state.message ? statusId : undefined}
      onSubmit={(e) => {
        e.preventDefault()
        const data = new FormData(e.currentTarget)
        React.startTransition(() => formAction(data))
      }}
      className={cn("flex flex-col gap-6", className)}
    >
      <input type="hidden" name="formId" value={formId} />
      {definition.sections.map((section, s) => (
        <fieldset
          key={section.title}
          aria-labelledby={`${baseId}-section-${s}`}
          className="flex min-w-0 flex-col gap-7 bg-tint-1 p-[clamp(24px,4vw,56px)]"
        >
          <div>
            <h2 id={`${baseId}-section-${s}`} className={cn(h2Panel, "mb-3")}>
              {section.title}
            </h2>
            <p className="max-w-[60ch]">{section.description}</p>
          </div>
          <div className="flex flex-wrap gap-6">
            {section.fields.map((field) => {
              const id = `${baseId}-${field.name}`
              const error = state.errors?.[field.name]
              const hintId = field.hint ? `${id}-hint` : undefined
              const errorId = error ? `${id}-error` : undefined
              const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined
              return (
                <Field
                  key={field.name}
                  data-invalid={error ? "true" : undefined}
                  className="min-w-0"
                  style={{ flex: field.wide ? "1 1 100%" : `1 1 ${basis}` }}
                >
                  <FieldLabel id={`${id}-label`} htmlFor={id}>
                    {field.label}
                    {field.required ? null : (
                      <span className="font-normal text-muted-foreground">(optional)</span>
                    )}
                  </FieldLabel>
                  <FormControl
                    field={field}
                    id={id}
                    invalid={Boolean(error)}
                    describedBy={describedBy}
                  />
                  {field.hint ? (
                    <FieldDescription id={hintId}>{field.hint}</FieldDescription>
                  ) : null}
                  <AnimatePresence initial={false}>
                    {error ? (
                      <motion.div
                        key={error}
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.18 }}
                      >
                        <FieldError id={errorId}>{error}</FieldError>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </Field>
              )
            })}
          </div>
          {s === last ? (
            <div className="flex flex-col items-start gap-4">
              <Button type="submit" disabled={pending}>
                {pending ? "Sending…" : definition.submitLabel}
              </Button>
              {/* The live region stays put; only its contents animate in. */}
              <div id={statusId} role="status" className="max-w-[60ch]">
                <AnimatePresence mode="wait" initial={false}>
                  {state.message ? (
                    <motion.p
                      key={state.message}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
                      className={cn(
                        "font-medium",
                        state.status === "not-sent" && "bg-paper p-4"
                      )}
                    >
                      {state.message}
                    </motion.p>
                  ) : null}
                </AnimatePresence>
              </div>
            </div>
          ) : null}
        </fieldset>
      ))}
    </form>
  )
}

export { EnquiryForm }
