"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

type LogoSize = "sm" | "md" | "lg";

const sizeMap: Record<
  LogoSize,
  { container: string; image: number; fallback: string }
> = {
  sm: {
    container: "h-10 w-10 rounded-full",
    image: 32,
    fallback: "text-[0.45rem]",
  },
  md: {
    container: "h-14 w-14 rounded-2xl",
    image: 44,
    fallback: "text-[0.55rem]",
  },
  lg: {
    container: "h-20 w-20 rounded-2xl",
    image: 64,
    fallback: "text-[0.65rem]",
  },
};

interface LogoProps {
  size?: LogoSize;
  className?: string;
  priority?: boolean;
}

export function Logo({ size = "md", className, priority = false }: LogoProps) {
  const [hasError, setHasError] = useState(false);
  const config = sizeMap[size];

  return (
    <div
      className={cn(
        "relative flex shrink-0 items-center justify-center overflow-hidden bg-brand-white shadow-sm",
        config.container,
        className
      )}
      aria-label="Times Academy"
    >
      {hasError ? (
        <span
          className={cn(
            "flex flex-col items-center justify-center text-center font-bold leading-none tracking-[0.18em] text-brand-black",
            config.fallback
          )}
        >
          <span>TIMES</span>
          <span className="mt-0.5 text-brand-red">ACADEMY</span>
        </span>
      ) : (
        <Image
          src="/assets/logo.png"
          alt="Times Academy"
          width={config.image}
          height={config.image}
          priority={priority}
          className="object-contain p-1.5"
          onError={() => setHasError(true)}
        />
      )}
    </div>
  );
}
