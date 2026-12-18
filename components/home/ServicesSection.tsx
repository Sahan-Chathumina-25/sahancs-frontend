import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const services = [
  {
    number: "01",
    title: "Web Development",
    description:
      "Full-stack websites built with modern tooling — fast, responsive and maintainable from the first commit.",
  },
  {
    number: "02",
    title: "WordPress Development",
    description:
      "Custom WordPress builds with Elementor, structured content and themes tailored to the brand.",
  },
  {
    number: "03",
    title: "E-commerce Development",
    description:
      "WooCommerce stores with product catalogues, cart and checkout flows that hold up on every device.",
  },
  {
    number: "04",
    title: "UI/UX Design",
    description:
      "Interfaces designed in Figma first — hierarchy, layout and responsive behaviour settled before the build.",
  },
];

export function ServicesSection() {
  return (
    <section className="section">
      <div className="container-site">
        <Reveal className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Capabilities"
            title={
              <>
                WHAT I DO<span className="text-purple">.</span>
              </>
            }
          />
          <Link href="/expertise" className="arrow-link pb-2">
            Full expertise
            <ArrowRight aria-hidden="true" size={15} strokeWidth={2.4} />
          </Link>
        </Reveal>

        <ul className="mt-12 border-t border-line md:mt-16">
          {services.map((service, index) => (
            <Reveal as="li" key={service.number} delay={index * 70}>
              <Link
                href="/expertise"
                className="group -mx-4 grid gap-3 border-b border-line px-4 py-8 transition-colors duration-300 hover:bg-purple-soft/70 md:grid-cols-12 md:items-center md:gap-6 md:py-10"
              >
                <span className="display text-4xl text-line transition-colors duration-300 group-hover:text-purple md:col-span-2 md:text-5xl">
                  {service.number}
                </span>

                <h3 className="display text-[1.75rem] md:col-span-4 md:text-4xl">
                  {service.title}
                </h3>

                <p className="max-w-[46ch] text-sm leading-relaxed text-ink/70 md:col-span-5 md:text-base">
                  {service.description}
                </p>

                <span className="hidden justify-self-end text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:text-purple md:col-span-1 md:block">
                  <ArrowRight aria-hidden="true" size={22} strokeWidth={1.6} />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
