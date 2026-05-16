"use client";

import { motion } from "framer-motion";
import { features } from "@/lib/site-data";
import {
  SectionHeading,
  StaggerChildren,
  MotionItem,
} from "@/components/ui/motion-wrapper";

export function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Student Experience"
          title="Everything You Need to Thrive"
          description="From day one to graduation and beyond—we invest in your complete growth journey."
        />

        <StaggerChildren className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <MotionItem key={feature.title}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-zinc-900/80 to-zinc-950/80 p-6 backdrop-blur-sm transition-shadow hover:border-violet-500/30 hover:shadow-lg hover:shadow-violet-500/10"
              >
                <motion.div
                  className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-violet-500/10 blur-2xl"
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: i * 0.3,
                  }}
                />
                <span className="relative mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-violet-500/20 bg-violet-500/10">
                  <feature.icon className="h-5 w-5 text-violet-400" />
                </span>
                <h3 className="relative text-lg font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-zinc-400">
                  {feature.description}
                </p>
              </motion.div>
            </MotionItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
