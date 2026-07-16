"use client";

import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  isActive?: boolean;
  dataCursor?: string;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

export function MagneticLink({
  href,
  children,
  className,
  isActive,
  dataCursor = "link",
  onMouseEnter,
  onMouseLeave,
}: MagneticLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setOffset({
      x: (e.clientX - rect.left - rect.width / 2) * 0.22,
      y: (e.clientY - rect.top - rect.height / 2) * 0.22,
    });
  };

  return (
    <motion.div
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 400, damping: 24, mass: 0.35 }}
      className="relative"
    >
      <Link
        ref={ref}
        href={href}
        className={cn(
          "relative inline-flex items-center px-1 py-2 text-sm font-medium transition-colors duration-300",
          isActive ? "text-brand-white" : "text-brand-gray hover:text-brand-soft-white",
          className
        )}
        data-cursor={dataCursor}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => {
          setOffset({ x: 0, y: 0 });
          onMouseLeave?.();
        }}
        onMouseEnter={onMouseEnter}
      >
        {children}
        {isActive && (
          <motion.span
            layoutId="nav-active-indicator"
            className="absolute -bottom-0.5 left-0 right-0 mx-auto h-0.5 w-4 rounded-full bg-brand-red"
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
          />
        )}
      </Link>
    </motion.div>
  );
}
