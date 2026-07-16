"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { countries } from "@/data/countries";
import { programs } from "@/data/programs";
import { universities } from "@/data/universities";
import { cn } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Ad ən azı 2 simvol olmalıdır"),
  phone: z.string().min(7, "Telefon daxil edin"),
  email: z.string().email("Düzgün e-poçt daxil edin").optional().or(z.literal("")),
  country: z.string().optional(),
  program: z.string().optional(),
  university: z.string().optional(),
  message: z.string().min(5, "Qısa mesaj yazın"),
  consent: z.boolean().refine((val) => val === true, {
    message: "Razılıq tələb olunur",
  }),
});

type FormData = z.infer<typeof schema>;

const STEPS = [
  { id: 1, title: "Şəxsi məlumat" },
  { id: 2, title: "Təhsil məqsədi" },
  { id: 3, title: "Təsdiq" },
];

export function ApplicationPageForm() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      country: "",
      program: "",
      university: "",
      message: "",
      consent: undefined,
    },
  });

  const nextStep = async () => {
    if (step === 1) {
      const valid = await trigger(["name", "phone", "email"]);
      if (valid) setStep(2);
    } else if (step === 2) {
      setStep(3);
    }
  };

  const prevStep = () => setStep((s) => Math.max(1, s - 1));

  const onSubmit = async (data: FormData) => {
    await new Promise((r) => setTimeout(r, 800));
    console.info("Application page:", data);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <>
        <PageHero
          title="Müraciət qəbul olundu"
          description="Komandamız məlumatlarını aldı və tezliklə səninlə əlaqə saxlayacaq."
          align="center"
        />
        <section className="bg-brand-black py-16 text-center">
          <MagneticButton href="/">Ana səhifəyə qayıt</MagneticButton>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero
        title="Müraciət et"
        description="Attestatla xaricdə təhsil üçün müraciət formunu doldur. Qəbul nəticəsi universitetin qərarındır — biz prosesi izləyirik."
        breadcrumb={[
          { label: "Ana səhifə", href: "/" },
          { label: "Müraciət" },
        ]}
      />

      <section className="bg-brand-black py-12 sm:py-16">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <div className="mb-10 flex justify-between gap-2">
            {STEPS.map((s) => (
              <div key={s.id} className="flex flex-1 flex-col items-center">
                <span
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-full border text-sm font-bold",
                    step >= s.id
                      ? "border-brand-red bg-brand-red text-white"
                      : "border-brand-border text-brand-gray"
                  )}
                >
                  {step > s.id ? <Check className="h-4 w-4" /> : s.id}
                </span>
                <p className="mt-2 text-center text-xs text-brand-gray">{s.title}</p>
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="glass rounded-3xl p-6 sm:p-8">
            {step === 1 ? (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-brand-white">Şəxsi məlumat</h2>
                <input
                  {...register("name")}
                  placeholder="Ad, soyad"
                  className="w-full rounded-xl border border-brand-border bg-brand-black px-4 py-3 text-brand-white outline-none focus:border-brand-red"
                />
                {errors.name ? (
                  <p className="text-sm text-brand-red">{errors.name.message}</p>
                ) : null}
                <input
                  {...register("phone")}
                  type="tel"
                  placeholder="Telefon"
                  className="w-full rounded-xl border border-brand-border bg-brand-black px-4 py-3 text-brand-white outline-none focus:border-brand-red"
                />
                {errors.phone ? (
                  <p className="text-sm text-brand-red">{errors.phone.message}</p>
                ) : null}
                <input
                  {...register("email")}
                  type="email"
                  placeholder="E-poçt (istəyə bağlı)"
                  className="w-full rounded-xl border border-brand-border bg-brand-black px-4 py-3 text-brand-white outline-none focus:border-brand-red"
                />
                {errors.email ? (
                  <p className="text-sm text-brand-red">{errors.email.message}</p>
                ) : null}
              </div>
            ) : null}

            {step === 2 ? (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-brand-white">Təhsil məqsədi</h2>
                <select
                  {...register("country")}
                  className="w-full rounded-xl border border-brand-border bg-brand-black px-4 py-3 text-brand-white outline-none focus:border-brand-red"
                  defaultValue=""
                >
                  <option value="">Ölkə seçin (istəyə bağlı)</option>
                  {countries.map((c) => (
                    <option key={c.slug} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <select
                  {...register("program")}
                  className="w-full rounded-xl border border-brand-border bg-brand-black px-4 py-3 text-brand-white outline-none focus:border-brand-red"
                  defaultValue=""
                >
                  <option value="">İxtisas seçin (istəyə bağlı)</option>
                  {programs.map((p) => (
                    <option key={p.slug} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
                <select
                  {...register("university")}
                  className="w-full rounded-xl border border-brand-border bg-brand-black px-4 py-3 text-brand-white outline-none focus:border-brand-red"
                  defaultValue=""
                >
                  <option value="">Universitet seçin (istəyə bağlı)</option>
                  {universities.map((u) => (
                    <option key={u.slug} value={u.name}>
                      {u.name}
                    </option>
                  ))}
                </select>
                <textarea
                  {...register("message")}
                  rows={4}
                  placeholder="Məqsədin, sualın və ya qeydlərin"
                  className="w-full resize-none rounded-xl border border-brand-border bg-brand-black px-4 py-3 text-brand-white outline-none focus:border-brand-red"
                />
                {errors.message ? (
                  <p className="text-sm text-brand-red">{errors.message.message}</p>
                ) : null}
              </div>
            ) : null}

            {step === 3 ? (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-brand-white">Təsdiq və razılıq</h2>
                <p className="text-sm leading-relaxed text-brand-gray">
                  Müraciət məlumatların yalnız konsultasiya və qəbul prosesi dəstəyi üçün
                  istifadə olunacaq. Heç bir qəbul və ya təqaüd nəticəsi qarantiyaya alınmır.
                </p>
                <label className="flex items-start gap-3 rounded-xl border border-brand-border p-4">
                  <input
                    type="checkbox"
                    {...register("consent")}
                    className="mt-1 h-4 w-4 accent-brand-red"
                  />
                  <span className="text-sm text-brand-gray">
                    Məlumatlarımın emalına və konsultasiya məqsədilə əlaqə saxlanmasına razıyam.
                  </span>
                </label>
                {errors.consent ? (
                  <p className="text-sm text-brand-red">{errors.consent.message}</p>
                ) : null}
              </div>
            ) : null}

            <div className="mt-8 flex flex-wrap gap-3">
              {step > 1 ? (
                <MagneticButton type="button" variant="outline" onClick={prevStep}>
                  Geri
                </MagneticButton>
              ) : null}
              {step < 3 ? (
                <MagneticButton type="button" onClick={nextStep}>
                  Növbəti
                </MagneticButton>
              ) : (
                <MagneticButton type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Göndərilir..." : "Müraciət göndər"}
                </MagneticButton>
              )}
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
