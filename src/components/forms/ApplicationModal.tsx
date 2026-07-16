"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, MessageCircle, X } from "lucide-react";
import { useModal } from "@/context/ModalContext";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { countries } from "@/data/countries";
import { programs } from "@/data/programs";
import { contact } from "@/data/contact";
import { whatsappLink } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Ad və soyad ən azı 2 simvol olmalıdır"),
  phone: z.string().min(9, "Düzgün telefon nömrəsi daxil edin"),
  email: z.string().email("Düzgün email daxil edin").or(z.literal("")),
  country: z.string().min(1, "Ölkə seçin"),
  program: z.string().min(1, "İxtisas seçin"),
  graduationYear: z.string().min(4, "Məzuniyyət ilini seçin"),
  budget: z.string().min(1, "Büdcə aralığını seçin"),
  message: z.string().optional(),
  consent: z
    .boolean()
    .refine((v) => v === true, "Məxfilik şərtləri ilə razılaşmalısınız"),
});

type FormData = z.infer<typeof schema>;

const STEPS = [
  { id: 1, title: "Şəxsi məlumat" },
  { id: 2, title: "Təhsil planı" },
  { id: 3, title: "Əlavə" },
];

const budgetOptions = [
  "2.000 USD-ə qədər",
  "2.000 – 5.000 USD",
  "5.000 – 10.000 USD",
  "10.000 USD+",
  "Hələ qərar verməmişəm",
];

const yearOptions = ["2026", "2025", "2024", "2023", "2022", "2021 və əvvəl"];

const inputClass =
  "w-full rounded-xl border border-white/12 bg-brand-charcoal px-4 py-3 text-brand-white outline-none transition focus:border-brand-red";

export function ApplicationModal() {
  const { isOpen, closeModal, prefill, openId } = useModal();

  const handleClose = useCallback(() => {
    closeModal();
  }, [closeModal]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <ModalShell key={openId} onClose={handleClose} prefill={prefill} />
      ) : null}
    </AnimatePresence>
  );
}

