import { Reveal } from "@/components/Reveal";
import { SplitText } from "@/components/SplitText";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FAQS } from "@/lib/data";

export function FAQ() {
  return (
    <section id="faq" className="section pt-0">
      <div className="wrap max-w-[700px]">
        <SplitText text="FAQ" className="mb-[34px] text-center" />
        <Accordion type="single" collapsible defaultValue="q0">
          {FAQS.map((f, i) => (
            <Reveal key={f.q}>
              <AccordionItem value={`q${i}`}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            </Reveal>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
