"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Eye, Heart, UserCheck } from "lucide-react";
import AnimatedCounter from "./AnimatedCounter";
import ProjectCard from "./ProjectCard";
import SectionHeader from "./SectionHeader";
import { profile } from "@/data/profile";
import { projectCategories, projects } from "@/data/projects";
import { cn } from "@/lib/utils";
import { staggerContainer } from "@/lib/animations";

const statIcons = [Eye, UserCheck, Eye, Heart];

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<(typeof projectCategories)[number]>("All");
  const filteredProjects = useMemo(
    () => (activeCategory === "All" ? projects : projects.filter((project) => project.category === activeCategory)),
    [activeCategory],
  );

  return (
    <section id="projects" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-[1660px]">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-start">
          <SectionHeader
            eyebrow="My Work"
            title={
              <>
                Building digital products that solve <span className="text-[var(--primary)]">real problems.</span>
              </>
            }
            description="Here are some of the projects I have worked on. Each one is crafted with clean code, thoughtful design, and a focus on performance."
          />

          <div className="rounded-[32px] border border-white/10 bg-white/[0.04] p-5">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {profile.projectStats.map((stat, index) => {
                const Icon = statIcons[index];
                return (
                  <div key={stat.label} className="border-white/10 text-center sm:border-r sm:last:border-r-0">
                    <span className="mx-auto mb-3 grid size-11 place-items-center rounded-full border border-[var(--orange-border)] text-[var(--primary)]">
                      <Icon size={18} />
                    </span>
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} className="text-3xl font-black text-[var(--primary)]" />
                    <p className="mt-1 text-sm text-white">{stat.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          {projectCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={cn(
                "min-w-28 rounded-full border px-6 py-3 text-sm font-bold transition",
                activeCategory === category
                  ? "border-[var(--primary)] bg-[var(--primary)]/10 text-white shadow-[0_0_35px_rgba(255,90,0,0.22)]"
                  : "border-white/10 bg-white/[0.03] text-white/80 hover:border-[var(--orange-border)]",
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4"
        >
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </motion.div>

        <div className="mt-10 flex justify-center">
          <a
            href="#contact"
            className="inline-flex min-h-12 items-center gap-3 rounded-full border border-[var(--orange-border)] px-8 text-sm font-black text-white transition hover:bg-[var(--primary)] hover:text-white"
          >
            View all projects <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
