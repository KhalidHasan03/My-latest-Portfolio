import PageShell from "../components/PageShell";
import { usePageMeta } from "../hooks/usePageMeta";
import Research from "../sections/Research";

export default function ResearchPage() {
  usePageMeta({
    title: "Research & Experiments | Khalid Hasan Shafi",
    description:
      "Exploring software, data and intelligent automation, including a Smart Energy Management Platform for Bangladesh.",
    path: "/research",
  });
  return (
    <PageShell>
      <Research />
    </PageShell>
  );
}
