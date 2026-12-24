import PageShell from "../components/PageShell";
import { usePageMeta } from "../hooks/usePageMeta";
import About from "../sections/About";

export default function AboutPage() {
  usePageMeta({
    title: "About | Khalid Hasan Shafi",
    description:
      "Laravel-focused full-stack developer building business applications, SaaS platforms, REST APIs and React frontends.",
    path: "/about",
  });
  return (
    <PageShell>
      <About />
    </PageShell>
  );
}