function ModalShell({
  onClose,
  prefill,
}: {
  onClose: () => void;
  prefill: {
    country?: string;
    program?: string;
    university?: string;
    message?: string;
  };
}) {
  const [step, setStep] = useState(1);
  const [success, setSuccess] = useState(false);
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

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
      country: prefill.country ?? "",
      program: prefill.program ?? "",
      graduationYear: "",
      budget: "",
      message:
        prefill.message ??
        (prefill.university ? `${prefill.university} haqqında məlumat istəyirəm` : ""),
      consent: false,
    },
  });

  useEffect(() => {
    previousFocus.current = document.activeElement as HTMLElement;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      const list = Array.from(focusable).filter((el) => !el.hasAttribute("disabled"));
      if (!list.length) return;
      const first = list[0];
      const last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    requestAnimationFrame(() => {
      dialogRef.current?.querySelector<HTMLElement>("input,button")?.focus();
    });

    return () => {
      window.removeEventListener("keydown", onKey);
      previousFocus.current?.focus();
    };
  }, [onClose]);

  const nextStep = async () => {
    const fields: (keyof FormData)[] =
      step === 1 ? ["name", "phone", "email"] : ["country", "program", "graduationYear", "budget"];
    const ok = await trigger(fields);
    if (ok) setStep((s) => Math.min(3, s + 1));
  };

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 700));
    setSuccess(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-end justify-center bg-black/75 p-3 sm:items-center sm:p-4"
      onClick={onClose}
    >
      <motion.div
        ref={dialogRef}
        initial={{ opacity: 0, y: 48, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 32, scale: 0.98 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="glass relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl p-5 sm:p-8"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">
              Pulsuz konsultasiya
            </p>
            <h2 id={titleId} className="mt-2 text-2xl font-bold text-brand-white">
              {success ? "Müraciətiniz qəbul olundu" : "Gələcəyinə doğru ilk addım"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Bağla"
            className="rounded-full p-2 text-brand-gray transition hover:bg-white/5 hover:text-brand-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {!success ? (
          <>
            <div className="mt-6 flex items-center gap-2" aria-label="Proqres">
              {STEPS.map((s) => (
                <div key={s.id} className="flex flex-1 flex-col gap-2">
                  <div
                    className={`h-1.5 rounded-full transition-colors ${
                      s.id <= step ? "bg-brand-red" : "bg-white/10"
                    }`}
                  />
                  <span
                    className={`text-[10px] uppercase tracking-wider sm:text-xs ${
                      s.id <= step ? "text-brand-white" : "text-brand-gray"
                    }`}
                  >
                    {s.title}
                  </span>
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-6">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    className="space-y-4"
                  >
                    <Field label="Ad və soyad" error={errors.name?.message}>
                      <input {...register("name")} className={inputClass} placeholder="Adınız və soyadınız" />
                    </Field>
                    <Field label="Telefon" error={errors.phone?.message}>
                      <input {...register("phone")} type="tel" className={inputClass} placeholder="070 XXX XX XX" />
                    </Field>
                    <Field label="Email (istəyə bağlı)" error={errors.email?.message}>
                      <input {...register("email")} type="email" className={inputClass} placeholder="email@example.com" />
                    </Field>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    className="space-y-4"
                  >
                    <Field label="Maraqlanılan ölkə" error={errors.country?.message}>
                      <select {...register("country")} className={inputClass}>
                        <option value="">Seçin</option>
                        {countries.map((c) => (
                          <option key={c.slug} value={c.name}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Maraqlanılan ixtisas" error={errors.program?.message}>
                      <select {...register("program")} className={inputClass}>
                        <option value="">Seçin</option>
                        {programs.map((p) => (
                          <option key={p.slug} value={p.name}>
                            {p.name}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Məzuniyyət ili" error={errors.graduationYear?.message}>
                      <select {...register("graduationYear")} className={inputClass}>
                        <option value="">Seçin</option>
                        {yearOptions.map((y) => (
                          <option key={y} value={y}>
                            {y}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Büdcə aralığı" error={errors.budget?.message}>
                      <select {...register("budget")} className={inputClass}>
                        <option value="">Seçin</option>
                        {budgetOptions.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    className="space-y-4"
                  >
                    <Field label="Mesaj">
                      <textarea
                        {...register("message")}
                        rows={4}
                        className={`${inputClass} resize-none`}
                        placeholder="Suallarınız və ya əlavə məlumat..."
                      />
                    </Field>
                    <label className="flex items-start gap-3 text-sm text-brand-gray">
                      <input
                        type="checkbox"
                        {...register("consent")}
                        className="mt-1 h-4 w-4 rounded border-white/20 accent-brand-red"
                      />
                      <span>
                        Məxfilik siyasəti ilə tanış oldum və məlumatlarımın emalına razılıq verirəm.
                        Qəbul nəticəsi qarantiyaya alınmır; komandamız uyğun seçimlər üzrə məlumat təqdim edir.
                      </span>
                    </label>
                    {errors.consent ? (
                      <p className="text-sm text-brand-red">{errors.consent.message}</p>
                    ) : null}
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-8 flex flex-wrap gap-3">
                {step > 1 ? (
                  <MagneticButton type="button" variant="outline" onClick={() => setStep((s) => s - 1)}>
                    Geri
                  </MagneticButton>
                ) : null}
                {step < 3 ? (
                  <MagneticButton type="button" onClick={nextStep} className="flex-1 sm:flex-none">
                    Növbəti
                  </MagneticButton>
                ) : (
                  <MagneticButton type="submit" loading={isSubmitting} className="flex-1 sm:flex-none">
                    Göndər
                  </MagneticButton>
                )}
              </div>
            </form>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 text-center"
          >
            <CheckCircle2 className="mx-auto h-14 w-14 text-brand-red" />
            <p className="mt-4 text-brand-gray">
              Tezliklə sizinlə əlaqə saxlayacağıq. İstəsəniz, WhatsApp üzərindən də yaza bilərsiniz.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <MagneticButton href={whatsappLink(contact.whatsapp, "Salam! Konsultasiya istəyirəm.")}>
                <span className="inline-flex items-center gap-2">
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp-da yaz
                </span>
              </MagneticButton>
              <MagneticButton variant="outline" onClick={onClose}>
                Bağla
              </MagneticButton>
            </div>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm text-brand-gray">{label}</label>
      {children}
      {error ? <p className="mt-1 text-sm text-brand-red">{error}</p> : null}
    </div>
  );
}
