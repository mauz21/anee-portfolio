"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import SectionHeader from "./SectionHeader";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import { cardReveal } from "@/lib/animations";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Enter a valid email address."),
  subject: z.string().min(3, "Subject must be at least 3 characters."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function ContactSection() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({ resolver: zodResolver(contactSchema) });

  async function onSubmit(values: ContactFormValues) {
    setStatus("idle");
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    if (response.ok) {
      setStatus("success");
      reset();
    } else {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="absolute inset-x-0 bottom-0 h-96 bg-[radial-gradient(circle_at_50%_100%,rgba(255,90,0,0.2),transparent_45%)]" />
      <div className="relative mx-auto grid max-w-[1420px] gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeader
            eyebrow="Contact"
            title={
              <>
                Let&apos;s build something <span className="text-[var(--primary)]">amazing</span> together.
              </>
            }
            description={profile.availability}
          />

          <div className="mt-10 grid gap-4">
            {[
              { icon: Mail, label: "Email", value: profile.email },
              { icon: Phone, label: "Phone", value: profile.phone },
              { icon: MapPin, label: "Location", value: profile.location },
            ].map((item) => (
              <div key={item.label} className="glass-card flex items-center gap-4 rounded-[24px] p-5">
                <span className="grid size-12 place-items-center rounded-full bg-[var(--primary)]/10 text-[var(--primary)]">
                  <item.icon size={22} />
                </span>
                <div>
                  <p className="text-sm text-[var(--text-muted)]">{item.label}</p>
                  <p className="font-bold text-white">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-7 text-sm font-bold uppercase tracking-[0.2em] text-[var(--primary)]">{profile.availability}</p>
          <div className="mt-5 flex gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="grid size-12 place-items-center rounded-full border border-white/10 text-white transition hover:border-[var(--orange-border)] hover:text-[var(--primary)]"
              >
                <social.icon size={20} />
              </a>
            ))}
          </div>
        </div>

        <motion.form
          variants={cardReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          onSubmit={handleSubmit(onSubmit)}
          className="glass-card rounded-[32px] p-6 sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Name" error={errors.name?.message}>
              <input {...register("name")} className="form-field" placeholder="Your name" />
            </Field>
            <Field label="Email" error={errors.email?.message}>
              <input {...register("email")} className="form-field" placeholder="you@example.com" />
            </Field>
          </div>
          <Field label="Subject" error={errors.subject?.message}>
            <input {...register("subject")} className="form-field" placeholder="Project type or goal" />
          </Field>
          <Field label="Message" error={errors.message?.message}>
            <textarea {...register("message")} className="form-field min-h-40 resize-none" placeholder="Share a few details about the project" />
          </Field>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-6 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-[var(--primary)] px-6 text-sm font-black text-white shadow-[0_24px_80px_rgba(255,90,0,0.25)] transition hover:bg-[var(--primary-light)] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Sending..." : "Send Message"} <Send size={18} />
          </button>

          {status === "success" ? <p className="mt-4 text-sm font-bold text-green-400">Message sent successfully.</p> : null}
          {status === "error" ? <p className="mt-4 text-sm font-bold text-red-400">Message could not be sent. Check Resend environment variables.</p> : null}
        </motion.form>
      </div>
    </section>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="mt-5 block">
      <span className="mb-2 block text-sm font-bold text-white">{label}</span>
      {children}
      {error ? <span className="mt-2 block text-xs font-semibold text-red-400">{error}</span> : null}
    </label>
  );
}
