import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useMemo, useState } from "react";
import Container from "../components/Container";
import GithubRepoCard from "../components/GithubRepoCard";
import { ProjectCard, SpotlightCard } from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";
import Reveal from "../components/Reveal";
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
            description={
              view === "case-studies"
                ? "Systems I've designed, built and engineered."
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
                    ? "bg-cyan-400/15 text-accent"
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
          </>
        ) : (
          <>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {githubRepos.map((repo) => (
                <GithubRepoCard key={repo.slug} repo={repo} />
              ))}
            </div>
            <Reveal className="mt-8 text-center">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-line bg-panel/60 px-6 text-sm font-semibold text-ink transition-all hover:border-cyan-400/40 hover:text-accent"
              >
                View all on GitHub <ArrowUpRight className="h-4 w-4" />
              </a>
            </Reveal>
          </>
        )}
      </Container>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
