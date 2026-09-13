import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

export default function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "card-line card-sheen rounded-xl bg-gradient-to-b from-panel2/80 to-panel/80 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/25 hover:shadow-[0_16px_48px_rgba(34,211,238,0.08)]",
        className
      )}
    >
      {children}
    </div>
  );
}
