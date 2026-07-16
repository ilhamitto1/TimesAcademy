"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Clock } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { countries } from "@/data/countries";
import { programs } from "@/data/programs";
import { cn } from "@/lib/utils";

const quizSchema = z.object({
  country: z.string().min(1, "Ölkə seçin"),
  program: z.string().min(1, "İxtisas seçin"),
  level: z.string().min(1, "Təhsil səviyyəsi seçin"),
  name: z.string().min(2, "Ad ən azı 2 simvol olmalıdır"),
  phone: z
    .string()
    .min(7, "Düzgün telefon nömrəsi daxil edin")
    .regex(/^[\d\s+()-]+$/, "Düzgün telefon formatı daxil edin"),
  email: z.string().email("Düzgün e-poçt daxil edin").optional().or(z.literal("")),
  consent: z
    .boolean()
    .refine((val) => val === true, { message: "Razılıq vacibdir" }),
});

type QuizFormData = z.infer<typeof quizSchema>;

const STEPS = [
  { id: "country", label: "Ölkə" },
  { id: "program", label: "İxtisas" },
  { id: "level", label: "Səviyyə" },
  { id: "contact", label: "Əlaqə" },
] as const;

const LEVELS = [
  { value: "bakalavr", label: "Bakalavr" },
  { value: "magistr", label: "Magistratura" },
  { value: "doktorantura", label: "Doktorantura" },
  { value: "diger", label: "Hələ qərar verməmişəm" },
];

