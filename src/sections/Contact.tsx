import { ArrowUpRight, Copy, Check, Mail, Phone } from "lucide-react";
import { useState } from "react";
import Container from "../components/Container";
import Reveal from "../components/Reveal";
import { FacebookIcon, GithubIcon, LinkedinIcon } from "../components/icons";
import { ButtonLink } from "../components/ui/Button";
import { profile } from "../data/profile";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email);
      } else {
        const field = document.createElement("textarea");
        field.value = profile.email;
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        const ok = document.execCommand("copy");
        field.remove();
        if (!ok) return;
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-line/60 py-16 sm:py-24"
    >
      <Container>
        <Reveal>
          <div className="card-line card-sheen relative overflow-hidden rounded-2xl bg-gradient-to-b from-panel2/90 to-abyss/90 px-6 py-12 text-center sm:px-12 sm:py-16">
            <div
              className="pointer-events-none absolute -top-28 left-1/2 h-64 w-[640px] -translate-x-1/2 rounded-full bg-cyan-500/[0.1] blur-[100px]"
              aria-hidden="true"
            />
            <div
              className="tech-grid absolute inset-0 opacity-60"
              aria-hidden="true"
            />
            <div className="relative">
              <p className="eyebrow">Contact</p>
              <h2 className="text-balance mx-auto mt-5 max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl">
                Have a problem{" "}
                <span className="bg-gradient-to-r from-cyan-300 to-teal-300 bg-clip-text text-transparent">
                  worth solving?
                </span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted">
                Have a product to build, workflow to automate, or system to
                improve? Let&apos;s talk.
              </p>
              <p className="mt-4 inline-flex items-center gap-2 font-mono text-[11px] tracking-wide text-accent2">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute h-full w-full animate-ping rounded-full bg-teal-400/60" />
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
                </span>
                Open to remote full-time &amp; freelance collaborations
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
                <ButtonLink href={`mailto:${profile.email}`} size="lg" className="btn-shine">
                  <Mail className="h-4 w-4" /> Start a Conversation
                </ButtonLink>
                <ButtonLink
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  variant="secondary"
                  size="lg"
                >
                  <LinkedinIcon className="h-4 w-4" /> LinkedIn
                  <ArrowUpRight className="h-4 w-4" />
                </ButtonLink>
                <ButtonLink
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  variant="secondary"
                  size="lg"
                >
                  <GithubIcon className="h-4 w-4" /> GitHub
                  <ArrowUpRight className="h-4 w-4" />
                </ButtonLink>
                <ButtonLink
                  href={profile.facebook}
                  target="_blank"
                  rel="noreferrer"
                  variant="secondary"
                  size="lg"
                >
                  <FacebookIcon className="h-4 w-4" /> Facebook
                  <ArrowUpRight className="h-4 w-4" />
                </ButtonLink>
                <ButtonLink
                  href={profile.phoneHref}
                  variant="secondary"
                  size="lg"
                >
                  <Phone className="h-4 w-4" /> {profile.phone}
                </ButtonLink>
              </div>

              <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-line bg-void/70 py-2 pr-2 pl-5">
                <span className="font-mono text-[13px] text-muted">
                  {profile.email}
                </span>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label={copied ? "Email copied" : "Copy email address"}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line bg-panel text-muted transition-colors hover:border-cyan-400/40 hover:text-accent"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-accent2" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
                <span className="sr-only" aria-live="polite">
                  {copied ? "Email address copied to clipboard" : ""}
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
