"use client";

import { motion } from "framer-motion";
import { slideUp } from "@/lib/animations";

type SectionHeaderProps = {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
};

export default function SectionHeader({ eyebrow, title, description, align = "left" }: SectionHeaderProps) {
  return (
    <motion.div
      variants={slideUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}
    >
      <p className="mb-4 flex items-center gap-2 text-sm font-bold text-[var(--primary)]">
        <span className="size-2 rounded-full bg-[var(--primary)] shadow-[0_0_18px_rgba(255,90,0,0.9)]" />
        {eyebrow}
      </p>
      <h2 className="text-balance text-4xl font-black leading-[0.98] text-white sm:text-5xl lg:text-6xl">{title}</h2>
      {description ? <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--text-muted)] sm:text-lg">{description}</p> : null}
    </motion.div>
  );
}
