import { Marquee } from "@/components/ui/Marquee";
import { marqueeItems } from "@/data/statistics";

export function TrustMarquee() {
  return (
    <section id="trust-marquee" aria-label="Etibar nişanları">
      <Marquee items={marqueeItems} />
    </section>
  );
}
