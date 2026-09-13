import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import Container from "../components/Container";
import { ProjectCard, SpotlightCard } from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";
import Reveal from "../components/Reveal";
import SectionHeader from "../components/ui/SectionHeader";
import {
  projectFilters,
  projects,
  type Project,
  type ProjectFilter,
} from "../data/projects";
import { cn } from "../lib/utils";

export default function Work() {
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const [selected, setSelected] = useState<Project | null>(null);

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.filters.includes(filter))),
    [filter]
  );

  const [spotlight, ...rest] = filter === "All" ? visible : [];

  return (
    <section
      id="work"
      className="scroll-mt-24 border-t border-line/60 py-16 sm:py-24"
    >
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Selected Work"
            title="Selected Work"
            description="Systems I've designed, built and engineered."
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div
            className="mt-8 flex flex-wrap gap-2"
            aria-label="Filter projects"
          >
            {projectFilters.map((f) => {
              const isActive = filter === f;
              const count =
                f === "All"
                  ? projects.length
                  : projects.filter((p) => p.filters.includes(f)).length;
              return (
                <button
                  key={f}
                  aria-pressed={isActive}
                  onClick={() => setFilter(f)}
                  className={cn(
                    "cursor-pointer rounded-full border px-4 py-2 font-mono text-xs tracking-wide transition-all duration-200",
                    isActive
                      ? "border-cyan-400/50 bg-cyan-400/10 text-accent shadow-[0_0_20px_rgba(34,211,238,0.15)]"
                      : "card-line bg-panel/50 text-muted hover:border-cyan-400/30 hover:text-ink"
                  )}
                >
                  {f}
                  <span
                    className={cn(
                      "ml-2 text-[10px]",
                      isActive ? "text-accent/70" : "text-faint"
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-8">
          {spotlight ? (
            <SpotlightCard project={spotlight} onOpen={setSelected} />
          ) : null}
          <motion.div layout className="mt-6 grid gap-5 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {(spotlight ? rest : visible).map((p) => (
                <ProjectCard key={p.slug} project={p} onOpen={setSelected} />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </Container>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
