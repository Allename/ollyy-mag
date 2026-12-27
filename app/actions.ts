"use server"

import {
  forms,
  MAX_FILE_BYTES,
  MAX_LONG_TEXT,
  MAX_TEXT,
  type FormField,
  type FormId,
  type FormState,
} from "@/lib/forms"
import { contact } from "@/lib/site"

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^\+?[0-9 ()-]{7,20}$/
const DATE = /^\d{4}-\d{2}-\d{2}$/
const FILE_TYPES: Record<string, string[]> = {
  ".pdf": ["application/pdf"],
  ".doc": ["application/msword"],
  ".docx": ["application/vnd.openxmlformats-officedocument.wordprocessingml.document"],
}

function check(field: FormField, value: FormDataEntryValue | null): string | null {
  if (field.type === "file") {
    const file = value instanceof File && value.size > 0 ? value : null
    if (!file) return field.required ? `Attach your ${field.label.toLowerCase().replace(/^cv/, "CV")}.` : null
    if (file.size > MAX_FILE_BYTES) return "The file is over 5 MB. Attach a smaller one."
    const ext = file.name.toLowerCase().match(/\.[a-z0-9]+$/)?.[0] ?? ""
    const allowed = field.accept ?? []
    if (!allowed.includes(ext) || !(FILE_TYPES[ext] ?? []).includes(file.type)) {
      return `Attach a ${allowed.join(", ")} file.`
    }
    return null
  }

  const text = typeof value === "string" ? value.trim() : ""
  if (!text) {
    if (!field.required) return null
    const what = field.label.toLowerCase().replace(/\?$/, "").replace(/^your /, "")
    return `Add your ${what}.`
  }
  const max = field.type === "textarea" ? MAX_LONG_TEXT : MAX_TEXT
  if (text.length > max) return `Keep this under ${max.toLocaleString()} characters.`

  switch (field.type) {
    case "email":
      return EMAIL.test(text) ? null : "Enter an email address like name@example.com."
    case "tel":
      return PHONE.test(text) ? null : "Enter a phone number using digits, like 0806 994 6966."
    case "date":
      return DATE.test(text) && !Number.isNaN(Date.parse(text)) ? null : "Choose a date."
    case "number": {
      const n = Number(text)
      if (!Number.isInteger(n) || n < 0) return "Enter a whole number."
      if (field.min !== undefined && n < field.min)
        return `The package is for universities with at least ${field.min.toLocaleString()} students.`
      return null
    }
    case "select":
      return field.options?.includes(text) ? null : "Choose one of the options."
    default:
      return null
  }
}

/**
 * Validates any enquiry form against its definition in lib/forms.ts.
 * Public and unauthenticated by design: it only reads input and never trusts
 * a field, option or file the form doesn't define.
 */
export async function sendEnquiry(_prev: FormState, formData: FormData): Promise<FormState> {
  const formId = formData.get("formId")
  if (typeof formId !== "string" || !Object.hasOwn(forms, formId)) {
    return { status: "invalid", message: "This form could not be read. Reload the page and try again." }
  }
  const definition = forms[formId as FormId]

  const errors: Record<string, string> = {}
  for (const field of definition.sections.flatMap((s) => s.fields)) {
    const problem = check(field, formData.get(field.name))
    if (problem) errors[field.name] = problem
  }
  if (Object.keys(errors).length > 0) {
    return { status: "invalid", errors, message: "Some details need fixing. Each one says how." }
  }

  // TODO: deliver the enquiry (email, CRM or database) here, then return a
  // success state. Until then, nothing is stored and people are told so.
  return {
    status: "not-sent",
    message: `Online forms aren't connected yet, so this wasn't sent. Call ${contact.phone} or email ${contact.email} and we'll help you straight away.`,
  }
}
