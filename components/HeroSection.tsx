"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { fadeIn, scaleIn, slideUp, staggerContainer } from "@/lib/animations";

const brandStrip = ["React", "Next.js", "OpenAI API", "Supabase", "n8n"];

export default function HeroSection() {
  return (
    <section id="home" className="relative px-3 pt-24 sm:px-5">
      <motion.div
        variants={staggerContainer}
        initial="visible"
        animate="visible"
        className="hero-shell relative mx-auto grid max-w-[1800px] overflow-hidden rounded-b-[48px] rounded-t-[34px] px-6 pb-8 pt-24 sm:px-10 lg:h-[760px] lg:grid-cols-[1.02fr_0.72fr_0.82fr] lg:px-14 lg:pt-28"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_30%,rgba(255,122,26,0.95),transparent_32%),linear-gradient(115deg,#ff6a00_0%,#ff2d13_47%,#32080c_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/0 via-black/10 to-black/55" />
        <div className="absolute left-[43%] top-[10%] hidden h-[78%] w-[26%] rounded-full bg-black/25 blur-3xl lg:block" />

        <div className="relative z-10 flex min-w-0 flex-col lg:justify-between">
          <motion.div variants={slideUp} className="pt-8">
            <p className="mb-5 text-2xl font-bold text-white sm:text-4xl">Hey, I&apos;m</p>
            <h1 className="max-w-full break-words text-[clamp(2.1rem,9vw,7.4rem)] font-black leading-[0.92] text-white lg:max-w-[820px]">
              <span className="block whitespace-nowrap">
              {profile.name.split(" ")[0] ?? profile.name}
              </span>
              <span className="block">{profile.name.split(" ").slice(1).join(" ")}</span>
            </h1>
          </motion.div>

          <motion.div variants={staggerContainer} className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-9">
            {profile.services.map((service, index) => (
              <motion.div key={service} variants={slideUp} className="min-w-0">
                <p className="mb-3 text-xl font-black text-white">
                  <span className="text-[var(--primary)]">+</span>
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="text-base font-bold text-white sm:text-lg">{service}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div variants={scaleIn} className="relative z-10 hidden items-end justify-center lg:flex">
          <div
            aria-label="Cinematic portrait reference for Muhammad Anees portfolio"
            className="h-[650px] w-full max-w-[430px] bg-contain bg-bottom bg-no-repeat drop-shadow-[0_34px_70px_rgba(0,0,0,0.48)]"
            role="img"
            style={{ backgroundImage: `url(${profile.cutoutImage})` }}
          />
        </motion.div>

        <motion.div variants={fadeIn} className="relative z-10 mt-10 flex min-w-0 items-center lg:mt-0">
          <div className="max-w-[520px] min-w-0">
            <h2 className="break-words text-[clamp(2rem,8vw,3rem)] font-black leading-tight text-white sm:text-5xl">
              {profile.title}
            </h2>
            <p className="mt-7 max-w-md text-lg leading-8 text-white/70">{profile.bio}</p>
          </div>
        </motion.div>
      </motion.div>

      <div className="mx-auto grid max-w-[1800px] gap-5 rounded-b-[48px] bg-[#111] px-7 py-8 shadow-[0_30px_100px_rgba(0,0,0,0.55)] sm:grid-cols-2 lg:grid-cols-[1.2fr_repeat(5,1fr)] lg:px-14">
        <p className="max-w-[180px] text-sm font-bold leading-tight text-white">Trusted by brands I&apos;ve helped shape</p>
        {brandStrip.map((brand) => (
          <div key={brand} className="flex items-center gap-3 text-xl font-black text-white">
            <span className="grid size-8 place-items-center rounded-full border border-white/50 text-[var(--primary)]">
              <ArrowUpRight size={16} />
            </span>
            {brand}
          </div>
        ))}
      </div>
    </section>
  );
}
