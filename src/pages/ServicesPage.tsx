import PageShell from "../components/PageShell";
import { usePageMeta } from "../hooks/usePageMeta";
import Services from "../sections/Services";

export default function ServicesPage() {
  usePageMeta({
    title: "Services | Khalid Hasan Shafi",
    description:
      "Laravel development, REST APIs, dashboards, business applications, AI-powered features and ongoing support.",
    path: "/services",
  });
  return (
    <PageShell>
      <Services />
    </PageShell>
  );
}
