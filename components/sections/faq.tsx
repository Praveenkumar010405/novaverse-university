"use client";

import { faqItems } from "@/lib/site-data";
import { Accordion } from "@/components/ui/accordion";
import { SectionHeading } from "@/components/ui/motion-wrapper";

export function FAQ() {
  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          description="Everything you need to know about admissions, campus life, and career outcomes."
        />
        <Accordion items={faqItems} />
      </div>
    </section>
  );
}
