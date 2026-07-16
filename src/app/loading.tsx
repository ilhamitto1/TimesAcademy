import { Logo } from "@/components/ui/Logo";

export default function Loading() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center bg-brand-black">
      <Logo className="mb-8 h-8 w-auto animate-pulse opacity-70" />
      <div className="flex items-center gap-2">
        <span className="h-2 w-2 animate-bounce rounded-full bg-brand-red [animation-delay:-0.3s]" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-brand-red [animation-delay:-0.15s]" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-brand-red" />
      </div>
      <p className="mt-6 text-sm text-brand-gray">Yüklənir...</p>
    </section>
  );
}
