"use client";

import { motion } from "framer-motion";
import { bentoItems } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { SectionHeading, FadeIn } from "@/components/ui/motion-wrapper";

export function WhyChooseUs() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why NovaVerse"
          title="A Campus Built for Breakthroughs"
          description="Our bento-style learning ecosystem connects mind, hands, and community."
        />

        <div className="grid auto-rows-[minmax(140px,auto)] gap-4 md:grid-cols-4">
          {bentoItems.map((item, i) => (
            <FadeIn
              key={item.title}
              delay={i * 0.08}
              className={cn(item.className)}
            >
              <motion.div
                whileHover={{ scale: item.featured ? 1.01 : 1.03, y: -4 }}
                className={cn(
                  "group relative h-full overflow-hidden rounded-2xl border border-white/10 p-6 backdrop-blur-md transition-colors hover:border-violet-500/30",
                  item.featured
                    ? "bg-gradient-to-br from-violet-600/20 via-zinc-900/90 to-blue-600/20 md:p-8"
                    : "bg-white/5"
                )}
              >
                {item.featured && (
                  <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-violet-500/20 blur-3xl" />
                )}
                <span
                  className={cn(
                    "relative mb-4 flex items-center justify-center rounded-xl",
                    item.featured ? "h-14 w-14 bg-violet-500/30" : "h-11 w-11 bg-violet-500/20"
                  )}
                >
                  <item.icon
                    className={cn(
                      "text-violet-400",
                      item.featured ? "h-7 w-7" : "h-5 w-5"
                    )}
                  />
                </span>
                <h3
                  className={cn(
                    "relative font-semibold text-white",
                    item.featured ? "text-2xl sm:text-3xl" : "text-lg"
                  )}
                >
                  {item.title}
                </h3>
                <p
                  className={cn(
                    "relative mt-2 text-zinc-400",
                    item.featured ? "text-base leading-relaxed" : "text-sm"
                  )}
                >
                  {item.description}
                </p>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
