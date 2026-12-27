export type CourseGroup = "people" | "business" | "self"

export type Course = {
  slug: string
  name: string
  lessons: number
  group: CourseGroup
}

export const COURSE_PRICE = "₦50,000"
export const UNIVERSITY_PRICE = "₦17,500"
/** The longest course has 50 lessons; every bar is out of this. */
export const MAX_LESSONS = 50

const raw: [string, number, CourseGroup][] = [
  ["Leadership and management", 28, "people"],
  ["Human resources management", 35, "people"],
  ["Project management", 22, "people"],
  ["Customer service and relationship management", 17, "people"],
  ["Time management", 50, "people"],
  ["Management strategies for people and resources", 6, "people"],
  ["Organisational development for volunteer initiatives", 7, "people"],
  ["Starting and running a business", 10, "business"],
  ["Digital marketing for entrepreneurs", 8, "business"],
  ["Social media management", 19, "business"],
  ["Sales", 22, "business"],
  ["Business expansion", 6, "business"],
  ["Fundraising concepts", 9, "business"],
  ["Grant writing", 9, "business"],
  ["Creating and maintaining a social enterprise", 11, "business"],
  ["Communication skills", 32, "self"],
  ["Public speaking", 21, "self"],
  ["Emotional intelligence", 20, "self"],
  ["Problem solving", 48, "self"],
  ["Analytical thinking", 39, "self"],
  ["Networking", 20, "self"],
  ["Personal money management", 11, "self"],
  ["Personal growth and development", 6, "self"],
]

const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")

export const courses: Course[] = raw.map(([name, lessons, group]) => ({
  slug: slugify(name),
  name,
  lessons,
  group,
}))

export const courseGroups: { value: CourseGroup; label: string }[] = [
  { value: "people", label: "Lead people" },
  { value: "business", label: "Run a business" },
  { value: "self", label: "Work on yourself" },
]

export function getCourse(slug: string) {
  return courses.find((c) => c.slug === slug)
}

export type CourseDetail = {
  summary: string
  quizzes: string
  duration: string
  level: string
  language: string
  modules: { title: string; lessons: number }[]
  related: string[]
  finishWith: string
  tutor: string
}

/** Full outlines. Only Public speaking has been written up so far. */
export const courseDetails: Record<string, CourseDetail> = {
  "public-speaking": {
    summary:
      "Find your confidence, shape a message people follow, and handle the questions that come after.",
    quizzes: "1",
    duration: "52 weeks",
    level: "Intermediate",
    language: "English",
    modules: [
      { title: "Building confidence in public speaking", lessons: 3 },
      { title: "Understanding your audience", lessons: 2 },
      { title: "Crafting your message", lessons: 2 },
      { title: "Delivery techniques", lessons: 2 },
      { title: "Handling questions and answers", lessons: 2 },
      { title: "Managing nervousness and anxiety", lessons: 2 },
      { title: "Using visual aids", lessons: 2 },
      { title: "Handling challenging situations", lessons: 2 },
      { title: "Building a strong opening and closing", lessons: 2 },
      { title: "Putting it all together", lessons: 2 },
    ],
    related: ["communication-skills", "emotional-intelligence", "networking"],
    finishWith:
      "An Ollyymag certificate in public speaking, ready to add to your CV.",
    tutor: "[TUTOR NAME]. [ONE LINE ABOUT THEM]",
  },
}
