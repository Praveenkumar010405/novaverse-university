"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles, TrendingUp, Users } from "lucide-react";
import { siteConfig, heroStats } from "@/lib/site-data";
import { GlowButton } from "@/components/ui/glow-button";
import {
  GradientBackground,
  GridPattern,
} from "@/components/ui/gradient-background";

const floatingCards = [
  {
    icon: Sparkles,
    title: "Innovation First",
    position: "top-32 right-4 lg:right-[12%]",
    delay: 0,
  },
  {
    icon: TrendingUp,
    title: "95% Placement",
    position: "top-48 left-4 lg:left-[8%]",
    delay: 0.2,
  },
  {
    icon: Users,
    title: "Global Network",
    position: "bottom-40 right-8 lg:right-[15%]",
    delay: 0.4,
  },
];

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-28 pb-20 sm:pt-32 lg:pt-36">
      <GradientBackground />
      <GridPattern />

      <motion.div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-zinc-950/50 to-zinc-950"
        aria-hidden
      />

      {floatingCards.map((card) => (
        <motion.div
          key={card.title}
          className={`pointer-events-none absolute hidden rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-md lg:flex ${card.position}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 + card.delay, duration: 0.6 }}
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 4 + card.delay * 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="flex items-center gap-3"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/20">
              <card.icon className="h-4 w-4 text-violet-400" />
            </span>
            <span className="text-sm font-medium text-white">{card.title}</span>
          </motion.div>
        </motion.div>
      ))}

      <motion.div
        className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-300"
          >
            <Sparkles className="h-4 w-4" />
            {siteConfig.tagline}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Shape Your Future at{" "}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-blue-400 bg-clip-text text-transparent">
              {siteConfig.shortName}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            {siteConfig.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <GlowButton href="#cta" variant="primary">
              Start Your Application
              <ArrowRight className="h-4 w-4" />
            </GlowButton>
            <GlowButton href="#programs" variant="secondary">
              <Play className="h-4 w-4" />
              Explore Programs
            </GlowButton>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7 }}
          className="mx-auto mt-16 grid max-w-3xl grid-cols-3 gap-4 sm:gap-6"
        >
          {heroStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              whileHover={{ scale: 1.03, y: -4 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="group rounded-2xl border border-white/10 bg-white/5 p-4 text-center backdrop-blur-md sm:p-6"
            >
              <motion.p
                className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 + i * 0.1 }}
              >
                <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
                  {stat.value}
                </span>
              </motion.p>
              <p className="mt-1 text-xs font-medium text-zinc-500 sm:text-sm">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="relative mx-auto mt-16 max-w-5xl"
        >
          <motion.div
            className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-violet-500/10 via-zinc-900/80 to-blue-500/10 p-1 shadow-2xl shadow-violet-500/10 backdrop-blur-sm"
            whileHover={{ scale: 1.01 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <motion.div
              className="relative aspect-[16/9] overflow-hidden rounded-[22px] bg-zinc-900"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{ duration: 15, repeat: Infinity }}
              style={{
                backgroundImage:
                  "linear-gradient(135deg, rgba(139,92,246,0.15) 0%, rgba(59,130,246,0.15) 50%, rgba(217,70,239,0.1) 100%)",
                backgroundSize: "200% 200%",
              }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="grid grid-cols-2 gap-3 p-6 sm:grid-cols-4 sm:gap-4 sm:p-10">
                  {["Research", "Innovation", "Community", "Excellence"].map(
                    (label, i) => (
                      <motion.div
                        key={label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.2 + i * 0.1 }}
                        whileHover={{ scale: 1.05 }}
                        className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md sm:p-6"
                      >
                        <div className="mb-2 h-8 w-8 rounded-lg bg-gradient-to-br from-violet-500 to-blue-500 sm:h-10 sm:w-10" />
                        <span className="text-xs font-medium text-zinc-300 sm:text-sm">
                          {label}
                        </span>
                      </motion.div>
                    )
                  )}
                </div>
              </div>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(139,92,246,0.2),transparent_50%)]" />
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
