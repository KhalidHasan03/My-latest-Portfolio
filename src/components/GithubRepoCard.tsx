import { ArrowUpRight, Star } from "lucide-react";
import type { GithubRepo } from "../data/githubRepos";
import { GithubIcon } from "./icons";

const LANGUAGE_COLORS: Record<string, string> = {
  PHP: "text-violet-300",
  TypeScript: "text-sky-300",
  JavaScript: "text-yellow-300",
  Blade: "text-orange-300",
  Java: "text-rose-300",
};

export default function GithubRepoCard({ repo }: { repo: GithubRepo }) {
  const updated = new Date(repo.pushedAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
  });

  return (
    <article className="card-line group flex h-full flex-col rounded-xl bg-gradient-to-b from-panel2/80 to-panel/80 p-5 transition-all duration-200 hover:-translate-y-1 hover:border-cyan-400/25 hover:shadow-[0_16px_48px_rgba(34,211,238,0.08)]">
      <div className="flex items-start justify-between gap-3">
        <h3 className="min-w-0 truncate font-bold tracking-tight text-ink">
          {repo.name}
        </h3>
        <GithubIcon className="h-4 w-4 shrink-0 text-faint transition-colors group-hover:text-accent" />
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        {repo.language ? (
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted">
            <span
              className={`h-1.5 w-1.5 rounded-full bg-current ${
                LANGUAGE_COLORS[repo.language] ?? "text-cyan-300"
              }`}
              aria-hidden="true"
            />
            {repo.language}
          </span>
        ) : null}
        {repo.status ? (
          <span className="rounded-full border border-cyan-400/30 bg-cyan-400/[0.07] px-2.5 py-0.5 font-mono text-[10px] text-accent2">
            {repo.status}
          </span>
        ) : null}
        {repo.stars > 0 ? (
          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-faint">
            <Star className="h-3 w-3" /> {repo.stars}
          </span>
        ) : null}
      </div>
      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">
        {repo.description}
      </p>
      {repo.topics.length > 0 ? (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {repo.topics.slice(0, 4).map((topic) => (
            <span
              key={topic}
              className="rounded border border-line/70 bg-void/50 px-2 py-0.5 font-mono text-[10px] text-faint"
            >
              {topic}
            </span>
          ))}
        </div>
      ) : null}
      <div className="mt-auto flex items-center justify-between gap-3 pt-5 font-mono text-[11px] text-faint">
        <span>Updated {updated}</span>
        <a
          href={repo.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${repo.name} on GitHub`}
          className="inline-flex items-center gap-1 text-muted transition-colors hover:text-accent"
        >
          View repo <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </article>
  );
}
