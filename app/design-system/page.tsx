import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  CourseRow,
  Quote,
  RisingBlock,
  RisingBlocks,
  Staircase,
} from "@/components/ollyymag"

export const metadata: Metadata = { title: "Ollyymag design system" }

const roles = [
  { label: "Choose your role", value: null },
  { label: "Student", value: "student" },
  { label: "Graduate", value: "graduate" },
  { label: "Career changer", value: "changer" },
]

export default function DesignSystemPage() {
  return (
    <main className="mx-auto flex w-full max-w-page flex-col gap-section-sm px-page-edge-sm py-section-sm menu:gap-section menu:px-page-edge menu:py-section">
      <section className="flex flex-col gap-3">
        <h1 className="text-display-sm menu:text-display">
          Climb from final year to first salary.
        </h1>
        <p className="max-w-[62ch] text-lead text-muted-foreground">
          The Ollyymag design system, built on shadcn with Base UI.
        </p>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-section-sm menu:text-section">Buttons</h2>
        <div className="flex flex-wrap gap-6">
          <Button>Browse courses</Button>
          <Button variant="flag">Book my free session</Button>
          <Button variant="ink">Register your university</Button>
          <Button variant="outline">See all jobs</Button>
          <Button variant="link">Read the course outline</Button>
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-section-sm menu:text-section">Staircase</h2>
        <Staircase
          steps={[
            { title: "Pick a course", note: "23 courses, ₦50,000 each" },
            { title: "Earn your certificate", note: "Lessons, then quizzes" },
            { title: "Fix your CV", note: "Back in two days" },
            { title: "Talk to a coach", note: "Free, 30 minutes" },
            { title: "Get hired", note: "Jobs board" },
          ]}
        />
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-section-sm menu:text-section">Fields</h2>
        <div className="grid gap-6 menu:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="name">Full name</FieldLabel>
            <Input id="name" placeholder="Adaeze Okafor" />
            <FieldDescription>As it should appear on your certificate.</FieldDescription>
          </Field>
          <Field data-invalid="true">
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <Input id="email" aria-invalid defaultValue="adaeze@" />
            <FieldError>Add the part after the @, like gmail.com.</FieldError>
          </Field>
          <Field>
            <FieldLabel>Your role</FieldLabel>
            <Select items={roles}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {roles.slice(1).map((r) => (
                  <SelectItem key={r.value} value={r.value}>
                    {r.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field>
            <FieldLabel htmlFor="msg">Message</FieldLabel>
            <Textarea id="msg" placeholder="What do you want help with?" />
          </Field>
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-section-sm menu:text-section">Filter tabs</h2>
        <ToggleGroup variant="outline" defaultValue={["all"]}>
          <ToggleGroupItem value="all">All courses</ToggleGroupItem>
          <ToggleGroupItem value="tech">Tech</ToggleGroupItem>
          <ToggleGroupItem value="business">Business</ToggleGroupItem>
        </ToggleGroup>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-section-sm menu:text-section">Courses</h2>
        <div>
          <CourseRow href="#" title="Data analysis with Excel" lessons={50} />
          <CourseRow href="#" title="Customer service" lessons={32} />
          <CourseRow href="#" title="Project management" lessons={41} />
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-section-sm menu:text-section">Advert plans</h2>
        <RisingBlocks>
          <RisingBlock level={0} title="Basic">[SET PRICE]</RisingBlock>
          <RisingBlock level={1} title="Standard">[SET PRICE]</RisingBlock>
          <RisingBlock level={2} title="Premium">[SET PRICE]</RisingBlock>
        </RisingBlocks>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-section-sm menu:text-section">Questions</h2>
        <Accordion>
          <AccordionItem value="a">
            <AccordionTrigger>How long does a course take?</AccordionTrigger>
            <AccordionContent>
              Lessons are online and you study at your own pace.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="b">
            <AccordionTrigger>Do I get a certificate?</AccordionTrigger>
            <AccordionContent>Yes, once you pass the quizzes.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      <Quote cite="[STUDENT NAME], [COURSE]">
        [Student quote goes here once one is approved.]
      </Quote>
    </main>
  )
}
