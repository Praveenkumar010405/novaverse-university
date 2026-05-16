"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { programs } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import {
  SectionHeading,
  StaggerChildren,
  MotionItem,
} from "@/components/ui/motion-wrapper";

export function Programs() {
  return (
    <section id="programs" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/10 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academics"
          title="Programs Designed for Tomorrow's Leaders"
          description="Choose from flagship degrees crafted with industry input and taught by world-class faculty."
        />

        <StaggerChildren className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((program) => (
            <MotionItem key={program.title}>
              <motion.article
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md"
              >
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-500 group-hover:opacity-100",
                    program.gradient
                  )}
                />
                <div className="relative">
                  <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/20 transition-colors group-hover:bg-violet-500/30">
                    <program.icon className="h-6 w-6 text-violet-400" />
                  </span>
                  <h3 className="text-xl font-semibold text-white">
                    {program.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {program.description}
                  </p>
                  <motion.span
                    className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-violet-400"
                    whileHover={{ x: 4 }}
                  >
                    Learn more
                    <ArrowUpRight className="h-4 w-4" />
                  </motion.span>
                </div>
              </motion.article>
            </MotionItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
