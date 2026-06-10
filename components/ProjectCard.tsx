"use client";

import Image from "next/image";
import { Code2, ExternalLink, PlayCircle } from "lucide-react";
import { motion } from "framer-motion";
import type { Project } from "@/data/projects";
import { cardReveal } from "@/lib/animations";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const liveUrl = project.liveUrl && project.liveUrl !== "TODO" ? project.liveUrl : undefined;
  const githubUrl = project.githubUrl && project.githubUrl !== "TODO" ? project.githubUrl : undefined;
  const videoUrls = project.loomUrls ?? (project.loomUrl && project.loomUrl !== "TODO" ? [project.loomUrl] : []);

  return (
    <motion.article
      variants={cardReveal}
      layout
      className="glass-card group overflow-hidden rounded-[24px] p-4 transition duration-300 hover:-translate-y-1 hover:border-[var(--orange-border)] hover:shadow-[0_25px_90px_rgba(255,90,0,0.14)]"
    >
      <div
        className={cn(
          "relative aspect-[2.2/1] overflow-hidden rounded-2xl border border-white/10",
          project.imageFit === "contain" ? "bg-white" : "bg-[#161616]",
        )}
      >
        <Image
          src={project.image}
          alt={`${project.title} project preview`}
          fill
          className={cn(
            "transition duration-700",
            project.imageFit === "contain" ? "object-contain p-5" : "object-cover group-hover:scale-110",
          )}
          style={{ objectPosition: `${20 + (index % 4) * 18}% ${22 + (index % 2) * 18}%` }}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
        />
        {project.imageFit === "contain" ? null : <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />}
      </div>

      <div className="px-1 pb-1 pt-5">
        <h3 className="text-2xl font-black text-white">{project.title}</h3>
        <p className="mt-3 min-h-[88px] text-[15.5px] font-medium leading-7 text-white/75 sm:text-base">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          <span className="rounded-full border border-[var(--primary)]/50 px-3 py-1 text-xs font-bold text-[var(--primary-light)]">
            {project.category}
          </span>
          {project.technologies.slice(0, 3).map((tech) => (
            <span key={tech} className="rounded-full border border-white/10 px-3 py-1 text-xs font-semibold text-white/70">
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          {liveUrl ? (
            <a href={liveUrl} className="inline-flex items-center gap-2 text-sm font-bold text-white transition hover:text-[var(--primary)]">
              Live Site <ExternalLink size={15} />
            </a>
          ) : null}
          {videoUrls.map((videoUrl, videoIndex) => (
            <a key={videoUrl} href={videoUrl} className="inline-flex items-center gap-2 text-sm font-bold text-white transition hover:text-[var(--primary)]">
              <PlayCircle size={17} className="text-[#7c63ff]" /> Watch Video{videoUrls.length > 1 ? ` ${videoIndex + 1}` : ""}
            </a>
          ))}
          {githubUrl ? (
            <a href={githubUrl} className="inline-flex items-center gap-2 text-sm font-bold text-white transition hover:text-[var(--primary)]">
              <Code2 size={16} /> GitHub
            </a>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}
