import PageShell from "../components/PageShell";
import { usePageMeta } from "../hooks/usePageMeta";
import Stack from "../sections/Stack";

export default function StackPage() {
  usePageMeta({
    title: "Tech Stack | Khalid Hasan Shafi",
    description:
      "Laravel, PHP, MySQL, React, TypeScript, Tailwind CSS, Filament, Pest and the tools used to ship full-stack systems.",
    path: "/stack",
  });
  return (
    <PageShell>
      <Stack />
    </PageShell>
  );
}
