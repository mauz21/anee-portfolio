"use client";

import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import MagneticButton from "./MagneticButton";
import { profile } from "@/data/profile";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("Home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const current = links.findLast((link) => {
        const section = document.querySelector(link.href);
        if (!section) return false;
        return section.getBoundingClientRect().top <= 130;
      });
      if (current) setActive(current.label);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6"
    >
      <nav className="mx-auto flex w-[calc(100vw-2rem)] max-w-[1800px] items-center justify-between rounded-full border border-white/10 bg-black/45 px-4 py-3 shadow-[0_18px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:w-[calc(100vw-3rem)] sm:px-7">
        <a href="#home" className="text-xl font-black text-white sm:text-2xl" aria-label="Go to home">
          <span className="text-[var(--primary)]">.</span>
          {profile.logo.replace(".", "")}
        </a>

        <div className="hidden items-center gap-10 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative text-sm font-semibold transition hover:text-[var(--primary)] ${
                active === link.label ? "text-[var(--primary)]" : "text-white"
              }`}
            >
              {link.label}
              {active === link.label ? (
                <span className="absolute -bottom-5 left-1/2 size-2 -translate-x-1/2 rounded-full bg-[var(--primary)] shadow-[0_0_18px_rgba(255,90,0,1)]" />
              ) : null}
            </a>
          ))}
        </div>

        <div className="hidden lg:block">
          <MagneticButton href="#contact">Get in touch</MagneticButton>
        </div>

        <button
          className="grid size-11 place-items-center rounded-full border border-white/10 text-white lg:hidden"
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open ? (
        <div className="mx-auto mt-3 max-w-[1800px] rounded-[28px] border border-white/10 bg-black/85 p-4 backdrop-blur-xl lg:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-2xl px-4 py-3 text-sm font-semibold text-white hover:bg-white/5 hover:text-[var(--primary)]"
            >
              {link.label}
            </a>
          ))}
        </div>
      ) : null}
    </motion.header>
  );
}
