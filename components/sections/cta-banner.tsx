"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { GlowButton } from "@/components/ui/glow-button";
import { FadeIn } from "@/components/ui/motion-wrapper";

export function CTABanner() {
  return (
    <section id="cta" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="relative overflow-hidden rounded-3xl border border-violet-500/20 p-8 sm:p-12 lg:p-16"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-violet-600/30 via-fuchsia-600/20 to-blue-600/30" />
            <motion.div
              className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-violet-500/30 blur-[100px]"
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 6, repeat: Infinity }}
            />
            <motion.div
              className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-blue-500/30 blur-[100px]"
              animate={{ scale: [1.2, 1, 1.2], opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 6, repeat: Infinity }}
            />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:48px_48px]" />

            <div className="relative text-center">
              <motion.span
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white backdrop-blur-md"
              >
                <Sparkles className="h-4 w-4 text-violet-300" />
                Admissions Open 2026
              </motion.span>

              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Start Building Your Future Today
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base text-zinc-300 sm:text-lg">
                Join thousands of ambitious students at NovaVerse. Applications
                are reviewed on a rolling basis—secure your spot now.
              </p>

              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <GlowButton href="#cta" variant="primary" className="min-w-[200px]">
                  Apply for Admission
                  <ArrowRight className="h-4 w-4" />
                </GlowButton>
                <GlowButton href="#programs" variant="secondary" className="min-w-[200px]">
                  Download Brochure
                </GlowButton>
              </div>
            </div>
          </motion.div>
        </FadeIn>
      </div>
    </section>
  );
}
