import { ArrowUpRight, FlaskConical, Zap } from "lucide-react";
import Container from "../components/Container";
import Reveal from "../components/Reveal";
import { GithubIcon } from "../components/icons";
import SectionHeader from "../components/ui/SectionHeader";
import { profile } from "../data/profile";
import { research } from "../data/experience";

export default function Research() {
  return (
    <section
      id="research"
      className="scroll-mt-24 border-t border-line/60 py-16 sm:py-24"
    >
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Exploration"
            title="Research & Experiments"
            description="Exploring how software, data and intelligent automation can solve problems beyond typical client work."
          />
        </Reveal>

        <Reveal delay={0.08} className="mt-10">
          <article className="card-line relative overflow-hidden rounded-2xl bg-gradient-to-b from-panel2/90 to-abyss/90 p-6 sm:p-10">
            <div
              className="pointer-events-none absolute -top-24 right-10 h-56 w-96 rounded-full bg-teal-400/[0.07] blur-[90px]"
              aria-hidden="true"
            />
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-400/[0.07] text-accent">
                <FlaskConical className="h-5 w-5" />
              </span>
              <p className="font-mono text-[11px] tracking-[0.22em] text-faint uppercase">
                Concept in progress
              </p>
            </div>
            <h3 className="text-balance mt-5 max-w-2xl text-2xl font-extrabold tracking-tight sm:text-3xl">
              {research.title}
            </h3>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted">
              &ldquo;{research.concept}&rdquo;
            </p>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {research.stack.map((t) => (
                <span
                  key={t}
                  className="card-line rounded-md bg-void/60 px-2.5 py-1 font-mono text-[11px] text-muted"
                >
                  {t}
                </span>
              ))}
            </div>
          </article>
        </Reveal>

        <Reveal delay={0.12} className="mt-6">
          <article className="card-line flex flex-col gap-5 rounded-xl bg-panel/50 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line bg-void text-ink">
                <GithubIcon className="h-6 w-6" />
              </span>
              <div>
                <p className="flex items-center gap-2 text-lg font-bold tracking-tight">
                  <span className="text-2xl font-extrabold text-accent">35</span>
                  repositories on GitHub
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted">
                  <Zap className="h-3.5 w-3.5 text-accent2" />
                  Laravel, React and automation — built in the open
                </p>
              </div>
            </div>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-line bg-void/60 px-6 text-sm font-semibold text-ink transition-all hover:border-cyan-400/40 hover:text-accent"
            >
              View GitHub <ArrowUpRight className="h-4 w-4" />
            </a>
          </article>
        </Reveal>
      </Container>
    </section>
  );
}
