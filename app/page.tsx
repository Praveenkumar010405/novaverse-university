import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { TrustedBy } from "@/components/sections/trusted-by";
import { About } from "@/components/sections/about";
import { Programs } from "@/components/sections/programs";
import { Features } from "@/components/sections/features";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { Testimonials } from "@/components/sections/testimonials";
import { CampusExperience } from "@/components/sections/campus-experience";
import { FAQ } from "@/components/sections/faq";
import { CTABanner } from "@/components/sections/cta-banner";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustedBy />
        <About />
        <Programs />
        <Features />
        <WhyChooseUs />
        <Testimonials />
        <CampusExperience />
        <FAQ />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
