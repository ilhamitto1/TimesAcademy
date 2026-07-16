import Link from "next/link";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Logo } from "@/components/ui/Logo";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] flex-col items-center justify-center overflow-hidden bg-brand-black px-4 text-center">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 30%, rgba(47,107,255,0.25), transparent 60%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, white 2px, white 3px)",
        }}
      />

      <Logo className="relative mb-8 h-10 w-auto opacity-80" />

      <p className="relative font-mono text-8xl font-bold tracking-tighter text-brand-white sm:text-[10rem]">
        4<span className="text-brand-red">0</span>4
      </p>

      <h1 className="relative mt-6 text-2xl font-bold text-brand-white sm:text-3xl">
        Səhifə tapılmadı
      </h1>
      <p className="relative mt-4 max-w-md text-base text-brand-gray">
        Axtardığın səhifə mövcud deyil və ya köçürülüb. Ana səhifəyə qayıdaraq təhsil yoluna
        davam edə bilərsən.
      </p>

      <div className="relative mt-10 flex flex-wrap justify-center gap-3">
        <MagneticButton href="/">Ana səhifə</MagneticButton>
        <MagneticButton variant="outline" href="/universitetler">
          Universitetlər
        </MagneticButton>
      </div>

      <p className="relative mt-12 text-xs text-brand-gray">
        Kömək lazımdır?{" "}
        <Link href="/elaqe" className="text-brand-red hover:text-brand-white">
          Bizimlə əlaqə saxla
        </Link>
      </p>
    </section>
  );
}
