import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { h2 } from "./ui"
import { cn } from "@/lib/utils"

function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section className="wrap section-gap flex flex-wrap gap-x-20 gap-y-8">
      <h2 className={cn(h2, "flex-[1_1_300px]")}>Common questions</h2>
      <Accordion className="flex-[2_1_480px] border-b-2 border-border">
        {items.map((item) => (
          <AccordionItem key={item.q} value={item.q}>
            <AccordionTrigger>{item.q}</AccordionTrigger>
            <AccordionContent>{item.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}

export { Faq }
