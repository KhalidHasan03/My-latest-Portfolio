import { useState } from "react";
import Container from "../components/Container";
import { SpotlightCard } from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";
import Reveal from "../components/Reveal";
import { ButtonRouterLink } from "../components/ui/Button";
import SectionHeader from "../components/ui/SectionHeader";
import TechTicker from "../components/TechTicker";
import { projects, type Project } from "../data/projects";
import { usePageMeta } from "../hooks/usePageMeta";
import Hero from "../sections/Hero";
import Services, { CtaBanner } from "../sections/Services";

export default function Home() {
  usePageMeta({
    title: "Khalid Hasan Shafi | Laravel Full-Stack Developer",
    description:
      "Khalid Hasan Shafi — Laravel Full-Stack Developer building business systems, SaaS platforms and REST APIs with Laravel, PHP, MySQL, React and TypeScript.",
    path: "/",
  });
  const [selected, setSelected] = useState<Project | null>(null);
  const featured = projects.find((p) => p.featured) ?? projects[0];

  return (
    <>
      <Hero />
      <TechTicker />

      <section className="border-t border-line/60 py-16 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeader
              eyebrow="Selected Work"
              title="Systems I've designed, built and engineered."
            />
          </Reveal>
          <div className="mt-8">
            <SpotlightCard project={featured} onOpen={setSelected} />
          </div>
          <Reveal className="mt-8 text-center">
            <ButtonRouterLink to="/work" variant="secondary">
              View All Work
            </ButtonRouterLink>
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-line/60 py-16 sm:py-24">
        <Services preview />
      </section>

      <div className="border-t border-line/60 py-16 sm:py-24">
        <Container>
          <CtaBanner />
        </Container>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </>
  );
}
