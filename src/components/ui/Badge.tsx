import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

export default function Badge({
  children,
  tone = "default",
  className,
}: {
  children: ReactNode;
  tone?: "default" | "accent";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] tracking-[0.14em] uppercase",
        tone === "accent"
          ? "border border-cyan-400/30 bg-cyan-400/10 text-accent"
          : "card-line bg-panel/50 text-muted",
        className
      )}
    >
      {children}
    </span>
  );
}
