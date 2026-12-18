import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { SkillGroups } from "@/components/expertise/SkillGroups";
import { ToolboxSection } from "@/components/expertise/ToolboxSection";
import { ContactCta } from "@/components/home/ContactCta";

export const metadata: Metadata = {
  title: "Expertise",
  description:
    "Capabilities of Sahan Chathumina — web development, UI/UX design, technical knowledge and creative skills across WordPress, Figma, networking and Linux.",
  alternates: { canonical: "/expertise" },
};

export default function ExpertisePage() {
  return (
    <>
      <PageHero
        eyebrow="Expertise"
        index="03"
        label="Expertise"
        title={
          <>
            CAPABILITIES
            <span className="text-purple">.</span>
          </>
        }
        lead="Development, design and infrastructure — the disciplines I work across, and the tools I use to deliver them."
      />

      <SkillGroups />
      <ToolboxSection />
      <ContactCta />
    </>
  );
}
