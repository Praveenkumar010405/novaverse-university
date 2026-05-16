"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { campusCards } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import {
  SectionHeading,
  FadeIn,
} from "@/components/ui/motion-wrapper";

export function CampusExperience() {
  return (
    <section id="campus" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Campus Life"
          title="Experience Life Beyond the Classroom"
          description="Discover events, innovation hubs, and a vibrant community that makes every day unforgettable."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {campusCards.map((card, i) => (
            <FadeIn
              key={card.title}
              delay={i * 0.08}
              className={cn(
                i === 0 && "sm:col-span-2 sm:row-span-2",
                i === 3 && "lg:col-span-2"
              )}
            >
              <motion.article
                whileHover={{ scale: 1.02, y: -4 }}
                transition={{ type: "spring", stiffness: 300 }}
                className={cn(
                  "group relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900",
                  i === 0 ? "aspect-[4/3] sm:aspect-auto sm:min-h-[420px]" : "aspect-[4/3]"
                )}
              >
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <span className="mb-2 inline-flex w-fit rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
                    {card.tag}
                  </span>
                  <h3 className="text-xl font-semibold text-white sm:text-2xl">
                    {card.title}
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-zinc-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    {card.description}
                  </p>
                </div>
                <div className="absolute inset-0 border border-transparent transition-colors group-hover:border-violet-500/30 rounded-2xl pointer-events-none" />
              </motion.article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
