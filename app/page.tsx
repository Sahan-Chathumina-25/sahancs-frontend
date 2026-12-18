import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { IntroSection } from "@/components/home/IntroSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { ExpertisePreview } from "@/components/home/ExpertisePreview";
import { ContactCta } from "@/components/home/ContactCta";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <IntroSection />
      <ServicesSection />
      <FeaturedProjects />
      <ExpertisePreview />
      <ContactCta />
    </>
  );
}
