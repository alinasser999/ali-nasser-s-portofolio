import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/about/About";
import { Expertise } from "@/components/expertise/Expertise";
import { Journey } from "@/components/timeline/Journey";
import { Projects } from "@/components/projects/Projects";
import { SoftSkills } from "@/components/sections/SoftSkills";
import { Interests } from "@/components/sections/Interests";
import { Contact } from "@/components/contact/Contact";
import { SectionReveal } from "@/components/effects/SectionReveal";
import { ScrollVelocity } from "@/components/bits/ScrollVelocity";

export default function Home() {
  return (
    <>
      <Hero />

      {/* Kinetic bridge — speeds up as you scroll, slows to ambient */}
      <div className="py-10 md:py-14 overflow-hidden">
        <ScrollVelocity
          texts={["ALI NASSER", "CLOUD ENGINEER · SOFTWARE BUILDER"]}
          velocity={70}
          className="font-display text-[2.8rem] font-semibold leading-none tracking-[-0.03em] text-foreground/10 md:text-[5.5rem]"
        />
      </div>

      <SectionReveal><About /></SectionReveal>
      <SectionReveal><Expertise /></SectionReveal>
      {/* Journey pins to the viewport (position: sticky) for its scroll-scrubbed
         story — it must NOT sit inside SectionReveal's overflow-hidden curtain,
         which would hijack the sticky containing block and break the pinning. */}
      <Journey />
      <SectionReveal><Projects /></SectionReveal>
      <SectionReveal><SoftSkills /></SectionReveal>
      <SectionReveal><Interests /></SectionReveal>
      <Contact />
    </>
  );
}
