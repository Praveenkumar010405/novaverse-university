"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";

type GlowButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
};

export function GlowButton({
  children,
  href,
  variant = "primary",
  className,
  onClick,
  type = "button",
}: GlowButtonProps) {
  const baseStyles = cn(
    "relative inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm font-semibold transition-all duration-300",
    variant === "primary" &&
      "bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40",
    variant === "secondary" &&
      "border border-white/10 bg-white/5 text-white backdrop-blur-md hover:bg-white/10",
    variant === "outline" &&
      "border border-violet-500/40 text-violet-200 hover:border-violet-400 hover:bg-violet-500/10",
    className
  );

  const content = (
    <>
      {variant === "primary" && (
        <span className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-r from-violet-600 to-blue-600 opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-70" />
      )}
      <motion.span
        className="relative z-10 flex items-center gap-2"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {children}
      </motion.span>
    </>
  );

  if (href) {
    return (
      <Link href={href} onClick={onClick} className={cn("group", baseStyles)}>
        {content}
      </Link>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={cn("group", baseStyles)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {content}
    </motion.button>
  );
}
