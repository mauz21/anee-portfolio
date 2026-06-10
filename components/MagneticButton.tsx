"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type MagneticButtonProps = Omit<HTMLMotionProps<"a">, "children"> & {
  children: ReactNode;
  variant?: "light" | "orange" | "outline";
};

export default function MagneticButton({ className, children, variant = "light", ...props }: MagneticButtonProps) {
  return (
    <motion.a
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "group inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-5 text-sm font-bold transition",
        variant === "light" && "bg-white text-black shadow-[0_18px_60px_rgba(255,255,255,0.18)]",
        variant === "orange" && "bg-[var(--primary)] text-white shadow-[0_22px_65px_rgba(255,90,0,0.35)]",
        variant === "outline" && "border border-[var(--orange-border)] bg-white/0 text-white",
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      <span
        className={cn(
          "grid size-9 place-items-center rounded-full transition group-hover:rotate-45",
          variant === "light" ? "bg-[var(--primary)] text-white" : "bg-white text-[var(--primary)]",
        )}
      >
        <ArrowUpRight size={18} aria-hidden="true" />
      </span>
    </motion.a>
  );
}
