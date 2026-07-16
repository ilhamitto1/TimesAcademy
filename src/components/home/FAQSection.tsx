import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { faqs } from "@/data/faqs";

export function FAQSection() {
  return (
    <section
      className="bg-brand-charcoal py-20 sm:py-28"
      aria-label="Tez-tez verilən suallar"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Ən çox verilən suallar"
          description="Qəbul, sənədlər və proses barədə aydın cavablar."
          align="center"
          className="mb-10 sm:mb-14"
        />
        <FAQAccordion faqs={faqs} />
      </div>
    </section>
  );
}
