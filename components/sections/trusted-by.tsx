"use client";

import { trustedCompanies } from "@/lib/site-data";
import { FadeIn } from "@/components/ui/motion-wrapper";

export function TrustedBy() {
  const doubled = [...trustedCompanies, ...trustedCompanies];

  return (
    <section className="relative border-y border-white/5 bg-zinc-950/50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mb-10 text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-zinc-500">
            Trusted by leading organizations worldwide
          </p>
        </FadeIn>

        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-zinc-950 to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-zinc-950 to-transparent" />

          <div className="flex animate-marquee gap-12 whitespace-nowrap">
            {doubled.map((company, i) => (
              <span
                key={`${company}-${i}`}
                className="inline-flex shrink-0 items-center text-xl font-semibold tracking-tight text-zinc-600 transition-colors hover:text-zinc-400 sm:text-2xl"
              >
                {company}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}