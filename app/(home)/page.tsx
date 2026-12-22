import type { Metadata } from "next";
import { About } from "@/components/home/about/about";
import { CredentialsBand } from "@/components/home/credentials/credentials-band";
import { Experience } from "@/components/home/experience/experience";
import { Hero } from "@/components/home/hero/hero";
import { Projects } from "@/components/home/projects/projects";
import { Skills } from "@/components/home/skills/skills";

export const metadata: Metadata = {
  title: { absolute: "Vedant Narang, backend-focused full-stack developer" },
  description:
    "Portfolio of Vedant Narang, a backend-focused full-stack developer based in Gurugram, India.",
};

export default function HomePage(): React.JSX.Element {
  return (
    <main
      id="home"
      tabIndex={-1}
      className="portfolio-focus scroll-mt-header-offset pt-header-offset [&_[id]]:scroll-mt-header-offset"
    >
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <CredentialsBand />
    </main>
  );
}
