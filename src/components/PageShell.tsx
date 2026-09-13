import type { ReactNode } from "react";

export default function PageShell({ children }: { children: ReactNode }) {
  return <div className="pt-24 sm:pt-28">{children}</div>;
}
