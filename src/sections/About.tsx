import {
  BrainCircuit,
  Building2,
  Database,
  FileCheck,
  GraduationCap,
  Server,
} from "lucide-react";
import Container from "../components/Container";
import Reveal from "../components/Reveal";
import Badge from "../components/ui/Badge";
import Card from "../components/ui/Card";
import SectionHeader from "../components/ui/SectionHeader";
import { education } from "../data/experience";

const DOMAINS = [
  "eCommerce",
  "Inventory & POS",
  "Education & LMS",
  "Booking",
  "CRM",
  "Hostel Management",
  "AI Platforms",
] as const;

const PILLARS = [
  {
    icon: Server,
    title: "Backend-first",
    text: "APIs, databases and business logic designed to stay correct as the system grows.",
  },
  {
    icon: Building2,
    title: "Business-minded",
    text: "Software mapped to real operations — billing, stock, bookings, payroll, reporting.",
  },
  {
    icon: BrainCircuit,
    title: "Full-stack capable",
    text: "React + TypeScript frontends wired to typed Laravel APIs when the job needs it.",
  },
] as const;

const WORKFLOW = [
  { step: "01", name: "Understand", text: "Requirements before code." },
  { step: "02", name: "Architect", text: "Schema, API, roles first." },
  { step: "03", name: "Build", text: "Clean, Laravel-idiomatic code." },
  { step: "04", name: "Test", text: "Automated checks that hold." },
  { step: "05", name: "Optimize", text: "Queries, speed, clarity." },
  { step: "06", name: "Ship", text: "Deployed, documented, done." },
] as const;

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-line/60 py-16 sm:py-24"
    >
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="About"
            title="Full-stack engineering focused on business impact and reliable backends"
            description="I build reliable APIs, structured databases, and practical systems that support real operations and scale with business growth."
          />
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <Reveal delay={0.08}>
            <div className="space-y-5 leading-relaxed text-muted">
              <p>
                I&apos;m a Laravel Full-Stack Developer focused on building
                reliable web applications, REST APIs and business management
                systems.
              </p>
              <p>
                I work primarily with PHP and Laravel while also building
                modern frontend experiences with React, TypeScript, Blade and
                Tailwind CSS.
              </p>
              <p>
                My projects span eCommerce, inventory and POS, education,
                booking, CRM, hostel management and AI-powered platforms.
              </p>
              <p className="border-l-2 border-accent/60 pl-4 text-ink">
                I enjoy solving real operational problems through software —
                especially when a process can be made faster, simpler or more
                automated.
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-2">
              {DOMAINS.map((d) => (
                <Badge key={d}>{d}</Badge>
              ))}
            </div>
          </Reveal>

          <div className="space-y-4">
            {PILLARS.map((p, i) => (
              <Reveal key={p.title} delay={0.08 + i * 0.08}>
                <Card className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-400/[0.07] text-accent">
                    <p.icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-semibold text-ink">
                      {p.title}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted">
                      {p.text}
                    </span>
                  </span>
                </Card>
              </Reveal>
            ))}
            <Reveal delay={0.32}>
              <div className="card-line flex items-center gap-4 rounded-xl bg-gradient-to-r from-panel2/90 to-panel/60 px-5 py-4">
                <GraduationCap className="h-5 w-5 shrink-0 text-accent2" />
                <p className="text-sm text-muted">
                  <span className="font-semibold text-ink">{education.degree}</span>{" "}
                  · {education.school} · {education.session}
                </p>
                <Database className="ml-auto h-4 w-4 shrink-0 text-faint" aria-hidden="true" />
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal className="mt-16 sm:mt-20">
          <div className="card-line relative overflow-hidden rounded-2xl bg-gradient-to-b from-panel2/90 to-abyss/90 p-6 sm:p-10">
            <div
              className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[560px] -translate-x-1/2 rounded-full bg-cyan-500/[0.08] blur-[90px]"
              aria-hidden="true"
            />
            <p className="eyebrow">Engineering Philosophy</p>
            <h3 className="text-balance mt-4 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
              AI accelerates.{" "}
              <span className="bg-gradient-to-r from-cyan-300 to-teal-300 bg-clip-text text-transparent">
                Engineering decides.
              </span>
            </h3>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted">
              I use AI-assisted development tools to improve development speed
              and productivity while keeping architecture, business logic,
              security, performance and technical decisions under engineering
              control.
            </p>

            <ol className="relative mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
              {WORKFLOW.map((w, i) => (
                <li
                  key={w.step}
                  className="group relative rounded-xl border border-line bg-void/60 p-4 transition-colors duration-200 hover:border-cyan-400/30"
                >
                  <p className="font-mono text-[11px] tracking-[0.2em] text-accent">
                    {w.step}
                  </p>
                  <p className="mt-2 font-semibold text-ink">{w.name}</p>
                  <p className="mt-1 text-[13px] leading-snug text-muted">
                    {w.text}
                  </p>
                  {i < WORKFLOW.length - 1 ? (
                    <span
                      className="absolute top-1/2 -right-2.5 z-10 hidden h-5 w-5 items-center justify-center rounded-full border border-line bg-void font-mono text-[10px] text-faint lg:flex"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  ) : null}
                </li>
              ))}
            </ol>

            <p className="mt-6 flex items-center gap-2 font-mono text-[11px] tracking-wide text-faint uppercase">
              <FileCheck className="h-3.5 w-3.5 text-accent2" />
              No shortcuts on correctness — speed with accountability
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
