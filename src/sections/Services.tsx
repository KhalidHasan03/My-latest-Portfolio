import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  FlaskConical,
  LayoutDashboard,
  Minus,
  Network,
  Plus,
  Sparkles,
  Wrench,
  Flame,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import Container from "../components/Container";
import Reveal from "../components/Reveal";
import SectionHeader from "../components/ui/SectionHeader";
import {
  faqs,
  howIWork,
  industries,
  services,
  servicesIntro,
} from "../data/services";
import { cn } from "../lib/utils";

const SERVICE_ICONS: Record<string, LucideIcon> = {
  "Laravel Development": Flame,
  "REST API Development": Network,
  "Dashboard Development": LayoutDashboard,
  "Business Applications": Building2,
  "AI-Powered Features": Sparkles,
  "Bug Fixing & Support": Wrench,
};

function ServiceGrid({ limit }: { limit?: number }) {
  const list = limit ? services.slice(0, limit) : services;
  return (
    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((s, i) => {
        const Icon = SERVICE_ICONS[s.title] ?? FlaskConical;
        return (
          <Reveal key={s.title} delay={Math.min(i * 0.05, 0.25)}>
            <div className="card-line group flex h-full flex-col rounded-xl bg-gradient-to-b from-panel2/80 to-panel/80 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-cyan-400/25 hover:shadow-[0_16px_48px_rgba(34,211,238,0.08)]">
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-void text-accent transition-colors group-hover:border-cyan-400/40">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-mono text-xs text-faint">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-4 font-bold tracking-tight text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.description}</p>
              <p className="mt-3 font-mono text-[11px] text-accent2">
                Best for: {s.bestFor}
              </p>
              <ul className="mt-4 space-y-1.5 border-t border-line/60 pt-4">
                {s.deliverables.map((d) => (
                  <li
                    key={d}
                    className="flex items-start gap-2 text-[13px] text-muted"
                  >
                    <span
                      className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    {d}
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-muted transition-colors hover:text-accent"
              >
                Discuss this service <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

function HowIWork() {
  return (
    <div className="mt-16 sm:mt-20">
      <Reveal>
        <SectionHeader
          eyebrow="Process"
          title="How I Work"
          description="A transparent, collaborative process from start to deployment."
        />
      </Reveal>
      <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {howIWork.map((w, i) => (
          <Reveal key={w.step} delay={Math.min(i * 0.06, 0.2)}>
            <li className="card-line relative h-full overflow-hidden rounded-xl bg-panel/50 p-6">
              <span
                className="pointer-events-none absolute -top-3 right-2 font-mono text-6xl font-extrabold text-white/[0.04] select-none"
                aria-hidden="true"
              >
                {w.step}
              </span>
              <p className="font-mono text-xs tracking-[0.2em] text-accent">{w.step}</p>
              <p className="mt-2 text-lg font-bold tracking-tight">{w.name}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{w.text}</p>
            </li>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mt-16 sm:mt-20">
      <Reveal>
        <SectionHeader
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          description="Common questions about working with me."
        />
      </Reveal>
      <div className="mx-auto mt-8 max-w-3xl space-y-3">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={f.q} delay={Math.min(i * 0.04, 0.16)}>
              <div
                className={cn(
                  "card-line overflow-hidden rounded-xl bg-panel/50 transition-colors",
                  isOpen && "border-cyan-400/25"
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                >
                  <span className="font-semibold text-ink">{f.q}</span>
                  <span
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors",
                      isOpen
                        ? "border-cyan-400/40 text-accent"
                        : "border-line text-muted"
                    )}
                  >
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={`faq-panel-${i}`}
                      role="region"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28 }}
                    >
                      <p className="px-5 pb-5 text-sm leading-relaxed text-muted sm:px-6">
                        {f.a}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}

export function CtaBanner() {
  return (
    <Reveal className="mt-12">
      <div className="card-line card-sheen relative flex flex-col items-start gap-5 overflow-hidden rounded-2xl bg-gradient-to-r from-panel2/90 to-panel/70 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div
          className="pointer-events-none absolute -top-20 right-10 h-48 w-72 rounded-full bg-cyan-500/[0.1] blur-[80px]"
          aria-hidden="true"
        />
        <div>
          <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
            Have a system in mind?
          </h3>
          <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted sm:text-[15px]">
            A product to build, a workflow to automate, or a system to improve —
            let&apos;s scope it together.
          </p>
        </div>
        <Link
          to="/contact"
          className="btn-shine inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-accent px-7 text-[15px] font-semibold text-[#04121a] transition-all hover:bg-cyan-300 hover:shadow-[0_0_36px_rgba(34,211,238,0.45)]"
        >
          Start a Conversation <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </Reveal>
  );
}

export default function Services({ preview = false }: { preview?: boolean }) {
  return (
    <div className={preview ? "" : "border-t border-line/60 py-16 sm:py-24"}>
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow={preview ? "Services" : servicesIntro.eyebrow}
            title={servicesIntro.title}
            description={servicesIntro.description}
          />
        </Reveal>

        <ServiceGrid limit={preview ? 3 : undefined} />

        {preview ? (
          <Reveal className="mt-8">
            <Link
              to="/services"
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-line bg-panel/60 px-6 text-sm font-semibold text-ink transition-all hover:border-cyan-400/40 hover:text-accent"
            >
              View All Services <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        ) : (
          <>
            <HowIWork />
            <Faq />
            <Reveal className="mt-12">
              <div>
                <p className="eyebrow">Industries I build for</p>
                <div className="mt-5 flex gap-3 overflow-x-auto pb-2 lg:grid lg:grid-cols-7 lg:overflow-visible lg:pb-0">
                  {industries.map((ind) => (
                    <div
                      key={ind}
                      className="card-line min-w-[160px] rounded-xl bg-panel/50 px-4 py-5 text-center text-[13px] font-medium text-ink transition-colors duration-200 hover:border-cyan-400/30 lg:min-w-0"
                    >
                      {ind}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
            <CtaBanner />
          </>
        )}
      </Container>
    </div>
  );
}
