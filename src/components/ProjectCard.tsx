import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "../data/projects";
import { GithubIcon } from "./icons";
import Badge from "./ui/Badge";
import ProjectPreview from "./ProjectPreview";

export function SpotlightCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (p: Project) => void;
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.35 }}
      className="card-line card-sheen group relative overflow-hidden rounded-2xl bg-gradient-to-b from-panel2/90 to-panel/80"
    >
      <div
        className="pointer-events-none absolute -top-28 right-0 h-64 w-96 rounded-full bg-cyan-500/[0.09] blur-[90px]"
        aria-hidden="true"
      />
      <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-2 lg:gap-10">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="accent">{project.status ?? "Featured"}</Badge>
            <span className="font-mono text-[11px] tracking-[0.18em] text-faint uppercase">
              {project.category}
            </span>
          </div>
          <h3 className="text-balance mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-3 leading-relaxed text-muted">{project.description}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.map((t) => (
              <span
                key={t}
                className="card-line rounded-md bg-void/60 px-2.5 py-1 font-mono text-[11px] text-muted"
              >
                {t}
              </span>
            ))}
          </div>
          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-muted">
            {project.features.slice(0, 6).map((f) => (
              <li key={f} className="flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
                {f}
              </li>
            ))}
            {project.features.length > 6 ? (
              <li className="font-mono text-xs text-faint">
                +{project.features.length - 6} more
              </li>
            ) : null}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpen(project)}
              className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-lg bg-accent px-6 text-sm font-semibold text-[#04121a] transition-all hover:bg-cyan-300 hover:shadow-[0_0_28px_rgba(34,211,238,0.35)]"
            >
              View Case Study <ArrowRight className="h-4 w-4" />
            </button>
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} on GitHub`}
                className="card-line inline-flex h-11 items-center gap-2 rounded-lg bg-panel/60 px-4 text-sm font-medium text-ink transition-colors hover:border-cyan-400/40 hover:text-accent"
              >
                <GithubIcon className="h-4 w-4" /> GitHub
              </a>
            ) : null}
          </div>
        </div>
        <button
          type="button"
          onClick={() => onOpen(project)}
          aria-label={`Open ${project.title} case study`}
          className="cursor-pointer self-center text-left transition-transform duration-200 hover:scale-[1.01]"
        >
          <ProjectPreview project={project} large />
        </button>
      </div>
    </motion.article>
  );
}

export function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (p: Project) => void;
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3 }}
      className="card-line group flex flex-col overflow-hidden rounded-xl bg-gradient-to-b from-panel2/80 to-panel/80 transition-all duration-200 hover:-translate-y-1 hover:border-cyan-400/25 hover:shadow-[0_16px_48px_rgba(34,211,238,0.08)]"
    >
      <button
        type="button"
        onClick={() => onOpen(project)}
        aria-label={`Open ${project.title} case study`}
        className="cursor-pointer p-3 pb-0 text-left"
      >
        <ProjectPreview
          project={project}
          className="transition-colors group-hover:border-cyan-400/20"
        />
      </button>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase">
            {project.category}
          </p>
          {project.status ? (
            <span className="rounded-full border border-cyan-400/30 bg-cyan-400/[0.07] px-2 py-0.5 font-mono text-[10px] text-accent2">
              {project.status}
            </span>
          ) : null}
        </div>
        <h3 className="mt-2 text-lg font-bold tracking-tight">{project.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
          {project.description}
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((t) => (
            <span
              key={t}
              className="rounded border border-line/70 bg-void/50 px-2 py-0.5 font-mono text-[10px] text-faint"
            >
              {t}
            </span>
          ))}
          {project.stack.length > 4 ? (
            <span className="rounded border border-line/70 bg-void/50 px-2 py-0.5 font-mono text-[10px] text-faint">
              +{project.stack.length - 4}
            </span>
          ) : null}
        </div>
        {project.stats ? (
          <p className="mt-3 font-mono text-[11px] text-accent2">
            {project.stats.map((s) => `${s.value} ${s.label}`).join(" · ")}
          </p>
        ) : (
          <p className="mt-3 font-mono text-[11px] text-faint">
            {project.features.length} modules engineered
          </p>
        )}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-accent"
          >
            View case study <ArrowUpRight className="h-4 w-4" />
          </button>
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} on GitHub`}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted transition-colors hover:text-accent"
            >
              <GithubIcon className="h-3.5 w-3.5" /> Source
            </a>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}
