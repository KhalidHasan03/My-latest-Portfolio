import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import ArchitectureDiagram, {
  ArchitectureBackdrop,
} from "../components/ArchitectureDiagram";
import Container from "../components/Container";
import { FacebookIcon, GithubIcon, LinkedinIcon } from "../components/icons";
import Badge from "../components/ui/Badge";
import { ButtonRouterLink } from "../components/ui/Button";
import { githubRepos } from "../data/githubRepos";
import { profile } from "../data/profile";
import { projects } from "../data/projects";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const STATS = [
  { value: String(projects.length), label: "Case studies" },
  {
    value: String(projects.length + githubRepos.length),
    label: "Repos showcased",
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
            className="display-1 text-balance mt-8 text-[2.75rem] leading-[1.02] sm:text-6xl lg:text-[4.25rem] xl:text-[4.75rem]"
          >
            <span className="mask-line" aria-hidden={false}>
              <motion.span
                className="block"
                initial={reduce ? false : { y: "112%" }}
                animate={{ y: "0%" }}
                transition={{ delay: 0.12, duration: 0.85, ease: EASE }}
              >
                Building{" "}
                <span className="text-outline">Business Software.</span>
              </motion.span>
            </span>
            <span className="mask-line">
              <motion.span
                className="block"
                initial={reduce ? false : { y: "112%" }}
                animate={{ y: "0%" }}
                transition={{ delay: 0.24, duration: 0.85, ease: EASE }}
              >
                From{" "}
                <span className="gradient-text animate-gradient font-serif font-normal italic tracking-normal">
                  Backend to Product.
                </span>
              </motion.span>
            </span>
          </motion.h1>

          <motion.div {...rise(0.2)} className="mt-8">
            <p className="font-mono text-sm text-faint">
              <span className="text-accent">$</span> whoami
            </p>
            <p className="display-2 text-balance mt-2 text-3xl text-ink sm:text-4xl">
              {profile.name}
            </p>
            <div className="mt-4">
              <Badge tone="accent">{profile.primaryTitle}</Badge>
            </div>
            <p className="mt-6 max-w-xl leading-relaxed text-muted">
              Building business systems, SaaS platforms and REST APIs with{" "}
              <Tech>Laravel</Tech> <Tech>PHP</Tech> <Tech>MySQL</Tech>{" "}
              <Tech>React</Tech> and <Tech>TypeScript</Tech> — from backend
              architecture to product delivery.
            </p>
          </motion.div>

          <motion.div {...rise(0.28)} className="mt-8 flex flex-wrap gap-3">
            <ButtonRouterLink to="/work" size="lg" className="btn-shine rounded-xl">
              View My Work <ArrowRight className="h-4 w-4" />
            </ButtonRouterLink>
            <ButtonRouterLink
              to="/contact"
              variant="secondary"
              size="lg"
              className="rounded-xl"
            >
              Let&apos;s Work Together <ArrowUpRight className="h-4 w-4" />
            </ButtonRouterLink>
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
