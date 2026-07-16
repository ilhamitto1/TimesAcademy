"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { contact } from "@/data/contact";
import { telLink, whatsappLink } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Ad ən azı 2 simvol olmalıdır"),
  phone: z.string().min(7, "Telefon daxil edin"),
  email: z.string().email("Düzgün e-poçt daxil edin").optional().or(z.literal("")),
  consultationType: z.string().min(1, "Konsultasiya növünü seçin"),
  message: z.string().min(10, "Mesaj ən azı 10 simvol olmalıdır"),
});

type FormData = z.infer<typeof schema>;

const CONSULTATION_TYPES = [
  { value: "initial", label: "Pulsuz ilkin konsultasiya" },
  { value: "university", label: "Universitet seçimi" },
  { value: "documents", label: "Sənəd hazırlığı" },
  { value: "application", label: "Müraciət dəstəyi" },
];

export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      consultationType: "",
      message: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    await new Promise((r) => setTimeout(r, 700));
    console.info("Contact form:", data);
    reset();
  };

  return (
    <>
      <PageHero
        title="Əlaqə"
        description="Sualların, planların və ya müraciətin var — komandamız səninlə əlaqə saxlasın."
        breadcrumb={[
          { label: "Ana səhifə", href: "/" },
          { label: "Əlaqə" },
        ]}
      />

      <section className="bg-brand-black py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-5">
            <div className="lg:col-span-2 space-y-6">
              <div className="glass rounded-2xl p-6">
                <h2 className="text-lg font-bold text-brand-white">Əlaqə məlumatları</h2>
                <ul className="mt-6 space-y-4">
                  {contact.phones.map((phone) => (
                    <li key={phone}>
                      <a
                        href={telLink(phone)}
                        className="inline-flex items-center gap-3 text-brand-soft-white hover:text-brand-red"
                      >
                        <Phone className="h-5 w-5 text-brand-red" />
                        {phone}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href={`mailto:${contact.email}`}
                      className="inline-flex items-center gap-3 text-brand-soft-white hover:text-brand-red"
                    >
                      <Mail className="h-5 w-5 text-brand-red" />
                      {contact.email}
                    </a>
                  </li>
                  <li className="inline-flex items-start gap-3 text-brand-gray">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
                    {contact.address}
                  </li>
                  <li className="inline-flex items-start gap-3 text-brand-gray">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
                    {contact.hours}
                  </li>
                </ul>

                <a
                  href={whatsappLink(contact.whatsapp, "Salam, Times Academy ilə əlaqə saxlamaq istəyirəm.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-500"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp ilə yaz
                </a>
              </div>

              <div className="rounded-2xl border border-brand-border bg-brand-charcoal p-6">
                <p className="text-xs uppercase tracking-wider text-brand-gray">Xəritə</p>
                <div className="mt-4 flex aspect-[4/3] items-center justify-center rounded-xl border border-dashed border-brand-border bg-brand-black/50 text-sm text-brand-gray">
                  Bakı · Xəritə tezliklə
                </div>
              </div>
            </div>

            <div className="lg:col-span-3">
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="glass rounded-3xl p-6 sm:p-8"
              >
                <h2 className="text-xl font-bold text-brand-white">Mesaj göndər</h2>
                <p className="mt-2 text-sm text-brand-gray">
                  Formu doldur — komandamız ən qısa müddətdə geri dönüş edəcək.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-1">
                    <input
                      {...register("name")}
                      placeholder="Ad, soyad"
                      className="w-full rounded-xl border border-brand-border bg-brand-black px-4 py-3 text-brand-white outline-none focus:border-brand-red"
                    />
                    {errors.name ? (
                      <p className="mt-1 text-sm text-brand-red">{errors.name.message}</p>
                    ) : null}
                  </div>
                  <div>
                    <input
                      {...register("phone")}
                      type="tel"
                      placeholder="Telefon"
                      className="w-full rounded-xl border border-brand-border bg-brand-black px-4 py-3 text-brand-white outline-none focus:border-brand-red"
                    />
                    {errors.phone ? (
                      <p className="mt-1 text-sm text-brand-red">{errors.phone.message}</p>
                    ) : null}
                  </div>
                  <div className="sm:col-span-2">
                    <input
                      {...register("email")}
                      type="email"
                      placeholder="E-poçt (istəyə bağlı)"
                      className="w-full rounded-xl border border-brand-border bg-brand-black px-4 py-3 text-brand-white outline-none focus:border-brand-red"
                    />
                    {errors.email ? (
                      <p className="mt-1 text-sm text-brand-red">{errors.email.message}</p>
                    ) : null}
                  </div>
                  <div className="sm:col-span-2">
                    <select
                      {...register("consultationType")}
                      className="w-full rounded-xl border border-brand-border bg-brand-black px-4 py-3 text-brand-white outline-none focus:border-brand-red"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Konsultasiya növü seçin
                      </option>
                      {CONSULTATION_TYPES.map((type) => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                    {errors.consultationType ? (
                      <p className="mt-1 text-sm text-brand-red">
                        {errors.consultationType.message}
                      </p>
                    ) : null}
                  </div>
                  <div className="sm:col-span-2">
                    <textarea
                      {...register("message")}
                      rows={5}
                      placeholder="Mesajınız"
                      className="w-full resize-none rounded-xl border border-brand-border bg-brand-black px-4 py-3 text-brand-white outline-none focus:border-brand-red"
                    />
                    {errors.message ? (
                      <p className="mt-1 text-sm text-brand-red">{errors.message.message}</p>
                    ) : null}
                  </div>
                </div>

                <MagneticButton type="submit" className="mt-6 w-full sm:w-auto" disabled={isSubmitting}>
                  {isSubmitting ? "Göndərilir..." : "Göndər"}
                </MagneticButton>

                {isSubmitSuccessful ? (
                  <p className="mt-4 text-sm text-emerald-400">
                    Mesajınız qəbul olundu. Tezliklə əlaqə saxlayacağıq.
                  </p>
                ) : null}

                <p className="mt-6 text-xs leading-relaxed text-brand-gray">
                  Göndərilən məlumatlar yalnız konsultasiya məqsədilə istifadə olunur. Qəbul
                  nəticəsi qarantiyaya alınmır.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
