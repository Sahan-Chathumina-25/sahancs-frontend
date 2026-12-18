import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { AboutStory } from "@/components/about/AboutStory";
import { JourneySection } from "@/components/about/JourneySection";
import { EducationSection } from "@/components/about/EducationSection";
import { QualitiesSection } from "@/components/about/QualitiesSection";
import { ContactCta } from "@/components/home/ContactCta";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Sahan Chathumina — Full-Stack Web Developer. Background, academic journey, education and the qualities I bring to every project.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        index="01"
        label="About"
        title={
          <>
            ABOUT
            <br />
            SAHAN<span className="text-purple">.</span>
          </>
        }
        lead="Full-Stack Web Developer in Sri Lanka — building modern, functional and visually engaging digital experiences with WordPress, WooCommerce and bespoke front-end work."
      />
      <AboutStory />
      <JourneySection />
      <EducationSection />
      <QualitiesSection />
      <ContactCta />
    </>
  );
}
