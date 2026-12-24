import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

const TONES: Record<string, string> = {
  Completed: "border-emerald-400/30 bg-emerald-400/[0.07] text-emerald-300",
  "In development": "border-amber-400/30 bg-amber-400/[0.07] text-amber-300",
  Prototype: "border-purple-400/30 bg-purple-400/[0.07] text-purple-300",
};

export default function StatusPill({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-400/[0.07] px-2.5 py-0.5 font-mono text-[10px] tracking-wide text-accent2",
        TONES[String(children)] ?? "border-cyan-400/30 bg-cyan-400/[0.07] text-accent2",
        className
      )}
    >
      {children}
    </span>
  );
}
