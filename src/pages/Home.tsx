import { useState } from "react";
import { Link } from "react-router-dom";
import Container from "../components/Container";
import { SpotlightCard } from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";
import Reveal from "../components/Reveal";
import SectionHeader from "../components/ui/SectionHeader";
import TechTicker from "../components/TechTicker";
import { projects, type Project } from "../data/projects";
import { usePageMeta } from "../hooks/usePageMeta";
import Hero from "../sections/Hero";
import Services, { CtaBanner } from "../sections/Services";

export default function Home() {
  usePageMeta({
    title: "Khalid Hasan Shafi | Laravel & React Full-Stack Developer",
    description:
      "Khalid Hasan Shafi — Laravel Full-Stack Developer building scalable web applications, REST APIs and business management systems with Laravel, PHP, MySQL and React.",
    path: "/",
  });
  const [selected, setSelected] = useState<Project | null>(null);
  const featured = projects.find((p) => p.slug === "qalbiquran") ?? projects[0];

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
            <Link
              to="/work"
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-line bg-panel/60 px-6 text-sm font-semibold text-ink transition-all hover:border-cyan-400/40 hover:text-accent"
            >
              View All Work
            </Link>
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
