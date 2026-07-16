"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { documentsChecklist, processSteps } from "@/data/statistics";
import { admissionFaqs } from "@/data/faqs";
import { useModal } from "@/context/ModalContext";
import { cn } from "@/lib/utils";

export function AdmissionPageContent() {
  const { openModal } = useModal();
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const toggleDoc = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = Object.values(checked).filter(Boolean).length;
  const progress = Math.round((completedCount / documentsChecklist.length) * 100);

  return (
    <>
      <PageHero
        title="Qəbul prosesi"
        description="Attestatla və xaricdə təhsil üçün qəbul addımlarını şəffaf şəkildə izah edirik. Qəbul nəticəsi universitetin qərarındır."
        breadcrumb={[
          { label: "Ana səhifə", href: "/" },
          { label: "Qəbul" },
        ]}
      />

      <section className="bg-brand-black py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Addım-addım"
            title="Qəbula gedən yol"
            description="Hər mərhələni birlikdə planlaşdırırıq — sən yalnız deyilsən."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {processSteps.map((step, index) => (
              <article
                key={step.id}
                className="relative rounded-3xl border border-brand-border bg-brand-charcoal p-6 sm:p-8"
              >
                <span className="text-4xl font-bold text-brand-red/30">{step.id}</span>
                <h3 className="mt-2 text-xl font-bold text-brand-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-gray">{step.description}</p>
                <p className="mt-4 text-xs uppercase tracking-wider text-brand-gray">
                  Müddət: {step.duration}
                </p>
                {index === 0 ? (
                  <MagneticButton
                    size="sm"
                    className="mt-5"
                    onClick={() => openModal({ message: "Pulsuz konsultasiya istəyirəm." })}
                  >
                    {step.action}
                  </MagneticButton>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-charcoal py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Sənəd checklist"
            title="Sənədlərin hazırlığı"
            description="Hansı sənədlərin hazır olduğunu işarələ — qalanları komandamızla birlikdə planla."
          />

          <div className="mt-8 rounded-3xl border border-brand-border bg-brand-black p-6 sm:p-8">
            <div className="mb-6">
              <div className="flex items-center justify-between text-sm">
                <span className="text-brand-gray">Hazırlıq</span>
                <span className="font-semibold text-brand-white">
                  {completedCount}/{documentsChecklist.length} ({progress}%)
                </span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-brand-charcoal">
                <div
                  className="h-full rounded-full bg-brand-red transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <ul className="space-y-3">
              {documentsChecklist.map((doc) => {
                const isChecked = checked[doc.id];
                return (
                  <li key={doc.id}>
                    <button
                      type="button"
                      onClick={() => toggleDoc(doc.id)}
                      className={cn(
                        "flex w-full items-center gap-4 rounded-xl border px-4 py-3 text-left transition-colors",
                        isChecked
                          ? "border-brand-red/40 bg-brand-red/10"
                          : "border-brand-border hover:border-brand-red/30"
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border",
                          isChecked
                            ? "border-brand-red bg-brand-red text-white"
                            : "border-brand-border"
                        )}
                      >
                        {isChecked ? <Check className="h-3.5 w-3.5" /> : null}
                      </span>
                      <span className="text-sm text-brand-soft-white">{doc.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <p className="mt-6 text-xs leading-relaxed text-brand-gray">
              Sənəd tələbləri universitetə və proqrama görə fərqlənə bilər. Bu siyahı ümumi
              istiqamətləndirmə üçündür.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-brand-black py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Tez-tez verilən suallar" align="center" className="mb-10" />
          <FAQAccordion faqs={admissionFaqs} />
        </div>
      </section>

      <section className="border-t border-brand-border bg-brand-charcoal py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="text-2xl font-bold text-brand-white">Qəbul prosesinə başla</h2>
          <p className="mt-3 text-sm text-brand-gray">
            Heç bir qəbul nəticəsi qarantiyaya alınmır. Biz prosesi izləyir, məlumat veririk və
            addım-addım dəstək göstəririk.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <MagneticButton onClick={() => openModal()}>Müraciət et</MagneticButton>
            <MagneticButton variant="outline" href="/elaqe">
              Əlaqə saxla
            </MagneticButton>
          </div>
        </div>
      </section>
    </>
  );
}
