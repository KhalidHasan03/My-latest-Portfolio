import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import ArchitectureDiagram, {
  ArchitectureBackdrop,
} from "../components/ArchitectureDiagram";
import Container from "../components/Container";
import { FacebookIcon, GithubIcon, LinkedinIcon } from "../components/icons";
import Badge from "../components/ui/Badge";
import { profile } from "../data/profile";
import { projects } from "../data/projects";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const STATS = [
  { value: String(projects.length), label: "Curated case studies" },
  {
    value: String(projects.filter((p) => p.githubUrl).length),
    label: "GitHub-linked projects",
  },
  { value: "35", label: "Public GitHub repos" },
] as const;

function Tech({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded-md border border-cyan-400/20 bg-cyan-400/[0.07] px-1.5 py-0.5 font-mono text-[0.85em] text-accent">
      {children}
    </code>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: { delay, duration: 0.7, ease: EASE },
        };

  return (
    <section id="home" className="relative scroll-mt-24 overflow-hidden">
      <Container className="grid items-center gap-12 pt-32 pb-14 sm:pt-40 sm:pb-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pt-44 lg:pb-24">
        <div>
          <motion.div {...rise(0.05)}>
            <Badge tone="accent">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute h-full w-full animate-ping rounded-full bg-cyan-400/60" />
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              </span>
              {profile.role}
            </Badge>
          </motion.div>

          <motion.h1
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="display-1 text-balance mt-8 text-[3.4rem] leading-[0.98] sm:text-7xl lg:text-[5.2rem]"
          >
            <span className="mask-line" aria-hidden={false}>
              <motion.span
                className="block"
                initial={reduce ? false : { y: "112%" }}
                animate={{ y: "0%" }}
                transition={{ delay: 0.12, duration: 0.85, ease: EASE }}
              >
                Laravel{" "}
                <span className="text-outline">Full-Stack.</span>
              </motion.span>
            </span>
            <span className="mask-line">
              <motion.span
                className="block"
                initial={reduce ? false : { y: "112%" }}
                animate={{ y: "0%" }}
                transition={{ delay: 0.24, duration: 0.85, ease: EASE }}
              >
                Built for{" "}
                <span className="gradient-text animate-gradient font-serif font-normal italic tracking-normal">
                  Business Systems.
                </span>
              </motion.span>
            </span>
          </motion.h1>

          <motion.div {...rise(0.2)} className="mt-8">
            <p className="font-mono text-sm text-faint">
              <span className="text-accent">$</span> whoami
            </p>
            <p className="display-2 text-balance mt-2 text-4xl text-ink sm:text-[2.75rem]">
              {profile.name}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge tone="accent">{profile.primaryTitle}</Badge>
              <Badge>{profile.tertiaryTitle}</Badge>
            </div>
            <p className="mt-6 max-w-xl leading-relaxed text-muted">
              I&apos;m a Laravel Full-Stack Developer focused on building scalable
              web applications, REST APIs and business management systems with{" "}
              <Tech>Laravel</Tech> <Tech>PHP</Tech> <Tech>MySQL</Tech> and{" "}
              <Tech>React</Tech>.
            </p>
            <p className="mt-4 max-w-xl border-l-2 border-accent/60 pl-4 text-[17px] leading-relaxed text-ink">
              I turn complex business requirements into practical, reliable and
              maintainable software.
            </p>
          </motion.div>

          <motion.div {...rise(0.28)} className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/work"
              className="btn-shine inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-accent px-7 text-[15px] font-semibold text-[#04121a] transition-all duration-200 hover:bg-cyan-300 hover:shadow-[0_0_36px_rgba(34,211,238,0.45)] active:scale-[0.98]"
            >
              View My Work <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="card-line inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-panel/60 px-7 text-[15px] font-medium text-ink transition-all duration-200 hover:border-cyan-400/40 hover:text-white active:scale-[0.98]"
            >
              Let&apos;s Work Together <ArrowUpRight className="h-4 w-4" />
            </Link>
          </motion.div>

          <motion.p
            {...rise(0.32)}
            className="mt-4 flex items-center gap-2 font-mono text-[11px] tracking-wide text-accent2"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute h-full w-full animate-ping rounded-full bg-teal-400/60" />
              <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
            </span>
            Open to remote full-time &amp; freelance collaborations
          </motion.p>

          <motion.div
            {...rise(0.36)}
            className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted"
          >
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
            >
              <GithubIcon className="h-4 w-4" /> GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
            >
              <LinkedinIcon className="h-4 w-4" /> LinkedIn
            </a>
            <a
              href={profile.facebook}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
            >
              <FacebookIcon className="h-4 w-4" /> Facebook
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
            >
              <Mail className="h-4 w-4" /> Email
            </a>
            <a
              href={profile.phoneHref}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
            >
              <Phone className="h-4 w-4" /> {profile.phone}
            </a>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-faint" /> {profile.location}
            </span>
          </motion.div>

          <motion.dl
            {...rise(0.44)}
            className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-line/70 pt-6"
          >
            {STATS.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                  {s.value}
                </dd>
                <dd className="mt-1 font-mono text-[11px] leading-snug tracking-wide text-faint uppercase">
                  {s.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 32, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.35, duration: 0.8, ease: EASE }}
          className="relative"
        >
          <ArchitectureBackdrop />
          <ArchitectureDiagram />
        </motion.div>
      </Container>
    </section>
  );
}
