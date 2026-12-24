import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  Atom,
  BadgeCheck,
  Bot,
  Boxes,
  Braces,
  ClipboardCheck,
  Code,
  Cog,
  Database,
  FileCode,
  FileCode2,
  FileText,
  Flame,
  Gauge,
  GitBranch,
  Globe,
  HardDrive,
  KeyRound,
  Layers,
  LayoutDashboard,
  LayoutGrid,
  LayoutTemplate,
  Lock,
  Network,
  Palette,
  RefreshCw,
  Rocket,
  Send,
  Server,
  Share2,
  ShieldCheck,
  Sparkles,
  Table,
  Terminal,
  TrendingUp,
  Users,
  Wind,
  Workflow,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useMemo, useState } from "react";
import Container from "../components/Container";
import Reveal from "../components/Reveal";
import { GithubIcon } from "../components/icons";
import SectionHeader from "../components/ui/SectionHeader";
import { skillCategories, skills, type SkillCategory } from "../data/skills";
import { cn } from "../lib/utils";

type Filter = "All" | SkillCategory;

const ICONS: Record<string, LucideIcon> = {
  PHP: FileCode2,
  Laravel: Flame,
  "REST APIs": Network,
  MVC: Boxes,
  "Eloquent ORM": Database,
  Authentication: KeyRound,
  Authorization: ShieldCheck,
  Sanctum: Lock,
  RBAC: Users,
  "API Design": Workflow,
  "Business Logic": Cog,
  PHPUnit: ClipboardCheck,
  Pest: ClipboardCheck,
  React: Atom,
  "Next.js": Atom,
  TypeScript: FileCode,
  JavaScript: Braces,
  Blade: LayoutTemplate,
  HTML5: Code,
  CSS3: Palette,
  "Tailwind CSS": Wind,
  Bootstrap: LayoutGrid,
  jQuery: Zap,
  AJAX: RefreshCw,
  MySQL: Database,
  PostgreSQL: Database,
  Redis: Database,
  SQLite: HardDrive,
  Migrations: GitBranch,
  Relationships: Share2,
  "Query Optimization": Gauge,
  "Data Modeling": Table,
  Filament: LayoutDashboard,
  Livewire: Zap,
  "Spatie Permission": BadgeCheck,
  "Laravel Sanctum": Lock,
  "Laravel Pulse": Activity,
  Git: GitBranch,
  Docker: Boxes,
  Larastan: ShieldCheck,
  Postman: Send,
  Vite: Rocket,
  "TanStack Query": RefreshCw,
  "React Hook Form": ClipboardCheck,
  Zod: ShieldCheck,
  "Chart.js": TrendingUp,
  cPanel: Server,
  "PDF Generation": FileText,
  "AI-assisted Development": Sparkles,
  "LLM Tool Orchestration": Workflow,
  "Approval Workflows": BadgeCheck,
};

const FALLBACKS: Record<SkillCategory, LucideIcon> = {
  Backend: Terminal,
  Frontend: Layers,
  Database: Database,
  "Laravel Ecosystem": Flame,
  Tools: Wrench,
  "AI & Automation": Bot,
};

function SkillIcon({ name, category }: { name: string; category: SkillCategory }) {
  if (name === "GitHub") return <GithubIcon className="h-[18px] w-[18px]" />;
  const Icon = ICONS[name] ?? FALLBACKS[category];
  return <Icon className="h-[18px] w-[18px]" />;
}

export default function Stack() {
  const [filter, setFilter] = useState<Filter>("All");
  const reduce = useReducedMotion();

  const visible = useMemo(
    () => (filter === "All" ? skills : skills.filter((s) => s.category === filter)),
    [filter]
  );

  const counts = useMemo(() => {
    const map = new Map<Filter, number>([["All", skills.length]]);
    for (const c of skillCategories) {
      if (c === "All") continue;
      map.set(c, skills.filter((s) => s.category === c).length);
    }
    return map;
  }, []);

  return (
    <section
      id="stack"
      className="scroll-mt-24 border-t border-line/60 py-16 sm:py-24"
    >
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Tech Stack"
            title="Tools I use to ship real systems."
            description="A backend-weighted toolkit: Laravel and MySQL at the core, React and TypeScript on the frontend, and the ecosystem around them."
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div
            className="mt-8 flex flex-wrap gap-2"
            aria-label="Filter technologies by category"
          >
            {skillCategories.map((c) => {
              const isActive = filter === c;
              return (
                <button
                  key={c}
                  aria-pressed={isActive}
                  onClick={() => setFilter(c)}
                  className={cn(
                    "cursor-pointer rounded-full border px-4 py-2 font-mono text-xs tracking-wide transition-all duration-200",
                    isActive
                      ? "border-cyan-400/50 bg-cyan-400/10 text-accent shadow-[0_0_20px_rgba(34,211,238,0.15)]"
                      : "card-line bg-panel/50 text-muted hover:border-cyan-400/30 hover:text-ink"
                  )}
                >
                  {c}
                  <span
                    className={cn(
                      "ml-2 text-[10px]",
                      isActive ? "text-accent/70" : "text-faint"
                    )}
                  >
                    {counts.get(c) ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.div layout={!reduce} className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {visible.map((s) => (
              <motion.div
                key={s.name}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.25 }}
                className="card-line group rounded-xl bg-gradient-to-b from-panel2/70 to-panel/70 p-4 transition-all duration-200 hover:-translate-y-1 hover:border-cyan-400/30 hover:shadow-[0_8px_32px_rgba(34,211,238,0.1)] sm:p-5"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-void text-accent transition-colors group-hover:border-cyan-400/40">
                  <SkillIcon name={s.name} category={s.category} />
                </span>
                <p className="mt-3 truncate text-sm font-semibold text-ink">
                  {s.name}
                </p>
                <p className="mt-1 font-mono text-[10px] tracking-[0.16em] text-faint uppercase">
                  {s.category}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal delay={0.1}>
          <p className="mt-8 flex items-center gap-2 font-mono text-[11px] tracking-wide text-faint uppercase">
            <Globe className="h-3.5 w-3.5 text-accent2" aria-hidden="true" />
            {skills.length} technologies · {skillCategories.length - 1} categories ·
            filtered by craft, not hype
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
