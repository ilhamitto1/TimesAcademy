"use client";

import { useRef, useState, type MouseEvent, type ReactNode, type RefObject } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline" | "link";
type ButtonSize = "sm" | "md" | "lg";

interface MagneticButtonProps {
  variant?: ButtonVariant;
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  className?: string;
  loading?: boolean;
  disabled?: boolean;
  cursorLabel?: string;
  type?: "button" | "submit" | "reset";
  size?: ButtonSize;
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-5 py-2.5 text-xs",
  md: "px-7 py-3.5 text-sm",
  lg: "px-9 py-4 text-base",
};

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-red text-brand-white hover:bg-brand-red-dark shadow-[0_0_0_1px_rgba(47,107,255,0.45)]",
  outline:
    "border border-brand-white/30 bg-transparent text-brand-white hover:border-brand-white hover:bg-brand-white/5",
  link: "bg-transparent px-0 py-0 text-brand-white hover:text-brand-red",
};

export function MagneticButton({
  variant = "primary",
  href,
  onClick,
  children,
  className,
  loading = false,
  disabled = false,
  cursorLabel,
  type = "button",
  size = "md",
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const isDisabled = disabled || loading;
  const isLinkVariant = variant === "link";

  const handleMouseMove = (event: MouseEvent) => {
    if (isDisabled || isLinkVariant) return;
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * 0.28;
    const y = (event.clientY - rect.top - rect.height / 2) * 0.28;
    setOffset({ x, y });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
    setIsHovered(false);
  };

  const sharedClassName = cn(
    "group relative inline-flex items-center justify-center gap-2 font-semibold tracking-wide transition-colors duration-300",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2 focus-visible:ring-offset-brand-black",
    "disabled:pointer-events-none disabled:opacity-50",
    !isLinkVariant && "rounded-full",
    !isLinkVariant && sizeStyles[size],
    variantStyles[variant],
    className
  );

  const content = (
    <>
      <motion.span
        className="inline-flex items-center gap-2"
        animate={{ x: offset.x, y: offset.y }}
        transition={{ type: "spring", stiffness: 220, damping: 22, mass: 0.45 }}
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
        ) : null}
        <span>{children}</span>
        <ArrowUpRight
          className={cn(
            "h-4 w-4 shrink-0 transition-transform duration-300",
            isLinkVariant ? "h-3.5 w-3.5" : "",
            isHovered && !isDisabled ? "rotate-45" : "rotate-0"
          )}
          aria-hidden
        />
      </motion.span>
      {variant === "primary" && !isDisabled ? (
        <span
          className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(circle at center, rgba(255,255,255,0.12), transparent 70%)",
          }}
          aria-hidden
        />
      ) : null}
    </>
  );

  if (href && !isDisabled) {
    return (
      <Link
        ref={ref as RefObject<HTMLAnchorElement>}
        href={href}
        data-cursor={cursorLabel}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
        className={sharedClassName}
        aria-disabled={isDisabled || undefined}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      ref={ref as RefObject<HTMLButtonElement>}
      type={type}
      data-cursor={cursorLabel}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      disabled={isDisabled}
      className={sharedClassName}
    >
      {content}
    </button>
  );
}
