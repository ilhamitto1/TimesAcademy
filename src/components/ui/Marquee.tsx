import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: string[];
  className?: string;
}

export function Marquee({ items, className }: MarqueeProps) {
  const duplicated = [...items, ...items];

  return (
    <div
      className={cn(
        "relative overflow-hidden border-y border-brand-border py-5",
        className
      )}
      aria-hidden
    >
      <div className="marquee-track gap-10 px-4">
        {duplicated.map((item, index) => {
          const outlined = index % 2 === 0;

          return (
            <span
              key={`${item}-${index}`}
              className={cn(
                "shrink-0 whitespace-nowrap text-2xl font-bold uppercase tracking-[0.12em] sm:text-3xl lg:text-4xl",
                outlined
                  ? "text-outline text-brand-white"
                  : "text-brand-white"
              )}
            >
              {item}
            </span>
          );
        })}
      </div>
    </div>
  );
}
