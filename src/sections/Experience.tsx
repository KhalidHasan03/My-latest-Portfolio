import { ArrowUpRight, Briefcase, GraduationCap } from "lucide-react";
import Container from "../components/Container";
import Reveal from "../components/Reveal";
import Badge from "../components/ui/Badge";
import SectionHeader from "../components/ui/SectionHeader";
import { education, experiences } from "../data/experience";

export default function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 border-t border-line/60 py-16 sm:py-24"
    >
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Experience"
            title="Where I've worked."
            description="Software development, product engineering and backend-focused full-stack work across business systems and client software."
          />
        </Reveal>

        <div className="relative mt-10 space-y-5 before:absolute before:top-5 before:bottom-5 before:left-[21px] before:w-px before:bg-gradient-to-b before:from-cyan-400/50 before:via-line before:to-teal-400/40">
          {experiences.map((exp, i) => (
            <Reveal key={exp.company} delay={i * 0.08}>
              <article className="card-line relative rounded-xl bg-gradient-to-b from-panel2/80 to-panel/80 p-6 pl-[4.75rem] transition-colors duration-200 hover:border-cyan-400/25 sm:p-7 sm:pl-[5.25rem]">
                <span className="absolute top-6 left-0 z-10 flex h-11 w-11 items-center justify-center rounded-lg border border-cyan-400/25 bg-void text-accent">
                  <Briefcase className="h-5 w-5" />
                </span>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-bold tracking-tight text-ink">{exp.role}</h3>
                    {exp.companyUrl ? (
                      <a
                        href={exp.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-accent"
                      >
                        {exp.company}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <p className="mt-0.5 text-sm text-muted">{exp.company}</p>
                    )}
                  </div>
                  {exp.period ? <Badge tone="accent">{exp.period}</Badge> : null}
                </div>
                {exp.summary ? (
                  <p className="mt-5 max-w-3xl leading-relaxed text-muted">
                    {exp.summary}
                  </p>
                ) : null}
                {exp.focus.length > 0 ? (
                  <ul className={`${exp.summary ? "mt-4" : "mt-5"} flex flex-wrap gap-2`}>
                    {exp.focus.map((f) => (
                      <li
                        key={f}
                        className="card-line rounded-full bg-void/50 px-3.5 py-1.5 text-[13px] text-muted"
                      >
                        {f}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6">
          <article className="card-line flex flex-col gap-5 rounded-xl bg-panel/50 p-6 sm:flex-row sm:items-start sm:gap-6 sm:p-7">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-teal-400/25 bg-teal-400/[0.07] text-accent2">
              <GraduationCap className="h-5 w-5" />
            </span>
            <div className="flex-1">
              <p className="font-mono text-[11px] tracking-[0.22em] text-accent2 uppercase">
                Education
              </p>
              <h3 className="mt-1.5 text-lg font-bold tracking-tight">
                {education.degree}
              </h3>
              <p className="mt-0.5 text-sm text-muted">
                {education.school} · {education.session}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {education.areas.map((a) => (
                  <li
                    key={a}
                    className="rounded border border-line/70 bg-void/50 px-2.5 py-1 font-mono text-[11px] text-faint"
                  >
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </Reveal>
      </Container>
    </section>
  );
}
