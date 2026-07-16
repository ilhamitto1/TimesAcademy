import { cn } from "@/lib/utils";

interface ImageFallbackProps {
  alt: string;
  className?: string;
  label?: string;
  subtitle?: string;
}

export function ImageFallback({
  alt,
  className,
  label,
  subtitle,
}: ImageFallbackProps) {
  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        "placeholder-media relative overflow-hidden rounded-2xl",
        className
      )}
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(47,107,255,0.18),transparent_55%)]"
      />
      {(label || subtitle) && (
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 sm:p-5">
          {label ? (
            <p className="text-sm font-semibold text-brand-white sm:text-base">
              {label}
            </p>
          ) : null}
          {subtitle ? (
            <p className="mt-1 text-xs text-brand-gray sm:text-sm">{subtitle}</p>
          ) : null}
        </div>
      )}
    </div>
  );
}
