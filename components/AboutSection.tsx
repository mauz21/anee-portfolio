"use client";

import Image from "next/image";
import { Briefcase, Rocket, ShieldCheck, Star, Target, Users } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedCounter from "./AnimatedCounter";
import MagneticButton from "./MagneticButton";
import SectionHeader from "./SectionHeader";
import { profile } from "@/data/profile";
import { expertise, reasons } from "@/data/services";
import { skillGroups } from "@/data/skills";
import { cardReveal, staggerContainer } from "@/lib/animations";

const statIcons = [Briefcase, Target, Users, Star];
const reasonIcons = [Rocket, Target, ShieldCheck, Users];

export default function AboutSection() {
  return (
    <section id="about" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_8%_20%,rgba(255,90,0,0.16),transparent_28%),radial-gradient(circle_at_95%_90%,rgba(255,90,0,0.14),transparent_30%)]" />
      <div className="relative mx-auto max-w-[1660px]">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1fr_1.25fr]">
          <motion.div
            variants={cardReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="glass-card relative min-h-[520px] overflow-hidden rounded-[32px] border-[var(--orange-border)]"
          >
            <Image
              src={profile.image}
              alt="Portrait reference for Muhammad Anees"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 32vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-transparent" />
            <div className="absolute inset-x-8 bottom-8 rounded-3xl border border-[var(--orange-border)] bg-black/55 p-5 backdrop-blur-xl">
              <p className="text-sm font-bold text-white">{profile.title}</p>
              <p className="mt-1 text-sm text-white/70">{profile.alternateTitle}</p>
            </div>
          </motion.div>

          <div className="flex flex-col justify-center">
            <SectionHeader
              eyebrow="About Me"
              title={
                <>
                  {profile.name.split(" ")[0]} <span className="text-[var(--primary)]">{profile.name.split(" ").slice(1).join(" ")}</span>
                </>
              }
              description={profile.extendedBio}
            />
            <p className="mt-7 text-lg leading-8 text-[var(--text-muted)]">{profile.bio}</p>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="mt-9 grid grid-cols-2 rounded-[28px] border border-[var(--orange-border)] bg-white/[0.03] sm:grid-cols-4"
            >
              {profile.stats.map((stat, index) => {
                const Icon = statIcons[index];
                return (
                  <motion.div key={stat.label} variants={cardReveal} className="border-white/10 p-5 text-center sm:border-r sm:last:border-r-0">
                    <Icon className="mx-auto mb-3 text-[var(--primary)]" size={24} />
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} className="text-3xl font-black text-white" />
                    <p className="mt-1 text-sm leading-tight text-[var(--text-muted)]">{stat.label}</p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          <div>
            <p className="mb-5 flex items-center gap-2 text-sm font-bold text-white">
              <span className="size-2 rounded-full bg-[var(--primary)] shadow-[0_0_18px_rgba(255,90,0,0.9)]" />
              My Expertise
            </p>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
            >
              {expertise.map((item) => (
                <motion.div key={item.title} variants={cardReveal} className="glass-card group rounded-[24px] p-6 hover:border-[var(--orange-border)]">
                  <span className="mb-8 grid size-12 place-items-center rounded-full bg-[var(--primary)]/10 text-[var(--primary)] shadow-[0_0_32px_rgba(255,90,0,0.32)]">
                    <item.icon size={24} />
                  </span>
                  <h3 className="text-xl font-black text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">{item.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="mb-5 flex items-center gap-2 text-sm font-bold text-white">
              <span className="size-2 rounded-full bg-[var(--primary)] shadow-[0_0_18px_rgba(255,90,0,0.9)]" />
              Tech Stack
            </p>
            <div className="glass-card rounded-[28px] p-6">
              <div className="grid gap-5">
                {skillGroups.map((group) => (
                  <div key={group.label} className="grid gap-3 sm:grid-cols-[120px_1fr]">
                    <p className="text-sm font-black text-[var(--primary)]">{group.label}</p>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
                      {group.skills.map((skill) => (
                        <span key={skill} className="text-sm font-semibold text-white/85">{skill}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <p className="mb-5 flex items-center gap-2 text-sm font-bold text-white">
              <span className="size-2 rounded-full bg-[var(--primary)] shadow-[0_0_18px_rgba(255,90,0,0.9)]" />
              Why Work With Me?
            </p>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {reasons.map((reason, index) => {
                const Icon = reasonIcons[index];
                return (
                  <div key={reason.title} className="glass-card rounded-[24px] p-6">
                    <span className="mb-9 grid size-12 place-items-center rounded-full bg-[var(--primary)]/10 text-[var(--primary)]">
                      <Icon size={24} />
                    </span>
                    <h3 className="text-lg font-black text-white">{reason.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-[var(--text-muted)]">{reason.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-12 flex max-w-[1420px] flex-col gap-6 rounded-[32px] border border-[var(--orange-border)] bg-white/[0.04] p-8 shadow-[0_30px_100px_rgba(255,90,0,0.1)] sm:flex-row sm:items-center sm:justify-between sm:px-12">
          <div>
            <h3 className="text-3xl font-black text-white">
              Let&apos;s Build Something <span className="text-[var(--primary)]">Amazing</span> Together
            </h3>
            <p className="mt-3 max-w-3xl text-[var(--text-muted)]">
              {profile.availability}
            </p>
          </div>
          <MagneticButton href="#contact" variant="orange">Let&apos;s Talk</MagneticButton>
        </div>
      </div>
    </section>
  );
}
