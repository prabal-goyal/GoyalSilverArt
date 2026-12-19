import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Wrap, sectionPadding } from "@/components/section-heading";
import { faqNote, faqs } from "@/lib/faq";
import { cn } from "@/lib/utils";

export function FaqSection() {
  return (
    <section id="faq" className={cn(sectionPadding, "pt-0!")}>
      <Wrap className="max-w-215">
        <div data-reveal className="mb-9 text-center">
          <p className="text-sm font-semibold text-ruby">FAQ</p>
          <h2 className="mt-3 mb-2.5 text-[clamp(30px,4vw,44px)]">
            Wholesale silver findings: common questions
          </h2>
          {faqNote ? <p className="text-[13.5px] text-muted-foreground">{faqNote}</p> : null}
        </div>
        <div data-reveal>
          <Accordion
            defaultValue={[0]}
            className="rounded-xl border bg-card px-6 shadow-xs max-[560px]:px-4"
          >
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={index}>
                <AccordionTrigger className="py-4.5 text-base leading-[1.45] hover:underline-offset-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-4.5 text-[15px] text-muted-foreground">
                  <p className="max-w-[68ch]">{faq.answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Wrap>
    </section>
  );
}
