"use client";

import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";

const links = ["Home", "About", "Projects", "Contact"];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 py-10 sm:px-6">
      <div className="mx-auto flex max-w-[1660px] flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <a href="#home" className="text-2xl font-black text-white">
            <span className="text-[var(--primary)]">.</span>
            {profile.logo.replace(".", "")}
          </a>
          <p className="mt-2 max-w-md text-sm text-[var(--text-muted)]">{profile.title}</p>
        </div>

        <nav className="flex flex-wrap gap-5">
          {links.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="text-sm font-bold text-white/75 transition hover:text-[var(--primary)]">
              {link}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {socials.map((social) => (
            <a key={social.label} href={social.href} aria-label={social.label} className="grid size-10 place-items-center rounded-full border border-white/10 text-white hover:text-[var(--primary)]">
              <social.icon size={18} />
            </a>
          ))}
          <a href="#home" aria-label="Back to top" className="grid size-10 place-items-center rounded-full bg-white text-black">
            <ArrowUp size={18} />
          </a>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-[1660px] text-sm text-[var(--text-muted)]">Copyright 2026 {profile.name}. All rights reserved.</p>
    </footer>
  );
}
