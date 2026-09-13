import { ArrowUp, Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "./Container";
import Portrait from "./Portrait";
import { FacebookIcon, GithubIcon, LinkedinIcon } from "./icons";
import { profile } from "../data/profile";
import { navItems } from "../lib/sections";

export default function Footer() {
  const year = new Date().getFullYear();

  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative z-10 border-t border-line/60">
      <Container className="flex flex-col gap-8 py-10 sm:py-12">
        <p
          className="display-2 gradient-text animate-gradient text-[13vw] leading-none font-bold opacity-25 select-none sm:text-7xl lg:text-8xl"
          aria-hidden="true"
        >
          Let&apos;s build.
        </p>
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <Link to="/" className="flex items-center gap-3" aria-label="Khalid Hasan Shafi — home">
              <Portrait className="h-9 w-9 rounded-full object-cover ring-1 ring-cyan-400/30" />
              <span className="leading-tight">
                <span className="block text-[15px] font-semibold tracking-tight">
                  {profile.name}
                </span>
                <span className="block font-mono text-[10px] tracking-[0.22em] text-faint uppercase">
                  {profile.primaryTitle}
                </span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Building systems that solve real problems.
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2.5 sm:grid-cols-4">
              {navItems.map((n) => (
                <li key={n.to}>
                  <Link
                    to={n.to}
                    className="text-sm text-muted transition-colors hover:text-accent"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="card-line flex h-10 w-10 items-center justify-center rounded-lg bg-panel/60 text-muted transition-colors hover:border-cyan-400/40 hover:text-accent"
            >
              <GithubIcon className="h-[18px] w-[18px]" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="card-line flex h-10 w-10 items-center justify-center rounded-lg bg-panel/60 text-muted transition-colors hover:border-cyan-400/40 hover:text-accent"
            >
              <LinkedinIcon className="h-[18px] w-[18px]" />
            </a>
            <a
              href={profile.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook profile"
              className="card-line flex h-10 w-10 items-center justify-center rounded-lg bg-panel/60 text-muted transition-colors hover:border-cyan-400/40 hover:text-accent"
            >
              <FacebookIcon className="h-[18px] w-[18px]" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email Khalid Hasan Shafi"
              className="card-line flex h-10 w-10 items-center justify-center rounded-lg bg-panel/60 text-muted transition-colors hover:border-cyan-400/40 hover:text-accent"
            >
              <Mail className="h-[18px] w-[18px]" />
            </a>
            <a
              href={profile.phoneHref}
              aria-label={`Call ${profile.phone}`}
              className="card-line flex h-10 w-10 items-center justify-center rounded-lg bg-panel/60 text-muted transition-colors hover:border-cyan-400/40 hover:text-accent"
            >
              <Phone className="h-[18px] w-[18px]" />
            </a>
            <button
              type="button"
              onClick={toTop}
              aria-label="Back to top"
              className="card-line flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg bg-panel/60 text-muted transition-colors hover:border-cyan-400/40 hover:text-accent"
            >
              <ArrowUp className="h-[18px] w-[18px]" />
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-line/60 pt-6 font-mono text-[11px] tracking-wide text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name} · {profile.location}
          </p>
          <p>Laravel · React · MySQL</p>
        </div>
      </Container>
    </footer>
  );
}
