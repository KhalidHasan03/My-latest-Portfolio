import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import Container from "../components/Container";
import GithubRepoCard from "../components/GithubRepoCard";
import { ProjectCard, SpotlightCard } from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";
import Reveal from "../components/Reveal";
import { ButtonLink } from "../components/ui/Button";
import SectionHeader from "../components/ui/SectionHeader";
import { githubRepos } from "../data/githubRepos";
import { profile } from "../data/profile";
import {
  projectFilters,
  projects,
  type Project,
  type ProjectFilter,
} from "../data/projects";
import { cn } from "../lib/utils";

type View = "case-studies" | "repositories";

export default function Work() {
  const [view, setView] = useState<View>("case-studies");
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const [selected, setSelected] = useState<Project | null>(null);

  const visible = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((p) => p.filters.includes(filter)),
    [filter]
  );

  const featured = visible.filter((p) => p.featured);
  const secondary = visible.filter((p) => !p.featured);
  const [spotlight, ...featuredRest] = filter === "All" ? featured : [];

  return (
    <section
      id="work"
      className="scroll-mt-24 border-t border-line/60 py-16 sm:py-24"
    >
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Portfolio"
            title="Systems I've designed, built and engineered."
            description={
              view === "case-studies"
                ? "Case studies — completed builds, work in progress and prototypes, grounded in repository docs."
                : "Automatically synced public repositories from GitHub — see what I'm building in the open."
            }
          />
        </Reveal>

        <Reveal delay={0.06}>
          <div
            className="mt-8 inline-flex rounded-xl border border-line bg-panel/50 p-1"
            role="group"
            aria-label="Work view"
          >
            {(
              [
                { id: "case-studies", label: "Case Studies", count: projects.length },
                { id: "repositories", label: "GitHub Repos", count: githubRepos.length },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={view === item.id}
                onClick={() => setView(item.id)}
                className={cn(
                  "cursor-pointer rounded-lg px-4 py-2 font-mono text-xs tracking-wide transition-all duration-200",
                  view === item.id
                    ? "bg-cyan-400/10 text-accent"
                    : "text-muted hover:text-ink"
                )}
              >
                {item.label}
                <span className="ml-2 text-[10px] opacity-70">{item.count}</span>
              </button>
            ))}
          </div>
        </Reveal>

        {view === "case-studies" ? (
          <>
            <Reveal delay={0.08}>
              <div
                className="mt-6 flex flex-wrap gap-2"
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

            {filter === "All" ? (
              <>
                {spotlight ? (
                  <SpotlightCard project={spotlight} onOpen={setSelected} />
                ) : null}
                {featuredRest.length > 0 ? (
                  <motion.div layout className="mt-6 grid gap-5 md:grid-cols-2">
                    <AnimatePresence mode="popLayout">
                      {featuredRest.map((p) => (
                        <ProjectCard key={p.slug} project={p} onOpen={setSelected} />
                      ))}
                    </AnimatePresence>
                  </motion.div>
                ) : null}
                <div className="mt-14 border-t border-line/60 pt-10">
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <p className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
                        Additional Projects
                      </p>
                      <h3 className="mt-2 text-xl font-bold tracking-tight sm:text-2xl">
                        More systems, tools and experiments.
                      </h3>
                      <p className="mt-1 text-sm text-muted">
                        Supporting builds, prototypes and earlier work — open any entry for
                        source-backed details and status notes.
                      </p>
                    </div>
                    <span className="font-mono text-[11px] text-faint">
                      {secondary.length} projects
                    </span>
                  </div>
                  <motion.div layout className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <AnimatePresence mode="popLayout">
                      {secondary.map((p) => (
                        <ProjectCard key={p.slug} project={p} onOpen={setSelected} />
                      ))}
                    </AnimatePresence>
                  </motion.div>
                </div>
              </>
            ) : (
              <motion.div layout className="grid gap-5 md:grid-cols-2">
                <AnimatePresence mode="popLayout">
                  {visible.map((p) => (
                    <ProjectCard key={p.slug} project={p} onOpen={setSelected} />
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </>
        ) : (
          <>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {githubRepos.map((repo) => (
                <GithubRepoCard key={repo.slug} repo={repo} />
              ))}
            </div>
            <Reveal className="mt-8 text-center">
              <ButtonLink
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
              >
                View all on GitHub
              </ButtonLink>
            </Reveal>
          </>
        )}
      </Container>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
