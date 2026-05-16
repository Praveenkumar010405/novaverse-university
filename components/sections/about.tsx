"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Award, Globe, Zap } from "lucide-react";
import { aboutHighlights } from "@/lib/site-data";
import {
  FadeIn,
  SectionHeading,
  StaggerChildren,
  MotionItem,
} from "@/components/ui/motion-wrapper";

const pillars = [
  { icon: Award, label: "Accredited Excellence" },
  { icon: Globe, label: "Global Partnerships" },
  { icon: Zap, label: "Future-Ready Curriculum" },
];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Us"
          title="Redefining Higher Education for the Digital Age"
          description="NovaVerse blends rigorous academics with real-world experience, preparing graduates who lead with confidence in an ever-evolving world."
          align="left"
        />

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <StaggerChildren className="grid gap-4 sm:grid-cols-2">
            <MotionItem className="sm:col-span-2">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/20 to-blue-500/10 p-8 backdrop-blur-sm"
              >
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-violet-500/20 blur-2xl" />
                <p className="relative text-2xl font-semibold leading-snug text-white sm:text-3xl">
                  &ldquo;Education should ignite curiosity and equip you to build
                  what doesn&apos;t exist yet.&rdquo;
                </p>
                <p className="relative mt-4 text-sm text-zinc-400">
                  — Dr. Amelia Hart, Chancellor
                </p>
              </motion.div>
            </MotionItem>

            {pillars.map((pillar) => (
              <MotionItem key={pillar.label}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-500/20">
                    <pillar.icon className="h-6 w-6 text-violet-400" />
                  </span>
                  <span className="font-medium text-white">{pillar.label}</span>
                </motion.div>
              </MotionItem>
            ))}

            <MotionItem className="sm:col-span-2">
              <motion.div
                whileHover={{ scale: 1.01 }}
                className="relative flex aspect-video items-center justify-center rounded-2xl border border-white/10 bg-zinc-900/80"
              >
                <motion.div
                  className="h-24 w-24 rounded-full border-2 border-dashed border-violet-500/40"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                />
                <motion.div
                  className="absolute h-16 w-16 rounded-full bg-gradient-to-br from-violet-600 to-blue-600 opacity-80"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
              </motion.div>
            </MotionItem>
          </StaggerChildren>

          <FadeIn delay={0.2}>
            <div className="space-y-6">
              <p className="text-lg leading-relaxed text-zinc-400">
                Founded on the belief that learning must be immersive and
                interdisciplinary, NovaVerse University has grown into a
                premier institution where students collaborate across faculties,
                tackle global challenges, and graduate ready to make an impact.
              </p>
              <p className="leading-relaxed text-zinc-500">
                Our 120-acre smart campus features sustainable architecture,
                AI-powered learning spaces, and communities that celebrate
                diversity, creativity, and entrepreneurial spirit.
              </p>

              <ul className="space-y-4 pt-4">
                {aboutHighlights.map((highlight, i) => (
                  <motion.li
                    key={highlight}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-violet-400" />
                    <span className="text-zinc-300">{highlight}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