export function ApplicationQuiz() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<QuizFormData>({
    resolver: zodResolver(quizSchema),
    defaultValues: {
      country: "",
      program: "",
      level: "",
      name: "",
      phone: "",
      email: "",
      consent: false,
    },
  });

  const progress = ((step + 1) / STEPS.length) * 100;
  const clockRotation = (step / STEPS.length) * 360;

  const stepFields: Record<number, (keyof QuizFormData)[]> = {
    0: ["country"],
    1: ["program"],
    2: ["level"],
    3: ["name", "phone", "email", "consent"],
  };

  const goNext = async () => {
    const valid = await trigger(stepFields[step]);
    if (valid && step < STEPS.length - 1) setStep((s) => s + 1);
  };

  const goBack = () => {
    if (step > 0) setStep((s) => s - 1);
  };

  const onSubmit = async (data: QuizFormData) => {
    await new Promise((r) => setTimeout(r, 800));
    console.info("Quiz submission:", data);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section
        className="bg-brand-black py-20 sm:py-28"
        aria-label="Quiz tamamlandı"
      >
        <div className="mx-auto max-w-xl px-4 text-center sm:px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-3xl p-8 sm:p-10"
          >
            <CheckCircle2 className="mx-auto h-12 w-12 text-brand-red" />
            <h3 className="mt-5 text-2xl font-bold text-brand-white">
              Müraciətin qəbul edildi
            </h3>
            <p className="mt-4 text-base leading-relaxed text-brand-gray">
              Komandamız məlumatlarını nəzərdən keçirəcək və uyğun universitet
              variantları barədə səninlə əlaqə saxlayacaq. Qəbul zəmanəti vermirik
              — real imkanlara əsaslanan fərdi plan təqdim edirik.
            </p>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section
      className="relative overflow-hidden bg-brand-black py-20 sm:py-28"
      aria-label="Müraciət quiz"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Quiz"
          title="Harada və nə oxumaq istədiyini birlikdə tapaq."
          description="Bir neçə sual — sənin üçün uyğun istiqamət xəritəsi."
          align="center"
          className="mb-10 sm:mb-14"
        />

        <div className="mb-8 flex items-center justify-center gap-4">
          <div className="relative h-14 w-14">
            <div className="absolute inset-0 rounded-full border border-brand-border" />
            <motion.div
              aria-hidden
              className="absolute left-1/2 top-1/2 h-[38%] w-0.5 origin-bottom -translate-x-1/2 bg-brand-red"
              animate={{ rotate: clockRotation }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
            />
            <Clock className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 text-brand-red" />
          </div>
          <div className="flex-1">
            <div className="h-1 overflow-hidden rounded-full bg-brand-border">
              <motion.div
                className="h-full bg-brand-red"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>
            <p className="mt-2 text-xs text-brand-gray">
              Addım {step + 1} / {STEPS.length} — {STEPS[step].label}
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="glass rounded-3xl p-6 sm:p-8"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {step === 0 && (
                <fieldset>
                  <legend className="mb-4 text-lg font-semibold text-brand-white">
                    Hansı ölkədə oxumaq istəyirsən?
                  </legend>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {countries.map((c) => (
                      <label
                        key={c.slug}
                        className={cn(
                          "flex cursor-pointer items-center gap-3 rounded-2xl border p-4 transition-colors",
                          watch("country") === c.slug
                            ? "border-brand-red bg-brand-red/10"
                            : "border-brand-border hover:border-brand-red/40"
                        )}
                      >
                        <input
                          type="radio"
                          value={c.slug}
                          {...register("country")}
                          className="sr-only"
                        />
                        <span className="text-xl">{c.flag}</span>
                        <span className="text-sm font-medium text-brand-white">
                          {c.name}
                        </span>
                      </label>
                    ))}
                  </div>
                  {errors.country ? (
                    <p className="mt-2 text-sm text-brand-red">
                      {errors.country.message}
                    </p>
                  ) : null}
                </fieldset>
              )}

              {step === 1 && (
                <fieldset>
                  <legend className="mb-4 text-lg font-semibold text-brand-white">
                    Hansı ixtisas səni maraqlandırır?
                  </legend>
                  <div className="grid gap-2">
                    {programs.map((p) => (
                      <label
                        key={p.slug}
                        className={cn(
                          "flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3 transition-colors",
                          watch("program") === p.slug
                            ? "border-brand-red bg-brand-red/10"
                            : "border-brand-border hover:border-brand-red/40"
                        )}
                      >
                        <input
                          type="radio"
                          value={p.slug}
                          {...register("program")}
                          className="sr-only"
                        />
                        <span className="text-sm font-medium text-brand-white">
                          {p.name}
                        </span>
                        <span className="text-xs text-brand-gray">
                          {p.duration}
                        </span>
                      </label>
                    ))}
                  </div>
                  {errors.program ? (
                    <p className="mt-2 text-sm text-brand-red">
                      {errors.program.message}
                    </p>
                  ) : null}
                </fieldset>
              )}

              {step === 2 && (
                <fieldset>
                  <legend className="mb-4 text-lg font-semibold text-brand-white">
                    Təhsil səviyyən?
                  </legend>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {LEVELS.map((lvl) => (
                      <label
                        key={lvl.value}
                        className={cn(
                          "flex cursor-pointer items-center rounded-xl border px-4 py-3 transition-colors",
                          watch("level") === lvl.value
                            ? "border-brand-red bg-brand-red/10"
                            : "border-brand-border hover:border-brand-red/40"
                        )}
                      >
                        <input
                          type="radio"
                          value={lvl.value}
                          {...register("level")}
                          className="sr-only"
                        />
                        <span className="text-sm font-medium text-brand-white">
                          {lvl.label}
                        </span>
                      </label>
                    ))}
                  </div>
                  {errors.level ? (
                    <p className="mt-2 text-sm text-brand-red">
                      {errors.level.message}
                    </p>
                  ) : null}
                </fieldset>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <p className="text-lg font-semibold text-brand-white">
                    Əlaqə məlumatların
                  </p>
                  <div>
                    <label className="mb-1.5 block text-sm text-brand-gray">
                      Ad, soyad *
                    </label>
                    <input
                      {...register("name")}
                      className="w-full rounded-xl border border-brand-border bg-brand-charcoal px-4 py-3 text-brand-white outline-none focus:border-brand-red"
                    />
                    {errors.name ? (
                      <p className="mt-1 text-sm text-brand-red">
                        {errors.name.message}
                      </p>
                    ) : null}
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm text-brand-gray">
                      Telefon *
                    </label>
                    <input
                      {...register("phone")}
                      type="tel"
                      placeholder="+994"
                      className="w-full rounded-xl border border-brand-border bg-brand-charcoal px-4 py-3 text-brand-white outline-none focus:border-brand-red"
                    />
                    {errors.phone ? (
                      <p className="mt-1 text-sm text-brand-red">
                        {errors.phone.message}
                      </p>
                    ) : null}
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm text-brand-gray">
                      E-poçt (istəyə bağlı)
                    </label>
                    <input
                      {...register("email")}
                      type="email"
                      className="w-full rounded-xl border border-brand-border bg-brand-charcoal px-4 py-3 text-brand-white outline-none focus:border-brand-red"
                    />
                    {errors.email ? (
                      <p className="mt-1 text-sm text-brand-red">
                        {errors.email.message}
                      </p>
                    ) : null}
                  </div>
                  <label className="flex items-start gap-3 rounded-xl border border-brand-border p-4">
                    <input
                      type="checkbox"
                      {...register("consent")}
                      className="mt-1 h-4 w-4 accent-brand-red"
                    />
                    <span className="text-sm leading-relaxed text-brand-gray">
                      Məlumatlarımın konsultasiya məqsədilə işlənməsinə razıyam.
                      Times Academy qəbul zəmanəti vermir — məlumatlandırma və
                      yönləndirmə xidməti təqdim edir.
                    </span>
                  </label>
                  {errors.consent ? (
                    <p className="text-sm text-brand-red">
                      {errors.consent.message}
                    </p>
                  ) : null}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex flex-wrap gap-3">
            {step > 0 ? (
              <MagneticButton
                type="button"
                variant="outline"
                onClick={goBack}
              >
                Geri
              </MagneticButton>
            ) : null}
            {step < STEPS.length - 1 ? (
              <MagneticButton type="button" onClick={goNext}>
                Növbəti
              </MagneticButton>
            ) : (
              <MagneticButton type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Göndərilir..." : "Göndər"}
              </MagneticButton>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
