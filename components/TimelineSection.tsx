"use client";

import { BriefcaseBusiness, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { cardReveal, staggerContainer } from "@/lib/animations";

export default function TimelineSection() {
  return (
    <section id="timeline" className="relative px-4 py-24 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-[1660px]">
        <SectionHeader
          eyebrow="Background"
          title={
            <>
              Education and <span className="text-[var(--primary)]">experience.</span>
            </>
          }
          description="Structured directly from the uploaded PDF and DOCX source files."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid gap-5"
          >
            <div className="flex items-center gap-3 text-xl font-black text-white">
              <BriefcaseBusiness className="text-[var(--primary)]" />
              Experience
            </div>
            {experience.map((item) => (
              <motion.article key={`${item.company}-${item.role}`} variants={cardReveal} className="glass-card rounded-[28px] p-6">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-2xl font-black text-white">{item.role}</h3>
                    <p className="mt-1 font-bold text-[var(--primary)]">{item.company}</p>
                  </div>
                  <p className="rounded-full border border-white/10 px-4 py-2 text-sm font-bold text-white/75">{item.period}</p>
                </div>
                <p className="mt-2 text-sm text-[var(--text-muted)]">{item.location}</p>
                {item.notes !== "TODO" ? <p className="mt-3 text-xs font-semibold text-[var(--primary-light)]">{item.notes}</p> : null}
                <ul className="mt-5 grid gap-3">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="text-sm leading-6 text-[var(--text-muted)]">
                      {highlight}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </motion.div>

          <div className="grid gap-8">
            <div>
              <div className="mb-5 flex items-center gap-3 text-xl font-black text-white">
                <GraduationCap className="text-[var(--primary)]" />
                Education
              </div>
              <div className="grid gap-5">
                {education.map((item) => (
                  <article key={`${item.institution}-${item.degree}`} className="glass-card rounded-[28px] p-6">
                    <h3 className="text-xl font-black text-white">{item.degree}</h3>
                    <p className="mt-2 font-bold text-[var(--primary)]">{item.institution}</p>
                    <p className="mt-2 text-sm text-[var(--text-muted)]">{item.period}</p>
                    <p className="mt-1 text-sm text-[var(--text-muted)]">{item.location}</p>
                    <ul className="mt-4 grid gap-2">
                      {item.details.map((detail) => (
                        <li key={detail} className="text-sm text-[var(--text-muted)]">
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
