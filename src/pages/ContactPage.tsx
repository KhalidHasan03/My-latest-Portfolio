import PageShell from "../components/PageShell";
import { usePageMeta } from "../hooks/usePageMeta";
import Contact from "../sections/Contact";

export default function ContactPage() {
  usePageMeta({
    title: "Contact | Khalid Hasan Shafi",
    description:
      "Open to remote full-time and freelance collaborations. Get in touch about Laravel, React and business software projects.",
    path: "/contact",
  });
  return (
    <PageShell>
      <Contact />
    </PageShell>
  );
}
