import { Briefcase, GraduationCap } from "lucide-react";
import Container from "../components/Container";
import Reveal from "../components/Reveal";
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
            description="Backend development, business websites and client-oriented software — learning production systems from the inside."
          />
        </Reveal>

        <div className="relative mt-10 grid gap-5 lg:grid-cols-2">
          {experiences.map((exp, i) => (
            <Reveal key={exp.company} delay={i * 0.08}>
              <article className="card-line flex h-full flex-col rounded-xl bg-gradient-to-b from-panel2/80 to-panel/80 p-6 transition-colors duration-200 hover:border-cyan-400/25 sm:p-7">
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-400/[0.07] text-accent">
                    <Briefcase className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-bold tracking-tight text-ink">{exp.role}</h3>
                    <p className="mt-0.5 text-sm text-muted">{exp.company}</p>
                  </div>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {exp.focus.map((f) => (
                    <li
                      key={f}
                      className="card-line rounded-full bg-void/50 px-3.5 py-1.5 text-[13px] text-muted"
                    >
                      {f}
                    </li>
                  ))}
                </ul>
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
