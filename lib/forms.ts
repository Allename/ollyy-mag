/**
 * Every enquiry form on the site, defined once. The client renders fields
 * from these, and the server action validates against the same rules, so a
 * hand-crafted POST can't send fields, options or files the form doesn't offer.
 */

export type FieldType =
  | "text"
  | "email"
  | "tel"
  | "number"
  | "date"
  | "textarea"
  | "select"
  | "file"

export type FormField = {
  name: string
  label: string
  type: FieldType
  required?: boolean
  options?: readonly string[]
  hint?: string
  autoComplete?: string
  /** Take the whole row. */
  wide?: boolean
  /** number: lowest accepted value */
  min?: number
  /** file: accepted extensions */
  accept?: readonly string[]
}

export type FormSection = {
  title: string
  description: string
  fields: FormField[]
}

export type FormDefinition = {
  sections: FormSection[]
  submitLabel: string
}

export const MAX_TEXT = 200
export const MAX_LONG_TEXT = 4000
export const MAX_FILE_BYTES = 5 * 1024 * 1024

const name = (label = "Your name"): FormField => ({
  name: "name",
  label,
  type: "text",
  required: true,
  autoComplete: "name",
})
const email = (label = "Email"): FormField => ({
  name: "email",
  label,
  type: "email",
  required: true,
  autoComplete: "email",
})
const phone: FormField = {
  name: "phone",
  label: "Phone number",
  type: "tel",
  required: true,
  autoComplete: "tel",
}

export const forms = {
  hire: {
    submitLabel: "Send hiring request",
    sections: [
      {
        title: "Your company",
        description: "So we know who we are helping.",
        fields: [
          { name: "company", label: "Company name", type: "text", required: true, autoComplete: "organization" },
          { name: "businessType", label: "Business type", type: "select", required: true, options: ["Direct employer", "Recruitment agency"] },
          name(),
          email("Work email"),
          phone,
        ],
      },
      {
        title: "The role",
        description: "Fill in what you know. We can work out the rest together.",
        fields: [
          { name: "role", label: "Role to fill", type: "select", required: true, options: ["Video editor", "Web developer", "Photographer", "HR officer", "Banker", "Virtual assistant", "Social media manager", "Doctor", "Nurse", "Driver"] },
          { name: "employment", label: "Type of employment", type: "select", required: true, options: ["Full time", "Part time", "Contract", "Internship"] },
          { name: "vacancies", label: "Number of vacancies", type: "select", required: true, options: ["1 to 5", "6 to 20", "21 to 49", "50 or more"] },
          { name: "salary", label: "Monthly salary", type: "select", required: true, options: ["₦50,000 to ₦99,999", "₦100,000 to ₦199,999", "₦200,000 to ₦299,999", "₦300,000 to ₦399,999", "₦400,000 or more"] },
          { name: "startDate", label: "Start date", type: "date" },
          { name: "notes", label: "Anything else we should know?", type: "textarea", wide: true },
        ],
      },
    ],
  },
  consultation: {
    submitLabel: "Book my free session",
    sections: [
      {
        title: "Book a free consultation",
        description:
          "For graduates and new business owners. Thirty minutes with a coach from your field, and an action plan to take away. No obligation.",
        fields: [
          name(),
          email(),
          phone,
          { name: "stage", label: "Where are you now?", type: "select", required: true, options: ["Recent graduate", "Starting a business", "Both"] },
          { name: "coach", label: "Coach’s background", type: "select", required: true, options: ["No preference", "Corporate career", "Entrepreneurship", "Tech", "Creative"] },
          { name: "time", label: "Best time", type: "select", required: true, options: ["Morning, 9am to 12pm", "Afternoon, 1pm to 4pm", "Evening, 5pm to 8pm"] },
          { name: "help", label: "What do you want help with?", type: "text" },
        ],
      },
    ],
  },
  university: {
    submitLabel: "Register our university",
    sections: [
      {
        title: "Register your university",
        description:
          "One form for administrators and student union executives. We will contact you to confirm eligibility and next steps.",
        fields: [
          { name: "university", label: "University name", type: "text", required: true, autoComplete: "organization" },
          { name: "students", label: "Total registered students", type: "number", required: true, min: 4000, hint: "At least 4,000 to qualify" },
          name(),
          { name: "position", label: "Your role", type: "select", required: true, options: ["University administrator", "SUG president", "SUG social director"] },
          phone,
          email(),
        ],
      },
    ],
  },
  advertise: {
    submitLabel: "Send advert details",
    sections: [
      {
        title: "Submit an advert",
        description: "Send the basics and we will reply with the plan that fits.",
        fields: [
          { name: "business", label: "Business name", type: "text", required: true, autoComplete: "organization" },
          { name: "kind", label: "What are you advertising?", type: "select", required: true, options: ["A product", "An event"] },
          phone,
          email(),
        ],
      },
    ],
  },
  skillshub: {
    submitLabel: "Tell me when it opens",
    sections: [
      {
        title: "Be the first to know",
        description: "We will email you when enrolment opens.",
        fields: [
          name(),
          email(),
          { name: "class", label: "Which class interests you?", type: "select", required: true, options: ["Fashion design", "ICT", "Event management", "Graphic design", "Photography", "Beauty therapy", "Management", "Catering", "Interior design", "Makeup artistry", "Automotive service"] },
        ],
      },
    ],
  },
  tutor: {
    submitLabel: "Send application",
    sections: [
      {
        title: "Apply to teach",
        description: "Have your CV ready to attach.",
        fields: [
          { name: "position", label: "I want to be a", type: "select", required: true, options: ["Tutor", "Career consultant"] },
          name(),
          phone,
          email(),
          { name: "address", label: "Address", type: "text", required: true, autoComplete: "street-address" },
          { name: "cv", label: "CV or resume", type: "file", required: true, accept: [".pdf", ".doc", ".docx"], hint: "PDF or Word, up to 5 MB" },
          { name: "interviewDate", label: "Best date for an interview", type: "date", required: true },
        ],
      },
    ],
  },
  contact: {
    submitLabel: "Send message",
    sections: [
      {
        title: "Send a message",
        description: "Tell us what you need and where to reach you.",
        fields: [
          name(),
          email(),
          { name: "message", label: "Message", type: "textarea", required: true, wide: true },
        ],
      },
    ],
  },
} satisfies Record<string, FormDefinition>

export type FormId = keyof typeof forms

export type FormState = {
  status: "idle" | "invalid" | "not-sent"
  message?: string
  errors?: Record<string, string>
}
