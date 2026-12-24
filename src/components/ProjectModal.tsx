import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import { useEffect, useRef } from "react";
import type { Project } from "../data/projects";
import { GithubIcon } from "./icons";
import StatusPill from "./ui/StatusPill";

function Block({ title, text }: { title: string; text: string }) {
  return (
    <div>
      <h4 className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
        {title}
      </h4>
      <p className="mt-2 leading-relaxed text-muted">{text}</p>
    </div>
  );
}

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const reduce = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!project) return;
    previousFocus.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const focusables = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      previousFocus.current?.focus();
    };
  }, [project]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[80] flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={() => onCloseRef.current()}
          role="presentation"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={reduce ? false : { opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="card-line max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-2xl bg-abyss sm:rounded-2xl"
          >
            <div className="sticky top-0 flex items-start justify-between gap-4 border-b border-line bg-abyss/95 p-6 backdrop-blur sm:p-8">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
                    {project.category}
                  </p>
                  {project.status ? <StatusPill>{project.status}</StatusPill> : null}
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl"
                >
                  {project.title}
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-line/70 bg-void/60 px-2 py-0.5 font-mono text-[10px] text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                {(project.githubUrl || project.liveUrl) && (
                  <div className="mt-4">
                    <p className="font-mono text-[10px] tracking-[0.22em] text-faint uppercase">
                      Project Links
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="card-line flex items-center gap-1.5 rounded-full bg-panel/70 px-3 py-1.5 text-xs text-muted transition-colors hover:text-ink"
                        >
                          <GithubIcon className="h-4 w-4" />
                          <span className="font-medium">GitHub</span>
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="card-line flex items-center gap-1.5 rounded-full bg-panel/70 px-3 py-1.5 text-xs text-muted transition-colors hover:text-ink"
                        >
                          <ExternalLink className="h-4 w-4" />
                          <span className="font-medium">Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={() => onCloseRef.current()}
                aria-label="Close case study"
                className="card-line flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-panel/60 text-muted transition-colors hover:border-cyan-400/40 hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-7 p-6 sm:p-8">
              <Block title="Overview" text={project.description} />
              {project.problem ? <Block title="Problem" text={project.problem} /> : null}
              {project.solution ? (
                <Block title="Solution" text={project.solution} />
              ) : null}
              {project.architecture ? (
                <Block title="Architecture" text={project.architecture} />
              ) : null}
              {project.features.length > 0 ? (
                <div>
                  <h4 className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
                    Features
                  </h4>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {project.features.map((f) => (
                      <li
                        key={f}
                        className="card-line rounded-full bg-panel/60 px-3.5 py-1.5 text-[13px] text-muted"
                      >
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {project.highlight && project.highlight.length > 0 ? (
                <div>
                  <h4 className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
                    Technical Highlights
                  </h4>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {project.highlight.map((h) => (
                      <li
                        key={h}
                        className="card-line rounded-lg bg-panel/60 px-3.5 py-2 font-mono text-[12px] text-accent2"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {project.role ? <Block title="My Contribution" text={project.role} /> : null}
              {project.challenges ? (
                <Block title="Challenges" text={project.challenges} />
              ) : null}
              {project.note ? (
                <p className="rounded-lg border border-amber-400/25 bg-amber-400/[0.06] px-4 py-3 text-sm leading-relaxed text-amber-200/90">
                  {project.note}
                </p>
              ) : null}
              {project.stats ? (
                <div className="flex flex-wrap gap-3">
                  {project.stats.map((s) => (
                    <div
                      key={s.label}
                      className="card-line rounded-xl bg-panel/60 px-5 py-4"
                    >
                      <p className="text-2xl font-extrabold text-ink">{s.value}</p>
                      <p className="mt-1 font-mono text-[10px] tracking-[0.16em] text-faint uppercase">
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
