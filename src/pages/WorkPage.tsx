import PageShell from "../components/PageShell";
import { usePageMeta } from "../hooks/usePageMeta";
import Work from "../sections/Work";

export default function WorkPage() {
  usePageMeta({
    title: "Selected Work | Khalid Hasan Shafi",
    description:
      "Case studies and public GitHub repositories — Laravel, React, Filament, AI platforms and business management systems.",
    path: "/work",
  });
  return (
    <PageShell>
      <Work />
    </PageShell>
  );
}
