"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/motion-wrapper";

export function Testimonials() {
  const [active, setActive] = useState(0);

  const next = useCallback(() => {
    setActive((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const current = testimonials[active];

  return (
    <section className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-violet-950/20 via-transparent to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="Stories from Our Graduates"
          description="Hear how NovaVerse alumni are shaping industries and communities worldwide."
        />

        <div className="relative mx-auto max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.article
              key={active}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-md sm:p-12"
            >
              <Quote className="mb-6 h-10 w-10 text-violet-500/50" />
              <blockquote className="text-lg leading-relaxed text-zinc-300 sm:text-xl">
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              <motion.div
                className="mt-8 flex items-center gap-4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600 text-lg font-bold text-white">
                  {current.avatar}
                </div>
                <div>
                  <p className="font-semibold text-white">{current.name}</p>
                  <p className="text-sm text-violet-400">{current.role}</p>
                  <p className="text-xs text-zinc-500">{current.program}</p>
                </div>
              </motion.div>
            </motion.article>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-between">
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    i === active
                      ? "w-8 bg-violet-500"
                      : "w-2 bg-zinc-700 hover:bg-zinc-600"
                  )}
                />
              ))}
            </div>

            <div className="flex gap-2">
              <motion.button
                type="button"
                onClick={prev}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white hover:bg-white/10"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-5 w-5" />
              </motion.button>
              <motion.button
                type="button"
                onClick={next}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white hover:bg-white/10"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-5 w-5" />
              </motion.button>
            </div>
          </div>

          <div className="mt-8 hidden gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((t, i) => (
              <motion.button
                key={t.name}
                type="button"
                onClick={() => setActive(i)}
                whileHover={{ y: -4 }}
                className={cn(
                  "rounded-2xl border p-4 text-left transition-all",
                  i === active
                    ? "border-violet-500/50 bg-violet-500/10"
                    : "border-white/5 bg-white/[0.02] hover:border-white/10"
                )}
              >
                <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/20 text-xs font-bold text-violet-300">
                  {t.avatar}
                </div>
                <p className="text-sm font-medium text-white">{t.name}</p>
                <p className="text-xs text-zinc-500">{t.program}</p>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
