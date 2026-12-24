import {
  BedDouble,
  Bolt,
  BookOpen,
  Bot,
  Boxes,
  CalendarCheck,
  Flame,
  GraduationCap,
  HeartPulse,
  PiggyBank,
  ShieldAlert,
  ShoppingBag,
  Sparkles,
  Store,
  UtensilsCrossed,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { Project } from "../data/projects";
import { cn } from "../lib/utils";

const CATEGORY_STYLE: Record<string, { icon: LucideIcon; tint: string; bar: string }> = {
  qalbiquran: { icon: BookOpen, tint: "text-emerald-300", bar: "bg-emerald-400/70" },
  "fraud-shield-bd": { icon: ShieldAlert, tint: "text-rose-300", bar: "bg-rose-400/70" },
  "diu-hall-2": { icon: BedDouble, tint: "text-cyan-300", bar: "bg-cyan-400/70" },
  "smart-energy-intelligence": { icon: Bolt, tint: "text-yellow-300", bar: "bg-yellow-400/70" },
  "agent-millow": { icon: Bot, tint: "text-purple-300", bar: "bg-purple-400/70" },
  "training-institute-erp-lms": { icon: GraduationCap, tint: "text-violet-300", bar: "bg-violet-400/70" },
  "queuecare-smart-queue": { icon: CalendarCheck, tint: "text-teal-300", bar: "bg-teal-400/70" },
  "inventory-pro-pos": { icon: Boxes, tint: "text-amber-300", bar: "bg-amber-400/70" },
  "learn-with-ai": { icon: Sparkles, tint: "text-fuchsia-300", bar: "bg-fuchsia-400/70" },
  "crm-platform": { icon: Users, tint: "text-sky-300", bar: "bg-sky-400/70" },
  "cpt-oms": { icon: HeartPulse, tint: "text-red-300", bar: "bg-red-400/70" },
  greenora: { icon: ShoppingBag, tint: "text-emerald-300", bar: "bg-emerald-400/70" },
  "income-expense-tracker": { icon: Wallet, tint: "text-lime-300", bar: "bg-lime-400/70" },
  restaurent: { icon: UtensilsCrossed, tint: "text-orange-300", bar: "bg-orange-400/70" },
  "multi-vendor-ecommerce": { icon: Store, tint: "text-lime-300", bar: "bg-lime-400/70" },
  "barakah-budget": { icon: PiggyBank, tint: "text-teal-300", bar: "bg-teal-400/70" },
  "flame-in-freefall": { icon: Flame, tint: "text-orange-300", bar: "bg-orange-400/70" },
};

const BARS = [86, 64, 78, 52, 92, 70, 58];

export default function ProjectPreview({
  project,
  large = false,
  className,
}: {
  project: Project;
  large?: boolean;
  className?: string;
}) {
  const style = CATEGORY_STYLE[project.slug] ?? {
    icon: Boxes,
    tint: "text-cyan-300",
    bar: "bg-cyan-400/70",
  };
  const Icon = style.icon;
  const sourceLabel = project.githubUrl
    ? `github.com/${new URL(project.githubUrl).pathname.slice(1)}`
    : `portfolio/${project.slug}`;

  const statusLabel = project.liveUrl
    ? { text: "● live", tone: "text-teal-300/80" }
    : project.status === "Completed"
      ? { text: "completed", tone: "text-emerald-300/80" }
      : project.status === "In development"
        ? { text: "in dev", tone: "text-amber-300/80" }
        : project.status === "Prototype"
          ? { text: "prototype", tone: "text-purple-300/80" }
          : { text: "unverified", tone: "text-faint" };

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-line bg-void/70",
        className
      )}
      aria-hidden="true"
    >
      <div className="flex items-center gap-1.5 border-b border-line/70 px-3.5 py-2.5">
        <span className="h-2 w-2 rounded-full bg-red-400/50" />
        <span className="h-2 w-2 rounded-full bg-amber-400/50" />
        <span className="h-2 w-2 rounded-full bg-emerald-400/50" />
        <span className="ml-2 truncate font-mono text-[10px] text-faint">
          {sourceLabel}
        </span>
      </div>
      <div className={cn("grid gap-3 p-4 sm:p-5", large ? "sm:grid-cols-[1fr_1.2fr]" : "")}>
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-line bg-panel2">
            <Icon className={cn("h-5 w-5", style.tint)} />
          </span>
          <span>
            <span className="block h-2.5 w-24 rounded bg-white/15" />
            <span className="mt-1.5 block h-2 w-16 rounded bg-white/10" />
          </span>
        </div>
        <div className="flex items-end gap-1.5" aria-hidden="true">
          {BARS.map((h, i) => (
            <span
              key={i}
              style={{ height: `${(large ? h * 0.72 : h * 0.5).toFixed(0)}px` }}
              className={cn("w-full rounded-sm", i % 3 === 0 ? style.bar : "bg-white/10")}
            />
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-line/70 px-4 py-2.5 font-mono text-[10px] text-faint">
        <span className="truncate">{project.stack.slice(0, 3).join(" · ")}</span>
        <span className={cn("ml-2 shrink-0", statusLabel.tone)}>
          {statusLabel.text}
        </span>
      </div>
    </div>
  );
}
