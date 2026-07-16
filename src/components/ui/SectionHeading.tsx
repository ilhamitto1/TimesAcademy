import { cn } from "@/lib/utils";
import { AnimatedText } from "@/components/ui/AnimatedText";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "max-w-3xl",
        centered && "mx-auto text-center",
        className
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-brand-red",
            centered && "justify-center"
          )}
        >
          {eyebrow}
        </p>
      ) : null}

      <AnimatedText
        as="h2"
        text={title}
        className="text-3xl font-bold text-brand-white sm:text-4xl lg:text-5xl xl:text-6xl"
      />

      {description ? (
        <p
          className={cn(
            "mt-5 max-w-2xl text-base leading-relaxed text-brand-gray sm:text-lg",
            centered && "mx-auto"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
