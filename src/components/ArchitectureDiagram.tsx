import { motion, useReducedMotion } from "framer-motion";
import {
  Atom,
  Braces,
  Database,
  Flame,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { cn } from "../lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

interface Node {
  icon: typeof Atom;
  name: string;
  meta: string;
  tag: string;
}

const NODES: Node[] = [
  { icon: Atom, name: "React Client", meta: "react 19 · typescript", tag: "UI" },
  { icon: Braces, name: "REST API", meta: "api v1 · sanctum", tag: "JSON" },
  { icon: Flame, name: "Laravel Backend", meta: "laravel 12 · php 8.2", tag: "APP" },
  { icon: Database, name: "MySQL", meta: "eloquent · migrations", tag: "SQL" },
  { icon: Layers, name: "Business Logic", meta: "billing · rbac · reports", tag: "OPS" },
];

export default function ArchitectureDiagram() {
  const reduce = useReducedMotion();

  return (
    <div
      className="card-line relative overflow-hidden rounded-2xl bg-gradient-to-b from-panel2/90 to-abyss/90 p-5 sm:p-6"
      role="img"
      aria-label="System architecture: React client to REST API to Laravel backend to MySQL database to business logic"
    >
      <div className="flex items-center justify-between">
        <p className="font-mono text-[11px] tracking-[0.24em] text-faint uppercase">
          system.arch
        </p>
        <p className="flex items-center gap-1.5 font-mono text-[11px] text-accent2">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute h-full w-full animate-ping rounded-full bg-teal-400/60" />
            <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
          </span>
          reference
        </p>
      </div>

      <div className="relative mt-5">
        <div
          className="absolute top-3 bottom-3 left-[22px] w-px bg-gradient-to-b from-cyan-400/50 via-cyan-400/20 to-teal-400/40"
          aria-hidden="true"
        />
        {!reduce ? (
          <motion.span
            className="absolute left-[19.5px] h-[5px] w-[5px] rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.9)]"
            style={{ top: 12 }}
            animate={{ top: ["12px", "calc(100% - 18px)", "12px"] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden="true"
          />
        ) : null}

        <ol className="relative space-y-2.5">
          {NODES.map((node, i) => (
            <motion.li
              key={node.name}
              initial={reduce ? false : { opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.12, duration: 0.55, ease: [...EASE] }}
            >
              <div className="group flex cursor-default items-center gap-3.5 rounded-xl border border-transparent bg-white/[0.02] px-3 py-2.5 transition-all duration-200 hover:translate-x-1 hover:border-cyan-400/25 hover:bg-cyan-400/[0.05]">
                <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line bg-void text-accent transition-colors group-hover:border-cyan-400/40">
                  <node.icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-semibold text-ink">
                      {node.name}
                    </span>
                    <span className="shrink-0 rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-faint">
                      {node.tag}
                    </span>
                  </span>
                  <span className="mt-0.5 block truncate font-mono text-[11px] text-muted">
                    {node.meta}
                  </span>
                </span>
              </div>
              {i < NODES.length - 1 ? (
                <span
                  className="ml-[42px] block font-mono text-[10px] text-faint/70 select-none"
                  aria-hidden="true"
                >
                  ↓
                </span>
              ) : null}
            </motion.li>
          ))}
        </ol>
      </div>

      <div className="mt-5 flex items-center gap-2 rounded-lg border border-teal-400/20 bg-teal-400/[0.05] px-3.5 py-2.5 font-mono text-[11px] text-muted">
        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-accent2" />
        <span className="truncate">
          <span className="text-accent2">GET /api/v1</span> · 200 OK · Sanctum
          auth · MySQL
        </span>
      </div>
    </div>
  );
}

export function ArchitectureBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      <div
        className={cn(
          "absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2",
          "rounded-full bg-cyan-500/[0.08] blur-[100px]"
        )}
      />
    </div>
  );
}
