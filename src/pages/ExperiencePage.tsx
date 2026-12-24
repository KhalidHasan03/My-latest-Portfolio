import PageShell from "../components/PageShell";
import { usePageMeta } from "../hooks/usePageMeta";
import Experience from "../sections/Experience";

export default function ExperiencePage() {
  usePageMeta({
    title: "Experience | Khalid Hasan Shafi",
    description:
      "Software Development & Product Engineering at Vendocker, plus backend and web development experience and education.",
    path: "/experience",
  });
  return (
    <PageShell>
      <Experience />
    </PageShell>
  );
}
